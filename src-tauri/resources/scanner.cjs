'use strict';
// Read-only game discovery. Nothing here writes to, moves or deletes game files.
// The only files this app ever writes are its own cache, icon cache and settings
// inside the app's userData folder.
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const { execFile } = require('child_process');
const { pathToFileURL, fileURLToPath } = require('url');
const { runGameNewsHubScan, mergeGameHubEntries } = require('./gamenewshub-scanner.cjs');
const linux = require('./linux-compat.cjs');
const IS_WIN = linux.IS_WIN;

const exists = (p) => fsp.access(p).then(() => true, () => false);
const isFile = (p) => fsp.stat(p).then((stat) => stat.isFile(), () => false);
const norm = (p) => path.normalize(p).toLowerCase().replace(/[\\/]+$/, '');
const inside = (child, parent) => norm(child) === norm(parent) || norm(child).startsWith(norm(parent) + path.sep);
const fileUrl = (p) => pathToFileURL(p).href;
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 16);
const fetchTimeout = () => ({ signal: AbortSignal.timeout(10000) });
const writeJsonAtomic = async (file, data) => {
  const tmp = `${file}.tmp-${process.pid}`;
  try {
    await fsp.writeFile(tmp, JSON.stringify(data));
    // fsync the tmp file (and the directory after rename) so a power loss
    // cannot leave a torn cache file behind; the node-service save() does
    // the same for settings/library/customizations.
    const fh = await fsp.open(tmp, 'r');
    try { await fh.sync(); } finally { await fh.close(); }
    await fsp.rename(tmp, file);
    try {
      const dfh = await fsp.open(path.dirname(file), 'r');
      try { await dfh.sync(); } finally { await dfh.close(); }
    } catch {}
  } catch (error) {
    try { await fsp.unlink(tmp); } catch {}
    throw error;
  }
};

// Read one of the app's own JSON cache files (sgdb.json, gog.json,
// covers.json). A corrupt cache used to fall back to {} silently and let the
// next write destroy the only copy; quarantine it like settings.json
// (2026-12-08 refinement) so it can be recovered by hand. Files owned by
// other apps (Epic/Heroic manifests, installations.jsonl) never go through
// here and are never quarantined.
const readCacheJson = async (file, fallback) => {
  let raw;
  try { raw = await fsp.readFile(file, 'utf8'); } catch { return fallback; } // No file yet.
  try { return JSON.parse(raw); }
  catch {
    try { await fsp.rename(file, `${file}.corrupt-${Date.now()}`); } catch {}
    try { console.error(`UmbrellaLib: ${path.basename(file)} was corrupt and was moved aside; starting empty.`); } catch {}
    return fallback;
  }
};

// ---- registry helpers (via the built-in `reg` tool) ----
function regQuery(key) {
  return new Promise((resolve) =>
    execFile('reg', ['query', key, '/s'], { windowsHide: true, maxBuffer: 16e6 }, (err, out) => resolve(err ? '' : out))
  );
}
function parseReg(out) {
  const keys = [];
  let cur = null;
  for (const line of out.split(/\r?\n/)) {
    if (/^HKEY/.test(line)) {
      cur = { key: line.trim(), values: {} };
      keys.push(cur);
    } else if (cur) {
      const m = line.match(/^\s+(.+?)\s+REG_\w+\s+(.*)$/);
      if (m) cur.values[m[1]] = m[2];
    }
  }
  return keys;
}
const vdfGet = (txt, k) => (txt.match(new RegExp(`"${k}"\\s+"([^"]*)"`, 'i')) || [])[1];

// ---- minimal TGA decode + PNG encode (no dependencies) ----
// Wii U dumps carry their real game icon as meta/iconTex.tga. TGA is a simple
// format: this handles uncompressed (type 2) and RLE (type 10) truecolor
// images at 24/32-bit, which covers game icons.
function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      table[n] = c;
    }
  }
  let c = 0xffffffff;
  for (const b of buf) c = table[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(Buffer.concat([Buffer.from(type, 'ascii'), data])), 8 + data.length);
  return out;
}
function encodePng(width, height, rgba) {
  const raw = [];
  for (let y = 0; y < height; y++) {
    raw.push(0); // filter: none
    for (let x = 0; x < width * 4; x++) raw.push(rgba[y * width * 4 + x]);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(Buffer.from(raw))),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}
function decodeTga(buf) {
  if (buf.length < 18) return null;
  const idLen = buf[0];
  const type = buf[2];
  const width = buf.readUInt16LE(12);
  const height = buf.readUInt16LE(14);
  const depth = buf[16];
  const desc = buf[17];
  if (!width || !height || (depth !== 24 && depth !== 32)) return null;
  if (type !== 2 && type !== 10) return null;
  const bpp = depth / 8;
  const px = Buffer.alloc(width * height * bpp);
  let src = 18 + idLen;
  if (type === 2) {
    if (src + px.length > buf.length) return null;
    buf.copy(px, 0, src, src + px.length);
  } else {
    let dst = 0;
    while (dst < px.length) {
      if (src >= buf.length) return null;
      const hdr = buf[src++];
      const count = (hdr & 0x7f) + 1;
      if (hdr & 0x80) {
        if (src + bpp > buf.length) return null;
        for (let i = 0; i < count; i++) { buf.copy(px, dst, src, src + bpp); dst += bpp; }
        src += bpp;
      } else {
        const n = count * bpp;
        if (src + n > buf.length) return null;
        buf.copy(px, dst, src, src + n);
        src += n; dst += n;
      }
    }
  }
  // TGA pixels are BGRA/BGR; convert to RGBA, flipping rows unless origin is top.
  const topOrigin = !!(desc & 0x20);
  const rgba = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    const sy = topOrigin ? y : height - 1 - y;
    for (let x = 0; x < width; x++) {
      const s = (sy * width + x) * bpp;
      const d = (y * width * 4) + x * 4;
      rgba[d] = px[s + 2]; rgba[d + 1] = px[s + 1]; rgba[d + 2] = px[s];
      rgba[d + 3] = bpp === 4 ? px[s + 3] : 255;
    }
  }
  return { width, height, rgba };
}

// ---- Format-agnostic icon normalization -----------------------------------
// SteamGridDB icons arrive in whatever format the uploader used: PNG, JPEG,
// ICO, and anything else the site accepts. The WebKitGTK webview renders
// PNG/JPEG/GIF/WebP natively but NOT ICO or BMP, so a saved .ico icon could
// never display on a tile even though the save path was correct. Every
// downloaded image therefore passes through normalizeImageBuffer() inside
// downloadToCache - the single choke point for all downloaded art (finder
// applies, SGDB scan icons, GOG art, remote covers). Formats the webview
// renders pass through byte-identical; ICO/BMP are decoded to PNG in pure
// Node (the built-in zlib/deflate PNG encoder above - no sharp, which cannot
// read .ico, no system converter, no new dependency). An ICO/BMP that cannot
// be decoded returns null so the caller never stores a file the tile cannot
// render; an unknown format passes through unchanged rather than being
// dropped, so a future format degrades to the old behaviour instead of
// breaking the download.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
function detectImageFormat(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 4) return null;
  if (buf.length >= 8 && buf.subarray(0, 8).equals(PNG_MAGIC)) return 'png';
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpeg';
  if (buf.length >= 6 && buf.toString('ascii', 0, 6).startsWith('GIF8')) return 'gif';
  if (buf.length >= 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (buf[0] === 0x00 && buf[1] === 0x00 && (buf[2] === 0x01 || buf[2] === 0x02) && buf[3] === 0x00) return 'ico';
  if (buf[0] === 0x42 && buf[1] === 0x4d) return 'bmp';
  return null;
}
// Scale one channel out of a BI_BITFIELDS mask to 8 bits.
function bitfieldChannel(value, mask) {
  if (!mask) return 0;
  let shift = 0;
  while (((mask >>> shift) & 1) === 0) shift++;
  let bits = 0;
  let m = mask >>> shift;
  while (m & 1) { bits++; m >>>= 1; }
  if (!bits) return 0;
  const v = (value >>> shift) & ((1 << bits) - 1);
  return bits === 8 ? v : Math.round((v * 255) / ((1 << bits) - 1));
}
// Decode one DIB (BITMAPINFOHEADER and later - the pixel format used inside
// ICO entries and BMP files) to RGBA. Supports 24/32bpp BI_RGB and 32bpp
// BI_BITFIELDS, bottom-up and top-down rows. `pixelHeight` is the image
// height in pixels: inside an ICO the header's height field is doubled
// (image + AND mask), so the caller halves it first; for a BMP file it is
// the header height. `pixelDataOffset` overrides where the pixel rows start
// (a BMP file's bfOffBits); otherwise rows start right after the header
// (plus the 3 masks for a 40-byte BI_BITFIELDS header). Returns null on
// anything unsupported rather than guessing.
function decodeDibToRgba(buf, offset, pixelHeight, pixelDataOffset) {
  if (offset + 40 > buf.length) return null;
  const headerSize = buf.readUInt32LE(offset);
  if (headerSize < 40 || offset + headerSize > buf.length) return null;
  const width = buf.readInt32LE(offset + 4);
  const heightField = buf.readInt32LE(offset + 8);
  const bpp = buf.readUInt16LE(offset + 14);
  const compression = buf.readUInt32LE(offset + 16);
  if (!width || width > 4096 || !pixelHeight || pixelHeight > 4096) return null;
  if (bpp !== 24 && bpp !== 32) return null;
  if (compression !== 0 && !(compression === 3 && bpp === 32)) return null;
  const topDown = heightField < 0;
  const bytesPerPx = bpp / 8;
  const stride = Math.floor((bpp * width + 31) / 32) * 4;
  let dataStart = offset + headerSize;
  if (compression === 3 && headerSize === 40) dataStart = offset + 52; // 3 masks follow the header
  if (pixelDataOffset !== undefined && pixelDataOffset !== null) dataStart = pixelDataOffset;
  if (dataStart + stride * pixelHeight > buf.length) return null;
  let masks = null;
  if (compression === 3) {
    const mOff = headerSize >= 52 ? offset + 40 : offset + headerSize;
    if (mOff + 12 > buf.length) return null;
    masks = [buf.readUInt32LE(mOff), buf.readUInt32LE(mOff + 4), buf.readUInt32LE(mOff + 8)];
    if (headerSize >= 56 && mOff + 16 <= buf.length) masks.push(buf.readUInt32LE(mOff + 12));
    else masks.push(0);
  }
  const rgba = Buffer.alloc(width * pixelHeight * 4);
  let allAlphaZero = bpp === 32 && !masks;
  for (let y = 0; y < pixelHeight; y++) {
    const sy = topDown ? y : pixelHeight - 1 - y;
    const row = dataStart + sy * stride;
    for (let x = 0; x < width; x++) {
      const s = row + x * bytesPerPx;
      const d = (y * width + x) * 4;
      if (bpp === 24) {
        rgba[d] = buf[s + 2]; rgba[d + 1] = buf[s + 1]; rgba[d + 2] = buf[s]; rgba[d + 3] = 255;
      } else if (masks) {
        const v = buf.readUInt32LE(s);
        rgba[d] = bitfieldChannel(v, masks[0]); rgba[d + 1] = bitfieldChannel(v, masks[1]); rgba[d + 2] = bitfieldChannel(v, masks[2]);
        rgba[d + 3] = masks[3] ? bitfieldChannel(v, masks[3]) : 255;
      } else {
        rgba[d] = buf[s + 2]; rgba[d + 1] = buf[s + 1]; rgba[d + 2] = buf[s]; rgba[d + 3] = buf[s + 3];
        if (buf[s + 3] !== 0) allAlphaZero = false;
      }
    }
  }
  // Many ICO BMP entries store a zeroed alpha channel on fully opaque art;
  // honouring it would make the icon invisible, so all-zero means opaque.
  if (allAlphaZero) for (let i = 3; i < rgba.length; i += 4) rgba[i] = 255;
  return { width, height: pixelHeight, rgba };
}
// Decode an ICO (or .cur) file to PNG bytes: prefer the largest embedded
// PNG payload (returned raw, byte-identical), otherwise decode the largest
// BMP entry. Returns null when no entry is usable.
function decodeIcoToPng(buf) {
  if (buf.length < 6) return null;
  const type = buf.readUInt16LE(2);
  const count = buf.readUInt16LE(4);
  if (type !== 1 && type !== 2) return null;
  if (!count || count > 256) return null;
  let bestPng = null;
  let bestBmp = null;
  for (let i = 0; i < count; i++) {
    const e = 6 + i * 16;
    if (e + 16 > buf.length) return null;
    const width = buf[e] || 256;
    const height = buf[e + 1] || 256;
    const size = buf.readUInt32LE(e + 8);
    const offset = buf.readUInt32LE(e + 12);
    if (!size || offset + size > buf.length) continue;
    const data = buf.subarray(offset, offset + size);
    const area = width * height;
    if (data.length >= 8 && data.subarray(0, 8).equals(PNG_MAGIC)) {
      if (!bestPng || area > bestPng.area) bestPng = { area, buf: Buffer.from(data) };
      continue;
    }
    // A BMP entry is a bare DIB whose height field is doubled (image + mask).
    if (data.length >= 40 && data.readUInt32LE(0) >= 40) {
      const pixelHeight = Math.abs(data.readInt32LE(8)) / 2;
      if (Number.isInteger(pixelHeight) && pixelHeight > 0) {
        const decoded = decodeDibToRgba(data, 0, pixelHeight);
        if (decoded && (!bestBmp || area > bestBmp.area)) bestBmp = { area, decoded };
      }
    }
  }
  if (bestPng) return bestPng.buf;
  if (bestBmp) return encodePng(bestBmp.decoded.width, bestBmp.decoded.height, bestBmp.decoded.rgba);
  return null;
}
// Decode a BMP file to PNG bytes. Returns null when undecodable.
function decodeBmpFileToPng(buf) {
  if (buf.length < 54 || buf.toString('ascii', 0, 2) !== 'BM') return null;
  const dataOffset = buf.readUInt32LE(10);
  if (dataOffset < 54 || dataOffset > buf.length) return null;
  const pixelHeight = Math.abs(buf.readInt32LE(14 + 8));
  if (!pixelHeight) return null;
  const decoded = decodeDibToRgba(buf, 14, pixelHeight, dataOffset);
  return decoded ? encodePng(decoded.width, decoded.height, decoded.rgba) : null;
}
// Normalize downloaded image bytes to a form the webview renders, keyed on
// magic bytes (never the URL extension or MIME, which SGDB does not
// guarantee). Returns { buffer, ext } where ext is the extension the file
// must be saved with, or null when an ICO/BMP cannot be decoded at all.
// `ext: null` means "pass through unchanged, keep the URL-derived ext".
function normalizeImageBuffer(buf) {
  if (!Buffer.isBuffer(buf) || !buf.length) return null;
  const format = detectImageFormat(buf);
  if (format === 'png') return { buffer: buf, ext: 'png' };
  if (format === 'jpeg') return { buffer: buf, ext: 'jpg' };
  if (format === 'gif') return { buffer: buf, ext: 'gif' };
  if (format === 'webp') return { buffer: buf, ext: 'webp' };
  if (format === 'ico') {
    const png = decodeIcoToPng(buf);
    return png ? { buffer: png, ext: 'png' } : null;
  }
  if (format === 'bmp') {
    const png = decodeBmpFileToPng(buf);
    return png ? { buffer: png, ext: 'png' } : null;
  }
  return { buffer: buf, ext: null };
}
// Normalize one already-saved icon file in place (sync, for the startup
// migration and the SGDB scan cache): a .ico/.bmp becomes a sibling .png
// written atomically, and the new path is returned. Displayable, unknown,
// missing, or undecodable files are returned unchanged - this never deletes
// or replaces a pick it cannot convert.
function normalizeIconFile(file) {
  try {
    if (typeof file !== 'string' || !file) return file;
    const raw = fs.readFileSync(file);
    const format = detectImageFormat(raw);
    if (format !== 'ico' && format !== 'bmp') return file;
    const normalized = normalizeImageBuffer(raw);
    if (!normalized) {
      diagnosticsLog('WARN', 'normalize', `icon-normalize-failed file=${path.basename(file)} format=${format} reason=undecodable`);
      return file;
    }
    const target = file.replace(/\.[^.\\/]*$/, '') + '.png';
    if (target === file) return file;
    const tmp = `${target}.tmp-${process.pid}`;
    try {
      fs.writeFileSync(tmp, normalized.buffer);
      fs.renameSync(tmp, target);
    } catch {
      try { fs.unlinkSync(tmp); } catch {}
      return file;
    }
    diagnosticsLog('INFO', 'normalize', `icon-normalized old=${path.basename(file)} new=${path.basename(target)} oldBytes=${raw.length} newBytes=${normalized.buffer.length}`);
    return target;
  } catch { return file; }
}
// Atomic binary write (temp file + rename), as writeJsonAtomic does for
// JSON: a concurrent tile image fetch can never observe a half-written file.
const writeFileAtomic = async (file, data) => {
  const tmp = `${file}.tmp-${process.pid}`;
  try {
    await fsp.writeFile(tmp, data);
    await fsp.rename(tmp, file);
  } catch (error) {
    try { await fsp.unlink(tmp); } catch {}
    throw error;
  }
};


// ---- Diagnostics logging --------------------------------------------------
// One plain-text log file, diagnostics.log, in the profile directory
// (userData). The backend owns the file; the frontend forwards its lines
// through the diagnostics:log bridge action. Format, one line per entry:
//   [2026-12-08T20:50:00.000Z] [frontend] ERROR img-error game=Balatro slot=icon src=file:///... 
// Rotation: capped at roughly 200 KB / 1000 lines - when an append takes the
// file over the cap, only the last 1000 lines are kept. Every call here is
// sync and wrapped so a logging failure can NEVER throw into the app.
// Privacy: never log settings values or API keys - log presence/absence
// only. URLs are logged host+path only, query string and fragment stripped
// (SGDB URLs do not carry the key, but they are stripped anyway).
const DIAG_MAX_BYTES = 200 * 1024;
const DIAG_MAX_LINES = 1000;
const DIAG_FILE_NAME = 'diagnostics.log';
let diagDir = null;
function setDiagnosticsDir(dir) {
  try { if (typeof dir === 'string' && dir) diagDir = dir; } catch {}
}
function ensureDiagnosticsDir(dir) {
  try { if (!diagDir && typeof dir === 'string' && dir) diagDir = dir; } catch {}
}
// Strip a URL down to scheme://host/path for logging: no query string, no
// fragment, no credentials. A non-URL value is returned as a short plain
// string (newlines removed); unparseable input yields ''.
function stripLogUrl(value) {
  try {
    const raw = String(value || '').trim();
    if (!raw) return '';
    try {
      const u = new URL(raw);
      if (u.protocol === 'file:') return `file://${u.pathname}`;
      return `${u.protocol}//${u.host}${u.pathname}`;
    } catch {
      return raw.split(/[?#]/)[0].slice(0, 500);
    }
  } catch { return ''; }
}
function sanitizeLogMessage(message) {
  try {
    return String(message ?? '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 1000);
  } catch { return ''; }
}
function diagnosticsLog(level, scope, message) {
  try {
    if (!diagDir) return false;
    const cleanLevel = /^(ERROR|WARN|INFO|DEBUG)$/.test(String(level || '').toUpperCase()) ? String(level).toUpperCase() : 'INFO';
    const cleanScope = String(scope || 'backend').replace(/[^a-z0-9:_-]/gi, '').slice(0, 32) || 'backend';
    const text = sanitizeLogMessage(message);
    if (!text) return false;
    const line = `[${new Date().toISOString()}] [${cleanScope}] ${cleanLevel} ${text}\n`;
    const file = path.join(diagDir, DIAG_FILE_NAME);
    // Single non-recursive mkdir only when the dir is absent: a recursive
    // mkdir can spin forever on filesystems where mkdir fails with ENOENT
    // even though the parent exists (e.g. /proc) - observed 2026-12-08.
    // The profile dir is created by node-service at startup anyway, so
    // this is only a belt-and-braces path; any failure here is caught and
    // the append below simply fails safe.
    try { if (!fs.existsSync(diagDir)) fs.mkdirSync(diagDir); } catch {}
    fs.appendFileSync(file, line, 'utf8');
    // Rotation: only pay for a rewrite once the file is over the cap.
    let size = 0;
    try { size = fs.statSync(file).size; } catch {}
    if (size > DIAG_MAX_BYTES) {
      try {
        let lines = fs.readFileSync(file, 'utf8').split('\n').filter((l) => l.length);
        if (lines.length > DIAG_MAX_LINES) lines = lines.slice(-DIAG_MAX_LINES);
        // Long lines can still leave 1000 lines over the byte cap: drop the
        // oldest lines until under the cap, always keeping at least 100.
        let kept = lines.join('\n') + '\n';
        while (kept.length > DIAG_MAX_BYTES && lines.length > 100) { lines.shift(); kept = lines.join('\n') + '\n'; }
        const tmp = `${file}.tmp-${process.pid}`;
        try { fs.writeFileSync(tmp, kept, 'utf8'); fs.renameSync(tmp, file); }
        catch { try { fs.unlinkSync(tmp); } catch {} }
      } catch {}
    }
    return true;
  } catch { return false; }
}
function diagnosticsRead(limit) {
  try {
    if (!diagDir) return { text: '', count: 0 };
    const n = Number.isFinite(Number(limit)) && Number(limit) > 0 ? Math.min(Math.floor(Number(limit)), 1000) : 200;
    const file = path.join(diagDir, DIAG_FILE_NAME);
    let raw = '';
    try { raw = fs.readFileSync(file, 'utf8'); } catch { return { text: '', count: 0 }; } // No file yet: not an error.
    const lines = raw.split('\n').filter((l) => l.length);
    return { text: lines.slice(-n).join('\n'), count: lines.length };
  } catch { return { text: '', count: 0 }; }
}
function diagnosticsClear() {
  try {
    if (!diagDir) return false;
    fs.writeFileSync(path.join(diagDir, DIAG_FILE_NAME), '', 'utf8');
    return true;
  } catch { return false; }
}

// ---- Steam ----
const STEAM_SKIP = /^(Steamworks Common Redistributables|Steam Linux Runtime|Proton\b|SteamVR$)/i;
// Programs that are not games, by name. Applied to every launcher, not just
// Steam: redistributables, runtimes, dedicated servers, SDKs, soundtracks.
const NON_GAME_NAME = /(redistributable|vcredist|directx|\.net framework|dedicated server|\bSDK\b|\bruntime\b|soundtrack|steamworks common)/i;
// Famous non-game programs, by exe filename. A game is never literally
// chrome.exe or discord.exe, so this is safe; anything not listed still
// gets filtered by the name patterns above or by the stale-entry check.
const NON_GAME_EXE = new Set(('chrome.exe msedge.exe firefox.exe brave.exe opera.exe vivaldi.exe ' +
  'discord.exe slack.exe telegram.exe spotify.exe vlc.exe obs64.exe obs32.exe code.exe devenv.exe ' +
  'notepad++.exe winword.exe excel.exe powerpnt.exe outlook.exe thunderbird.exe steam.exe ' +
  'epicgameslauncher.exe galaxyclient.exe goggalaxy.exe battle.net.exe origin.exe eaapp.exe ' +
  'eadesktop.exe ealaunchhelper.exe upc.exe ' +
  'ubisoftconnect.exe explorer.exe cmd.exe powershell.exe pwsh.exe control.exe msconfig.exe ' +
  'regedit.exe taskmgr.exe unins000.exe unins001.exe setup.exe installer.exe updater.exe ' +
  'crashpad_handler.exe crashreporter.exe').split(' '));
function isNonGame(g) {
  if (!g.name) return true;
  if (NON_GAME_NAME.test(g.name)) return true;
  if (g.exe && NON_GAME_EXE.has(path.basename(g.exe).toLowerCase())) return true;
  return false;
}

async function mapLimit(items, concurrency, mapper) {
  const results = new Array(items.length);
  let next = 0;
  const workers = Math.min(items.length, Math.max(1, Math.floor(concurrency) || 1));
  await Promise.all(Array.from({ length: workers }, async () => {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      results[index] = await mapper(items[index], index);
    }
  }));
  return results;
}

// Portrait art first, landscape header as a fallback if the portrait 404s.
// Also the small library icon Steam caches per app: it is the icon fallback
// when neither art source works.
async function steamArt(root, id) {
  const base = path.join(root, 'appcache', 'librarycache');
  const iconFile = path.join(base, `${id}_icon.jpg`);
  const icon = (await exists(iconFile)) ? fileUrl(iconFile) : null;
  const flat = path.join(base, `${id}_library_600x900.jpg`);
  if (await exists(flat)) return { cover: fileUrl(flat), coverAlt: null, icon };
  try {
    for (const d of await fsp.readdir(path.join(base, String(id)), { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const portrait = path.join(base, String(id), d.name, 'library_600x900.jpg');
      const header = path.join(base, String(id), d.name, 'header.jpg');
      if (await exists(portrait)) return { cover: fileUrl(portrait), coverAlt: (await exists(header)) ? fileUrl(header) : null, icon };
      if (await exists(header)) return { cover: fileUrl(header), coverAlt: null, icon };
    }
  } catch {}
  return {
    cover: `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/library_600x900.jpg`,
    coverAlt: `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/header.jpg`,
    icon,
  };
}

// Best-effort main exe inside a Steam install folder, used only as an icon source.
async function findGameExe(dir) {
  let ents;
  try { ents = await fsp.readdir(dir, { withFileTypes: true }); } catch { return null; }
  // "crash" used to be a bare substring, so a game exe such as
  // CrashBandicoot.exe was dropped as an icon/launch candidate. Only
  // crash-reporter-style utilities are dropped now.
  const EXE_DROP = /(unins|uninstall|setup|dxsetup|vcredist|crash(?:reporter|handler|pad|dump)|reporter|redist)/i;
  const cands = [];
  for (const e of ents) {
    const full = path.join(dir, e.name);
    const executable = IS_WIN ? /\.exe$/i.test(e.name)
      : (/\.(exe|sh|AppImage|bin)$/i.test(e.name) || await linux.isExecutableFile(full));
    if (!e.isFile() || !executable || EXE_DROP.test(e.name)) continue;
    try {
      const st = await fsp.stat(full);
      cands.push({ file: full, size: st.size });
    } catch {}
  }
  if (!cands.length) return null;
  const base = path.basename(dir).toLowerCase();
  const named = cands.find((c) => path.basename(c.file, path.extname(c.file)).toLowerCase() === base);
  if (named) return named.file;
  cands.sort((a, b) => b.size - a.size);
  return cands[0].file;
}

async function scanSteam() {
  let root = null;
  if (IS_WIN) {
    root = parseReg(await regQuery('HKCU\\Software\\Valve\\Steam'))[0]?.values.SteamPath;
  } else {
    // Steam on Linux stores its state under ~/.steam or ~/.local/share.
    for (const candidate of linux.steamRoots()) {
      if (await exists(path.join(candidate, 'steamapps'))) { root = candidate; break; }
    }
  }
  if (!root) return [];
  const steamRoot = path.normalize(root);
  const libs = new Set([steamRoot]);
  try {
    const vdf = await fsp.readFile(path.join(steamRoot, 'steamapps', 'libraryfolders.vdf'), 'utf8');
    for (const m of vdf.matchAll(/"path"\s+"([^"]+)"/g)) libs.add(path.normalize(m[1].replace(/\\\\/g, '\\')));
  } catch {}

  const manifests = (await mapLimit([...libs], 4, async (lib) => {
    const apps = path.join(lib, 'steamapps');
    let files = [];
    try { files = await fsp.readdir(apps); } catch { return []; }
    return files.map((file) => {
      const match = /^appmanifest_(\d+)\.acf$/.exec(file);
      return match ? { apps, file, id: match[1] } : null;
    }).filter(Boolean);
  })).flat();
  return (await mapLimit(manifests, 8, async ({ apps, file, id }) => {
    try {
      const txt = await fsp.readFile(path.join(apps, file), 'utf8');
      const name = vdfGet(txt, 'name');
      const dir = vdfGet(txt, 'installdir');
      const installed = (parseInt(vdfGet(txt, 'StateFlags') || '0', 10) & 4) === 4;
      if (!name || !dir || !installed || STEAM_SKIP.test(name)) return null;
      const installDir = path.join(apps, 'common', dir);
      const [art, exe] = await Promise.all([steamArt(steamRoot, id), findGameExe(installDir)]);
      return {
        id: `steam:${id}`, name, launcher: 'Steam', installDir,
        launchUri: `steam://rungameid/${id}`, cover: art.cover, coverAlt: art.coverAlt,
        icon: art.icon, artSource: art.cover.startsWith('file:') ? 'steam-cache' : 'steam-cdn', exe,
      };
    } catch { return null; }
  })).filter(Boolean);
}

// ---- Epic Games ----
const readJson = async (file, fallback) => {
  try { return JSON.parse(await fsp.readFile(file, 'utf8')); } catch { return fallback; }
};
const readText = (file) => fsp.readFile(file, 'utf8').catch(() => '');
const readDir = (dir, options) => fsp.readdir(dir, options).catch(() => []);
const isDirectory = (dir) => fsp.stat(dir).then((stat) => stat.isDirectory(), () => false);
const epicUri = (namespace, item, artifact) =>
  `com.epicgames.launcher://apps/${[namespace, item, artifact].map(encodeURIComponent).join('%3A')}?action=launch&silent=true`;

async function scanNativeEpic() {
  const root = path.join(linux.XDG_DATA, 'com.epicgames.eglv2');
  const [journal, catalog, client] = await Promise.all([
    readText(path.join(root, 'installations.jsonl')),
    readJson(path.join(root, 'cache', 'prod', 'catalog-cache.json'), {}),
    linux.findDesktopEntry('epic-games-launcher.desktop'),
  ]);
  const installations = new Map();
  for (const line of journal.split(/\r?\n/)) {
    if (!line.trim()) continue;
    try {
      const record = JSON.parse(line);
      if (typeof record.installationId === 'string') installations.set(record.installationId, record);
    } catch {}
  }
  const games = [];
  for (const record of installations.values()) {
    const { artifactId, namespace, itemId, dir, launchExecutable } = record;
    if (!record.complete || !artifactId || !namespace || !itemId || typeof dir !== 'string' || !path.isAbsolute(dir)) continue;
    if (!(await isDirectory(dir))) continue;
    const catalogItem = catalog?.items?.[itemId]?.item;
    if (catalogItem?.mainGameItem?.id && catalogItem.mainGameItem.id !== itemId) continue;
    const name = catalogItem?.title || (/^[a-f0-9]{24,}$/i.test(artifactId) ? path.basename(dir) : artifactId);
    const launchUri = epicUri(namespace, itemId, artifactId);
    games.push({
      id: `epic:${artifactId}`, name, launcher: 'Epic', installDir: dir,
      exe: client?.executable || null,
      launchArgs: client ? linux.desktopArgs(client, launchUri).filter((arg) => arg !== launchUri).concat(launchUri) : [],
      launchUri: client ? null : launchUri,
      iconFile: client ? null : (launchExecutable ? path.join(dir, launchExecutable) : null),
    });
  }
  return games;
}

async function scanHeroic(store) {
  const app = 'com.heroicgameslauncher.hgl';
  const configRoots = [linux.configDir('heroic'), linux.flatpakConfig(app, 'heroic')];
  const client = await linux.findDesktopEntry(`${app}.desktop`) || await linux.findDesktopEntry('heroic.desktop');
  const legendary = linux.resolveExecutable('legendary');
  const lists = store === 'Epic' ? [
    ...configRoots.map((root) => path.join(root, 'legendaryConfig', 'legendary', 'installed.json')),
    linux.configDir('legendary', 'installed.json'),
    linux.flatpakConfig(app, 'legendary', 'installed.json'),
  ] : configRoots.map((root) => path.join(root, 'gog_store', 'installed.json'));
  const games = [];
  for (const file of lists) {
    const data = await readJson(file, {});
    const records = data?.installed ?? data ?? {};
    for (const [key, item] of Object.entries(records)) {
      const id = item?.app_name ?? item?.appName ?? (!Array.isArray(records) ? key : '');
      const installDir = item?.install_path ?? item?.installPath;
      const name = item?.title ?? item?.name;
      if (!id || !name || item.is_dlc || item.isDlc || typeof installDir !== 'string' || !path.isAbsolute(installDir) || !(await isDirectory(installDir))) continue;
      const standaloneLegendary = file === linux.configDir('legendary', 'installed.json') && legendary;
      const uri = `heroic://launch/${store === 'Epic' ? 'legendary' : 'gog'}/${encodeURIComponent(id)}`;
      const flatpak = client && path.basename(client.executable) === 'flatpak';
      const launchArgs = standaloneLegendary ? ['launch', String(id)]
        : flatpak ? ['run', app, uri] : client ? [...linux.desktopArgs(client, uri).filter((arg) => arg !== uri), uri] : [];
      games.push({
        id: `${store.toLowerCase()}:${id}`, name, launcher: store, installDir,
        exe: standaloneLegendary || client?.executable || null,
        launchArgs, launchUri: standaloneLegendary || client ? null : uri,
      });
    }
  }
  return games;
}

async function scanEpic() {
  if (!IS_WIN) {
    const [heroic, native] = await Promise.all([scanHeroic('Epic'), scanNativeEpic()]);
    return [...heroic, ...native];
  }
  const dir = path.join(process.env.ProgramData || 'C:\\ProgramData', 'Epic', 'EpicGamesLauncher', 'Data', 'Manifests');
  let files = [];
  try { files = (await fsp.readdir(dir)).filter((f) => f.endsWith('.item')); } catch { return []; }
  return (await mapLimit(files, 8, async (f) => {
    try {
      const j = JSON.parse(await fsp.readFile(path.join(dir, f), 'utf8'));
      if (!j.DisplayName || !j.AppName || !j.InstallLocation) return null;
      if (j.bIsIncompleteInstall) return null;
      if (NON_GAME_NAME.test(j.DisplayName)) return null;
      if (!(await exists(j.InstallLocation))) return null; // stale manifest
      if (j.MainGameAppName && j.MainGameAppName !== j.AppName) return null; // DLC
      if (Array.isArray(j.AppCategories) && !j.AppCategories.includes('games')) return null; // engine, tools
      return {
        id: `epic:${j.AppName}`,
        name: j.DisplayName,
        launcher: 'Epic',
        installDir: path.normalize(j.InstallLocation),
        exe: j.LaunchExecutable ? path.join(j.InstallLocation, j.LaunchExecutable) : null,
        launchUri: `com.epicgames.launcher://apps/${j.CatalogNamespace}%3A${j.CatalogItemId}%3A${j.AppName}?action=launch&silent=true`,
      };
    } catch { return null; }
  })).filter(Boolean);
}

// ---- GOG ----
async function scanGog() {
  if (!IS_WIN) return scanHeroic('GOG');
  const out = await regQuery('HKLM\\SOFTWARE\\WOW6432Node\\GOG.com\\Games');
  return (await mapLimit(parseReg(out), 8, async (k) => {
    const v = k.values;
    if (!v.gameName || !v.path) return null;
    if (NON_GAME_NAME.test(v.gameName)) return null;
    const installDir = path.normalize(v.path);
    if (!(await exists(installDir))) return null; // stale registry entry
    // Registry `exe` is usually just a filename, not a full path.
    const exe = v.exe ? (path.isAbsolute(v.exe) ? v.exe : path.join(installDir, v.exe)) : null;
    // A stale registry exe used to drop the whole game even though its
    // folder is still installed. Fall back to the folder's main exe like
    // scanEA / scanUbisoft do; the game stays listed (unlaunchable) if
    // none is found, instead of vanishing from the library.
    const resolvedExe = exe && await exists(exe) ? exe : await findGameExe(installDir);
    // GOG's own icon file in the game folder (goggame-<id>.ico first, else any .ico).
    let iconFile = null;
    try {
      const icos = (await fsp.readdir(installDir)).filter((e) => /\.ico$/i.test(e));
      const pick = icos.find((e) => /^goggame-.*\.ico$/i.test(e)) || icos[0];
      if (pick) iconFile = path.join(installDir, pick);
    } catch {}
    return {
      id: `gog:${v.gameID || k.key.split('\\').pop()}`,
      name: v.gameName,
      launcher: 'GOG',
      installDir,
      exe: resolvedExe,
      iconFile,
    };
  })).filter(Boolean);
}

// EA app and Ubisoft Connect register installed titles in Windows. Prefer
// their client protocols when the registry provides a launch id; otherwise
// use the game's own executable as a fallback.
function registryValue(values, names) {
  const entries = Object.entries(values || {});
  for (const name of names) {
    const hit = entries.find(([key]) => key.toLowerCase() === name.toLowerCase());
    if (hit && hit[1]) return String(hit[1]).trim();
  }
  return null;
}

function registryLeaf(record) {
  return record.key.split('\\').filter(Boolean).pop() || '';
}

function registryExe(record, installDir) {
  const raw = registryValue(record.values, ['GameExecutable', 'Executable', 'ExePath', 'GameExe', 'Exe']);
  if (!raw) return null;
  const file = raw.replace(/^"|"$/g, '').replace(/,\d+$/, '');
  const candidate = path.isAbsolute(file) ? file : path.join(installDir, file);
  return /\.exe$/i.test(candidate) ? candidate : null;
}

async function scanEA() {
  if (!IS_WIN) return []; // EA app registry entries are Windows-only.
  const keys = [
    'HKLM\\SOFTWARE\\WOW6432Node\\EA Games', 'HKLM\\SOFTWARE\\EA Games',
    'HKLM\\SOFTWARE\\WOW6432Node\\Origin Games', 'HKLM\\SOFTWARE\\Origin Games',
    'HKCU\\Software\\EA Games',
  ];
  const records = (await Promise.all(keys.map(regQuery))).flatMap(parseReg);
  const byPath = new Map();
  for (const record of records) {
    const rawDir = registryValue(record.values, ['Install Dir', 'InstallDir', 'InstallLocation', 'Install Path']);
    if (!rawDir) continue;
    const installDir = path.normalize(rawDir.replace(/^"|"$/g, ''));
    if (!(await exists(installDir))) continue;
    const values = record.values;
    const name = registryValue(values, ['DisplayName', 'GameName', 'Game Name', 'Name']) || path.basename(installDir) || registryLeaf(record);
    if (!name || NON_GAME_NAME.test(name)) continue;
    const exeValue = registryExe(record, installDir);
    const exe = exeValue && await exists(exeValue) ? exeValue : await findGameExe(installDir);
    const offerId = registryValue(values, ['OfferId', 'Offer ID', 'OfferIds', 'ContentId', 'Content ID']);
    const launchUri = offerId ? `origin2://game/launch/?offerIds=${encodeURIComponent(offerId)}` : null;
    if (!exe && !launchUri) continue;
    byPath.set(norm(installDir), {
      id: `ea:${norm(installDir)}`, name, launcher: 'EA', installDir, exe, launchUri,
    });
  }

  // Recent EA app installs can have no EA Games registry record even though
  // the game is present on disk. EA documents Program Files\EA Games as its
  // standard install folder, so inspect each game folder there as a fallback.
  const programFiles = process.env.ProgramFiles || 'C:\\Program Files';
  const programFiles86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
  const installRoots = new Set([path.join(programFiles, 'EA Games'), path.join(programFiles86, 'EA Games')].map(path.normalize));
  for (const root of installRoots) {
    let folders = [];
    try { folders = await fsp.readdir(root, { withFileTypes: true }); } catch { continue; }
    for (const folder of folders) {
      if (!folder.isDirectory()) continue;
      const installDir = path.join(root, folder.name);
      const key = norm(installDir);
      if (byPath.has(key)) continue;
      if (NON_GAME_NAME.test(folder.name)) continue;
      const exe = await findEAExe(installDir);
      if (!exe) continue;
      byPath.set(key, {
        id: `ea:${key}`, name: folder.name.replace(/[_-]+/g, ' ').trim(), launcher: 'EA', installDir, exe, launchUri: null,
      });
    }
  }
  return [...byPath.values()];
}

async function findEAExe(root) {
  const pending = [{ dir: root, depth: 0 }];
  const candidates = [];
  let visited = 0;
  const skippedFolder = /^(?:__installer|installer|redist|redistributables|support|eac|easyanticheat|crashreporter|crashpad|logs?)$/i;
  const skippedExe = /^(?:unins|uninstall|setup|install|dxsetup|vcredist|crash(?:reporter|handler|pad|dump)|reporter|eaapp|eadesktop|ealaunchhelper|origin|update|patch)/i;
  const directoryName = path.basename(root).toLowerCase().replace(/[^a-z0-9]/g, '');
  while (pending.length && visited < 160) {
    const { dir, depth } = pending.shift();
    let entries = [];
    try { entries = await fsp.readdir(dir, { withFileTypes: true }); } catch { continue; }
    visited++;
    const childDirs = [];
    for (const entry of entries) {
      const file = path.join(dir, entry.name);
      if (entry.isFile() && /\.exe$/i.test(entry.name) && !skippedExe.test(entry.name) && !NON_GAME_EXE.has(entry.name.toLowerCase())) {
        try {
          const size = (await fsp.stat(file)).size;
          if (size > 16 * 1024) candidates.push({ file, size, name: path.basename(entry.name, path.extname(entry.name)).toLowerCase().replace(/[^a-z0-9]/g, '') });
        } catch {}
      } else if (entry.isDirectory() && depth < 3 && !skippedFolder.test(entry.name)) childDirs.push(path.join(dir, entry.name));
    }
    childDirs.sort((a, b) => {
      const preferred = /(?:^|[\\/])(game|games|bin|binaries|win64|win32|x64|x86)$/i;
      return Number(preferred.test(b)) - Number(preferred.test(a));
    });
    pending.push(...childDirs.map((child) => ({ dir: child, depth: depth + 1 })));
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => Number(b.name === directoryName) - Number(a.name === directoryName) || Number(b.name.includes(directoryName)) - Number(a.name.includes(directoryName)) || b.size - a.size);
  return candidates[0].file;
}

async function scanUbisoft() {
  if (!IS_WIN) return []; // Ubisoft Connect registry entries are Windows-only.
  const keys = [
    'HKLM\\SOFTWARE\\WOW6432Node\\Ubisoft\\Launcher\\Installs',
    'HKLM\\SOFTWARE\\Ubisoft\\Launcher\\Installs',
    'HKCU\\Software\\Ubisoft\\Launcher\\Installs',
  ];
  const records = (await Promise.all(keys.map(regQuery))).flatMap(parseReg);
  const byPath = new Map();
  for (const record of records) {
    const rawDir = registryValue(record.values, ['InstallDir', 'Install Dir', 'InstallLocation', 'Install Path']);
    if (!rawDir) continue;
    const installDir = path.normalize(rawDir.replace(/^"|"$/g, ''));
    if (!(await exists(installDir))) continue;
    const gameId = registryLeaf(record);
    const name = registryValue(record.values, ['DisplayName', 'GameName', 'Game Name', 'Name']) || path.basename(installDir) || gameId;
    if (!name || NON_GAME_NAME.test(name)) continue;
    const exeValue = registryExe(record, installDir);
    const exe = exeValue && await exists(exeValue) ? exeValue : await findGameExe(installDir);
    const launchUri = /^\d+$/.test(gameId) ? `uplay://launch/${gameId}/0` : null;
    if (!exe && !launchUri) continue;
    byPath.set(norm(installDir), {
      id: `ubisoft:${norm(installDir)}`, name, launcher: 'Ubisoft', installDir, exe, launchUri,
    });
  }
  return [...byPath.values()];
}

// ---- Windows shortcuts (Desktop + Start Menu "Games" folders) ----
const LNK_NAME_SKIP = /uninstall|unins\d|readme|manual|website|support|forum|documentation|help|license|credits|soundtrack|artbook|wallpaper|^setup|changelog/i;
const EXE_SKIP = /^(steam|epicgameslauncher|galaxyclient|goggalaxy|origin|eaapp|eadesktop|ealaunchhelper|ubisoftconnect|upc|explorer|cmd|powershell|unins\d*|cemu|dolphin)\.exe$/i;

async function lnkFiles(dir, depth) {
  let ents;
  try { ents = await fsp.readdir(dir, { withFileTypes: true }); } catch { return []; }
  const out = [];
  for (const e of ents) {
    const p = path.join(dir, e.name);
    if (e.isFile() && /\.lnk$/i.test(e.name)) out.push(p);
    else if (e.isDirectory() && depth > 0) out.push(...(await lnkFiles(p, depth - 1)));
  }
  return out;
}

async function scanShortcuts({ app, shell }) {
  if (!IS_WIN) {
    const entries = (await linux.listDesktopEntries()).filter((entry) => !/steam:\/\/(?:rungameid|run)\//i.test(entry.exec));
    const games = await mapLimit(entries, 8, async (entry) => {
      const args = linux.desktopArgs(entry);
      const dataDir = entry.workingDir && path.isAbsolute(entry.workingDir) ? entry.workingDir : null;
      const target = /^(?:\/usr\/|\/bin\/)/.test(entry.executable) ? null : entry.executable;
      return {
        id: target && !args.length ? `app:${norm(target)}` : `desktop:${path.basename(entry.file, '.desktop')}`,
        name: entry.name,
        launcher: 'Shortcut',
        installDir: dataDir || (target ? path.dirname(target) : entry.file),
        exe: entry.executable,
        shortcut: entry.file,
        launchArgs: args,
        iconFile: await linux.resolveDesktopIcon(entry.icon),
      };
    });
    const executablePaths = new Set(games.map((game) => game.exe));
    const [instances, portable] = await Promise.all([scanPrismInstances(), scanPortableGames(executablePaths)]);
    return [...games, ...instances, ...portable];
  }
  const user = process.env.APPDATA || '';
  const common = process.env.ProgramData || 'C:\\ProgramData';
  const sources = [
    [app.getPath('desktop'), 0],
    [path.join(process.env.PUBLIC || 'C:\\Users\\Public', 'Desktop'), 0],
    [path.join(user, 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Games'), 2],
    [path.join(common, 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Games'), 2],
  ];
  const win = process.env.windir || 'C:\\Windows';
  const games = [];
  for (const [dir, depth] of sources) {
    for (const file of await lnkFiles(dir, depth)) {
      const name = path.basename(file, '.lnk');
      if (LNK_NAME_SKIP.test(name)) continue;
      let target;
      try { target = (await shell.readShortcutLink(file)).target; } catch { continue; }
      if (!target || !/\.exe$/i.test(target) || EXE_SKIP.test(path.basename(target)) || NON_GAME_EXE.has(path.basename(target).toLowerCase()) || inside(target, win)) continue;
      if (!(await exists(target))) continue;
      games.push({
        id: `app:${norm(target)}`,
        name,
        launcher: 'Shortcut',
        installDir: path.dirname(target),
        exe: target,
        shortcut: file,
      });
    }
  }
  const iconMap = await shortcutIconMap(games.map((g) => g.shortcut));
  for (const g of games) g.shortcutIcon = iconMap.get(g.shortcut) || null;
  return games;
}

async function scanPrismInstances() {
  const app = 'org.prismlauncher.PrismLauncher';
  const command = await linux.emulatorCommand(app);
  const native = linux.resolveExecutable('prismlauncher');
  const roots = [
    [path.join(linux.XDG_DATA, 'PrismLauncher', 'instances'), native && { exe: native, prefix: [] }],
    [linux.flatpakData(app, 'PrismLauncher', 'instances'), command],
  ];
  const games = [];
  for (const [root, client] of roots) {
    if (!client) continue;
    for (const instance of await readDir(root)) {
      const installDir = path.join(root, instance);
      const config = await readText(path.join(installDir, 'instance.cfg'));
      if (!config) continue;
      const name = config.match(/^name=(.+)$/m)?.[1].trim() || instance;
      games.push({
        id: `prism:${norm(installDir)}`, name, launcher: 'Shortcut', installDir,
        exe: client.exe, launchArgs: [...client.prefix, '--launch', instance],
      });
    }
  }
  return games;
}

async function scanPortableGames(executablePaths) {
  const root = path.join(linux.HOME, 'Games');
  const ignored = /^(?:heroic|xodus nexus|steam(?:library|inrust)?|lutris|bottles|epic games|fortnite)$/i;
  const candidates = await readDir(root, { withFileTypes: true });
  return (await mapLimit(candidates, 8, async (entry) => {
    if (ignored.test(entry.name) || entry.name.startsWith('.')) return null;
    const full = path.join(root, entry.name);
    if (entry.isDirectory() && await isDirectory(path.join(full, '.egstore'))) return null;
    const files = entry.isDirectory() ? await readDir(full) : [entry.name];
    const displayName = path.basename(entry.name, path.extname(entry.name));
    const simplify = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const matches = files.filter((file) => /\.appimage$/i.test(file) || /^(AppRun|start\.sh)$/i.test(file) || simplify(file) === simplify(displayName));
    for (const file of matches) {
      const exe = entry.isDirectory() ? path.join(full, file) : full;
      if (executablePaths.has(exe) || !(await linux.isExecutableFile(exe))) continue;
      return { id: `app:${norm(exe)}`, name: displayName, launcher: 'Shortcut', installDir: entry.isDirectory() ? full : exe, exe };
    }
    return null;
  })).filter(Boolean);
}

// ---- Emulators: Cemu (Wii U) + Dolphin (GameCube/Wii) ----
// Both are found from their own config files, not by guessing install folders:
// Cemu keeps game paths in settings.xml and installed titles under mlc01;
// Dolphin keeps ISO paths in Documents\Dolphin Emulator\Config\Dolphin.ini.
// Extra folders from Settings are scanned the same way (dumps + disc images).
function xmlText(value) {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
  return value.trim().replace(/&(amp|lt|gt|quot|apos);/g, (_, key) => entities[key]);
}
const xmlValue = (xml, tag) => xmlText(xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([^<]*)</${tag}>`, 'i'))?.[1] || '');
const CEMU_DISC_EXT = /\.(wua|wux|wud|wuhb|rpx)$/i;
const CEMU_ADDON = /^(?:0005000[ce]|0005001[0b])/i;
const cemuFileName = (file) => path.basename(file, path.extname(file));
const cemuUserPath = (root, entry) => path.resolve(root, entry.startsWith('~/') ? path.join(linux.HOME, entry.slice(2)) : entry);

async function readWiiUMeta(metaPath) {
  const xml = await readText(metaPath);
  return {
    name: (xmlValue(xml, 'longname_en') || xmlValue(xml, 'shortname_en')).replace(/\s+/g, ' '),
    tid: xmlValue(xml, 'title_id'),
  };
}

async function cemuDumpGame(dir) {
  const code = path.join(dir, 'code');
  const files = await readDir(code);
  const rpx = files.find((file) => /\.rpx$/i.test(file));
  if (!rpx) return null;
  const { name, tid } = await readWiiUMeta(path.join(dir, 'meta', 'meta.xml'));
  return { name: name || path.basename(dir), tid, gamePath: dir, launchPath: path.join(code, rpx) };
}

async function scanCemuPath(file, depth, games) {
  if (await isFile(file)) {
    if (CEMU_DISC_EXT.test(file)) games.push({ name: cemuFileName(file), gamePath: file, launchPath: file });
    return;
  }
  const dump = await cemuDumpGame(file);
  if (dump) { games.push(dump); return; }
  if (depth <= 0) return;
  if (await isDirectory(path.join(file, 'meta'))) return;
  for (const entry of await readDir(file, { withFileTypes: true })) {
    if (entry.isDirectory() || (CEMU_DISC_EXT.test(entry.name) && (entry.isFile() || entry.isSymbolicLink()))) {
      await scanCemuPath(path.join(file, entry.name), depth - 1, games);
    }
  }
}

async function scanCemuInstall(configDir, dataDir) {
  const games = [];
  const xml = await readText(path.join(configDir, 'settings.xml'));
  const section = xml.match(/<GamePaths>([\s\S]*?)<\/GamePaths>/i)?.[1] || '';
  const paths = [...section.matchAll(/<Entry>([^<]+)<\/Entry>/gi)].map((m) => xmlText(m[1])).filter(Boolean);
  const titleCache = await readText(path.join(dataDir, 'title_list_cache.xml'));
  for (const match of titleCache.matchAll(/<title\s+[^>]*titleId="([a-f\d]{16})"[^>]*>([\s\S]*?)<\/title>/gi)) {
    const [, tid, entry] = match;
    const file = xmlValue(entry, 'path');
    if (!file || CEMU_ADDON.test(tid)) continue;
    const found = [];
    await scanCemuPath(cemuUserPath(dataDir, file), 0, found);
    for (const game of found) games.push({ ...game, tid, name: xmlValue(entry, 'name') || game.name });
  }
  for (const folder of paths) await scanCemuPath(cemuUserPath(configDir, folder), 5, games);
  const configuredMlc = xmlValue(xml, 'mlc_path');
  const mlc = configuredMlc ? cemuUserPath(dataDir, configuredMlc) : path.join(dataDir, 'mlc01');
  const titles = path.join(mlc, 'usr', 'title', '00050000');
  for (const low of await readDir(titles)) {
    const game = await cemuDumpGame(path.join(titles, low));
    if (game) games.push({ ...game, tid: game.tid || `00050000${low}` });
  }
  return games;
}

async function findExe(candidates) {
  for (const c of candidates) if (await exists(c)) return c;
  return null;
}

async function scanCemu(settings) {
  const cands = IS_WIN ? (() => {
    const pf = process.env.ProgramFiles || 'C:\\Program Files';
    const pf86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
    const dl = path.join(process.env.USERPROFILE || '', 'Downloads');
    return [
      path.join(pf, 'Cemu', 'cemu.exe'),
      path.join(pf86, 'Cemu', 'cemu.exe'),
      path.join(dl, 'cemu.exe'),
    ];
  })() : linux.emulatorCandidates('cemu');
  if (IS_WIN) {
    const dl = path.join(process.env.USERPROFILE || '', 'Downloads');
    try {
      // Two levels deep: portable Cemu usually sits in Downloads\<pack>\<inner>\cemu.exe.
      const level1 = [];
      for (const e of await fsp.readdir(dl, { withFileTypes: true })) {
        if (e.isDirectory()) { level1.push(path.join(dl, e.name)); cands.push(path.join(dl, e.name, 'cemu.exe')); }
      }
      for (const d of level1) {
        try {
          for (const e of await fsp.readdir(d, { withFileTypes: true })) {
            if (e.isDirectory()) cands.push(path.join(d, e.name, 'cemu.exe'));
          }
        } catch {}
      }
    } catch {}
  }
  const custom = settings.cemuExe && await isFile(settings.cemuExe) ? settings.cemuExe : null;
  const native = custom || await findExe(cands);
  const nativeCommand = native ? { exe: native, prefix: [] } : null;
  const flatpak = IS_WIN ? null : await linux.emulatorCommand('info.cemu.Cemu');
  const locations = IS_WIN
    ? [path.join(process.env.APPDATA || '', 'Cemu'), path.join(process.env.APPDATA || '', 'Roaming', 'Cemu')]
    : [linux.configDir('Cemu'), linux.configDir('cemu'), path.join(linux.XDG_DATA, 'Cemu'), path.join(linux.XDG_DATA, 'cemu')];
  const installs = locations.map((folder) => [folder, folder, nativeCommand || flatpak]);
  if (!IS_WIN) {
    installs.unshift([linux.flatpakConfig('info.cemu.Cemu', 'Cemu'), linux.flatpakData('info.cemu.Cemu', 'Cemu'), custom ? nativeCommand : flatpak || nativeCommand]);
    installs.push([linux.configDir('Cemu'), path.join(linux.XDG_DATA, 'Cemu'), nativeCommand || flatpak]);
    installs.push([linux.configDir('cemu'), path.join(linux.XDG_DATA, 'cemu'), nativeCommand || flatpak]);
  }
  for (const exe of new Set([native, ...cands].filter(Boolean))) {
    const folder = path.dirname(exe);
    if (await isFile(path.join(folder, 'settings.xml')) || await isDirectory(path.join(folder, 'mlc01'))) {
      installs.push([folder, folder, { exe: custom || exe, prefix: [] }]);
    }
  }
  const byPath = new Map();
  const byTitle = new Set();
  const add = (game, command) => {
    if (game.tid && CEMU_ADDON.test(game.tid)) return;
    const id = game.tid?.toLowerCase();
    const key = norm(game.gamePath);
    if ((id && byTitle.has(id)) || byPath.has(key)) return;
    if (id) byTitle.add(id);
    byPath.set(key, {
      id: id ? `cemu:${id}` : `cemu:file:${key}`,
      name: game.name, launcher: 'Cemu', installDir: game.gamePath,
      exe: command?.exe || null,
      launchArgs: [...(command?.prefix || []), '-g', game.launchPath],
    });
  };
  for (const [config, data, command] of installs) {
    for (const game of await scanCemuInstall(config, data)) add(game, command);
  }
  const extra = [...(settings.extraEmuFolders || [])];
  for (const folder of extra) {
    const games = [];
    await scanCemuPath(folder, 5, games);
    for (const game of games) add(game, nativeCommand || flatpak);
  }
  return [...byPath.values()];
}

const DISC_EXTS = /\.(iso|wbfs|rvz|ciso|gcm|wia)$/i;

async function walkImages(dir, depth, out) {
  let ents;
  try { ents = await fsp.readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const p = path.join(dir, e.name);
    if (e.isFile() && DISC_EXTS.test(e.name)) out.push(p);
    else if (e.isDirectory() && depth > 0) await walkImages(p, depth - 1, out);
  }
}

async function scanDolphin(settings) {
  const iniFiles = IS_WIN
    ? [path.join(process.env.USERPROFILE || '', 'Documents', 'Dolphin Emulator', 'Config', 'Dolphin.ini')]
    : [linux.configDir('dolphin-emu', 'Dolphin.ini'), linux.configDir('dolphin', 'Dolphin.ini'), path.join(linux.XDG_DATA, 'dolphin-emu', 'Config', 'Dolphin.ini'), linux.flatpakConfig('org.DolphinEmu.dolphin', 'dolphin-emu', 'Dolphin.ini')];
  const roots = [];
  for (const ini of iniFiles) {
    try {
      const txt = await fsp.readFile(ini, 'utf8');
      for (const m of txt.matchAll(/^ISOPath\d+\s*=\s*(.+)$/gm)) roots.push(m[1].trim());
    } catch {}
  }
  for (const f of settings.extraEmuFolders || []) roots.push(f);
  const exeCandidates = IS_WIN
    ? [path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Dolphin', 'dolphin.exe'), path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Dolphin', 'dolphin.exe')]
    : linux.emulatorCandidates('dolphin');
  const exe = (settings.dolphinExe && (await exists(settings.dolphinExe)))
    ? settings.dolphinExe
    : await findExe(exeCandidates);
  const flatpak = !IS_WIN && !exe ? await linux.emulatorCommand('org.DolphinEmu.dolphin') : null;
  const images = [];
  for (const r of [...new Set(roots)]) await walkImages(r, 2, images);
  return images.map((p) => ({
    id: `dolphin:${norm(p)}`,
    name: path.basename(p, path.extname(p)),
    launcher: 'Dolphin',
    installDir: p,
    exe: exe || flatpak?.exe || null,
    launchArgs: [...(flatpak?.prefix || []), '-e', p],
  }));
}

const CUSTOM_GAME_EXTS = /\.(nes|unf|unif|sfc|smc|fig|gb|gbc|gba|nds|3ds|cia|n64|z64|v64|iso|wbfs|rvz|ciso|gcm|wia|cue|bin|chd|pbp|cso|nsp|xci|wua|wux|gen|md|sms|gg|pce|cdi|elf|dol|rom|zip|7z)$/i;
async function scanCustomPlatform(platform) {
  const exe = typeof platform.exe === 'string' ? platform.exe.trim() : '';
  const root = typeof platform.gamesFolder === 'string' ? platform.gamesFolder.trim() : '';
  const launcherMode = platform.mode === 'launcher';
  const exeOk = !!exe && await isFile(exe) && (IS_WIN ? /\.exe$/i.test(exe) : await linux.isExecutableFile(exe));
  if ((!launcherMode && !exeOk) || !root || !(await exists(root))) return [];
  const files = [];
  async function walk(dir, depth) {
    let entries;
    try { entries = await fsp.readdir(dir, { withFileTypes: true }); } catch { return; }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      const ext = path.extname(entry.name).toLowerCase();
      const launcherFile = ['.exe', '.lnk', '.url', '.desktop', '.sh'].includes(ext) || (!IS_WIN && await linux.isExecutableFile(full));
      if (entry.isFile() && (launcherMode ? launcherFile : CUSTOM_GAME_EXTS.test(entry.name))) files.push(full);
      else if (entry.isDirectory() && depth > 0 && !entry.name.startsWith('.')) await walk(full, depth - 1);
    }
  }
  await walk(root, 3);
  const template = String(platform.args || '"{game}"');
  const tokens = [...template.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map((m) => m[1] ?? m[2] ?? m[3]);
  const name = String(platform.name || (exe ? path.basename(exe, path.extname(exe)) : 'Custom launcher')).trim().slice(0, 60);
  return files.filter((gamePath) => norm(gamePath) !== norm(exe) && !isNonGame({ name: path.basename(gamePath), exe: gamePath })).map((gamePath) => {
    const ext = path.extname(gamePath).toLowerCase();
    const isShortcut = launcherMode && (ext === '.lnk' || ext === '.url' || ext === '.desktop');
    const isDirectGame = launcherMode && !isShortcut;
    return {
      id: `custom-platform:${String(platform.id)}:${norm(gamePath)}`,
      name: path.basename(gamePath, path.extname(gamePath)),
      launcher: name,
      installDir: path.dirname(gamePath),
      exe: isDirectGame ? gamePath : (isShortcut ? null : exe),
      shortcut: isShortcut ? gamePath : null,
      launchArgs: isDirectGame || isShortcut ? [] : tokens.map((token) => token.replaceAll('{game}', gamePath)),
    };
  });
}

// Xbox installs are inspected defensively: each drive and each title folder
// is isolated so an ACL failure on one game cannot interrupt other sources.
async function scanXbox() {
  if (process.platform !== 'win32') return [];
  const script = String.raw`$ErrorActionPreference='SilentlyContinue'; $rows=@(); $packages=@(Get-AppxPackage); $startApps=@(Get-StartApps);
    foreach($drive in [System.IO.DriveInfo]::GetDrives()) { try { if($drive.DriveType -eq 'Network' -or -not $drive.IsReady){continue}; $root=Join-Path $drive.RootDirectory.FullName 'XboxGames'; if(-not (Test-Path -LiteralPath $root)){continue};
      Get-ChildItem -LiteralPath $root -Directory -ErrorAction SilentlyContinue | ForEach-Object { $dir=$_.FullName; try {
        # Game content folders can contain hundreds of thousands of assets.
        # Check only the title root, Content, and one directory level below it.
        $searchDirs=@($dir,(Join-Path $dir 'Content')) + @(Get-ChildItem -LiteralPath $dir -Directory -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName);
        $config=$null; $manifest=$null; foreach($sd in $searchDirs){ if(-not $config){$p=Join-Path $sd 'MicrosoftGame.config'; if(Test-Path -LiteralPath $p -PathType Leaf){$config=Get-Item -LiteralPath $p}}; if(-not $manifest){$p=Join-Path $sd 'AppxManifest.xml'; if(Test-Path -LiteralPath $p -PathType Leaf){$manifest=Get-Item -LiteralPath $p}} }
        $name=$_.Name; $configName=$null; $manifestName=$null; $exe=$null; $family=$null; $appId=$null; $logo=$null; $icon=$null; $productId=$null;
        if($config){ try { [xml]$x=Get-Content -LiteralPath $config.FullName -Raw; $dn=$x.SelectSingleNode('//*[local-name()="DisplayName"]'); if($dn -and $dn.InnerText -and $dn.InnerText -notmatch '^ms-resource:'){$configName=$dn.InnerText.Trim()}; $pid=$x.SelectSingleNode('//*[local-name()="ProductId" or local-name()="StoreId"]'); if($pid){$productId=$pid.InnerText.Trim()}; $ex=$x.SelectSingleNode('//*[local-name()="Executable"]'); if($ex){$v=$ex.GetAttribute('Name'); if($v){$exe=Join-Path $config.DirectoryName $v}} } catch {} }
        if($manifest){ try { [xml]$m=Get-Content -LiteralPath $manifest.FullName -Raw; $id=$m.SelectSingleNode('//*[local-name()="Identity"]'); if($id){$pkg=$packages | Where-Object { $_.Name -eq $id.GetAttribute('Name') } | Select-Object -First 1; if($pkg){$family=$pkg.PackageFamilyName}}; $a=$m.SelectSingleNode('//*[local-name()="Application"]'); if($a){$appId=$a.GetAttribute('Id'); $v=$a.GetAttribute('Executable'); if($v){$exe=Join-Path $manifest.DirectoryName $v}}; $ve=$m.SelectSingleNode('//*[local-name()="VisualElements"]'); if($ve){$dn=$ve.GetAttribute('DisplayName'); if($dn -and $dn -notmatch '^ms-resource:'){$manifestName=$dn}; $logo=$ve.GetAttribute('Square150x150Logo'); $icon=$logo; $wide=$ve.GetAttribute('Wide310x150Logo'); if($wide){$logo=$wide}; if($logo){$logo=Join-Path $manifest.DirectoryName $logo}; if($icon){$icon=Join-Path $manifest.DirectoryName $icon}} } catch {} }
        if($family -and $appId){$aumid="$family!$appId"; $start=$startApps | Where-Object { $_.AppID -ieq $aumid } | Select-Object -First 1; if($start -and $start.Name -and $start.Name -notmatch '^ms-resource:'){$name=$start.Name} elseif($manifestName){$name=$manifestName} elseif($configName){$name=$configName}} elseif($manifestName){$name=$manifestName} elseif($configName){$name=$configName}
        if(-not $exe){foreach($sd in $searchDirs){$candidate=Get-ChildItem -LiteralPath $sd -Filter '*.exe' -File -ErrorAction SilentlyContinue | Where-Object { $_.Name -notmatch 'crash(?:reporter|handler|pad|dump)|report|unins|setup|vcredist|redist|dxsetup' } | Select-Object -First 1; if($candidate){$exe=$candidate.FullName; break}}}
        $rows += [pscustomobject]@{name=$name; installDir=$dir; exe=$exe; family=$family; appId=$appId; productId=$productId; cover=$logo; icon=$icon}
      } catch {} }
    } catch {} }
    # Packaged GDK/Xbox games can be registered from WindowsApps rather than
    # appearing under an XboxGames folder. Query package metadata directly and
    # accept only packages that contain a MicrosoftGame.config game manifest.
    foreach($pkg in $packages) { try {
      $dir=$pkg.InstallLocation; if(-not $dir -or -not (Test-Path -LiteralPath $dir -PathType Container)){continue};
      $configPath=Join-Path $dir 'MicrosoftGame.config'; $manifestPath=Join-Path $dir 'AppxManifest.xml';
      if(-not (Test-Path -LiteralPath $configPath -PathType Leaf)){continue};
      $configName=$null; $productId=$null; $exe=$null; $name=$pkg.Name; $appId=$null; $logo=$null; $icon=$null; $family=$pkg.PackageFamilyName;
      try { [xml]$x=Get-Content -LiteralPath $configPath -Raw; $dn=$x.SelectSingleNode('//*[local-name()="DisplayName"]'); if($dn -and $dn.InnerText -and $dn.InnerText -notmatch '^ms-resource:'){$configName=$dn.InnerText.Trim()}; $pid=$x.SelectSingleNode('//*[local-name()="ProductId" or local-name()="StoreId"]'); if($pid){$productId=$pid.InnerText.Trim()}; $ex=$x.SelectSingleNode('//*[local-name()="Executable"]'); if($ex){$v=$ex.GetAttribute('Name'); if($v){$exe=Join-Path $dir $v}} } catch {};
      if(Test-Path -LiteralPath $manifestPath -PathType Leaf){ try { [xml]$m=Get-Content -LiteralPath $manifestPath -Raw; $a=$m.SelectSingleNode('//*[local-name()="Application"]'); if($a){$appId=$a.GetAttribute('Id'); $v=$a.GetAttribute('Executable'); if($v){$exe=Join-Path $dir $v}}; $ve=$m.SelectSingleNode('//*[local-name()="VisualElements"]'); if($ve){$logo=$ve.GetAttribute('Wide310x150Logo'); $icon=$ve.GetAttribute('Square150x150Logo'); if($logo){$logo=Join-Path $dir $logo}; if($icon){$icon=Join-Path $dir $icon}} } catch {} }
      if($family -and $appId){$aumid="$family!$appId"; $start=$startApps | Where-Object { $_.AppID -ieq $aumid } | Select-Object -First 1; if($start -and $start.Name -and $start.Name -notmatch '^ms-resource:'){$name=$start.Name} elseif($configName){$name=$configName}} elseif($configName){$name=$configName};
      if(-not $name -or $name -match '^ms-resource:'){continue};
      $duplicate=$false; if($productId){$duplicate=@($rows | Where-Object { $_.productId -eq $productId }).Count -gt 0};
      if(-not $duplicate){$rows += [pscustomobject]@{name=$name; installDir=$dir; exe=$exe; family=$family; appId=$appId; productId=$productId; cover=$logo; icon=$icon}}
    } catch {} }; ConvertTo-Json -InputObject @($rows) -Compress`;
  const out = await new Promise((resolve, reject) => execFile('powershell', ['-NoProfile', '-NonInteractive', '-Command', script],
    { windowsHide: true, maxBuffer: 32e6, timeout: 120000 }, (err, stdout) => err ? reject(err) : resolve(stdout)));
  const parsed = JSON.parse(out || '[]');
  const rows = Array.isArray(parsed) ? parsed : (parsed ? [parsed] : []);
  return rows.filter((x) => x.installDir && x.name).map((x) => {
    const cover = x.cover && fs.existsSync(x.cover) ? fileUrl(x.cover) : null;
    return {
      id: `xbox:${norm(x.installDir)}`, name: x.name, launcher: 'Xbox', installDir: x.installDir,
      exe: x.exe || null, launchAumid: x.family && x.appId ? `${x.family}!${x.appId}` : null,
      xboxPage: x.productId ? `ms-windows-store://pdp/?productid=${encodeURIComponent(x.productId)}` : 'xbox://',
      cover, iconFile: x.icon && fs.existsSync(x.icon) ? x.icon : null, artSource: cover ? 'xbox:logo' : null,
    };
  });
}

// Official art shipped inside a game's own folder (cover/poster/boxart/...).
// Top level only: recursing would pick up screenshots and fan art.
const FOLDER_ART_NAMES = ['cover', 'poster', 'boxart', 'artwork', 'art', 'header', 'logo', 'capsule', 'keyart'];
async function findFolderArt(dir) {
  let ents;
  try { ents = await fsp.readdir(dir, { withFileTypes: true }); } catch { return null; }
  const files = ents.filter((e) => e.isFile() && /\.(jpg|jpeg|png|webp)$/i.test(e.name)).map((e) => e.name);
  const flat = (s) => s.replace(/\.[^.]+$/, '').toLowerCase().replace(/[._\s-]+/g, '');
  for (const want of FOLDER_ART_NAMES) {
    const hit = files.find((f) => flat(f) === want);
    if (hit) return path.join(dir, hit);
  }
  for (const want of FOLDER_ART_NAMES) {
    const hit = files.find((f) => flat(f).startsWith(want));
    if (hit) return path.join(dir, hit);
  }
  return null;
}

// The Wii U icon inside a Cemu dump / installed title, decoded to a PNG.
async function cemuIconTex(ctx, game) {
  const tga = path.join(game.installDir, 'meta', 'iconTex.tga');
  try {
    const st = await fsp.stat(tga);
    const raw = await fsp.readFile(tga);
    const img = decodeTga(raw);
    if (!img) return null;
    const out = path.join(ctx.iconDir, `tga-${hash(`${norm(tga)}|${st.size}|${st.mtimeMs}`)}.png`);
    if (await exists(out)) return fileUrl(out);
    await fsp.mkdir(ctx.iconDir, { recursive: true });
    await fsp.writeFile(out, encodePng(img.width, img.height, img.rgba));
    return fileUrl(out);
  } catch { return null; }
}

// Shortcut icon targets, read in a single PowerShell pass. A .lnk often points
// at a high-quality .ico (GOG shortcuts point at goggame-*.ico) that Electron
// alone cannot see, since readShortcutLink exposes no icon field.
async function shortcutIconMap(files) {
  const map = new Map();
  if (process.platform !== 'win32' || !files.length) return map;
  const esc = (s) => s.replace(/'/g, "''");
  const list = files.map((f) => `'${esc(f)}'`).join(',');
  const script = `$sh = New-Object -ComObject WScript.Shell; foreach ($p in @(${list})) { try { $loc = $sh.CreateShortcut($p).IconLocation; if ($loc) { $loc = $loc.Split(',')[0]; $loc = [Environment]::ExpandEnvironmentVariables($loc); if ($loc -and (Test-Path $loc)) { Write-Output ($p + '|' + $loc) } } } catch {} }`;
  const out = await new Promise((resolve) =>
    execFile('powershell', ['-NoProfile', '-NonInteractive', '-Command', script], { windowsHide: true, maxBuffer: 16e6 },
      (err, stdout) => resolve(err ? '' : stdout)));
  for (const line of out.split(/\r?\n/)) {
    const i = line.indexOf('|');
    if (i > 0) map.set(line.slice(0, i), line.slice(i + 1));
  }
  return map;
}

// SteamGridDB community art (optional, needs a free API key in Settings).
// Results are cached per game id, and downloaded grids are saved to the icon
// cache, so repeat scans make no API calls at all.
async function sgdbFetchJson(url, key) {
  try {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${key}`, Accept: 'application/json' }, ...fetchTimeout() });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}
// Returns the saved file path on success, null when the download failed
// (network error, undecodable image, non-404 HTTP status), and false when
// the server answered 404: the URL is definitively dead, not transiently
// unreachable. Callers only test truthiness, so false behaves exactly like
// null for them; cacheRemoteCover distinguishes it to tombstone the URL.
async function downloadToCache(ctx, url) {
  // The scanner can run without node-service configuring the log dir (its
  // own callers always pass an iconDir under the profile dir); fall back to
  // that so scan downloads are still logged.
  try { if (ctx && ctx.iconDir) ensureDiagnosticsDir(path.dirname(ctx.iconDir)); } catch {}
  const logUrl = stripLogUrl(url);
  try {
    const res = await fetch(url, fetchTimeout());
    if (!res.ok) {
      diagnosticsLog('WARN', 'download', `download failed url=${logUrl} status=${res.status}`);
      return res.status === 404 ? false : null;
    }
    const raw = Buffer.from(await res.arrayBuffer());
    // Normalize before saving: an ICO/BMP is stored as PNG so the tile can
    // render it, and the write is atomic (temp file + rename) so a tile
    // image fetch can never observe a half-written file. An undecodable
    // ICO/BMP returns null instead of storing a file the tile cannot show.
    const normalized = normalizeImageBuffer(raw);
    if (!normalized) {
      diagnosticsLog('WARN', 'download', `download failed url=${logUrl} reason=undecodable-${detectImageFormat(raw) || 'unknown'} inBytes=${raw.length}`);
      return null;
    }
    const ext = normalized.ext || ((url.split('.').pop() || 'jpg').split('?')[0].toLowerCase().replace(/[^a-z0-9]/g, '')) || 'jpg';
    const file = path.join(ctx.iconDir, `dl-${hash(url)}.${ext}`);
    await fsp.mkdir(ctx.iconDir, { recursive: true });
    await writeFileAtomic(file, normalized.buffer);
    diagnosticsLog('INFO', 'download', `download ok url=${logUrl} inFormat=${detectImageFormat(raw) || 'unknown'} outFormat=${ext} inBytes=${raw.length} outBytes=${normalized.buffer.length} file=${path.basename(file)}`);
    return file;
  } catch (error) {
    diagnosticsLog('WARN', 'download', `download failed url=${logUrl} error=${sanitizeLogMessage(error?.message || error)}`);
    return null;
  }
}
async function sgdbGrid(ctx, sgdb, game) {
  if (!sgdb.key) return null;
  const cached = sgdb.cache[game.id];
  if (cached && cached.file && (await exists(cached.file))) return fileUrl(cached.file);
  // No early return on a cached icon: a game that previously fetched only an
  // SGDB icon still wants a grid cover when one exists. The old
  // `return null` here froze such games coverless whenever their fingerprint
  // changed and they were re-offered to the art chain.
  const gameId = await sgdbGameId(sgdb, game);
  if (!gameId) return null;
  for (const dimensions of ['600x900', '342x482', '460x215']) {
    const grids = await sgdbFetchJson(`https://www.steamgriddb.com/api/v2/grids/game/${gameId}?limit=1&dimensions=${dimensions}`, sgdb.key);
    const url = grids?.data?.[0]?.url;
    if (!url) continue;
    const file = await downloadToCache(ctx, url);
    if (file) { sgdb.cache[game.id] = { ...(sgdb.cache[game.id] || {}), url, file }; sgdb.dirty = true; return fileUrl(file); }
  }
  return null;
}
async function sgdbGameId(sgdb, game) {
  if (sgdb.ids?.[game.id]) return sgdb.ids[game.id];
  if (!sgdb.key) return null;
  const search = await sgdbFetchJson(`https://www.steamgriddb.com/api/v2/search/autocomplete/${encodeURIComponent(game.name)}`, sgdb.key);
  const results = search?.data || [];
  const exact = results.filter((r) => String(r.name || '').trim().toLowerCase() === game.name.trim().toLowerCase());
  const pick = exact.length === 1 ? exact[0] : (!exact.length && results.length === 1 ? results[0] : null);
  if (!pick) return null;
  if (!sgdb.ids) sgdb.ids = {};
  sgdb.ids[game.id] = pick.id;
  return pick.id;
}
async function sgdbIcon(ctx, sgdb, game) {
  if (!sgdb.key) return null;
  const cached = sgdb.cache[game.id];
  if (cached?.iconFile && (await exists(cached.iconFile))) {
    // A cached icon saved before normalization (a raw .ico) is converted
    // in place the first time it is served again, and the cache entry is
    // repointed so later scans serve the PNG directly.
    const normalized = normalizeIconFile(cached.iconFile);
    if (normalized !== cached.iconFile) { sgdb.cache[game.id] = { ...cached, iconFile: normalized }; sgdb.dirty = true; diagnosticsLog('INFO', 'sgdb', `sgdb icon-cache-repointed game=${game.id} old=${path.basename(cached.iconFile)} new=${path.basename(normalized)}`); }
    return fileUrl(normalized);
  }
  const gameId = await sgdbGameId(sgdb, game);
  if (!gameId) return null;
  const icons = await sgdbFetchJson(`https://www.steamgriddb.com/api/v2/icons/game/${gameId}?limit=1`, sgdb.key);
  const iconUrl = icons?.data?.[0]?.url;
  if (!iconUrl) return null;
  const file = await downloadToCache(ctx, iconUrl);
  if (file) { sgdb.cache[game.id] = { ...(sgdb.cache[game.id] || {}), iconUrl, iconFile: file }; sgdb.dirty = true; diagnosticsLog('INFO', 'sgdb', `sgdb icon-saved game=${game.id} file=${path.basename(file)}`); return fileUrl(file); }
  diagnosticsLog('WARN', 'sgdb', `sgdb icon-download-failed game=${game.id} url=${stripLogUrl(iconUrl)}`);
  return null;
}

async function searchArtworkCandidates(game, key) {
  if (!String(key || '').trim()) throw Error('SteamGridDB API key missing. Add your personal API key in Settings to search for game artwork.');
  const search = await sgdbFetchJson(`https://www.steamgriddb.com/api/v2/search/autocomplete/${encodeURIComponent(game.name)}`, String(key).trim());
  const matches = Array.isArray(search?.data) ? search.data.filter((item) => Number.isInteger(Number(item.id)) && typeof item.name === 'string') : [];
  if (!matches.length) throw Error('No matching SteamGridDB game was found.');
  const target = game.name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const ranked = matches.map((item) => {
    const candidate = item.name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const score = candidate === target ? 100 : candidate.startsWith(target) || target.startsWith(candidate) ? 65 : 25;
    return { item, score };
  }).sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name)).slice(0, 5);
  // sgdbFetchJson returns null (never throws) when an endpoint fails, so a
  // failed icons fetch must be reported, not silently served as covers-only.
  let iconsFailed = false;
  const results = await Promise.all(ranked.map(async ({ item }) => {
    // Fetch covers and icons in parallel: the sequential awaits doubled the
    // finder latency (two round trips per game instead of one). sgdbFetchJson
    // never throws (null on failure), so Promise.all is safe here.
    const [grids, icons] = await Promise.all([
      sgdbFetchJson(`https://www.steamgriddb.com/api/v2/grids/game/${item.id}?limit=8&dimensions=600x900`, String(key).trim()),
      sgdbFetchJson(`https://www.steamgriddb.com/api/v2/icons/game/${item.id}?limit=8`, String(key).trim()),
    ]);
    // null here means the request failed (a game with no icons returns
    // { data: [] }, not null); the dialog surfaces this instead of hiding it.
    if (icons === null) iconsFailed = true;
    const covers = (Array.isArray(grids?.data) ? grids.data : []).filter((grid) => {
      try { const url = new URL(grid.url); return url.protocol === 'https:' && (url.hostname === 'steamgriddb.com' || url.hostname.endsWith('.steamgriddb.com')); } catch { return false; }
    }).map((grid) => ({ title: item.name, url: grid.url, score: Number(grid.score) || 0, kind: 'cover' }));
    const iconOptions = (Array.isArray(icons?.data) ? icons.data : []).filter((icon) => {
      try { const url = new URL(icon.url); return url.protocol === 'https:' && (url.hostname === 'steamgriddb.com' || url.hostname.endsWith('.steamgriddb.com')); } catch { return false; }
    }).map((icon) => ({ title: item.name, url: icon.url, score: Number(icon.score) || 0, kind: 'icon', thumb: typeof icon.thumb === 'string' && icon.thumb ? icon.thumb : null }));
    return [...covers, ...iconOptions];
  }));
  const unique = new Map();
  for (const result of results.flat()) if (!unique.has(result.url)) unique.set(result.url, result);
  const sorted = [...unique.values()].sort((a, b) => b.score - a.score);
  const options = sorted.slice(0, 16);
  // Covers outnumber icons up to 5:1 per game and usually outvote them, so a
  // score-sorted top 16 can contain no icon at all even when icons exist.
  // Guarantee the best icon a slot: with no visible icon result the user can
  // never pick one.
  if (!options.some((r) => r.kind === 'icon')) {
    const bestIcon = sorted.find((r) => r.kind === 'icon');
    if (bestIcon) options[options.length - 1] = bestIcon;
  }
  if (!options.length) throw Error('SteamGridDB found the game, but no portrait covers or icons were available.');
  diagnosticsLog('INFO', 'sgdb', `sgdb search game=${game.name} results=${options.length} iconsFound=${options.filter((r) => r.kind === 'icon').length} iconsFailed=${iconsFailed}`);
  return { results: options, iconsFailed, iconsFound: options.filter((r) => r.kind === 'icon').length };
}

async function testSgdbKey(key) {
  if (!key || !String(key).trim()) return { ok: false, message: 'Enter a key first.' };
  try {
    const res = await fetch('https://www.steamgriddb.com/api/v2/search/autocomplete/Portal', {
      headers: { Authorization: `Bearer ${String(key).trim()}`, Accept: 'application/json' }, ...fetchTimeout(),
    });
    return res.ok ? { ok: true, message: 'Key works.' } : { ok: false, message: `Key rejected (HTTP ${res.status}).` };
  } catch { return { ok: false, message: 'Could not reach SteamGridDB.' }; }
}

// GOG art from GOG's own free APIs (no key). The registry id is the GOG
// product id, so this needs no name search in the common case:
// - gamesdb cover: the portrait box art
// - product API: the 630px store image, then the square icon
// - catalog search by name: fallback for non-numeric ids
async function gogArt(ctx, cache, game) {
  const cached = cache[game.id];
  if (cached) {
    if (cached.cover && (await exists(cached.cover))) return { cover: fileUrl(cached.cover) };
    if (cached.icon && (await exists(cached.icon))) return { icon: fileUrl(cached.icon) };
    if (cached.none) return {};
  }
  let coverFile = null;
  let iconFile = null;
  const save = async (url, kind) => {
    if (typeof url !== 'string' || !/^https?:/.test(url)) return null;
    const file = await downloadToCache(ctx, url);
    if (!file) return null;
    if (kind === 'cover') coverFile = file;
    else iconFile = file;
    return file;
  };
  const numId = /^gog:(\d+)$/.exec(game.id)?.[1];
  if (numId) {
    try {
      const res = await fetch(`https://gamesdb.gog.com/platforms/gog/external_releases/${numId}`, fetchTimeout());
      if (res.ok) {
        const j = await res.json();
        await save(gogGamesDbCover(j), 'cover');
      }
    } catch {}
    if (!coverFile) {
      try {
        const res = await fetch(`https://api.gog.com/v1/games/${numId}?locale=en-US`, fetchTimeout());
        if (res.ok) {
          const j = await res.json();
          const img = j._embedded?.product?._links?.image?.href;
          if (typeof img === 'string' && img.includes('{formatter}')) await save(img.replace('{formatter}', 'product_630'), 'cover');
          if (!coverFile) await save(j._links?.icon?.href, 'icon');
        }
      } catch {}
    }
  }
  if (!coverFile && !iconFile) {
    try {
      const res = await fetch(`https://embed.gog.com/games/ajax/filtered?mediaType=game&search=${encodeURIComponent(game.name)}`, fetchTimeout());
      if (res.ok) {
        const j = await res.json();
        const products = j.products || [];
        const exact = products.filter((p) => String(p.title || '').trim().toLowerCase() === game.name.trim().toLowerCase());
        const pick = exact.length === 1 ? exact[0] : (!exact.length && products.length === 1 ? products[0] : null);
        let img = pick?.image || pick?.cover;
        if (typeof img === 'string') {
          if (img.startsWith('//')) img = 'https:' + img;
          await save(img, 'cover');
        }
      }
    } catch {}
  }
  if (coverFile) cache[game.id] = { cover: coverFile };
  else if (iconFile) cache[game.id] = { icon: iconFile };
  else cache[game.id] = { none: true };
  return coverFile ? { cover: fileUrl(coverFile) } : iconFile ? { icon: fileUrl(iconFile) } : {};
}
function gogGamesDbCover(data) {
  const format = data?.vertical_cover?.url_format || data?.vertical_cover?.url || data?.cover?.url_format || data?.cover?.url;
  return typeof format === 'string' ? format.replace('{formatter}', 'product_630').replace('{ext}', 'jpg') : null;
}

// Icon targets of every Start Menu / Desktop shortcut, keyed by the exe they
// launch. GOG installs a Start Menu shortcut per game pointing at its .ico,
// which is far better than the game's exe icon, and this finds it even when
// the .ico file itself is not sitting in the game folder.
async function shortcutTargetIconMap() {
  const map = new Map();
  if (process.platform !== 'win32') return map;
  const roots = [
    path.join(process.env.APPDATA || '', 'Microsoft', 'Windows', 'Start Menu', 'Programs'),
    path.join(process.env.ProgramData || 'C:\\ProgramData', 'Microsoft', 'Windows', 'Start Menu', 'Programs'),
    path.join(process.env.PUBLIC || 'C:\\Users\\Public', 'Desktop'),
  ];
  const files = [];
  for (const r of roots) files.push(...(await lnkFiles(r, 4)));
  if (!files.length) return map;
  const esc = (s) => s.replace(/'/g, "''");
  const list = files.map((f) => `'${esc(f)}'`).join(',');
  const script = `$sh = New-Object -ComObject WScript.Shell; foreach ($p in @(${list})) { try { $s = $sh.CreateShortcut($p); $t = $s.TargetPath; $loc = $s.IconLocation; if ($t -and $loc) { $loc = $loc.Split(',')[0]; $loc = [Environment]::ExpandEnvironmentVariables($loc); $t = [Environment]::ExpandEnvironmentVariables($t); if ($loc -and (Test-Path $loc)) { Write-Output ($t + '|' + $loc) } } } catch {} }`;
  const out = await new Promise((resolve) =>
    execFile('powershell', ['-NoProfile', '-NonInteractive', '-Command', script], { windowsHide: true, maxBuffer: 16e6 },
      (err, stdout) => resolve(err ? '' : stdout)));
  for (const line of out.split(/\r?\n/)) {
    const i = line.indexOf('|');
    if (i > 0) map.set(norm(line.slice(0, i)), line.slice(i + 1));
  }
  return map;
}

// ---- orchestration ----
function sourceFingerprint(game, includeArt = true) {
  const sourceValue = (baseKey, key) => Object.prototype.hasOwnProperty.call(game, baseKey) ? game[baseKey] : game[key];
  const fileStamp = (file) => {
    if (!file) return null;
    try {
      const stat = fs.statSync(file);
      return [stat.size, stat.mtimeMs];
    } catch { return null; }
  };
  const fileCover = (value) => {
    if (!value || !value.startsWith('file:')) return null;
    try { return fileURLToPath(value); } catch { return null; }
  };
  const signature = {
    launcher: game.launcher, name: sourceValue('baseName', 'name'), installDir: game.installDir, exe: game.exe,
    launchUri: game.launchUri, launchAumid: game.launchAumid, launchArgs: game.launchArgs,
    shortcut: game.shortcut, iconFile: game.iconFile, shortcutIcon: game.shortcutIcon,
    coverAlt: game.coverAlt, xboxPage: game.xboxPage,
    fileStamps: [game.installDir, game.exe, game.shortcut, game.iconFile].map(fileStamp),
  };
  if (includeArt) {
    signature.cover = sourceValue('baseCover', 'cover');
    signature.icon = sourceValue('baseIcon', 'icon');
    signature.fileStamps.push(fileStamp(fileCover(sourceValue('baseCover', 'cover'))), fileStamp(fileCover(game.coverAlt)), fileStamp(fileCover(sourceValue('baseIcon', 'icon'))));
  }
  return JSON.stringify(signature);
}

function reuseCachedArtwork(game, cached) {
  const fingerprint = sourceFingerprint(game);
  game.scanFingerprint = fingerprint;
  // Pre-fingerprint caches may contain icons written through the old
  // colliding cache key, so refresh their artwork once during migration.
  if (!cached || !cached.scanFingerprint || cached.scanFingerprint !== fingerprint) return false;
  const cachedArt = (baseKey, key) => Object.prototype.hasOwnProperty.call(cached, baseKey) ? cached[baseKey] : cached[key];
  for (const artwork of [cachedArt('baseCover', 'cover'), cachedArt('baseIcon', 'icon')]) {
    if (artwork && artwork.startsWith('file:')) {
      try { if (!fs.existsSync(fileURLToPath(artwork))) return false; } catch { return false; }
    }
  }
  // Older caches did not record whether art extraction had been attempted.
  // Give empty legacy entries one full art pass so the improved Windows icon
  // extractor can repair them; later scans can trust the saved fingerprint.
  if (!cached.scanFingerprint && !cached.cover && !cached.icon) return false;
  game.baseName = Object.prototype.hasOwnProperty.call(cached, 'baseName') ? cached.baseName : game.name;
  game.baseCover = Object.prototype.hasOwnProperty.call(cached, 'baseCover') ? cached.baseCover : (cached.cover || null);
  game.baseIcon = Object.prototype.hasOwnProperty.call(cached, 'baseIcon') ? cached.baseIcon : (cached.icon || null);
  game.cover = cached.cover || null;
  game.coverAlt = cached.coverAlt || null;
  game.icon = cached.icon || null;
  game.artSource = cached.artSource || null;
  game.artTried = cached.artTried || [];
  // Only trust the cache when it actually holds art. A game first scanned
  // with no cover and no icon (no SGDB key yet, or no SGDB match) otherwise
  // matches its own fingerprint on every later scan and is never re-offered
  // to resolveArt, so a key entered later never fetches its icon. Art-less
  // games stay eligible for resolveArt; games with art keep the cheap path.
  // (coverAlt alone does not count: the tile still renders a placeholder.)
  game.artCacheHit = !!(game.cover || game.icon);
  return true;
}

function dedupe(all) {
  const list = [...new Map(all.filter((game) => game?.id).map((game) => [game.id, game])).values()];
  const launcherDirs = list.filter((game) => game.launcher !== 'Shortcut').map((game) => game.installDir).filter(Boolean);
  const withoutNestedShortcuts = list.filter((game) => game.launcher !== 'Shortcut' || !game.installDir || !launcherDirs.some((dir) => inside(game.installDir, dir)));
  return mergeGameHubEntries(withoutNestedShortcuts);
}

// Icon cache: icons are written once to <userData>/icons as PNG files and
// referenced by file URL, instead of base64 data URLs held in memory and in
// library.json. An icon is only re-extracted when its source file changes
// (size + modified time), which keeps rescans cheap and RAM use flat.
async function cachedIcon(ctx, file) {
  try {
    const st = await fsp.stat(file);
    const out = path.join(ctx.iconDir, `${hash(`${norm(file)}|${st.size}|${st.mtimeMs}`)}.png`);
    if (await exists(out)) return fileUrl(out);
    const img = await ctx.app.getFileIcon(file, { size: 'large' });
    if (!img || img.isEmpty()) return null;
    await fsp.mkdir(ctx.iconDir, { recursive: true });
    await fsp.writeFile(out, img.toPNG());
    return fileUrl(out);
  } catch { return null; }
}

// Exe icons for many games in ONE PowerShell pass, instead of one process
// per game. Uses .NET's ExtractAssociatedIcon, which reads an exe's embedded
// icon without launching anything. Returns a local file path per input exe
// (null where extraction failed); results are cached by exe size + mtime.
async function extractExeIconsBatch(ctx, exes) {
  const outs = exes.map(() => null);
  if (!IS_WIN) {
    // On Linux the shared node service resolves .desktop icons and generates
    // a tile for binaries without embedded icon resources.
    await mapLimit(exes, 16, async (exe, i) => {
      const icon = await cachedIcon(ctx, exe);
      if (icon) { try { outs[i] = fileURLToPath(icon); } catch {} }
    });
    return outs;
  }
  if (!exes.length) return outs;
  const jobs = [];
  await mapLimit(exes, 16, async (exe, i) => {
    try {
      const st = await fsp.stat(exe);
      const out = path.join(ctx.iconDir, `exe-${hash(`${norm(exe)}|${st.size}|${st.mtimeMs}`)}.png`);
      if (await exists(out)) outs[i] = out;
      else jobs.push({ i, exe, out });
    } catch {}
  });
  if (!jobs.length) return outs;
  await fsp.mkdir(ctx.iconDir, { recursive: true });
  const esc = (s) => s.replace(/'/g, "''");
  const pairs = jobs.map((j) => `'${esc(j.exe)}|${esc(j.out)}'`).join(',');
  const script = `Add-Type -AssemblyName System.Drawing; foreach ($p in @(${pairs})) { $t = $p.Split('|'); try { $icon = [System.Drawing.Icon]::ExtractAssociatedIcon($t[0]); $bmp = $icon.ToBitmap(); $bmp.Save($t[1], [System.Drawing.Imaging.ImageFormat]::Png); $icon.Dispose(); $bmp.Dispose() } catch {} }`;
  await new Promise((resolve) =>
    execFile('powershell', ['-NoProfile', '-NonInteractive', '-Command', script], { windowsHide: true, maxBuffer: 16e6 }, () => resolve()));
  await mapLimit(jobs, 16, async (j) => {
    if (await exists(j.out)) outs[j.i] = j.out;
    else {
      const fallback = await cachedIcon(ctx, j.exe);
      if (fallback) { try { outs[j.i] = fileURLToPath(fallback); } catch {} }
    }
  });
  return outs;
}

// Thumbnails: the renderer shows covers at ~150px wide, so decoding a
// 600x900 original per card wastes most of the grid's RAM. Covers are
// shrunk to 320px wide (JPEG, no transparency needed) and icons to 128px
// (PNG, transparency kept); smaller sources pass through untouched. Uses
// Electron's built-in image pipeline, so no new dependency; outside
// Electron (tests) it simply returns the original file.
let _nativeImage = null;
let _nativeImageTried = false;
function getNativeImage() {
  if (_nativeImageTried) return _nativeImage;
  _nativeImageTried = true;
  try {
    const e = require('electron');
    _nativeImage = e && e.nativeImage ? e.nativeImage : null;
  } catch { _nativeImage = null; }
  return _nativeImage;
}
async function thumbnailFor(ctx, file, kind) {
  const ni = getNativeImage();
  if (!ni) {
    // Tauri's lightweight Node bridge uses Sharp for the same bounded image
    // sizing that Electron's nativeImage path provides.
    try {
      const sharp = require('sharp');
      if (!(await exists(file))) return fileUrl(file);
      const st = await fsp.stat(file);
      const target = thumbnailTarget(kind);
      const meta = await sharp(file).metadata();
      if ((meta.width || 0) <= target) return fileUrl(file);
      const ext = kind === 'cover' ? 'jpg' : 'png';
      const out = path.join(ctx.iconDir, `thumb-${hash(`${norm(file)}|${st.size}|${st.mtimeMs}|${kind}`)}.${ext}`);
      if (await exists(out)) return fileUrl(out);
      await fsp.mkdir(ctx.iconDir, { recursive: true });
      let image = sharp(file).resize({ width: target });
      image = kind === 'cover' ? image.jpeg({ quality: 80 }) : image.png();
      await image.toFile(out);
      return fileUrl(out);
    } catch { return fileUrl(file); }
  }
  try {
    if (!(await exists(file))) return fileUrl(file);
    const st = await fsp.stat(file);
    const img = ni.createFromPath(file);
    if (!img || img.isEmpty()) return fileUrl(file);
    const target = thumbnailTarget(kind);
    if (img.getSize().width <= target) return fileUrl(file);
    const out = path.join(ctx.iconDir, `thumb-${hash(`${norm(file)}|${st.size}|${st.mtimeMs}|${kind}`)}.${kind === 'cover' ? 'jpg' : 'png'}`);
    if (await exists(out)) return fileUrl(out);
    const small = img.resize({ width: target });
    await fsp.mkdir(ctx.iconDir, { recursive: true });
    await fsp.writeFile(out, kind === 'cover' ? small.toJPEG(80) : small.toPNG());
    return fileUrl(out);
  } catch { return fileUrl(file); }
}
function thumbnailTarget(kind) { return kind === 'cover' ? 320 : 128; }
function artTileFallbackKind(game) {
  return game.cover ? 'cover' : game.coverAlt ? 'coverAlt' : game.icon ? 'icon' : 'placeholder';
}

// Remote covers (Steam CDN) are downloaded once, thumbnailed, and mapped in
// covers.json, so rescans reuse the local thumbnail instead of re-downloading.
// A URL that 404'd is recorded as a null entry (a tombstone) instead of
// being left absent: the CDN re-derives the same URL on every scan, so
// without the tombstone the dead URL would be re-fetched and re-logged on
// every session. Only a 404 tombstones — any other failure stays
// unrecorded, so a transient network error is retried on the next scan.
// A manual refreshArt clears the tombstone for its game (see refreshArt),
// so a user can still re-check a URL that may have come back.
async function cacheRemoteCover(ctx, covers, url) {
  const hit = covers.cache[url];
  if (hit && (await exists(hit))) return fileUrl(hit);
  if (hit === null) return null; // Known 404: never re-fetch, never re-log.
  const file = await downloadToCache(ctx, url);
  if (file === false) { covers.cache[url] = null; covers.dirty = true; return null; }
  if (!file) return null;
  const thumb = await thumbnailFor(ctx, file, 'cover');
  const thumbFile = thumb.startsWith('file:') ? fileURLToPath(thumb) : null;
  if (!thumbFile) return null;
  covers.cache[url] = thumbFile;
  covers.dirty = true;
  return thumb;
}

// One ordered art chain, shared by full scans and single-game refreshes.
// Each step only fills art that is still missing, and records where it came
// from in g.artSource so a wrong tile can be traced to its source:
// 1. Steam art already set during the Steam scan (local cache, else CDN)
// 2. an official art file in the game's own folder (cover/poster/boxart...)
// 3. GOG's own APIs for GOG games (box art, store image, icon; no key)
// 4. SteamGridDB community grid (needs a free key in Settings)
// 5. the Wii U icon (meta/iconTex.tga) for Cemu games
// 6. the game's own icon file (GOG's .ico, shortcut icon target)
// 7. the game's exe icon, disk-cached (one batched extraction for all games)
async function resolveArt(full, games, caches, onProgress) {
  const { sgdb, gogCache, covers } = caches;
  // Steam's CDN portrait is the first source; confirm/download it before the
  // rest of the chain so a 404 can fall through to local art and SGDB. A
  // small worker pool keeps large libraries from downloading each cover in
  // series while avoiding an unbounded burst of requests.
  await mapLimit(games.filter((game) => game.cover && game.cover.startsWith('http')), 4, async (g) => {
    g.artTried = g.artTried || [];
    if (g.artSource === 'steam-cdn' && !g.artTried.includes('steam CDN portrait')) g.artTried.push('steam CDN portrait');
    const original = g.cover;
    const thumb = await cacheRemoteCover(full, covers, original);
    if (thumb) { g.cover = thumb; if (g.artSource === 'steam-cdn') g.artSource = 'steam-cache'; }
    else {
      g.cover = null;
      // The portrait URL 404'd. The mid-scan progress handler may already
      // have stamped this same URL into g.baseCover, and node-service's
      // customize() restores cover from baseCover on every hydrate — so
      // clearing cover alone would resurrect the dead link at save time
      // and the tile would keep rendering it. Clear the stored base cover
      // too (only when it is this dead URL); the fallback chain below then
      // fills cover from folder art, SGDB, or an exe icon, or leaves the
      // tile on its icon/placeholder fallback.
      if (g.baseCover === original) { g.baseCover = null; if (g.baseArtSource === 'steam-cdn') g.baseArtSource = null; }
      if (g.coverAlt && g.coverAlt.startsWith('http')) {
        const alt = await cacheRemoteCover(full, covers, g.coverAlt);
        if (alt) { g.cover = alt; g.coverAlt = null; if (g.artSource === 'steam-cdn') g.artSource = 'steam-cache'; }
        else g.coverAlt = null;
      }
    }
  });
  const needArt = games.filter((g) => !g.cover);
  let targetMapPromise = null;
  const getTargetMap = () => targetMapPromise ||= shortcutTargetIconMap();
  const exeJobs = [];
  let completedArt = 0;
  await mapLimit(needArt, 4, async (g) => {
    g.artTried = g.artTried || [];
    const tried = (s) => { if (!g.artTried.includes(s)) g.artTried.push(s); };
    const folderArt = await findFolderArt(g.installDir);
    tried('folder');
    if (folderArt) { g.cover = fileUrl(folderArt); g.artSource = 'folder'; }
    if (!g.cover && g.launcher === 'GOG') {
      tried('gog');
      const a = await gogArt(full, gogCache, g);
      if (a.cover) { g.cover = a.cover; g.artSource = 'gog'; }
      else if (a.icon) { g.icon = a.icon; g.artSource = 'icon:gog'; }
    }
    if (!g.cover) {
      tried('SteamGridDB grids 600x900, 342x482, 460x215');
      const art = await sgdbGrid(full, sgdb, g);
      if (typeof art === 'string') { g.cover = art; g.artSource = 'sgdb'; }
    }
    if (!g.cover && !g.icon && g.launcher === 'Cemu') {
      tried('cemu meta/iconTex.tga');
      const tex = await cemuIconTex(full, g);
      if (tex) { g.icon = tex; g.artSource = 'icon:cemu'; }
    }
    if (!g.cover && !g.icon) {
      tried('game/shortcut/executable icon');
      const targetMap = await getTargetMap();
      const src = g.iconFile || g.shortcutIcon || (g.exe ? targetMap.get(norm(g.exe)) : null);
      if (src) {
        if (/\.exe$/i.test(src)) exeJobs.push({ game: g, exe: src });
        else {
          const ic = await cachedIcon(full, src);
          if (ic) { g.icon = ic; g.artSource = g.iconFile ? 'icon:folder-ico' : 'icon:shortcut'; }
        }
      } else if (g.exe) {
        exeJobs.push({ game: g, exe: g.exe });
      }
    }
    completedArt++;
    if (onProgress && (completedArt % 4 === 0 || completedArt === needArt.length)) onProgress(completedArt, needArt.length);
  });
  for (const g of games) if (!g.cover) g.artTried = g.artTried || ['folder', 'launcher art', 'SteamGridDB', 'icons'];
  if (exeJobs.length) {
    const outs = await extractExeIconsBatch(full, exeJobs.map((j) => j.exe));
    for (let i = 0; i < exeJobs.length; i++) {
      if (outs[i]) { exeJobs[i].game.icon = fileUrl(outs[i]); exeJobs[i].game.artSource = 'icon:exe'; }
    }
  }
  await mapLimit(games.filter((game) => !game.cover && !game.icon), 4, async (g) => {
    if (!g.artTried.includes('SteamGridDB icon')) g.artTried.push('SteamGridDB icon');
    const icon = await sgdbIcon(full, sgdb, g);
    if (icon) { g.icon = icon; g.artSource = 'icon:sgdb'; }
  });
  // Games whose only art is a remote URL still get an exe icon, so a dead
  // CDN link leaves a tile instead of an empty box.
  const needIcon = games.filter((g) => g.cover && g.cover.startsWith('http') && !g.icon);
  await mapLimit(needIcon, 6, async (g) => {
    const src = g.iconFile || g.shortcutIcon || g.exe;
    if (src) {
      const ic = await cachedIcon(full, src);
      if (ic) { g.icon = ic; if (!g.artSource) g.artSource = 'icon:exe'; }
    }
  });
  // Covers become small local thumbnails: the renderer never decodes a
  // 600x900 original, which is the biggest single RAM cost in the grid.
  await mapLimit(games, 6, async (g) => {
    if (!g.cover) return;
    if (g.cover.startsWith('http')) {
      const thumb = await cacheRemoteCover(full, covers, g.cover);
      if (thumb) g.cover = thumb;
    } else if (g.cover.startsWith('file:')) {
      try { g.cover = await thumbnailFor(full, fileURLToPath(g.cover), 'cover'); } catch { /* keep the original URL; a bad file: URL must not kill the scan */ }
    }
    if (g.icon && g.icon.startsWith('file:')) {
      try { g.icon = await thumbnailFor(full, fileURLToPath(g.icon), 'icon'); } catch { /* keep the original URL */ }
    }
  });
}

// Drops programs that are not games, and entries pointing at files that no
// longer exist. Emulator games are exempt from the exe check: their exe is
// the shared emulator, and a missing emulator just means "can't launch yet".
async function filterValid(games) {
  const valid = await mapLimit(games, 24, async (g) => {
    if (isNonGame(g)) return false;
    if (g.launcher === 'Cemu') {
      return !!g.installDir && await exists(g.installDir);
    }
    if (g.launcher === 'Dolphin') {
      const img = g.launchArgs?.at(-1);
      return !!img && await exists(img);
    }
    if (g.installDir && !(await exists(g.installDir))) return false;
    if (g.exe && !(await exists(g.exe)) && !g.launchUri && !g.launchAumid) return false;
    return true;
  });
  return games.filter((game, index) => valid[index]);
}

// Re-runs the art chain for one game, forcing the online sources to refetch
// (their per-game cache entries are cleared first). The exe-icon cache is
// already keyed by exe size + mtime, so a changed exe re-extracts on its own.
async function refreshArt(ctx, game) {
  const iconDir = ctx.iconDir || path.join(ctx.userData || '.', 'icons');
  const full = { ...ctx, iconDir };
  const sgdbFile = path.join(ctx.userData || '.', 'sgdb.json');
  const sgdb = { key: (ctx.settings && ctx.settings.sgdbKey) || '', cache: {}, dirty: false };
  sgdb.cache = await readCacheJson(sgdbFile, {});
  const gogFile = path.join(ctx.userData || '.', 'gog.json');
  let gogCache = {};
  gogCache = await readCacheJson(gogFile, {});
  const gogBefore = JSON.stringify(gogCache);
  const coversFile = path.join(ctx.userData || '.', 'covers.json');
  const covers = { cache: {}, dirty: false };
  covers.cache = await readCacheJson(coversFile, {});
  delete sgdb.cache[game.id];
  delete gogCache[game.id];
  if (game.cover && game.cover.startsWith('http')) delete covers.cache[game.cover];
  const copy = { ...game, cover: null, icon: null, artSource: null };
  if (game.launcher === 'Steam') {
    const appid = /^steam:(\d+)$/.exec(game.id)?.[1];
    let root = null;
    if (process.platform === 'win32') {
      root = parseReg(await regQuery('HKCU\\Software\\Valve\\Steam'))[0]?.values.SteamPath;
    } else {
      // Same root discovery as scanSteam: the local librarycache is the
      // first art source on Linux too. Without this, Refresh art on a
      // Linux Steam game could never re-find its cached portrait.
      for (const candidate of linux.steamRoots()) {
        if (await exists(path.join(candidate, 'steamapps'))) { root = candidate; break; }
      }
    }
    if (root && appid) {
      const art = await steamArt(path.normalize(root), appid);
      Object.assign(copy, art, { artSource: art.cover?.startsWith('file:') ? 'steam-cache' : 'steam-cdn' });
      // A refresh forces the online sources to refetch: drop any 404
      // tombstone for these URLs so the CDN is actually re-checked instead
      // of skipped. (Mark dirty: the save below only writes when dirty.)
      for (const u of [copy.cover, copy.coverAlt]) if (typeof u === 'string' && u.startsWith('http') && covers.cache[u] === null) { delete covers.cache[u]; covers.dirty = true; }
    }
  } else if (game.launcher === 'Xbox') {
    copy.cover = game.baseCover || null; copy.icon = game.baseIcon || null; copy.artSource = game.artSource || null;
  }
  await resolveArt(full, [copy], { sgdb, gogCache, covers }, null);
  // A refresh that finds nothing must not blank the tile: keep the art the
  // game already had. Prefer the discovered base art over a custom override
  // (customize() re-applies the override afterwards); the old code copied
  // the nulls straight onto the game and the caller then nulled baseCover
  // and baseIcon too, losing the art until the next full scan.
  // Restore each field independently: a refresh that finds a new cover but
  // no icon (or vice versa) must not blank the other field. The old
  // all-or-nothing guard only restored on total failure, so a partial find
  // nulled the unfound field (and the caller then stamped a wrong
  // baseArtSource for it).
  if (!copy.cover) copy.cover = game.baseCover || game.cover || null;
  if (!copy.icon) copy.icon = game.baseIcon || game.icon || null;
  if (!copy.artSource) copy.artSource = game.baseArtSource || game.artSource || null;
  if (sgdb.dirty) { try { await writeJsonAtomic(sgdbFile, sgdb.cache); } catch {} }
  if (JSON.stringify(gogCache) !== gogBefore) { try { await writeJsonAtomic(gogFile, gogCache); } catch {} }
  if (covers.dirty) { try { await writeJsonAtomic(coversFile, covers.cache); } catch {} }
  game.cover = copy.cover;
  game.icon = copy.icon;
  game.artSource = copy.artSource;
  game.artTried = copy.artTried || [];
  return game;
}

async function scanAll(ctx, report, onError) {
  const iconDir = ctx.iconDir || path.join(ctx.userData || '.', 'icons');
  const full = { ...ctx, iconDir };
  const settings = ctx.settings || {};
  const sgdbFile = path.join(ctx.userData || '.', 'sgdb.json');
  const sgdb = { key: settings.sgdbKey || '', cache: {}, dirty: false };
  sgdb.cache = await readCacheJson(sgdbFile, {});
  const gogFile = path.join(ctx.userData || '.', 'gog.json');
  let gogCache = {};
  gogCache = await readCacheJson(gogFile, {});
  const gogBefore = JSON.stringify(gogCache);
  const sources = { Steam: ['Steam', scanSteam], Epic: ['Epic Games', scanEpic], GOG: ['GOG', scanGog],
    EA: ['EA app', scanEA], Ubisoft: ['Ubisoft Connect', scanUbisoft],
    Shortcut: ['Shortcuts', () => scanShortcuts(ctx)], Cemu: ['Cemu', () => scanCemu(settings)],
    Dolphin: ['Dolphin', () => scanDolphin(settings)], Xbox: ['Xbox', scanXbox] };
  // Xbox is scanned independently so its enabled-by-default source checkbox
  // works even when the optional EA/Ubisoft/shortcut scan group is off.
  const otherLauncherKeys = new Set(IS_WIN ? ['EA', 'Ubisoft', 'Shortcut'] : ['EA', 'Ubisoft']);
  const stages = Object.entries(sources).filter(([key]) => settings.sources?.[key] !== false && (!otherLauncherKeys.has(key) || settings.scanAdditionalLaunchers === true)).map(([, item]) => item);
  for (const platform of (Array.isArray(settings.customPlatforms) ? settings.customPlatforms : [])) {
    // Sliced to 60 like scanCustomPlatform's launcher name, so the
    // failed-source rescue (launcherForSource[label] || label) still matches
    // cached games of a platform whose stored name predates the 60-char cap.
    const label = String(platform?.name || (platform?.exe ? path.basename(platform.exe, path.extname(platform.exe)) : platform?.mode === 'launcher' ? 'Custom launcher' : '')).trim().slice(0, 60);
    if (label) sources[`Custom:${platform.id}`] = [label, () => scanCustomPlatform(platform)];
  }
  const customStages = Object.entries(sources).filter(([key]) => key.startsWith('Custom:')).map(([, item]) => item);
  stages.push(...customStages);
  const sourceResults = stages.map(() => []);
  const cachedById = new Map((ctx.cachedLibrary || []).map((game) => [game.id, game]));
  const failedSources = new Set();
  const emptySources = new Set();
  let completed = 0;
  report({ label: 'Scanning game sources', pct: 0, found: 0 });
  await Promise.all(stages.map(async ([label, scan], sourceIndex) => {
    try {
      const found = await scan();
      // A scan that returns a non-array is a broken source, not an empty one.
      const list = Array.isArray(found) ? found : [];
      sourceResults[sourceIndex] = list;
      if (!list.length) emptySources.add(label);
      const changed = [];
      for (const game of list) {
        const cached = cachedById.get(game.id);
        const sourceUnchanged = cached && sourceFingerprint(cached, false) === sourceFingerprint(game, false);
        reuseCachedArtwork(game, cached);
        if (!sourceUnchanged) changed.push(game);
      }
      completed++;
      report({ label: `Found ${label}`, pct: stages.length ? 0.6 * completed / stages.length : 0.6, found: sourceResults.flat().length, newGames: changed });
    } catch (e) {
      console.error(label, e);
      if (onError) onError({ source: label, message: String(e.message || e).slice(0, 180) });
      failedSources.add(label);
      completed++;
      report({ label: `Checked ${label}`, pct: stages.length ? 0.6 * completed / stages.length : 0.6, found: sourceResults.flat().length });
    }
  }));
  const manualGames = (ctx.manualGames || []).filter((game) => game && game.exe && game.name && game.launcher === 'Manual');
  let discovered = [];
  try {
    discovered = await runGameNewsHubScan({
      settings,
      knownGameIds: sourceResults.flat().map((game) => game.id),
      onProgress: (progress) => report({
        label: progress.label,
        pct: Number.isFinite(progress.pct) ? progress.pct : 0.66,
        found: sourceResults.flat().length + (progress.found || 0),
      }),
      onError,
    });
  } catch (e) {
    console.error('Additional game discovery', e);
    if (onError) onError({ source: 'Additional game discovery', message: String(e.message || e).slice(0, 180) });
  }
  for (const game of discovered) reuseCachedArtwork(game, cachedById.get(game.id));
  const all = [...sourceResults.flat(), ...manualGames, ...discovered];
  const games = await filterValid(dedupe(all));
  const reconciled = games.filter((game) => {
    const cached = cachedById.get(game.id);
    return !cached || sourceFingerprint(cached, false) !== sourceFingerprint(game, false);
  });
  if (reconciled.length) report({ label: 'Reconciling duplicate game detections', pct: 0.74, found: games.length, newGames: reconciled });
  const launcherForSource = { Steam: 'Steam', 'Epic Games': 'Epic', GOG: 'GOG', 'EA app': 'EA', 'Ubisoft Connect': 'Ubisoft', Shortcuts: 'Shortcut', Cemu: 'Cemu', Dolphin: 'Dolphin', Xbox: 'Xbox' };
  const ids = new Set(games.map((game) => game.id));
  for (const label of failedSources) {
    // Custom-platform stages are labelled by platform name, which is also
    // the launcher value of their games; the table above has no entry for
    // them, so fall back to the label itself instead of dropping the games.
    const launcher = launcherForSource[label] || label;
    for (const cached of cachedById.values()) {
      if (cached.launcher === launcher && !ids.has(cached.id)) {
        // Same exemption as reuseCachedArtwork: an art-less cached game from
        // a failed source still gets an art pass instead of freezing empty.
        cached.artCacheHit = !!(cached.cover || cached.icon);
        games.push(cached);
        ids.add(cached.id);
      }
    }
  }
  // A source that returns [] without throwing used to drop every cached game
  // from that source, exactly like a failed source — but the two cases differ:
  // a genuinely empty source (the user uninstalled everything) should drop
  // them, while a silently-broken scan (unreadable manifests, a moved root)
  // should not. Distinguish them on disk: a cached game whose install folder
  // (and exe, when one is recorded) still exists was not uninstalled, so keep
  // it; one whose install folder is gone was, so drop it. Games launched by
  // AUMID (Xbox) are exempt from the folder check: their WindowsApps folders
  // are not reliably stat-able from this process, so an access failure there
  // proves nothing about whether the game is still installed.
  for (const label of emptySources) {
    if (failedSources.has(label)) continue;
    const launcher = launcherForSource[label] || label;
    let kept = 0;
    for (const cached of cachedById.values()) {
      if (cached.launcher !== launcher || ids.has(cached.id)) continue;
      if (!cached.launchAumid) {
        if (!cached.installDir || !(await exists(cached.installDir))) continue;
        if (cached.exe && !(await exists(cached.exe))) continue;
      }
      // Same exemption as reuseCachedArtwork: an art-less cached game from
      // an unverified source still gets an art pass instead of freezing empty.
      cached.artCacheHit = !!(cached.cover || cached.icon);
      games.push(cached);
      ids.add(cached.id);
      kept++;
    }
    if (kept && onError) onError({ source: label, message: `${label} returned no games but ${kept} cached ${kept === 1 ? 'game is' : 'games are'} still installed; kept the cached ${kept === 1 ? 'entry' : 'entries'}.` });
  }
  const coversFile = path.join(ctx.userData || '.', 'covers.json');
  const covers = { cache: {}, dirty: false };
  covers.cache = await readCacheJson(coversFile, {});
  // A cover that is still a remote URL was never localized: the art pass
  // that recorded it either predates download+thumbnailing or failed
  // before the file landed, and artCacheHit then froze it in that state
  // (27 of 51 games in the live profile serve Steam CDN portraits
  // directly). Re-offer them so the CDN step above downloads and
  // thumbnails the cover once; a localized cover is local next scan.
  const needingArt = games.filter((game) => !game.artCacheHit || (game.cover && game.cover.startsWith('http')));
  await resolveArt(full, needingArt, { sgdb, gogCache, covers }, (i, n) =>
    report({ label: 'Finding art', pct: 0.74 + 0.25 * i / Math.max(n, 1), found: games.length }));
  if (sgdb.dirty) {
    try { await writeJsonAtomic(sgdbFile, sgdb.cache); } catch {}
  }
  if (JSON.stringify(gogCache) !== gogBefore) {
    try { await writeJsonAtomic(gogFile, gogCache); } catch {}
  }
  if (covers.dirty) {
    try { await writeJsonAtomic(coversFile, covers.cache); } catch {}
  }

  for (const g of games) { g.launchable = !!(g.launchUri || g.launchAumid || g.shortcut || g.exe); delete g.artCacheHit; }
  games.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
  report({ label: 'Done', pct: 1, found: games.length, completeGames: games });
  return games;
}

module.exports = { scanAll, scanCustomPlatform, parseReg, dedupe, decodeTga, encodePng, findFolderArt, crc32, gogArt, gogGamesDbCover, downloadToCache, isNonGame, filterValid, refreshArt, extractExeIconsBatch, thumbnailFor, testSgdbKey, searchArtworkCandidates, resolveArt, thumbnailTarget, artTileFallbackKind, mapLimit, detectImageFormat, normalizeImageBuffer, normalizeIconFile, decodeIcoToPng, sgdbIcon, setDiagnosticsDir, ensureDiagnosticsDir, stripLogUrl, sanitizeLogMessage, diagnosticsLog, diagnosticsRead, diagnosticsClear };
