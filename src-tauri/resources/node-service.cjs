'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const os = require('node:os');
const { spawn, execFile } = require('node:child_process');
const { pathToFileURL, fileURLToPath } = require('node:url');
const { scanAll, refreshArt, testSgdbKey, searchArtworkCandidates, downloadToCache, normalizeIconFile, setDiagnosticsDir, diagnosticsLog, diagnosticsRead, diagnosticsClear, stripLogUrl } = require('./scanner.cjs');
const { parseReleaseVersion, compareReleaseVersions } = require('./release-version.cjs');
const { buildGoogleNewsGameQuery, isRelevantGameArticle } = require('./news-matching.cjs');
const { fetchNewsArticle, fetchNewsArticlePage, resolveGoogleNewsPublisherUrl } = require('./news-reader.cjs');
const linux = require('./linux-compat.cjs');
const IS_WIN = linux.IS_WIN;

const input = JSON.parse(fs.readFileSync(0, 'utf8'));
// input.userData arrives from the Rust side and was trusted blindly: a
// wrong, empty, or relative value silently created a fresh empty profile
// (fresh defaults, empty library, no keys) somewhere unexpected, with the
// same signature as a genuinely fresh profile. Fail fast instead. The
// directory itself need not exist yet — mkdir below creates it on first
// run — but it must be a plausible absolute app-data directory, never the
// filesystem root or the home directory.
const dir = (() => {
  const raw = input.userData;
  if (typeof raw !== 'string' || !raw.trim()) throw new Error('UmbrellaLib: the app did not provide a userData directory.');
  const value = raw.trim();
  let resolved;
  try { resolved = path.resolve(value); } catch { throw new Error('UmbrellaLib: the userData directory is not a valid path.'); }
  if (!path.isAbsolute(value)) throw new Error('UmbrellaLib: the userData directory must be an absolute path.');
  if (resolved === path.parse(resolved).root) throw new Error('UmbrellaLib: the userData directory must not be the filesystem root.');
  try { if (resolved === path.resolve(os.homedir())) throw new Error('UmbrellaLib: the userData directory must not be the home directory.'); } catch (e) { if (/must not be the home/.test(e.message)) throw e; }
  return resolved;
})();
const cacheFile = path.join(dir, 'library.json');
const settingsFile = path.join(dir, 'settings.json');
const customFile = path.join(dir, 'customizations.json');
const manualGamesFile = path.join(dir, 'manual-games.json');
const historyFile = path.join(dir, 'play-history.json');
const scanStateFile = path.join(dir, 'scan-state.json');
const scanMetaFile = path.join(dir, 'scan-meta.json');
const storeSearchCacheFile = path.join(dir, 'store-search-cache.json');
const discoveryMetadataFile = path.join(dir, 'discovery-metadata.json');
const gamePassCatalogFile = path.join(dir, 'gamepass-pc-catalog.json');
const gameNewsFile = path.join(dir, 'google-news-cache-v3.json');
// Diagnostics log lives in the profile dir; the backend owns the file and
// the frontend forwards its lines via the diagnostics:log action.
setDiagnosticsDir(dir);
// Every JSON file this process reads goes through here. A corrupt file used
// to fall back to the default silently and let the next save destroy the only
// copy; settings.json got quarantine treatment in the 2026-12-08 refinement
// and the same applies here: a file that exists but does not parse is moved
// aside as <name>.corrupt-<timestamp> for manual recovery, and the caller
// gets its fallback. A missing file is not corrupt — it is a fresh profile.
const json = (file, fallback) => {
  let raw;
  try { raw = fs.readFileSync(file, 'utf8'); } catch { return fallback; }
  try { return JSON.parse(raw); }
  catch {
    try { fs.renameSync(file, `${file}.corrupt-${Date.now()}`); } catch {}
    try { console.error(`UmbrellaLib: ${path.basename(file)} was corrupt and was moved aside; starting from defaults.`); } catch {}
    diagnosticsLog('ERROR', 'backend', `config-corrupt file=${path.basename(file)} action=quarantined`);
    return fallback;
  }
};
const getManualGames = () => { const items = json(manualGamesFile, []); return Array.isArray(items) ? items : []; };
const defaults = () => ({ cemuExe: '', dolphinExe: '', extraEmuFolders: [], customPlatforms: [], scanAdditionalLaunchers: false, sgdbKey: '', ggDealsKey: '', searchStores: null, autoUpdateCheck: true, autoStart: false, showGamePassBadges: false, sortBy: 'name', sources: { Steam: true, Epic: true, GOG: true, EA: true, Ubisoft: true, Shortcut: true, Cemu: true, Dolphin: true, Xbox: true } });
const normalizeSettings = (value) => {
  const base = defaults();
  const stored = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  // Coerce the fields a hand-edited or corrupt file can get wrong: a
  // non-string key (number/object) used to survive the spread and then be
  // written back verbatim; a non-boolean source flag used to be read as
  // "enabled" by the frontend (`!== false`); an unknown sortBy used to
  // stick until the next save reset it to 'name'. (2026-12-08 refinement)
  const asString = (v, fallback) => typeof v === 'string' ? v : fallback;
  const sources = { ...base.sources };
  if (stored.sources && typeof stored.sources === 'object') {
    for (const k of Object.keys(base.sources)) if (typeof stored.sources[k] === 'boolean') sources[k] = stored.sources[k];
  }
  return {
    ...base, ...stored,
    sgdbKey: asString(stored.sgdbKey, ''), ggDealsKey: asString(stored.ggDealsKey, ''),
    cemuExe: asString(stored.cemuExe, ''), dolphinExe: asString(stored.dolphinExe, ''),
    sortBy: ['name', 'lastPlayed', 'recentlyAdded', 'launcher'].includes(stored.sortBy) ? stored.sortBy : 'name',
    sources,
    extraEmuFolders: Array.isArray(stored.extraEmuFolders) ? stored.extraEmuFolders : [],
    customPlatforms: Array.isArray(stored.customPlatforms) ? stored.customPlatforms : [] };
};
// Every bridge call runs in a fresh node process, so the in-memory
// `settings` is a snapshot from process start. Re-read the file just
// before a mutating handler writes, or a concurrent writer (e.g. the
// auto-start toggle landing while a Save+rescan is in flight) gets
// clobbered by this process's stale snapshot. This narrows the
// last-writer-wins window to the reload-to-save gap; it does not fully
// close it (that needs a file lock or a single writer process).
const reloadSettings = () => { const fresh = json(settingsFile, null); if (fresh) settings = normalizeSettings(fresh); };
const scanSettingsSignature = (value) => JSON.stringify({
  sources: value.sources,
  scanAdditionalLaunchers: value.scanAdditionalLaunchers === true,
  cemuExe: value.cemuExe || '',
  dolphinExe: value.dolphinExe || '',
  extraEmuFolders: Array.isArray(value.extraEmuFolders) ? value.extraEmuFolders : [],
  customPlatforms: Array.isArray(value.customPlatforms) ? value.customPlatforms : [],
  sgdbKey: value.sgdbKey || '',
});
const loadSettings = () => {
  let raw;
  try { raw = fs.readFileSync(settingsFile, 'utf8'); }
  catch { return defaults(); } // No file yet: fresh profile, defaults are correct.
  try { return normalizeSettings(JSON.parse(raw)); }
  catch {
    // Corrupt / truncated settings.json (e.g. a crash mid-write on the old
    // non-atomic save): never silently fall back to defaults and let the
    // next save destroy the only copy. Quarantine it for manual recovery.
    try { fs.renameSync(settingsFile, `${settingsFile}.corrupt-${Date.now()}`); } catch {}
    try { console.error('UmbrellaLib: settings.json was corrupt and was moved aside; starting from defaults.'); } catch {}
    diagnosticsLog('ERROR', 'backend', 'config-corrupt file=settings.json action=quarantined');
    return defaults();
  }
};
let settings = loadSettings();
let library = json(cacheFile, []);
let customizations = json(customFile, {});
let history = json(historyFile, {});
let manualGames = getManualGames();
let discoveryMetadata = json(discoveryMetadataFile, {});
if (!discoveryMetadata || typeof discoveryMetadata !== 'object' || Array.isArray(discoveryMetadata)) discoveryMetadata = {};
try { fs.mkdirSync(path.join(dir, 'icons'), { recursive: true }); }
catch (e) { throw new Error(`UmbrellaLib: cannot create the userData directory (${dir}): ${e.message}`); }
// Atomic JSON writes: a reader must never see a half-written file, and a
// crash mid-write must not corrupt settings.json / library.json /
// customizations.json (a truncated file used to load as defaults/empty,
// silently losing the SGDB key or every custom cover). Same-directory tmp
// file + fsync + rename; the tmp name is pid-scoped so two bridge processes
// racing on the same file cannot share it.
const save = (file, data) => {
  const tmp = `${file}.tmp-${process.pid}`;
  try {
    fs.writeFileSync(tmp, JSON.stringify(data));
    // Owner-only from creation for settings.json (it holds API keys): the
    // tmp file used to sit at the default 0644 until the post-rename chmod,
    // and a crash in between left a readable copy behind.
    if (path.basename(file) === 'settings.json') { try { fs.chmodSync(tmp, 0o600); } catch {} }
    const fd = fs.openSync(tmp, 'r');
    try { fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    fs.renameSync(tmp, file);
    // API keys live in settings.json: keep it owner-only like a credentials file.
    if (path.basename(file) === 'settings.json') { try { fs.chmodSync(file, 0o600); } catch {} }
    try { const dirFd = fs.openSync(path.dirname(file), 'r'); try { fs.fsyncSync(dirFd); } finally { fs.closeSync(dirFd); } } catch {}
  } catch (error) {
    try { fs.unlinkSync(tmp); } catch {}
    diagnosticsLog('ERROR', 'backend', `save failed file=${path.basename(file)} error=${error?.message || error}`);
    throw error;
  }
};
// Absolute paths of the user's custom art files. Custom covers/icons are
// stored in customizations.json as a raw value: an https:// URL (nothing on
// disk), a file:// URL, an absolute path, or a path relative to userData
// (toArtUrl resolves the same way). SGDB artwork applied through the finder
// is a downloaded dl-* file under <userData>/icons. Cache clearing must never
// delete these: unlike scan art they cannot be re-fetched, and
// customizations.json would keep pointing at a deleted file.
const customArtFilePaths = () => {
  const out = new Set();
  const add = (raw) => {
    const value = typeof raw === 'string' ? raw.trim() : '';
    if (!value || /^https?:\/\//i.test(value)) return;
    try {
      if (value.startsWith('file://')) { out.add(path.resolve(fileURLToPath(value))); return; }
    } catch { return; }
    out.add(path.isAbsolute(value) ? path.resolve(value) : path.resolve(dir, value));
  };
  for (const c of Object.values(customizations || {})) { if (c && typeof c === 'object') { add(c.cover); add(c.icon); } }
  for (const g of library || []) { add(g.customCover); add(g.customIcon); }
  return out;
};
const norm = (p) => path.normalize(p).toLowerCase().replace(/[\\/]+$/, '');
const isDirectory = (p) => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };
const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };
// Windows games are .exe files; on Linux an ELF binary or a launcher script
// is equally valid. Both are read-only checks - nothing is chmod'ed here.
function validGameExecutable(p) {
  if (!p || !path.isAbsolute(p) || !isFile(p)) return false;
  return IS_WIN ? /\.exe$/i.test(p) : linux.isExecutableFile(p);
}
function mergeManualGames(games) {
  const merged = new Map(games.map((game) => [game.id, game]));
  for (const entry of manualGames) {
    const exe = typeof entry?.exe === 'string' ? path.normalize(entry.exe) : '';
    if (!validGameExecutable(exe)) continue;
    const id = `manual:${norm(exe)}`;
    merged.set(id, {
      ...(merged.get(id) || {}), id, name: String(entry.name || path.basename(exe, path.extname(exe))),
      launcher: 'Manual', installDir: path.dirname(exe), exe, launchable: true,
    });
  }
  return [...merged.values()];
}
const run = (exe, args) => new Promise((resolve) => execFile(exe, args, { windowsHide: true, timeout: 12000, maxBuffer: 4e6 }, (err, stdout) => resolve(err ? '' : stdout.trim())));
const ps = (script) => run('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script]);
const SEARCH_CACHE_TTL = 6 * 60 * 1000;
const PRICE_CACHE_TTL = 30 * 60 * 1000;
const WEEKLY_CACHE_TTL = 30 * 60 * 1000;
const GAME_NEWS_CACHE_TTL = 12 * 60 * 60 * 1000;
const GAME_NEWS_MAX_AGE = 180 * 24 * 60 * 60 * 1000;
const GAME_NEWS_PER_QUERY = 8;
const GAME_NEWS_MAX_ITEMS = 2000;
const GAME_NEWS_MAX_CACHE_ENTRIES = 1600;
const RELEASE_API = 'https://api.github.com/repos/RichUmbrella/UmbrellaLib/releases/latest';
const discoveryCache = json(storeSearchCacheFile, { searches: {}, prices: {}, weekly: null });
let installedStoresMemo = null;
const searchStores = ['Steam', 'GOG', 'Epic'];
const normalizeTitle = (s) => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
const safeImageUrl = (value) => {
  try { const u = new URL(value); return u.protocol === 'https:' && (u.hostname.endsWith('.steamstatic.com') || u.hostname.endsWith('.gog.com') || u.hostname.endsWith('.gog-statics.com') || u.hostname.endsWith('.epicgames.com') || u.hostname.endsWith('.unrealengine.com')) ? u.href : null; }
  catch { return null; }
};
const safeSteamId = (value) => /^\d{1,12}$/.test(String(value || '')) ? String(value) : null;
function saveDiscoveryCache() {
  const keepRecent = (entries, max) => Object.fromEntries(Object.entries(entries).sort((a, b) => (b[1]?.at || 0) - (a[1]?.at || 0)).slice(0, max));
  discoveryCache.searches = keepRecent(discoveryCache.searches || {}, 18);
  discoveryCache.prices = keepRecent(discoveryCache.prices || {}, 180);
  save(storeSearchCacheFile, discoveryCache);
}
async function installedStores() {
  if (installedStoresMemo) return installedStoresMemo;
  if (!IS_WIN) {
    const steamRoot = linux.steamRoots().find((root) => isFile(path.join(root, 'steam.sh')) || isFile(path.join(root, 'steam')));
    const heroic = [path.join(linux.XDG_CONFIG, 'heroic'), path.join(linux.XDG_DATA, 'heroic')].some(isDirectory);
    installedStoresMemo = { Steam: !!steamRoot, GOG: isDirectory(path.join(linux.XDG_CONFIG, 'gog')), Epic: heroic };
    return installedStoresMemo;
  }
  const reg = await run('reg.exe', ['query', 'HKCU\\Software\\Valve\\Steam', '/v', 'SteamPath']);
  const steamRoot = /SteamPath\s+REG_SZ\s+(.+)/i.exec(reg)?.[1]?.trim();
  const pf = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
  const pfx = process.env.ProgramFiles || 'C:\\Program Files';
  const local = process.env.LOCALAPPDATA || '';
  const epicPaths = [path.join(pf, 'Epic Games', 'Launcher', 'Portal', 'Binaries', 'Win64', 'EpicGamesLauncher.exe'), path.join(pfx, 'Epic Games', 'Launcher', 'Portal', 'Binaries', 'Win64', 'EpicGamesLauncher.exe'), path.join(local, 'EpicGamesLauncher', 'Portal', 'Binaries', 'Win64', 'EpicGamesLauncher.exe')];
  installedStoresMemo = {
    Steam: !!(steamRoot && isFile(path.join(steamRoot, 'steam.exe'))),
    GOG: [path.join(pf, 'GOG Galaxy', 'GalaxyClient.exe'), path.join(pfx, 'GOG Galaxy', 'GalaxyClient.exe')].some(isFile),
    Epic: epicPaths.some(isFile),
  };
  return installedStoresMemo;
}
async function storeSearchConfig() {
  reloadSettings();
  const installed = await installedStores();
  let changed = false;
  if (!settings.searchStores || typeof settings.searchStores !== 'object') {
    settings.searchStores = Object.fromEntries(searchStores.map((store) => [store, !!installed[store]]));
    changed = true;
  }
  for (const store of searchStores) if (typeof settings.searchStores[store] !== 'boolean') { settings.searchStores[store] = !!installed[store]; changed = true; }
  if (changed) save(settingsFile, settings);
  const selected = Object.fromEntries(searchStores.map((store) => [store, settings.searchStores[store] === true]));
  return { installed, selected, discoveryMetadata };
}
async function timedJson(url, headers = {}) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(9000) });
  if (!response.ok) {
    let detail = '';
    const raw = await response.text().catch(() => '');
    try {
      const body = JSON.parse(raw);
      const validation = Object.entries(body?.errors || {}).flatMap(([field, messages]) =>
        (Array.isArray(messages) ? messages : [messages]).map((message) => `${field}: ${String(message)}`)).join('; ');
      detail = String(body?.data?.message || body?.message || body?.error_description || body?.error || validation || body?.title || '');
    } catch {
      detail = raw.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 180);
    }
    const host = new URL(url).hostname;
    if (host === 'api.gg.deals') {
      if (/confirm your email address/i.test(detail)) throw Error('Confirm the email address linked to your GG.deals account, then retry these prices.');
      if (response.status === 401 || response.status === 403) throw Error(`GG.deals rejected the API key (HTTP ${response.status}). Check the key in Settings.`);
      if (response.status === 429) throw Error('GG.deals rate limit reached. Wait a little before checking prices again.');
      throw Error(`GG.deals price request failed (HTTP ${response.status})${detail ? `: ${detail}` : '. Check that the API key is valid and the Steam listing is supported.'}`);
    }
    throw Error(`${host} returned HTTP ${response.status}${detail ? `: ${detail}` : ''}`);
  }
  return response.json();
}
// The Xbox page's short alias is rejected by the current SIGL endpoint (HTTP 400).
// Use the corresponding stable catalog GUID for the full PC Game Pass list.
const GAMEPASS_PC_SIGL = '609d944c-d395-4c0a-9ea4-e9f39b52c1ad';
const GAMEPASS_CACHE_TTL = 12 * 60 * 60 * 1000;
async function getGamePassCatalog() {
  const cached = json(gamePassCatalogFile, { titles: [], updatedAt: null });
  if (Array.isArray(cached.titles) && cached.titles.length && Date.now() - Number(cached.updatedAt || 0) < GAMEPASS_CACHE_TTL) {
    return { titles: cached.titles, updatedAt: cached.updatedAt, stale: false, error: '' };
  }
  try {
    const listUrl = new URL('https://catalog.gamepass.com/sigls/v2');
    listUrl.search = new URLSearchParams({ id: GAMEPASS_PC_SIGL, language: 'en-US', market: 'CA' }).toString();
    const list = await timedJson(listUrl.href);
    const ids = [...new Set((Array.isArray(list) ? list : []).map((entry) => String(entry?.id || entry?.productId || '').trim()).filter((id) => /^[a-z0-9]{8,20}$/i.test(id)))];
    if (!ids.length) throw Error('The PC Game Pass catalog returned no game IDs.');
    const batches = [];
    for (let i = 0; i < ids.length; i += 50) batches.push(ids.slice(i, i + 50));
    const titles = new Set(), failures = [];
    let nextBatch = 0;
    await Promise.all(Array.from({ length: Math.min(4, batches.length) }, async () => {
      while (nextBatch < batches.length) {
        const batch = batches[nextBatch++];
        const url = `https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=${batch.join(',')}&market=CA&languages=en-CA`;
        try {
          const data = await timedJson(url);
          for (const product of Array.isArray(data?.Products) ? data.Products : []) {
            for (const localized of Array.isArray(product?.LocalizedProperties) ? product.LocalizedProperties : []) {
              const title = String(localized?.ProductTitle || '').trim();
              if (title) titles.add(title);
            }
          }
        } catch (error) { failures.push(error?.message || 'A catalog batch could not be loaded.'); }
      }
    }));
    if (!titles.size) throw Error(failures[0] || 'Microsoft returned no PC Game Pass game titles.');
    const result = { titles: [...titles].sort((a, b) => a.localeCompare(b)), updatedAt: Date.now(), stale: false, error: failures.length ? 'Some catalog entries could not be refreshed.' : '' };
    save(gamePassCatalogFile, result);
    return result;
  } catch (error) {
    return { titles: Array.isArray(cached.titles) ? cached.titles : [], updatedAt: cached.updatedAt || null, stale: !!cached.titles?.length, error: String(error?.message || error).slice(0, 220) };
  }
}
function safeCodePoint(code) {
  // String.fromCodePoint throws RangeError above U+10FFFF, and one such
  // entity in a feed used to fail that game's whole news fetch.
  return Number.isSafeInteger(code) && code >= 0 && code <= 0x10FFFF ? String.fromCodePoint(code) : '\uFFFD';
}
function decodeNewsXml(value) {
  return String(value || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([\da-f]{1,6});/gi, (_, code) => safeCodePoint(parseInt(code, 16)))
    .replace(/&#(\d{1,7});/g, (_, code) => safeCodePoint(Number(code)))
    .replace(/&(amp|quot|apos|lt|gt|nbsp);/gi, (_, entity) => ({ amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' })[entity.toLowerCase()]);
}
function newsXmlTag(xml, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = new RegExp(`<(?:(?:[\\w.-]+):)?${escaped}\\b[^>]*>([\\s\\S]*?)<\\/(?:(?:[\\w.-]+):)?${escaped}\\s*>`, 'i').exec(xml);
  return match ? decodeNewsXml(match[1]).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '';
}
function safeGoogleNewsUrl(value) {
  try {
    const url = new URL(String(value || ''));
    return url.protocol === 'https:' && url.hostname === 'news.google.com' ? url.href : null;
  } catch { return null; }
}
function cleanNewsSummary(value) {
  return decodeNewsXml(value).replace(/<[^>]*>/g, ' ').replace(/\[[^\]]{0,80}\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 1600);
}
function parseGoogleNewsFeed(xml, gameName, now) {
  const articles = [...String(xml || '').matchAll(/<item\b[^>]*>([\s\S]*?)<\/item\s*>/gi)].flatMap(([, item]) => {
    const source = newsXmlTag(item, 'source').slice(0, 100);
    let title = newsXmlTag(item, 'title').slice(0, 280);
    if (source && title.toLowerCase().endsWith(` - ${source.toLowerCase()}`)) title = title.slice(0, -(source.length + 3)).trim();
    const articleUrl = safeGoogleNewsUrl(newsXmlTag(item, 'link'));
    const published = Date.parse(newsXmlTag(item, 'pubDate'));
    const date = Number.isFinite(published) ? new Date(published).toISOString() : null;
    if (!title || !articleUrl || !date || published > now + 24 * 60 * 60 * 1000) return [];
    const article = { id: articleUrl, title, url: articleUrl, source: source || 'Google News', date,
      summary: cleanNewsSummary(newsXmlTag(item, 'description')), game: gameName };
    return isRelevantGameArticle(gameName, article) ? [article] : [];
  });
  return articles.sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, GAME_NEWS_PER_QUERY);
}
function emitNewsProgress(payload) {
  console.log(JSON.stringify({ __event: 'news:progress', payload }));
}
async function getGameNews(payload = {}) {
  const query = String(payload.query || '').trim().slice(0, 180);
  const gamesByKey = new Map();
  if (query) {
    const queryKey = query.toLocaleLowerCase();
     gamesByKey.set(`search:${queryKey}`, { name: query, query: buildGoogleNewsGameQuery(query), key: `search:v3:${queryKey}` });
  } else {
    for (const game of Array.isArray(payload.games) ? payload.games : []) {
      const name = String(game?.name || '').trim().replace(/\s+/g, ' ').slice(0, 180);
      const normalized = normalizeTitle(name);
      if (!name || !normalized || gamesByKey.has(normalized)) continue;
      const searchQuery = buildGoogleNewsGameQuery(name);
       gamesByKey.set(normalized, { name, query: searchQuery, key: `game:v3:${normalized}` });
    }
  }
  const games = [...gamesByKey.values()];
  const cache = json(gameNewsFile, { entries: {} });
  if (!cache.entries || typeof cache.entries !== 'object' || Array.isArray(cache.entries)) cache.entries = {};
  if (!games.length) return { items: [], fetchedAt: null, checkedGames: 0, totalGames: 0, warning: '', error: '' };

  const now = Date.now();
  const requestId = Number(payload.requestId) || 0;
  const stale = games.filter((game) => payload.refresh === true || !Number.isFinite(Number(cache.entries[game.key]?.fetchedAt)) || now - Number(cache.entries[game.key].fetchedAt) >= GAME_NEWS_CACHE_TTL);
  let next = 0;
  let checked = 0;
  let succeeded = 0;
  const failures = [];
  const cachedCount = games.length - stale.length;
  emitNewsProgress({ requestId, checked: cachedCount, total: games.length });
  await Promise.all(Array.from({ length: Math.min(3, stale.length) }, async () => {
    while (next < stale.length) {
      const game = stale[next++];
      try {
        const url = new URL('https://news.google.com/rss/search');
        url.search = new URLSearchParams({ q: game.query, hl: 'en-CA', gl: 'CA', ceid: 'CA:en' }).toString();
        const response = await fetch(url, { headers: { 'user-agent': 'UmbrellaLib/2.0 (Google News RSS reader)', accept: 'application/rss+xml, application/xml, text/xml' }, signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw Error(`Google News returned HTTP ${response.status}.`);
        const xml = await response.text();
        const articles = parseGoogleNewsFeed(xml, game.name, now);
        cache.entries[game.key] = { query: game.query, name: game.name, fetchedAt: now, articles };
        succeeded++;
      } catch (error) {
        failures.push(String(error?.message || 'A Google News request failed.').slice(0, 180));
      } finally {
        checked++;
        emitNewsProgress({ requestId, checked: cachedCount + checked, total: games.length, current: game.name });
      }
    }
  }));
  if (!stale.length) emitNewsProgress({ requestId, checked: games.length, total: games.length });

  const articlesById = new Map();
  let fetchedAt = null;
  for (const game of games) {
    const entry = cache.entries[game.key];
    // A hand-edited or older cache can hold a non-object entry or a
    // non-array articles value; either used to throw TypeError here and
    // take down the whole news load instead of just that game's results.
    if (!entry || typeof entry !== 'object' || !Array.isArray(entry.articles)) continue;
    const stamp = Number(entry.fetchedAt);
    if (Number.isFinite(stamp)) fetchedAt = Math.max(fetchedAt || 0, stamp);
    for (const item of entry.articles) {
      if (!item || typeof item !== 'object' || typeof item.date !== 'string') continue;
      if (!isRelevantGameArticle(entry.name, item)) continue;
      const date = Date.parse(item.date || '');
      if (!Number.isFinite(date) || now - date > GAME_NEWS_MAX_AGE || date > now + 24 * 60 * 60 * 1000) continue;
      const dedupeKey = `${normalizeTitle(item.title)}|${normalizeTitle(item.source)}|${item.date.slice(0, 10)}`;
      const existing = articlesById.get(dedupeKey);
      if (existing) { if (!existing.games.includes(entry.name)) existing.games.push(entry.name); }
      else articlesById.set(dedupeKey, { ...item, id: dedupeKey, games: [entry.name] });
    }
  }
  const items = [...articlesById.values()].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, GAME_NEWS_MAX_ITEMS);
  const retained = Object.entries(cache.entries)
    .filter(([, entry]) => entry && Number.isFinite(Number(entry.fetchedAt)) && Array.isArray(entry.articles))
    .sort((a, b) => Number(b[1].fetchedAt) - Number(a[1].fetchedAt))
    .slice(0, GAME_NEWS_MAX_CACHE_ENTRIES);
  cache.entries = Object.fromEntries(retained);
  save(gameNewsFile, cache);
  const warning = failures.length && items.length ? `Some searches failed; saved results are shown (${failures.length} unavailable).` : '';
  const error = failures.length && !items.length ? 'Google News could not be reached. Check your internet connection and try again.' : '';
  return { items, fetchedAt, checkedGames: games.length, totalGames: games.length, warning, error, cacheTtlHours: 12,
    searchedGames: query ? [] : games.map((game) => game.name), succeededGames: succeeded };
}
async function searchSteam(query) {
  const url = new URL('https://store.steampowered.com/api/storesearch/');
  url.search = new URLSearchParams({ term: query, l: 'english', cc: 'ca' }).toString();
  const data = await timedJson(url);
  return (Array.isArray(data.items) ? data.items : []).filter((item) => item && ['app', 'game'].includes(item.type) && safeSteamId(item.id) && typeof item.name === 'string' && !/\b(soundtrack|original soundtrack|ost|digital artbook|dedicated server|demo)\b/i.test(item.name))
    .map((item) => {
      const id = safeSteamId(item.id);
      const finalCents = Number(item.price?.final);
      const initialCents = Number(item.price?.initial);
      const price = Number.isFinite(finalCents) ? { amount: finalCents / 100, originalAmount: Number.isFinite(initialCents) ? initialCents / 100 : null, currency: item.price?.currency || 'CAD', discountPercent: Number(item.price?.discount_percent) || 0, onSale: Number(item.price?.discount_percent) > 0 || Number.isFinite(initialCents) && Number.isFinite(finalCents) && initialCents > finalCents }
        : item.is_free === true ? { amount: 0, originalAmount: 0, currency: 'CAD', discountPercent: 0 } : null;
      return { id, name: item.name.trim(), cover: safeImageUrl(`https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/library_600x900.jpg`), fallbackCover: safeImageUrl(item.tiny_image), url: `https://store.steampowered.com/app/${id}/`, provider: 'Steam', price };
    })
    .filter((item) => item.name && normalizeTitle(item.name).includes(normalizeTitle(query)));
}
function safeGogUrl(value) {
  try {
    const u = new URL(value, 'https://www.gog.com');
    return u.protocol === 'https:' && u.hostname === 'www.gog.com' && /^\/(?:en\/)?game\/[a-z0-9_-]+\/?$/i.test(u.pathname) ? u.href : null;
  } catch { return null; }
}
async function searchGog(query) {
  const url = new URL('https://catalog.gog.com/v1/catalog');
  url.search = new URLSearchParams({ query: `like:${query}`, limit: '40', locale: 'en-CA', countryCode: 'CA', currencyCode: 'CAD', productType: 'in:game,pack', order: 'desc:bestselling' }).toString();
  const data = await timedJson(url);
  return (Array.isArray(data.products) ? data.products : []).filter((item) => item && ['game', 'pack'].includes(item.productType) && typeof item.title === 'string')
    .map((item) => {
      const storeUrl = safeGogUrl(item.storeLink || `https://www.gog.com/en/game/${item.slug || ''}`);
      const slug = item.slug || storeUrl?.match(/\/game\/([^/]+)/i)?.[1];
      const price = item.price?.finalMoney?.amount != null ? {
        amount: Number(item.price.finalMoney.amount),
        originalAmount: item.price?.baseMoney?.amount != null ? Number(item.price.baseMoney.amount) : null,
        currency: item.price.finalMoney.currency || null,
        discountPercent: Math.abs(Number.parseInt(String(item.price.discount || '0'), 10)) || 0,
        onSale: Number(item.price?.baseMoney?.amount) > Number(item.price?.finalMoney?.amount) || Math.abs(Number.parseInt(String(item.price.discount || '0'), 10)) > 0,
      } : null;
      return { id: String(item.id || slug || ''), slug: slug || null, name: item.title.trim(), cover: safeImageUrl(item.coverVertical || item.coverHorizontal), fallbackCover: safeImageUrl(item.coverHorizontal), url: storeUrl, provider: 'GOG', price };
    }).filter((item) => item.id && item.url && item.name && normalizeTitle(item.name).includes(normalizeTitle(query)));
}
async function searchEpic(query) {
  const url = new URL('https://api.egdata.app/search/v2/search');
  url.search = new URLSearchParams({ country: 'CA', locale: 'en-CA' }).toString();
  const response = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: query, offerType: 'BASE_GAME', page: 1, limit: 20 }), signal: AbortSignal.timeout(9000) });
  if (!response.ok) throw Error(`Epic catalog returned HTTP ${response.status}`);
  const data = await response.json();
  return (Array.isArray(data.offers) ? data.offers : []).filter((item) => item && item.offerType === 'BASE_GAME' && typeof item.title === 'string' && /^[a-z0-9-]+$/i.test(String(item.productSlug || '')))
    .map((item) => {
      const price = item.price?.price;
      const images = Array.isArray(item.keyImages) ? item.keyImages : [];
      const image = images.find((entry) => entry.type === 'OfferImageTall')?.url || images.find((entry) => entry.type === 'Thumbnail')?.url;
      const amount = Number(price?.discountPrice) / 100, originalAmount = Number(price?.originalPrice) / 100;
      const discountPercent = Number.isFinite(originalAmount) && originalAmount > 0 && Number.isFinite(amount) ? Math.max(0, Math.round((1 - amount / originalAmount) * 100)) : 0;
      const fallbackImage = images.find((entry) => entry.type === 'Thumbnail')?.url;
      return { id: String(item.id || ''), namespace: String(item.namespace || ''), name: item.title.trim(), description: String(item.description || '').slice(0, 500), slug: item.productSlug, cover: safeImageUrl(image), fallbackCover: safeImageUrl(fallbackImage), url: `https://store.epicgames.com/en-CA/p/${item.productSlug}`, provider: 'Epic', price: price && /^[A-Z]{3}$/.test(String(price.currencyCode || '')) ? { amount, originalAmount, currency: price.currencyCode, discountPercent, onSale: originalAmount > amount, updatedAt: item.price.updatedAt || null } : null };
    }).filter((item) => item.id && item.name && normalizeTitle(item.name).includes(normalizeTitle(query)));
}
async function runStoreSearch(query, stores) {
  const key = `${query.toLowerCase()}|${stores.join(',')}`;
  const cached = discoveryCache.searches[key];
  if (cached?.schema === 2 && Date.now() - cached.at < SEARCH_CACHE_TTL) return cached;
  const outcomes = await Promise.all(stores.map(async (store) => {
    try { return { store, items: store === 'Steam' ? await searchSteam(query) : store === 'GOG' ? await searchGog(query) : await searchEpic(query) }; }
    catch (error) { return { store, items: [], error: String(error?.message || error) }; }
  }));
  const merged = new Map();
  for (const { store, items } of outcomes) for (const item of items) {
    const titleKey = normalizeTitle(item.name);
    const prior = merged.get(titleKey) || { id: '', name: item.name, cover: item.cover, fallbackCover: item.fallbackCover || null, stores: {} };
    prior.stores[store] = item;
    if (item.cover && (!prior.cover || store === 'Steam')) { prior.cover = item.cover; prior.fallbackCover = item.fallbackCover || null; }
    merged.set(titleKey, prior);
  }
  const results = [...merged.values()].map((item) => {
    item.id = `search:${item.stores.Steam?.id || ''}:${item.stores.GOG?.id || ''}:${item.stores.Epic?.id || ''}`;
    return item;
  }).sort((a, b) => {
    const exactA = normalizeTitle(a.name) === normalizeTitle(query) ? 0 : 1;
    const exactB = normalizeTitle(b.name) === normalizeTitle(query) ? 0 : 1;
    return exactA - exactB || a.name.localeCompare(b.name);
  }).slice(0, 30);
  const record = { schema: 2, at: Date.now(), results, errors: outcomes.filter((x) => x.error).map((x) => ({ store: x.store, message: x.error })) };
  discoveryCache.searches[key] = record;
  saveDiscoveryCache();
  return record;
}
async function getWeeklyGames() {
  if (discoveryCache.weekly?.schema === 3 && Date.now() - discoveryCache.weekly.at < WEEKLY_CACHE_TTL) return discoveryCache.weekly.value;
  const fetchChartPage = async (url) => {
    const response = await fetch(url, { headers: { 'user-agent': 'UmbrellaLib/1.8 game discovery', 'accept-language': 'en-CA,en;q=0.9' }, signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw Error(`Steam weekly chart returned HTTP ${response.status}`);
    const html = await response.text();
    if (html.length > 8_000_000) throw Error('Steam weekly chart response was too large.');
    const match = html.match(/<script[^>]+id="valve-ssr-data"[^>]*>([\s\S]*?)<\/script>/i);
    if (!match) throw Error('Steam weekly chart data was unavailable.');
    return JSON.parse(match[1]);
  };
  const overview = await fetchChartPage('https://store.steampowered.com/charts/topselling/CA');
  const menu = JSON.parse(overview.loaderData?.[1] || '{}');
  const weeklyHref = menu.rgSections?.find((section) => section.strModifier === 'weekly')?.rgItems?.[0]?.strHref;
  const weeklyUrl = new URL(weeklyHref || 'https://store.steampowered.com/charts/topsellers/CA', 'https://store.steampowered.com');
  if (weeklyUrl.origin !== 'https://store.steampowered.com' || !/^\/charts\/topsellers\/CA(?:\/\d{4}-\d{1,2}-\d{1,2})?\/?$/i.test(weeklyUrl.pathname)) throw Error('Steam weekly chart link was invalid.');
  const page = await fetchChartPage(weeklyUrl.href);
  const queries = JSON.parse(page.renderContext?.queryData || '{}').queries || [];
  const weekly = queries.find((entry) => entry.queryKey?.[0] === 'ChartsWeeklyTopSellers' && entry.queryKey?.[1] === 'CA' && entry.queryKey?.[2] === 'latest' && Array.isArray(entry.state?.data?.rgRanks))
    || queries.filter((entry) => entry.queryKey?.[0] === 'ChartsWeeklyTopSellers' && entry.queryKey?.[1] === 'CA' && Array.isArray(entry.state?.data?.rgRanks)).sort((a, b) => Number(b.state.data.rtWeekStart || 0) - Number(a.state.data.rtWeekStart || 0))[0];
  if (!weekly) throw Error('Steam has not published a weekly chart for Canada yet.');
  const details = new Map(), assets = new Map();
  for (const entry of queries) {
    const key = entry.queryKey || [];
    const matchId = key[0] === 'StoreItem' && String(key[1] || '').match(/^app_(\d{1,12})$/);
    if (!matchId) continue;
    if (key[2] === 'default_info' && entry.state?.data?.success && entry.state.data.visible) details.set(matchId[1], entry.state.data);
    if (key[2] === 'include_assets' && entry.state?.data?.library_capsule) assets.set(matchId[1], entry.state.data);
  }
  const games = weekly.state.data.rgRanks.map((rank) => {
    const id = safeSteamId(rank.itemKey?.appid);
    const item = id && details.get(id);
    if (!id || !item || item.type !== 0 || !String(item.name || '').trim()) return null;
    const purchase = item.best_purchase_option || {};
    const cents = Number(purchase.final_price_in_cents);
    const initialCents = Number(purchase.initial_price_in_cents);
    const discount = Array.isArray(purchase.active_discounts) ? purchase.active_discounts.reduce((best, entry) => Math.max(best, Number(entry.discount_percent) || 0), 0) : 0;
    const artwork = assets.get(id);
    const assetUrl = (filename) => {
      const safeFile = String(filename || '');
      if (!/^[a-z\d._/-]+$/i.test(safeFile) || safeFile.includes('..') || !artwork?.asset_url_format || !page.Config?.STORE_ITEM_BASE_URL) return null;
      try { return safeImageUrl(new URL(String(artwork.asset_url_format).replaceAll('${FILENAME}', safeFile), page.Config.STORE_ITEM_BASE_URL).href); } catch { return null; }
    };
    const previous = Number(rank.nRankLastWeek) || 0;
    const start = Number(weekly.state.data.rtWeekStart) || 0;
    return {
      id, name: String(item.name).trim(), rank: Number(rank.nRank), lastWeekRank: previous,
      movement: previous <= 0 ? 'new' : previous > rank.nRank ? 'up' : previous < rank.nRank ? 'down' : 'same',
      movementBy: previous > 0 ? Math.abs(previous - Number(rank.nRank)) : 0,
      weeks: Number(rank.nConsecutiveWeeks) || 0,
      price: Number.isFinite(cents) ? cents / 100 : null,
      originalPrice: Number.isFinite(initialCents) ? initialCents / 100 : null,
      discountPercent: discount, onSale: discount > 0 || Array.isArray(purchase.active_discounts) && purchase.active_discounts.length > 0 || Number.isFinite(cents) && Number.isFinite(initialCents) && cents < initialCents, freeToPlay: item.is_free === true || Number.isFinite(cents) && cents === 0 || /free\s*(to\s*)?play/i.test(String(purchase.formatted_final_price || '')),
      cover: assetUrl(artwork?.library_capsule) || safeImageUrl(`https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/library_600x900.jpg`),
      fallbackCover: assetUrl(artwork?.main_capsule),
      url: `https://store.steampowered.com/app/${id}/`, weekOf: start ? new Date(start * 1000).toISOString().slice(0, 10) : null,
    };
  }).filter(Boolean).slice(0, 40);
  if (!games.length) throw Error('Steam did not return game details for this week’s chart.');
  const value = { games, weekOf: games[0].weekOf, source: 'Steam weekly top sellers · Canada' };
  discoveryCache.weekly = { schema: 3, at: Date.now(), value };
  saveDiscoveryCache();
  return value;
}
function findSearchResult(id) {
  for (const entry of Object.values(discoveryCache.searches || {})) {
    const found = (entry.results || []).find((item) => item.id === id);
    if (found) return found;
  }
  return null;
}
async function ensureWeeklySearchResult(id) {
  const appid = safeSteamId(String(id || '').replace(/^weekly:/, ''));
  if (!appid) throw Error('This weekly game link is invalid.');
  const weekly = await getWeeklyGames();
  const game = weekly.games.find((item) => item.id === appid);
  if (!game) throw Error('This game is no longer on the weekly chart.');
  const searchId = `weekly:${appid}`;
  if (findSearchResult(searchId)) return searchId;
  const config = await storeSearchConfig();
  const result = { id: searchId, name: game.name, cover: game.cover, fallbackCover: game.fallbackCover, stores: {
    Steam: { id: appid, name: game.name, url: game.url, provider: 'Steam' },
  } };
  const otherStores = ['GOG', 'Epic'].filter((store) => config.selected[store] && config.installed[store]);
  if (otherStores.length) {
    try {
      const found = await runStoreSearch(game.name, otherStores);
      const exact = found.results.find((item) => normalizeTitle(item.name) === normalizeTitle(game.name));
      if (exact) result.stores = { ...exact.stores, ...result.stores };
    } catch {}
  }
  discoveryCache.searches[`weekly:${appid}`] = { at: Date.now(), results: [result], errors: [] };
  saveDiscoveryCache();
  return searchId;
}
async function steamDetails(id, expectedTitle) {
  const appid = safeSteamId(id);
  if (!appid) return null;
  const url = new URL('https://store.steampowered.com/api/appdetails');
  url.search = new URLSearchParams({ appids: appid, cc: 'ca', l: 'english' }).toString();
  const data = await timedJson(url);
  const record = data?.[appid];
  if (!record?.success || !record.data || normalizeTitle(record.data.name) !== normalizeTitle(expectedTitle)) return null;
  const d = record.data;
  return { name: d.name, description: String(d.short_description || '').slice(0, 500), cover: safeImageUrl(`https://cdn.cloudflare.steamstatic.com/steam/apps/${appid}/library_600x900.jpg`), fallbackCover: safeImageUrl(d.header_image), url: `https://store.steampowered.com/app/${appid}/`, price: d.price_overview ? { amount: Number(d.price_overview.final) / 100, originalAmount: Number(d.price_overview.initial) / 100, currency: d.price_overview.currency || 'CAD', discountPercent: Number(d.price_overview.discount_percent || 0), onSale: Number(d.price_overview.discount_percent) > 0 || Number(d.price_overview.initial) > Number(d.price_overview.final) } : null };
}
async function ggDealsPrice(appid, expectedTitle) {
  const key = String(settings.ggDealsKey || '').trim();
  if (!key || !safeSteamId(appid)) return null;
  const cached = discoveryCache.prices[appid];
  if (cached && Date.now() - cached.at < PRICE_CACHE_TTL) return cached.value;
  const url = new URL('https://api.gg.deals/v1/prices/by-steam-app-id/');
  url.search = new URLSearchParams({ ids: appid, key, region: 'ca' }).toString();
  const response = await timedJson(url);
  if (response?.success !== true) {
    const code = Number(response?.data?.code || response?.data?.status);
    const message = String(response?.data?.message || response?.data?.name || 'GG.deals rejected the request.');
    throw Error(code === 429 ? `GG.deals rate limit reached. ${message}` : `GG.deals: ${message}`);
  }
  const item = response.data?.[appid];
  if (!item) return null;
  // The API is keyed by the exact Steam app ID, so equivalent catalog titles
  // (subtitle punctuation, edition suffixes, etc.) must not suppress the record.
  if (typeof item.title !== 'string' || !item.title.trim()) return null;
  let attribution = 'https://gg.deals/';
  try { const target = new URL(item.url); if (target.protocol === 'https:' && target.hostname === 'gg.deals') attribution = target.href; } catch {}
  const p = item.prices || {};
  const value = { title: item.title, url: attribution, currency: String(p.currency || 'CAD'), currentRetail: p.currentRetail == null ? null : Number(p.currentRetail), currentKeyshops: p.currentKeyshops == null ? null : Number(p.currentKeyshops), historicalRetail: p.historicalRetail == null ? null : Number(p.historicalRetail), historicalKeyshops: p.historicalKeyshops == null ? null : Number(p.historicalKeyshops) };
  if ([value.currentRetail, value.currentKeyshops].some((price) => price != null && !Number.isFinite(price))) return null;
  discoveryCache.prices[appid] = { at: Date.now(), value };
  saveDiscoveryCache();
  return value;
}
async function searchGameDetails(id) {
  const result = findSearchResult(String(id || ''));
  if (!result) throw Error('Search result expired. Search for the title again.');
  const config = await storeSearchConfig();
  const direct = {};
  if (config.selected.Steam && config.installed.Steam && result.stores.Steam) {
    try { direct.Steam = await steamDetails(result.stores.Steam.id, result.stores.Steam.name); } catch {}
  }
  if (config.selected.GOG && config.installed.GOG && result.stores.GOG?.price) direct.GOG = result.stores.GOG;
  if (config.selected.Epic && config.installed.Epic && result.stores.Epic?.price) direct.Epic = result.stores.Epic;
  let gg = null, ggError = null;
  const hasKey = !!String(settings.ggDealsKey || '').trim();
  if (hasKey) {
    let steam = result.stores.Steam;
    if (!steam) {
      try {
        const candidates = await searchSteam(result.name);
        const exact = candidates.find((item) => normalizeTitle(item.name) === normalizeTitle(result.name));
        if (exact) steam = exact;
      } catch {}
    }
    if (steam) {
      try { gg = await ggDealsPrice(steam.id, steam.name); }
      catch (error) { ggError = String(error?.message || 'GG.deals prices could not be loaded.'); }
      if (!gg && !ggError) ggError = 'GG.deals has no price record for this game yet.';
    } else {
      ggError = 'GG.deals prices require a matching Steam listing. Store prices and the GG.deals search link are still available below.';
    }
  }
  const steam = direct.Steam;
  return { name: steam?.name || result.name, description: steam?.description || result.stores.Epic?.description || '', cover: steam?.cover || result.cover || null, fallbackCover: steam?.fallbackCover || result.fallbackCover || null,
    stores: result.stores, direct, gg, ggError, hasKey, installed: config.installed, selected: config.selected };
}
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function githubFetch(url, headers, timeoutMs, attempts = 3) {
  let lastError = null;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(timeoutMs) });
      if (![429, 500, 502, 503, 504].includes(response.status)) return response;
      lastError = Error(`HTTP ${response.status}`);
      await response.body?.cancel().catch(() => {});
    } catch (error) { lastError = error; }
    if (attempt + 1 < attempts) await wait(350 * (attempt + 1));
  }
  throw Error(`GitHub request failed after ${attempts} attempts: ${lastError?.message || 'network error'}`);
}
function releaseAssetUrl(item, tag, name) {
  try {
    const url = new URL(item?.browser_download_url || '');
    const expectedPrefix = `/RichUmbrella/UmbrellaLib/releases/download/${tag}/`;
    return url.protocol === 'https:' && url.hostname === 'github.com' && url.pathname.startsWith(expectedPrefix)
      && decodeURIComponent(url.pathname.slice(expectedPrefix.length)) === name ? url.href : null;
  } catch { return null; }
}
function emitUpdateProgress(progress) {
  process.stdout.write(`${JSON.stringify({ __event: 'update:progress', payload: progress })}\n`);
}
async function prunePortableUpdateStaging() {
  const parent = path.join(os.tmpdir(), 'UmbrellaLib-updates');
  try {
    const entries = await fs.promises.readdir(parent, { withFileTypes: true });
    const roots = [];
    for (const entry of entries) {
      if (!entry.isDirectory() || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(entry.name)) continue;
      const fullPath = path.join(parent, entry.name);
      try { roots.push({ fullPath, modified: (await fs.promises.stat(fullPath)).mtimeMs }); } catch {}
    }
    roots.sort((a, b) => b.modified - a.modified);
    const cutoff = Date.now() - 14 * 24 * 60 * 60 * 1000;
    await Promise.all(roots.map((root, index) => root.modified < cutoff || index >= 8
      ? fs.promises.rm(root.fullPath, { recursive: true, force: true }).catch(() => {}) : Promise.resolve()));
  } catch {}
}
async function latestPortableRelease() {
  const response = await githubFetch(RELEASE_API, { accept: 'application/vnd.github+json', 'user-agent': 'UmbrellaLib/2.0' }, 20000, 3);
  if (!response.ok) throw Error(`GitHub release check returned HTTP ${response.status}.`);
  const release = await response.json();
  const tag = String(release.tag_name || '');
  const parsed = parseReleaseVersion(tag);
  if (!parsed) throw Error('GitHub returned an invalid release version.');
  const version = `${parsed.major}.${parsed.minor}.${parsed.patch}${parsed.prerelease.length ? `-${parsed.prerelease.join('.')}` : ''}`;
  const assetName = `UmbrellaLib-v${version}.zip`;
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const zip = assets.find((item) => String(item.name || '').toLowerCase() === assetName.toLowerCase());
  const sig = assets.find((item) => String(item.name || '').toLowerCase() === `${assetName}.sig`.toLowerCase());
  const zipUrl = releaseAssetUrl(zip, tag, assetName);
  const sigUrl = releaseAssetUrl(sig, tag, `${assetName}.sig`);
  const asset = zip && zipUrl ? { name: assetName, url: zipUrl, size: Number(zip.size) || 0 } : null;
  const signatureAsset = sig && sigUrl ? { name: `${assetName}.sig`, url: sigUrl, size: Number(sig.size) || 0 } : null;
  const releaseUrl = /^https:\/\/github\.com\/RichUmbrella\/UmbrellaLib\/releases\//i.test(String(release.html_url || '')) ? release.html_url : 'https://github.com/RichUmbrella/UmbrellaLib/releases';
  return { version, notes: String(release.body || '').slice(0, 12000), url: releaseUrl,
    manifestAvailable: assets.some((item) => item.name === 'latest.json'), portableFallbackAvailable: !!asset,
    portableSignatureAvailable: !!asset && !!signatureAsset, asset, signatureAsset };
}
async function downloadPortableRelease(version) {
  const release = await latestPortableRelease();
  if (compareReleaseVersions(release.version, version) !== 0) throw Error('A newer release was published. Check for updates again before downloading.');
  if (!release.asset) throw Error('This release does not include a portable ZIP yet. Open the release page to download another available build.');
  if (!release.signatureAsset) throw Error('This release does not include a signed portable ZIP yet. It cannot be safely applied by the in-app updater.');
  await prunePortableUpdateStaging();
  const updateRoot = path.join(os.tmpdir(), 'UmbrellaLib-updates', crypto.randomUUID());
  await fs.promises.mkdir(updateRoot, { recursive: true });
  const temporaryArchive = path.join(updateRoot, `${release.asset.name}.download`);
  const temporarySignature = path.join(updateRoot, `${release.signatureAsset.name}.download`);
  const downloadAsset = async (asset, output, stage, expectedSize) => {
    const response = await githubFetch(asset.url, { 'user-agent': 'UmbrellaLib/2.0', accept: 'application/octet-stream' }, 300000, 2);
    if (!response.ok || !response.body) throw Error(`Portable ${stage} download returned HTTP ${response.status}.`);
    const declared = Number(response.headers.get('content-length')) || Number(asset.size) || 0;
    if (stage === 'signature' && declared > 8192) throw Error('The portable update signature file is unexpectedly large.');
    if (stage === 'download' && declared > 300_000_000) throw Error('The portable ZIP exceeds the supported download size.');
    emitUpdateProgress({ stage, loaded: 0, total: declared, message: stage === 'download' ? 'Downloading the signed portable package…' : 'Downloading its signature…' });
    let loaded = 0;
    const { pipeline } = require('node:stream/promises');
    const { Readable, Transform } = require('node:stream');
    const progress = new Transform({ transform(chunk, encoding, callback) {
      loaded += chunk.length;
      if (stage === 'download' && loaded > 300_000_000) { callback(Error('The portable ZIP exceeds the supported download size.')); return; }
      if (stage === 'download' && (loaded === chunk.length || loaded - (this.lastReported || 0) >= 1024 * 1024 || declared && loaded >= declared)) {
        this.lastReported = loaded;
        emitUpdateProgress({ stage, loaded, total: declared, message: 'Downloading the signed portable package…' });
      }
      if (stage === 'signature' && loaded > 8192) { callback(Error('The portable update signature file is unexpectedly large.')); return; }
      callback(null, chunk);
    } });
    await pipeline(Readable.fromWeb(response.body), progress, fs.createWriteStream(output, { flags: 'wx' }));
    if (expectedSize && loaded !== expectedSize) throw Error(`Portable ${stage} size did not match GitHub’s release metadata.`);
  };
  try {
    await downloadAsset(release.asset, temporaryArchive, 'download', release.asset.size);
    await downloadAsset(release.signatureAsset, temporarySignature, 'signature', release.signatureAsset.size);
    const archiveStat = await fs.promises.stat(temporaryArchive);
    const signatureStat = await fs.promises.stat(temporarySignature);
    if (!archiveStat.isFile() || archiveStat.size < 1024) throw Error('The downloaded portable ZIP is incomplete.');
    if (!signatureStat.isFile() || signatureStat.size < 100 || signatureStat.size > 8192) throw Error('The downloaded portable signature is incomplete.');
  } catch (error) {
    await fs.promises.rm(updateRoot, { recursive: true, force: true }).catch(() => {});
    throw error;
  }
  return { archivePath: temporaryArchive, signaturePath: temporarySignature, updateRoot, version: release.version, archiveName: release.asset.name };
}
const focusWindow = async (pid) => {
  if (process.platform !== 'win32' || !Number.isInteger(pid)) return true;
  const script = `
    Add-Type -TypeDefinition @'
      using System;
      using System.Runtime.InteropServices;
      public static class UmbrellaWindowFocus {
        [DllImport("user32.dll")] public static extern bool ShowWindowAsync(IntPtr hWnd, int nCmdShow);
        [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
      }
'@
    $target=${pid}
    for($i=0; $i -lt 32; $i++) {
      $p=Get-Process -Id $target -ErrorAction SilentlyContinue
      if(-not $p) { break }
      $h=$p.MainWindowHandle
      if($h -ne [IntPtr]::Zero) {
        [void][UmbrellaWindowFocus]::ShowWindowAsync($h, 9)
        if([UmbrellaWindowFocus]::SetForegroundWindow($h)) { [Console]::Write('focused'); exit 0 }
        break
      }
      Start-Sleep -Milliseconds 250
    }
    [Console]::Write('not-focused')`;
  return (await ps(script)) === 'focused';
};
const startInShell = async (target) => {
  if (!IS_WIN) {
    // xdg-open handles https: links, steam:// protocols and folders through
    // the user's default applications, replacing PowerShell Start-Process.
    const opened = await linux.openWithDesktop(target);
    if (!opened) throw Error(`No desktop handler is available for ${target}`);
    return;
  }
  return new Promise((resolve, reject) => {
    execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', `Start-Process '${String(target).replace(/'/g, "''")}'`], { windowsHide: true, timeout: 12000 }, (err) => err ? reject(err) : resolve());
  });
};

// Freedesktop icon lookup replaces the PowerShell System.Drawing /
// SHGetFileInfo pass on Linux. Images and .desktop Icon= entries are used
// when available; a generated tile keeps every library entry presentable.
async function linuxFileIcon(file, out) {
  let sharp = null;
  try { sharp = require('sharp'); } catch {}
  let source = file;
  let name = path.basename(file, path.extname(file));
  if (/\.desktop$/i.test(file)) {
    try {
      const entry = linux.parseDesktopEntry(fs.readFileSync(file, 'utf8'), file);
      if (entry.name) name = entry.name;
      const resolved = await linux.resolveDesktopIcon(entry.icon);
      if (resolved) source = resolved;
    } catch {}
  }
  if (source && fs.existsSync(source) && /\.(png|jpe?g|webp|ico|svg|bmp)$/i.test(source) && sharp) {
    try { await sharp(source).resize(128, 128, { fit: 'contain', background: '#00000000' }).png().toFile(out); return true; } catch {}
  }
  if (sharp) {
    try {
      const letter = String(name || '?').replace(/[<>&"']/g, '').slice(0, 1).toUpperCase();
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" rx="18" fill="#2563a6"/><text x="64" y="88" font-family="sans-serif" font-size="76" font-weight="bold" fill="#ffffff" text-anchor="middle">${letter}</text></svg>`;
      await sharp(Buffer.from(svg)).png().toFile(out);
      return true;
    } catch {}
  }
  try {
    const { encodePng } = require('./scanner.cjs');
    const pixels = Buffer.alloc(64 * 64 * 4);
    for (let i = 0; i < pixels.length; i += 4) { pixels[i] = 37; pixels[i + 1] = 99; pixels[i + 2] = 166; pixels[i + 3] = 255; }
    fs.writeFileSync(out, encodePng(64, 64, pixels));
    return true;
  } catch { return false; }
}

const app = {
  getPath: (key) => {
    if (!IS_WIN) {
      if (key === 'desktop') {
        const desktopDir = process.env.XDG_DESKTOP_DIR || path.join(linux.HOME, 'Desktop');
        return fs.existsSync(desktopDir) ? desktopDir : linux.HOME;
      }
      return dir;
    }
    return key === 'desktop' ? path.join(process.env.USERPROFILE || '', 'Desktop') : dir;
  },
  getFileIcon: async (file) => {
    const st = fs.statSync(file);
    const key = crypto.createHash('sha1').update(`${norm(file)}|${st.size}|${st.mtimeMs}`).digest('hex');
    const out = path.join(dir, 'icons', `file-${key}.png`);
    if (!IS_WIN) {
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await linuxFileIcon(file, out);
      return { isEmpty: () => !fs.existsSync(out), toPNG: () => fs.existsSync(out) ? fs.readFileSync(out) : Buffer.alloc(0) };
    }
    if (!fs.existsSync(out)) {
      const safeFile = file.replace(/'/g, "''"), safeOut = out.replace(/'/g, "''");
      await ps(`
        Add-Type -AssemblyName System.Drawing
        $source='${safeFile}'; $output='${safeOut}'
        try {
          $ext=[IO.Path]::GetExtension($source)
          if($ext -ieq '.ico') { $i=[System.Drawing.Icon]::new($source); $b=$i.ToBitmap(); $b.Save($output,[Drawing.Imaging.ImageFormat]::Png); $b.Dispose(); $i.Dispose() }
          elseif($ext -match '^\.(png|jpe?g|bmp)$') { $b=[Drawing.Image]::FromFile($source); $b.Save($output,[Drawing.Imaging.ImageFormat]::Png); $b.Dispose() }
          elseif($ext -ieq '.exe') { $i=[Drawing.Icon]::ExtractAssociatedIcon($source); if($i){$b=$i.ToBitmap();$b.Save($output,[Drawing.Imaging.ImageFormat]::Png);$b.Dispose();$i.Dispose()} }
        } catch {}
        if(-not (Test-Path -LiteralPath $output)) {
          try {
            Add-Type -TypeDefinition @'
              using System;
              using System.Runtime.InteropServices;
              using System.Text;
              public class UmbrellaShellIcon {
                [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Auto)]
                public struct SHFILEINFO { public IntPtr hIcon; public int iIcon; public uint dwAttributes; [MarshalAs(UnmanagedType.ByValTStr, SizeConst=260)] public string szDisplayName; [MarshalAs(UnmanagedType.ByValTStr, SizeConst=80)] public string szTypeName; }
                [DllImport("shell32.dll", CharSet=CharSet.Auto)] public static extern IntPtr SHGetFileInfo(string path, uint attributes, ref SHFILEINFO info, uint size, uint flags);
                [DllImport("user32.dll")] public static extern bool DestroyIcon(IntPtr icon);
              }
'@
            $info=New-Object UmbrellaShellIcon+SHFILEINFO
            $size=[Runtime.InteropServices.Marshal]::SizeOf([type][UmbrellaShellIcon+SHFILEINFO])
            [void][UmbrellaShellIcon]::SHGetFileInfo($source,0,[ref]$info,$size,0x100)
            if($info.hIcon -ne [IntPtr]::Zero) { $i=[Drawing.Icon]::FromHandle($info.hIcon); $b=$i.ToBitmap(); $b.Save($output,[Drawing.Imaging.ImageFormat]::Png); $b.Dispose(); [void][UmbrellaShellIcon]::DestroyIcon($info.hIcon) }
          } catch {}
        }`);
    }
    return { isEmpty: () => !fs.existsSync(out), toPNG: () => fs.existsSync(out) ? fs.readFileSync(out) : Buffer.alloc(0) };
  },
};
const shell = {
  readShortcutLink: async (file) => {
    if (!IS_WIN) {
      let entry;
      try { entry = linux.parseDesktopEntry(fs.readFileSync(file, 'utf8'), file); } catch {}
      if (!entry || !entry.exec) throw Error('Shortcut target not found');
      const target = linux.desktopExecutable(entry);
      if (!target) throw Error('Shortcut target not found');
      return { target, args: linux.desktopArgs(entry), workingDir: entry.workingDir, name: entry.name, icon: await linux.resolveDesktopIcon(entry.icon) };
    }
    const f = file.replace(/'/g, "''");
    const result = await ps(`$s=(New-Object -ComObject WScript.Shell).CreateShortcut('${f}'); [Console]::Write($s.TargetPath)`);
    if (!result) throw Error('Shortcut target not found');
    return { target: result };
  },
  openExternal: async (url) => startInShell(url),
  openPath: async (target) => { await startInShell(target); return ''; },
};
function argsOf(value) { const out = []; const re = /"([^"]+)"|'([^']+)'|(\S+)/g; let m; while ((m = re.exec(value || ''))) out.push(m[1] || m[2] || m[3]); return out; }
// Resolve a stored custom art value to a URL the webview can load, or null
// when it cannot be used (so the caller falls back to base art instead of a
// dead URL). https:// passes through; file:// is stat-checked via
// fileURLToPath (a remote host or bad escapes used to throw later in the
// scan); plain paths must exist as files, resolved against userData first
// (where the icon cache lives) and then the process cwd. The overnight fix
// only did this for covers; icons went through bare pathToFileURL, which
// mangled https:// and file:// values and threw on non-strings.
function toArtUrl(raw) {
  const value = String(raw || '').trim();
  if (!value) return null;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('file://')) {
    try { return isFile(fileURLToPath(value)) ? value : null; } catch { return null; }
  }
  const candidates = path.isAbsolute(value) ? [value] : [path.join(dir, value), value];
  for (const candidate of candidates) if (isFile(candidate)) return pathToFileURL(candidate).href;
  return null;
}
// artSource values the scanner itself assigns (see resolveArt): a cover
// source proves the cover was scan-discovered, an icon source proves the
// icon was. 'custom'/'custom-icon' are set only by customize() below.
const COVER_SOURCES = new Set(['sgdb', 'folder', 'gog', 'steam-cache', 'steam-cdn']);
const ICON_SOURCES = new Set(['icon:sgdb', 'icon:folder-ico', 'icon:shortcut', 'icon:exe', 'icon:cemu', 'icon:gog']);
// A stored base file is stale when it is missing (so the scan just
// produced a local file for the same slot) or when it is a remote URL and
// the scan just produced a local file: adopting the fresh file keeps
// custom:clear and later scans from restoring a dead or remote URL over
// art the scan already localized. A custom override is never adopted: the
// guard below (cover !== custCoverUrl, or a known scan source) still
// applies, and a dead custom override resolves to null.
const baseArtIsStale = (base, fresh) => {
  if (!base) return true;
  if (typeof fresh !== 'string' || !fresh.startsWith('file:')) return false;
  if (base === fresh) return false;
  if (/^https?:\/\//i.test(base)) return true;
  try { return !isFile(fileURLToPath(base)); } catch { return true; }
};
function customize(game) {
  if (game.baseName === undefined) { game.baseName = game.name; game.baseCover = game.cover || null; game.baseIcon = game.icon || null; game.baseArtSource = game.artSource || null; }
  else if (!IS_WIN) {
    // Streaming scan progress can hydrate an entry before its artwork pass
    // finishes. Keep artwork discovered later in the same scan on Linux.
    // Never adopt a custom override as base art: a custom cover/icon on a
    // game with no discovered art would otherwise be baked into
    // baseCover/baseIcon, so custom:clear could never remove it again. The
    // comparison is against the override's resolved URL (not just "an entry
    // exists"): a dead override resolves to null, so newly discovered art is
    // still adopted; the clear/set/apply call sites pre-reset the object so
    // a lingering old custom URL never reaches this branch.
    // Exception (2026-12-08 round 2): when the incoming artSource names a
    // scan source for that kind of art, the scan independently discovered
    // this same file (e.g. the user picked an SGDB grid in the finder that
    // the scan also finds) — it IS base art, so adopt it even though it
    // equals the custom URL; otherwise custom:clear blanks the tile until
    // the next full scan. An unknown/absent artSource stays conservative
    // (skip): only a known scan source proves independent discovery.
    const custCoverUrl = customizations[game.id]?.cover ? toArtUrl(customizations[game.id].cover) : null;
    const custIconUrl = customizations[game.id]?.icon ? toArtUrl(customizations[game.id].icon) : null;
    if (baseArtIsStale(game.baseCover, game.cover) && game.cover && (game.cover !== custCoverUrl || COVER_SOURCES.has(game.artSource))) { game.baseCover = game.cover; if ((game.baseArtSource === undefined || game.baseArtSource === null) && game.artSource !== 'custom' && game.artSource !== 'custom-icon') game.baseArtSource = game.artSource || null; }
    if (baseArtIsStale(game.baseIcon, game.icon) && game.icon && (game.icon !== custIconUrl || ICON_SOURCES.has(game.artSource))) { game.baseIcon = game.icon; if ((game.baseArtSource === undefined || game.baseArtSource === null) && game.artSource !== 'custom' && game.artSource !== 'custom-icon') game.baseArtSource = game.artSource || null; }
  }
  // Legacy entries predate baseArtSource: adopt the current source as the
  // base one when no custom entry exists (a 'custom' label with no custom
  // entry is definitionally stale, so adopt null instead).
  if (game.baseArtSource === undefined && !customizations[game.id]) game.baseArtSource = (game.artSource === 'custom' || game.artSource === 'custom-icon') ? null : (game.artSource || null);
  game.name = game.baseName; game.cover = game.baseCover; game.icon = game.baseIcon; if (game.baseArtSource !== undefined) game.artSource = game.baseArtSource; game.favorite = false; game.hidden = false; game.customArgs = []; game.customName = null; game.customCover = null; game.customIcon = null; game.customArgsStr = ''; game.lastArt = null;
  const c = customizations[game.id]; if (!c) return;
  if (c.name) { game.name = c.name; game.customName = c.name; }
  if (c.cover) {
    const raw = String(c.cover).trim();
    const url = toArtUrl(raw);
    game.customCover = raw;
    if (url) { game.cover = url; game.artSource = 'custom'; }
  }
  if (c.icon) {
    const raw = String(c.icon).trim();
    const url = toArtUrl(raw);
    game.customIcon = raw;
    if (url) { game.icon = url; if (game.artSource !== 'custom') game.artSource = 'custom-icon'; }
  }
  if (c.lastArt === 'cover' || c.lastArt === 'icon') game.lastArt = c.lastArt;
  if (c.favorite) game.favorite = true; if (c.hidden) game.hidden = true;
  if (c.launchArgs) { game.customArgs = argsOf(c.launchArgs); game.customArgsStr = c.launchArgs; }
}
const compact = (g) => ({ id:g.id,name:g.name,launcher:g.launcher,cover:g.cover||null,coverAlt:g.coverAlt||null,icon:g.icon||null,customIcon:g.customIcon||null,lastArt:g.lastArt||null,favorite:!!g.favorite,hidden:!!g.hidden,launchable:!!g.launchable,artSource:g.artSource||null,lastPlayed:g.lastPlayed||null,playCount:g.playCount||0,firstSeen:g.firstSeen||null });
const compactLibrary = () => library.map(compact);
const SCAN_CACHE_MS = 10 * 60 * 1000;
const SCAN_SCHEMA = 2;
function scanCacheIsFresh() {
  const metadata = json(scanMetaFile, null);
  const last = metadata?.completedAt;
  return metadata?.schema === SCAN_SCHEMA && Number.isFinite(last) && Date.now() - last < SCAN_CACHE_MS;
}
async function scan(rescanPass = 0) {
  save(scanStateFile, { pid: process.pid, startedAt: Date.now() });
  // Re-read customizations from disk: a custom cover/icon applied while a
  // scan was already running must not be clobbered by this scan's stale
  // in-memory map when it saves library.json on completion.
  customizations = json(customFile, {});
  const prior = new Map(library.map((g) => [g.id, g.firstSeen]));
  try {
    const report = (p) => {
      if (Array.isArray(p.newGames) && p.newGames.length) {
        const byId = new Map(library.map((g) => [g.id, g]));
        for (const g of p.newGames) byId.set(g.id, g);
        library = [...byId.values()];
        hydrate(library, prior);
        library.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
        save(historyFile, history); save(cacheFile, library);
      }
      if (Array.isArray(p.completeGames)) {
        const before = JSON.stringify(compactLibrary());
        manualGames = getManualGames();
        library = mergeManualGames(p.completeGames);
        history = { ...history, ...json(historyFile, {}) };
        hydrate(library, prior);
        library.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
        save(historyFile, history); save(cacheFile, library);
        save(scanMetaFile, { schema: SCAN_SCHEMA, completedAt: Date.now(), gameCount: library.length });
        if (before !== JSON.stringify(compactLibrary())) console.log(JSON.stringify({ __event: 'library:update', payload: compactLibrary() }));
      }
      const { newGames, completeGames, ...progress } = p;
      console.log(JSON.stringify({ __event: 'scan:progress', payload: progress }));
    };
    manualGames = getManualGames();
    library = await scanAll({ app, shell, userData: dir, iconDir: path.join(dir, 'icons'), settings, cachedLibrary: library, manualGames }, report, (e) => console.log(JSON.stringify({ __event: 'scan:error', payload: e })));
    const storedSettings = json(settingsFile, null);
    if (storedSettings) {
      const latestSettings = normalizeSettings(storedSettings);
      const scanSettingsChanged = scanSettingsSignature(latestSettings) !== scanSettingsSignature(settings);
      settings = latestSettings;
      if (scanSettingsChanged && rescanPass < 1) return await scan(rescanPass + 1);
    }
    manualGames = getManualGames();
    library = mergeManualGames(library);
    const now = Date.now();
    history = { ...history, ...json(historyFile, {}) };
    // Re-read once more before the final write-back, so a custom cover/icon
    // applied while the scan was running is in the saved library, not just
    // in customizations.json waiting for the next process to re-apply it.
    customizations = json(customFile, {});
    hydrate(library, prior, now);
    save(historyFile, history); save(cacheFile, library); return compactLibrary();
  } finally { try { const state = json(scanStateFile, null); if (state?.pid === process.pid) fs.unlinkSync(scanStateFile); } catch {} }
}
function hydrate(games, prior = new Map(), now = Date.now()) {
  // Re-read from disk: a custom cover/icon applied while a scan was running
  // (each bridge request is a fresh process) must survive this scan's
  // hydrate + save(cacheFile), not be reset by the stale in-memory map.
  customizations = json(customFile, {});
  for (const g of games) {
    const h = history[g.id] || { playCount: 0 };
    h.firstSeen ||= prior.get(g.id) || g.firstSeen || now;
    history[g.id] = h;
    g.firstSeen = h.firstSeen; g.playCount = h.playCount || 0; g.lastPlayed = h.lastPlayed || null;
    customize(g);
  }
}
// Each bridge request gets a fresh Node process. Reapply disk-backed per-game
// customizations to the cached library before serving a request, even when a
// recent scan is skipped.
hydrate(library);
library = mergeManualGames(library);
hydrate(library);
// Migrate already-saved custom icons out of formats the webview cannot
// render (a .ico picked before download normalization existed - e.g.
// Balatro's dl-a48348f7c1f975ee.ico): normalize the file in place and
// repoint the stored paths, so the existing pick starts displaying without
// the user re-picking it. Runs on every bridge invocation but only touches
// entries whose icon file is actually non-displayable, and saves nothing
// when there is nothing to migrate.
{
  let migrated = false;
  let checkedIcons = 0;
  let migratedCount = 0;
  for (const [id, c] of Object.entries(customizations || {})) {
    if (!c || typeof c !== 'object' || typeof c.icon !== 'string') continue;
    const raw = c.icon.trim();
    if (!raw || /^https?:\/\//i.test(raw)) continue;
    checkedIcons++;
    let file;
    try { file = raw.startsWith('file://') ? fileURLToPath(raw) : (path.isAbsolute(raw) ? raw : path.join(dir, raw)); } catch { continue; }
    const normalized = normalizeIconFile(file);
    if (normalized === file) continue;
    diagnosticsLog('INFO', 'migration', `migration game=${id} old=${path.basename(file)} new=${path.basename(normalized)}`);
    c.icon = normalized;
    const g = library.find((x) => x.id === id);
    if (g) {
      if (g.customIcon) g.customIcon = normalized;
      try { const oldUrl = pathToFileURL(file).href; if (g.icon === oldUrl) g.icon = pathToFileURL(normalized).href; } catch {}
    }
    migrated = true;
    migratedCount++;
  }
  // Log only when something actually migrated: each bridge invocation is a
  // fresh Node process, so the old `checkedIcons > 0` condition logged
  // `migration checked=1 migrated=0` on every single call.
  // Most-recent-pick-wins (2026-12-09): entries picked before stamping
  // existed carry both a cover and an icon but no lastArt, so the tile
  // rule cannot tell which was picked last. Infer it once from the
  // files' modification times: the most recently written file is the
  // most recent pick. A missing file loses to the one that exists; a
  // tie or two missing files leaves the entry unstamped (old icon-wins
  // behavior). Runs on every bridge invocation but only touches
  // unstamped entries, and saves nothing when there is nothing to stamp.
  let stampedCount = 0;
  for (const [id, c] of Object.entries(customizations || {})) {
    if (!c || typeof c !== 'object' || c.lastArt === 'cover' || c.lastArt === 'icon') continue;
    if (typeof c.cover !== 'string' || typeof c.icon !== 'string') continue;
    const coverRaw = c.cover.trim(); const iconRaw = c.icon.trim();
    if (!coverRaw || !iconRaw || /^https?:\/\//i.test(coverRaw) || /^https?:\/\//i.test(iconRaw)) continue;
    const resolveStampFile = (raw) => { try { return raw.startsWith('file://') ? fileURLToPath(raw) : (path.isAbsolute(raw) ? raw : path.join(dir, raw)); } catch { return null; } };
    const coverFile = resolveStampFile(coverRaw); const iconFile = resolveStampFile(iconRaw);
    let coverTime = null; let iconTime = null;
    try { if (coverFile) coverTime = fs.statSync(coverFile).mtimeMs; } catch {}
    try { if (iconFile) iconTime = fs.statSync(iconFile).mtimeMs; } catch {}
    let pick = null;
    if (coverTime !== null && iconTime !== null) { if (coverTime > iconTime) pick = 'cover'; else if (iconTime > coverTime) pick = 'icon'; }
    else if (coverTime !== null) pick = 'cover';
    else if (iconTime !== null) pick = 'icon';
    if (!pick) continue;
    c.lastArt = pick;
    const g = library.find((x) => x.id === id);
    if (g) g.lastArt = pick;
    diagnosticsLog('INFO', 'migration', `migration game=${id} lastArt=${pick} (inferred from file mtimes)`);
    stampedCount++;
  }
  if (stampedCount > 0) diagnosticsLog('INFO', 'migration', `migration lastArt stamped=${stampedCount}`);
  if (migratedCount > 0) diagnosticsLog('INFO', 'migration', `migration checked=${checkedIcons} migrated=${migratedCount}`);
  if (migrated || stampedCount > 0) { save(customFile, customizations); save(cacheFile, library); }
}
function isScanning() {
  const state = json(scanStateFile, null);
  if (!state?.pid) return false;
  // A scan state older than 30 minutes is stale even if its pid happens to
  // be alive again (pid reuse): without this, scans were blocked forever.
  if (Number.isFinite(state.startedAt) && Date.now() - state.startedAt > 30 * 60 * 1000) { try { fs.unlinkSync(scanStateFile); } catch {} return false; }
  try { process.kill(state.pid, 0); return true; } catch { try { fs.unlinkSync(scanStateFile); } catch {} return false; }
}
async function testGGDealsKey(key) {
  const apiKey = String(key || '').trim();
  if (!apiKey) return { ok: false, message: 'Enter a key first.' };
  const url = new URL('https://api.gg.deals/v1/prices/by-steam-app-id/');
  url.search = new URLSearchParams({ ids: '570', key: apiKey, region: 'ca' }).toString();
  try {
    const response = await timedJson(url);
    if (response?.success === true) return { ok: true, message: 'Key works.' };
    const detail = String(response?.data?.message || response?.data?.name || 'GG.deals rejected the request.');
    return { ok: false, message: `Key rejected: ${detail}` };
  } catch (error) {
    return { ok: false, message: String(error?.message || 'Could not reach GG.deals.') };
  }
}
async function act(action, p = {}) {
  switch (action) {
    case 'updater:check-portable': {
      const release = await latestPortableRelease();
      const current = String(p.currentVersion || '1.8.0').replace(/^v/i, '');
      return { ...release, available: compareReleaseVersions(release.version, current) > 0, portable: true };
    }
    case 'updater:check-installer': {
      const release = await latestPortableRelease();
      const current = String(p.currentVersion || '1.8.0').replace(/^v/i, '');
      return { ...release, available: compareReleaseVersions(release.version, current) > 0, portable: false, manifestMissing: !release.manifestAvailable };
    }
    case 'updater:download-portable': return downloadPortableRelease(p.version);
    case 'news:get': return getGameNews(p);
    case 'news:article': return fetchNewsArticle(p.url);
    case 'news:article-page': return fetchNewsArticlePage(p.url, p.publisherHost);
    case 'news:resolve': return resolveGoogleNewsPublisherUrl(p.articleId, p.timestamp, p.signature);
    case 'library:get': return { games: compactLibrary(), scanning: isScanning() };
    case 'scan:start': return isScanning() ? compactLibrary() : scan();
    case 'scan:background': return isScanning() || scanCacheIsFresh() ? compactLibrary() : scan();
    case 'game:get': return library.find((g) => g.id === p.id) || null;
    case 'game:artwork-search': {
      const game = library.find((g) => g.id === p.id);
      if (!game) throw Error('Game not found in the library.');
      return searchArtworkCandidates(game, settings.sgdbKey);
    }
    case 'game:artwork-apply': {
      const game = library.find((g) => g.id === p.id);
      if (!game) throw Error('Game not found in the library.');
      let url;
      try { url = new URL(String(p.url || '')); } catch { diagnosticsLog('WARN', 'apply', `apply failed game=${game.id} reason=invalid-url`); throw Error('Choose a valid image from the image finder.'); }
      if (url.protocol !== 'https:' || !(url.hostname === 'steamgriddb.com' || url.hostname.endsWith('.steamgriddb.com'))) { diagnosticsLog('WARN', 'apply', `apply failed game=${game.id} reason=not-steamgriddb url=${stripLogUrl(p.url)}`); throw Error('The selected image is not from SteamGridDB.'); }
      // SGDB CDN URLs encode the asset type in the path (/icon/ vs /grid/):
      // the finder offers both covers and icons, and the bridge passes only
      // the URL, so the kind is derived here rather than from the frontend.
      const kind = /^\/icon\//.test(url.pathname) ? 'icon' : 'cover';
      const file = await downloadToCache({ iconDir: path.join(dir, 'icons') }, url.href);
      if (!file) { diagnosticsLog('WARN', 'apply', `apply failed game=${game.id} kind=${kind} reason=download-failed url=${stripLogUrl(url.href)}`); throw Error('Could not download that image. Check your internet connection and try another image.'); }
      if (kind === 'icon') customizations[game.id] = { ...(customizations[game.id] || {}), icon: file, lastArt: 'icon' };
      else customizations[game.id] = { ...(customizations[game.id] || {}), cover: file, lastArt: 'cover' };
      game.cover = game.baseCover; game.icon = game.baseIcon; customize(game); save(customFile, customizations); save(cacheFile, library);
      diagnosticsLog('INFO', 'apply', `apply ok game=${game.id} kind=${kind} file=${path.basename(file)}`);
      return { games: compactLibrary(), cover: kind === 'icon' ? null : file, icon: kind === 'icon' ? file : null };
    }
    case 'manual:add': {
      const exe = typeof p.exe === 'string' ? path.normalize(p.exe.trim()) : '';
      if (!validGameExecutable(exe)) throw Error(IS_WIN ? 'Choose an existing game .exe file.' : 'Choose an existing game executable file.');
      const name = String(p.name || '').trim() || path.basename(exe, path.extname(exe));
      const entry = { name, exe };
      const prior = manualGames.findIndex((game) => norm(game.exe || '') === norm(exe));
      if (prior >= 0) manualGames[prior] = entry; else manualGames.push(entry);
      save(manualGamesFile, manualGames);
      library = mergeManualGames(library);
      hydrate(library);
      save(historyFile, history); save(cacheFile, library);
      return compactLibrary();
    }
    case 'game:refresh-art': {
      const g = library.find((x) => x.id === p.id); if (!g) return compactLibrary();
      await refreshArt({ app, shell, userData: dir, iconDir: path.join(dir, 'icons'), settings }, g);
      // refreshArt restores the previous art when every source fails, so only
      // adopt refreshed art that actually exists and only for fields the user
      // has not custom-overridden; the old code nulled baseCover/baseIcon on
      // any failed refresh, blanking the tile until the next full scan.
      // Only stamp a scan-derived cover source as the base source: after a
      // total-failure refresh, g.artSource can be the restored 'custom'
      // label, and stamping that into baseArtSource made the stale label
      // survive custom:clear. An 'icon:*' source describes the icon, not
      // the cover, so the cover branch leaves baseArtSource alone then.
      const cust = customizations[g.id] || {};
      const custCoverUrl = cust.cover ? toArtUrl(cust.cover) : null;
      const custIconUrl = cust.icon ? toArtUrl(cust.icon) : null;
      if (g.cover && g.cover !== custCoverUrl) { g.baseCover = g.cover; if (g.artSource && !g.artSource.startsWith('icon:') && g.artSource !== 'custom' && g.artSource !== 'custom-icon') g.baseArtSource = g.artSource; }
      if (g.icon && g.icon !== custIconUrl) { g.baseIcon = g.icon; if (!g.cover && g.artSource && g.artSource.startsWith('icon:')) g.baseArtSource = g.artSource; }
      customize(g); save(cacheFile, library); return compactLibrary();
    }
    case 'settings:get': return settings;
    case 'settings:auto-start': reloadSettings(); settings.autoStart = p.enabled === true; save(settingsFile, settings); return settings.autoStart;
    case 'settings:gamepass-badges': reloadSettings(); settings.showGamePassBadges = p.enabled === true; save(settingsFile, settings); return settings.showGamePassBadges;
    case 'gamepass:catalog': return getGamePassCatalog();
    case 'store-search:config': return storeSearchConfig();
    case 'store-search:metadata:get': return discoveryMetadata;
    case 'store-search:metadata:set': {
      const name = String(p.name || '').trim().slice(0, 160);
      const key = normalizeTitle(name);
      if (!key) throw Error('A game title is required to save owned status, tags, or notes.');
      const previous = discoveryMetadata[key] && typeof discoveryMetadata[key] === 'object' ? discoveryMetadata[key] : {};
      const owned = typeof p.owned === 'boolean' ? p.owned : previous.owned === true;
      const rawTags = Array.isArray(p.tags) ? p.tags : Array.isArray(previous.tags) ? previous.tags : [];
      const seenTags = new Set();
      const tags = rawTags.map((tag) => String(tag || '').trim().replace(/\s+/g, ' ').slice(0, 28))
        .filter((tag) => { const normalizedTag = tag.toLowerCase(); if (!normalizedTag || seenTags.has(normalizedTag)) return false; seenTags.add(normalizedTag); return true; }).slice(0, 8);
      const rawNote = typeof p.note === 'string' ? p.note : typeof previous.note === 'string' ? previous.note : '';
      const note = rawNote.trim().slice(0, 240);
      const value = { owned, tags, note };
      if (!owned && !tags.length && !note) delete discoveryMetadata[key];
      else discoveryMetadata[key] = value;
      save(discoveryMetadataFile, discoveryMetadata);
      return { key, value: discoveryMetadata[key] || { owned: false, tags: [], note: '' } };
    }
    case 'store-search:weekly': return getWeeklyGames();
    case 'store-search:open-weekly': { const appid=safeSteamId(p.id); if(!appid)return false; try { if((await storeSearchConfig()).installed.Steam) await shell.openExternal(`steam://store/${appid}`); else await shell.openExternal(`https://store.steampowered.com/app/${appid}/`); return true; } catch { try { await shell.openExternal(`https://store.steampowered.com/app/${appid}/`); return true; } catch { return false; } } }
    case 'store-search:search': {
      const query=String(p.query||'').trim().slice(0,100); if(query.length<2)return {results:[],errors:[]};
      const config=await storeSearchConfig(); const stores=searchStores.filter((store)=>config.selected[store]);
      if(!stores.length)return {results:[],errors:[],message:'Turn on at least one store to search.'};
      return runStoreSearch(query,stores);
    }
    case 'store-search:details': { const id=String(p.id||''); if(id.startsWith('weekly:')) await ensureWeeklySearchResult(id); return searchGameDetails(id); }
    case 'store-search:open': {
      const result=findSearchResult(String(p.id||'')); const store=String(p.store||''); const config=await storeSearchConfig();
      if(!result||!searchStores.includes(store)||!config.selected[store])return false;
      if(store==='Steam') {
        const appid=safeSteamId(result.stores.Steam?.id); if(!appid)return false;
        if(config.installed.Steam) { try { await shell.openExternal(`steam://store/${appid}`); return true; } catch {} }
        await shell.openExternal(`https://store.steampowered.com/app/${appid}/`); return true;
      }
      if(store==='Epic') {
        const epic=result.stores.Epic; if(!epic||!/^https:\/\/store\.epicgames\.com\/en-CA\/p\/[a-z0-9-]+$/i.test(epic.url||''))return false;
        await shell.openExternal(epic.url); return true;
      }
      const url=safeGogUrl(result.stores.GOG?.url); if(!url)return false;
      await shell.openExternal(url); return true;
    }
    case 'settings:status': { const d=p.draft||{};const emulators={};for(const k of ['Cemu','Dolphin']){const key=k==='Cemu'?'cemuExe':'dolphinExe';const detected=library.find(g=>g.launcher===k&&g.exe)?.exe||'';const file=d[key]||settings[key]||detected;emulators[k]={path:file,exists:!!file&&isFile(file)};}const folders=d.extraEmuFolders||settings.extraEmuFolders||[];const platforms=Object.fromEntries((Array.isArray(d.customPlatforms)?d.customPlatforms:settings.customPlatforms||[]).map(x=>[x.id,{exeExists:x.mode==='launcher'||validGameExecutable(x.exe),folderExists:isDirectory(x.gamesFolder)}]));return {emulators,folders:Object.fromEntries(folders.map(f=>[f,isDirectory(f)])),platforms}; }
    case 'settings:search-stores': { reloadSettings(); const stores=p.stores||{};settings.searchStores=Object.fromEntries(searchStores.map(store=>[store,stores[store]===true]));save(settingsFile,settings);return storeSearchConfig(); }
    case 'settings:set': { reloadSettings(); const s=p.settings||{};const customPlatforms=Array.isArray(s.customPlatforms)?s.customPlatforms.filter(x=>x&&typeof x.id==='string').map(x=>({id:x.id,name:String(x.name||'').trim().slice(0,60),mode:x.mode==='launcher'?'launcher':'emulator',exe:typeof x.exe==='string'?x.exe.trim():'',gamesFolder:typeof x.gamesFolder==='string'?x.gamesFolder.trim():'',args:typeof x.args==='string'?x.args.slice(0,500):'"{game}"'})):(Array.isArray(settings.customPlatforms)?settings.customPlatforms:[]);settings={...settings,cemuExe:typeof s.cemuExe==='string'?s.cemuExe:settings.cemuExe||'',dolphinExe:typeof s.dolphinExe==='string'?s.dolphinExe:settings.dolphinExe||'',extraEmuFolders:Array.isArray(s.extraEmuFolders)?s.extraEmuFolders.filter(Boolean):(Array.isArray(settings.extraEmuFolders)?settings.extraEmuFolders:[]),customPlatforms,scanAdditionalLaunchers:typeof s.scanAdditionalLaunchers==='boolean'?s.scanAdditionalLaunchers:settings.scanAdditionalLaunchers===true,sgdbKey:typeof s.sgdbKey==='string'?s.sgdbKey.trim().slice(0,200):settings.sgdbKey||'',ggDealsKey:typeof s.ggDealsKey==='string'?s.ggDealsKey.trim().slice(0,200):settings.ggDealsKey||'',searchStores:s.searchStores&&typeof s.searchStores==='object'?Object.fromEntries(searchStores.map(store=>[store,s.searchStores[store]===true])):settings.searchStores,autoUpdateCheck:typeof s.autoUpdateCheck==='boolean'?s.autoUpdateCheck:settings.autoUpdateCheck!==false,autoStart:settings.autoStart===true,showGamePassBadges:typeof s.showGamePassBadges==='boolean'?s.showGamePassBadges:settings.showGamePassBadges===true,sortBy:['name','lastPlayed','recentlyAdded','launcher'].includes(s.sortBy)?s.sortBy:(['name','lastPlayed','recentlyAdded','launcher'].includes(settings.sortBy)?settings.sortBy:'name'),sources:{...defaults().sources,...(settings.sources||{}),...(s.sources||{})}};save(settingsFile,settings);return isScanning()?compactLibrary():scan(); }
    case 'settings:reset': settings=defaults();save(settingsFile,settings);return isScanning()?compactLibrary():scan();
    case 'settings:test-key': return testSgdbKey(p.key||'');
    case 'settings:test-gg-key': return testGGDealsKey(p.key);
    case 'settings:sort': reloadSettings(); if(['name','lastPlayed','recentlyAdded','launcher'].includes(p.sortBy))settings.sortBy=p.sortBy;save(settingsFile,settings);return settings.sortBy;
    case 'cache:info': { const files=fs.readdirSync(path.join(dir,'icons'),{withFileTypes:true}).filter(x=>x.isFile()).map(x=>path.join(dir,'icons',x.name));const bytes=(f)=>{try{return fs.statSync(f).size}catch{return 0}};const isArtFile=(f)=>/^(?:dl-|thumb-.*\.jpg$)/i.test(path.basename(f));return {artBytes:['covers.json','gog.json','sgdb.json'].reduce((n,f)=>n+bytes(path.join(dir,f)),0)+files.filter(isArtFile).reduce((n,f)=>n+bytes(f),0),iconBytes:files.filter((f)=>!isArtFile(f)).reduce((n,f)=>n+bytes(f),0)}; }
    case 'cache:clear': {
      // Honest reporting (was: unconditional `true`, even for an unknown kind
      // and even when every delete failed), and custom art is never deleted
      // (was: art clear removed dl-* files including SGDB-applied custom
      // covers/icons, and icon clear removed the whole icons dir).
      const kind = p.kind;
      const errors = [];
      const deleted = [];
      let deletedBytes = 0;
      const keptCustom = [];
      if (kind !== 'art' && kind !== 'icons') return { kind: typeof kind === 'string' ? kind : null, cleared: false, deletedFiles: [], deletedBytes: 0, keptCustomFiles: [], errors: [`Unknown cache kind: ${String(kind ?? '')}. Expected 'art' or 'icons'.`] };
      const customFiles = customArtFilePaths();
      const unlink = (file) => {
        if (customFiles.has(path.resolve(file))) { keptCustom.push(path.basename(file)); return; }
        if (!fs.existsSync(file)) return; // Absent cache file: nothing to do, not an error.
        try { deletedBytes += fs.statSync(file).size; } catch {}
        try { fs.unlinkSync(file); deleted.push(path.basename(file)); } catch (e) { errors.push(`${path.basename(file)}: ${e.message}`); }
      };
      const iconsDir = path.join(dir, 'icons');
      if (kind === 'art') {
        for (const f of ['covers.json', 'gog.json', 'sgdb.json']) unlink(path.join(dir, f));
        let names = [];
        try { names = fs.readdirSync(iconsDir); } catch (e) { if (e.code !== 'ENOENT') errors.push(`icons: ${e.message}`); }
        for (const f of names) if (/^dl-|^thumb-.*\.jpg$/i.test(f)) unlink(path.join(iconsDir, f));
      } else {
        // 'icons': clear the extracted-icon cache, but keep custom art files
        // (and anything else customizations point at) in place.
        let names = [];
        try { names = fs.readdirSync(iconsDir); } catch (e) { if (e.code !== 'ENOENT') errors.push(`icons: ${e.message}`); }
        // Downloaded covers live in this dir too (dl-* and thumb-*.jpg):
        // they belong to the 'art' cache, not the icon cache. Deleting
        // them here broke cover tiles until the next scan re-downloaded
        // them. Icon thumbnails (thumb-*.png) are still cleared here.
        for (const f of names) { if (/^(?:dl-|thumb-.*\.jpg$)/i.test(f)) continue; const file = path.join(iconsDir, f); try { if (fs.statSync(file).isFile()) unlink(file); } catch (e) { errors.push(`${f}: ${e.message}`); } }
      }
      // A clear deletes files the last scan derived (extracted icons, or
      // downloaded covers + art caches), but the scan cache still claims
      // the library is fresh as of that scan. Without invalidating it,
      // scan:background keeps returning the cached library without
      // scanning, so tiles render against deleted files until the cache
      // expires (10 min) or the user presses "Scan now" -- the "?" bug
      // from the last round. Invalidate it whenever anything was actually
      // deleted, so the next background scan re-derives the files.
      // Deleting scan-meta.json is safe: scanCacheIsFresh() treats a
      // missing file as stale, and the next completed scan rewrites it.
      let scanCacheInvalidated = false;
      if (deleted.length > 0) {
        try { if (fs.existsSync(scanMetaFile)) { fs.unlinkSync(scanMetaFile); scanCacheInvalidated = true; } } catch (e) { errors.push(`scan-meta.json: ${e.message}`); }
      }
      // A clear in a RUNNING app must also re-derive the deleted files now:
      // nothing else triggers a scan until the next launch or "Scan now",
      // so without this the tiles render against deleted files and fall
      // back to "?" for the rest of the session (ic2 fixed only the
      // relaunch case). Run the scan inside this bridge call so the result
      // only returns once the files are back; progress events stream to
      // the frontend through the normal scan channel, and the library
      // event below makes the running grid re-render even though the game
      // paths are unchanged. A scan already in progress is left alone
      // (its completion rewrites scan-meta.json).
      let rescanStarted = false; let rescanError = null;
      if (scanCacheInvalidated && !isScanning()) {
        rescanStarted = true;
        try {
          const freshGames = await scan();
          try { console.log(JSON.stringify({ __event: 'library:update', payload: freshGames })); } catch {}
        } catch (e) { rescanError = String(e?.message || e); try { diagnosticsLog('WARN', 'cache', `cache-clear rescan failed kind=${kind} error=${rescanError}`); } catch {} }
      }
      if (scanCacheInvalidated) { try { diagnosticsLog('INFO', 'cache', `cache-clear kind=${kind} scan-cache=invalidated deleted=${deleted.length} rescan=${rescanStarted ? (rescanError ? 'failed' : 'ok') : 'skipped'}`); } catch {} }
      return { kind, cleared: deleted.length > 0, deletedFiles: deleted, deletedBytes, keptCustomFiles: keptCustom, errors, scanCacheInvalidated, rescanStarted, rescanError };
    }
    case 'diagnostics:log': { diagnosticsLog(p.level, p.scope, p.message); return true; }
    case 'diagnostics:read': return diagnosticsRead(p.limit);
    case 'diagnostics:clear': return { cleared: diagnosticsClear() };
    case 'custom:set': {
      const c = p.custom || {};
      const rawCover = String(c.cover || '').trim();
      if (rawCover && !toArtUrl(rawCover)) { diagnosticsLog('WARN', 'custom', `custom-set failed game=${p.id} reason=cover-missing`); throw Error('That cover file does not exist.'); }
      const nextCustom = { ...(customizations[p.id] || {}), name: c.name || '', cover: rawCover, launchArgs: c.launchArgs || '', favorite: !!c.favorite, hidden: !!c.hidden };
      // Most-recent-pick-wins: saving a cover here is a cover pick. Clearing
      // the cover drops the stamp, so an earlier icon pick wins again.
      if (rawCover) nextCustom.lastArt = 'cover'; else delete nextCustom.lastArt;
      customizations[p.id] = nextCustom;
      save(customFile, customizations);
      const g = library.find((x) => x.id === p.id);
      if (g) { g.cover = g.baseCover; g.icon = g.baseIcon; customize(g); }
      save(cacheFile, library);
      diagnosticsLog('INFO', 'custom', `custom-set ok game=${p.id} cover=${rawCover ? 'yes' : 'no'} name=${c.name ? 'yes' : 'no'} favorite=${!!c.favorite} hidden=${!!c.hidden}`);
      return compactLibrary();
    }
    case 'custom:clear': delete customizations[p.id];save(customFile,customizations);{const g=library.find(x=>x.id===p.id);if(g){g.cover=g.baseCover;g.icon=g.baseIcon;customize(g);}}save(cacheFile,library);return compactLibrary();
    case 'game:launch': {
      const g = library.find((x) => x.id === p.id);
      if (!g) return false;
      try {
        let cemuFocusFailed = false;
        // On Linux a .desktop shortcut is resolved into its Exec target and
        // arguments so the game launches directly, like a Windows .lnk.
        const effective = { exe: g.exe, args: [...(g.launchArgs || [])], shortcut: g.shortcut };
        if (!IS_WIN && g.shortcut && /\.desktop$/i.test(g.shortcut)) {
          try {
            const link = await shell.readShortcutLink(g.shortcut);
            effective.exe = link.target; effective.args = link.args || [];
            effective.cwd = isDirectory(link.workingDir) ? link.workingDir : undefined;
            effective.shortcut = null;
          } catch {}
        }
        const launchExe = async () => {
          if (!effective.exe) return false;
          const isCemu = g.launcher === 'Cemu';
          const showEmulator = isCemu || g.launcher === 'Dolphin' || g.kind === 'Emulator' || String(g.id || '').startsWith('custom-platform:');
          const child = spawn(effective.exe, [...effective.args, ...(g.customArgs || [])], {
            cwd: effective.cwd || path.dirname(effective.exe), detached: true, stdio: 'ignore', windowsHide: !showEmulator,
          });
          await new Promise((resolve, reject) => { child.once('spawn', resolve); child.once('error', reject); });
          child.unref();
          if (isCemu) cemuFocusFailed = !(await focusWindow(child.pid));
          return true;
        };
        if (g.launchUri) {
          try { await shell.openExternal(g.launchUri); }
          catch (error) {
            if (!['EA', 'Ubisoft'].includes(g.launcher) || !(await launchExe())) throw error;
          }
        } else if (g.launchAumid) {
          try { await shell.openExternal(`shell:AppsFolder\\${g.launchAumid}`); }
          catch { try { await shell.openExternal(g.xboxPage || 'xbox://'); } catch { await shell.openExternal('xbox://'); } }
        } else if (!IS_WIN && g.shortcut && /\.desktop$/i.test(g.shortcut) && !g.customArgs?.length) {
          if (await linux.runCommand('gio', ['launch', g.shortcut]) === null && !(await launchExe())) return false;
        } else if (effective.shortcut) await shell.openPath(effective.shortcut);
        else if (!(await launchExe())) return false;
        const h = history[g.id] || { playCount: 0 };
        h.lastPlayed = Date.now(); h.playCount++; history[g.id] = h;
        g.lastPlayed = h.lastPlayed; g.playCount = h.playCount;
        save(historyFile, history); save(cacheFile, library);
        return { started: true, focusFailed: cemuFocusFailed };
      } catch { return false; }
    }
    case 'game:reveal': { const g=library.find(x=>x.id===p.id);if(!g)return false;await shell.openPath(g.installDir);return true; }
    default: throw Error(`Unknown command: ${action}`);
  }
}
act(input.action, input.payload).then((value)=>console.log(JSON.stringify({value}))).catch((error)=>console.log(JSON.stringify({error:String(error?.stack||error)})));
