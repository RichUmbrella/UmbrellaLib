'use strict';

// Node port of GameNewsHub's read-only Windows discovery helpers. UmbrellaLib
// keeps its richer launcher records and artwork pipeline; this module adds
// GameNewsHub's broader installed-app, emulator, EA, and duplicate discovery.
const fs = require('node:fs/promises');
const path = require('node:path');
const { execFile } = require('node:child_process');

const EMULATORS = {
  PCSX2: { exes: ['pcsx2-qt.exe', 'pcsx2.exe', 'pcsx2-qtx64.exe', 'pcsx2-qtx64-avx2.exe'], dirs: ['PCSX2'], aliases: ['pcsx2'] },
  Dolphin: { exes: ['dolphin.exe'], dirs: ['Dolphin', 'Dolphin Emulator', 'Dolphin-x64'], aliases: ['dolphin', 'dolphinemulator'] },
  RPCS3: { exes: ['rpcs3.exe'], dirs: ['RPCS3'], aliases: ['rpcs3'] },
  RetroArch: { exes: ['retroarch.exe'], dirs: ['RetroArch', 'RetroArch-Win64'], aliases: ['retroarch'] },
  DuckStation: { exes: ['duckstation-qt-x64-releaseltcg.exe', 'duckstation-qt.exe', 'duckstation.exe'], dirs: ['DuckStation'], aliases: ['duckstation'] },
  PPSSPP: { exes: ['ppssppwindows64.exe', 'ppssppwindows.exe'], dirs: ['PPSSPP'], aliases: ['ppsspp'] },
  Cemu: { exes: ['cemu.exe'], dirs: ['Cemu'], aliases: ['cemu'] },
  Ryujinx: { exes: ['ryujinx.exe'], dirs: ['Ryujinx'], aliases: ['ryujinx'] },
  melonDS: { exes: ['melonds.exe'], dirs: ['melonDS'], aliases: ['melonds'] },
};
const SOURCE_RANK = { Steam: 9, Epic: 9, GOG: 9, Ubisoft: 7, 'Ubisoft Connect': 7, 'Battle.net': 6, EA: 6, Installed: 5, Emulator: 5, Xbox: 3, Shortcut: 2, Manual: 1, 'Custom folder': 1 };
const GAME_PUBLISHERS = ['rockstar games', 'bethesda', 'cd projekt', 'square enix', 'bandai namco', 'capcom', 'sega', 'konami', '2k games', '2k', 'activision', 'paradox interactive', 'devolver'];
// Bare-substring filters used to eat real games: "Crash Bandicoot" contains
// "crash", "Driver: San Francisco" contains "driver", "Proton Strike"
// contains "proton". The bare words now only match as whole words or with
// the companion words real utilities carry (crash reporter/handler, graphics
// driver, driver update). "proton" is gone entirely: Proton runtimes are
// already excluded by the Steam-manifest and publisher/path gates, so the
// word did nothing but threaten games with Proton in the title.
const NOT_A_GAME = /redistributable|\bruntime\b|\bupdates?\b|\bsdk\b|visual c\+\+|\blauncher\b|webview|directx|\.net|steamworks|\binstaller\b|^steam$|crash\s*(?:reporter|handler|pad|dump|logs?)|(?:graphics?|audio|network|printer|chipset)\s+drivers?\b|\bdrivers?\s*(?:update|install|package|software|utility|utilities)\b/i;
const JUNK_EXE = /unins|uninstall|crash(?:reporter|handler|pad|dump)|redist|setup|vcredist|dxsetup|installer|helper|updater|report|dotnet|cefsub|ue4prereq|prereq/i;
const SKIP_DIR = /^(?:__installer|installer|redist|redistributables|support|eac|easyanticheat|crashreporter|crashpad|logs?)$/i;

const exec = (file, args, timeout = 12000) => new Promise((resolve) => {
  execFile(file, args, { windowsHide: true, timeout, maxBuffer: 16 * 1024 * 1024, encoding: 'utf8' }, (error, stdout) => resolve(error ? '' : String(stdout || '')));
});
const normalize = (value) => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[™®©]/g, '').replace(/[^a-z0-9]+/g, '');
const normalizePath = (value) => {
  const raw = String(value || '').trim();
  return raw ? path.normalize(raw).replace(/[\\/]+$/, '').toLowerCase() : '';
};
const isUnder = (value, root) => {
  const file = normalizePath(value), base = normalizePath(root);
  return !!file && !!base && (file === base || file.startsWith(base + path.sep));
};
const isDir = async (value) => { try { return (await fs.stat(value)).isDirectory(); } catch { return false; } };
const isFile = async (value) => { try { return (await fs.stat(value)).isFile(); } catch { return false; } };

function parseRegistry(text) {
  const records = [];
  let current = null;
  for (const line of String(text || '').split(/\r?\n/)) {
    const key = /^HKEY_[^\r\n]+$/i.exec(line.trim());
    if (key) {
      current = { key: key[0].trim(), values: {} };
      records.push(current);
      continue;
    }
    const value = /^\s*(.*?)\s+(REG_[A-Z0-9_]+)\s+(.*)$/i.exec(line);
    if (current && value) current.values[value[1].trim() || '(Default)'] = value[3].trim();
  }
  return records;
}

function mergeRegistryRecords(records) {
  const merged = new Map();
  for (const record of records.flat()) {
    const key = record.key.toLowerCase();
    const existing = merged.get(key);
    if (existing) Object.assign(existing.values, record.values);
    else merged.set(key, { key: record.key, values: { ...record.values } });
  }
  return [...merged.values()];
}

async function queryRegistryTree(key) {
  const views = process.arch === 'x64' ? [64, 32] : [32];
  return mergeRegistryRecords(await Promise.all(views.map(async (view) => parseRegistry(await exec('reg.exe', ['query', key, '/s', `/reg:${view}`])))));
}

async function readUninstallRecords() {
  if (process.platform !== 'win32') return [];
  const roots = [
    'HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall',
    'HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall',
  ];
  return mergeRegistryRecords(await Promise.all(roots.map(queryRegistryTree)));
}

function value(record, ...names) {
  const values = record?.values || {};
  for (const name of names) {
    const entry = Object.entries(values).find(([key]) => key.toLowerCase() === name.toLowerCase());
    if (entry && entry[1]) return String(entry[1]).trim().replace(/^"|"$/g, '').replace(/%([^%]+)%/g, (match, key) => process.env[key] || match);
  }
  return '';
}

function emulatorForName(name) {
  const key = normalize(name);
  for (const [emulator, item] of Object.entries(EMULATORS)) {
    if (item.aliases.some((alias) => new RegExp(`^${alias}\\d*$`, 'i').test(key))) return emulator;
  }
  return '';
}

async function fixedDrives() {
  if (process.platform !== 'win32') return [];
  const script = '[System.IO.DriveInfo]::GetDrives() | Where-Object { $_.DriveType -eq "Fixed" -and $_.IsReady } | ForEach-Object { $_.RootDirectory.FullName }';
  const output = await exec('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], 15000);
  const roots = output.split(/\r?\n/).map((entry) => entry.trim()).filter((entry) => /^[A-Z]:\\$/i.test(entry));
  if (!roots.length && process.env.SystemRoot) roots.push(path.parse(process.env.SystemRoot).root);
  return [...new Set(roots.map((entry) => path.normalize(entry)))];
}

function programDirectories() {
  const out = [];
  for (const key of ['ProgramFiles', 'ProgramFiles(x86)', 'ProgramW6432']) {
    const value = process.env[key];
    if (value && !out.some((entry) => normalizePath(entry) === normalizePath(value))) out.push(value);
  }
  return out;
}

async function listDir(directory, errors) {
  try { return await fs.readdir(directory, { withFileTypes: true }); }
  catch (error) {
    if (error?.code !== 'ENOENT' && error?.code !== 'ENOTDIR') errors.push({ location: directory, message: error?.code === 'EACCES' ? 'Access denied' : String(error?.message || error) });
    return [];
  }
}

async function findExe(root, wanted, maxDepth = 2, errors = []) {
  const targetNames = wanted ? new Set(wanted.map((name) => name.toLowerCase())) : null;
  let level = [{ directory: root, depth: 0 }];
  const candidates = [];
  let visited = 0;
  while (level.length && visited < 160) {
    const next = [];
    for (const { directory, depth } of level) {
      const entries = await listDir(directory, errors);
      visited++;
      for (const entry of entries) {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory() && depth < maxDepth && !SKIP_DIR.test(entry.name)) next.push({ directory: file, depth: depth + 1 });
        else if (entry.isFile() && /\.exe$/i.test(entry.name) && !JUNK_EXE.test(entry.name) && (!targetNames || targetNames.has(entry.name.toLowerCase()))) {
          try {
            const info = await fs.stat(file);
            if (!targetNames && info.size <= 16 * 1024) continue;
            const stem = path.basename(entry.name, path.extname(entry.name)).toLowerCase().replace(/[^a-z0-9]/g, '');
            candidates.push({ file, size: info.size, stem });
          } catch {}
        }
      }
    }
    next.sort((a, b) => Number(/(?:^|[\\/])(game|games|bin|binaries|win64|win32|x64|x86)$/i.test(b.directory)) - Number(/(?:^|[\\/])(game|games|bin|binaries|win64|win32|x64|x86)$/i.test(a.directory)));
    level = next;
  }
  if (!candidates.length) return '';
  const rootName = path.basename(root).toLowerCase().replace(/[^a-z0-9]/g, '');
  candidates.sort((a, b) => Number(b.stem === rootName) - Number(a.stem === rootName) || Number(b.stem.includes(rootName)) - Number(a.stem.includes(rootName)) || b.size - a.size);
  return candidates[0].file;
}

function addEntry(entries, name, source, installDir, exe = '', kind = 'Game') {
  const cleanName = String(name || '').trim();
  if (!cleanName || NOT_A_GAME.test(cleanName)) return;
  const key = normalize(cleanName);
  if (!key) return;
  const launcher = source === 'Windows apps' ? 'Installed' : source === 'Installed' ? 'Emulator' : source;
  const file = exe && path.isAbsolute(exe) ? path.normalize(exe) : '';
  const folder = installDir && path.isAbsolute(installDir) ? path.normalize(installDir) : (file ? path.dirname(file) : '');
  const pathKey = normalizePath(folder || file);
  const sourceKey = launcher === 'Emulator' ? `emulator:${key}:${pathKey}` : `${launcher.toLowerCase()}:${pathKey || key}`;
  entries.push({
    id: sourceKey.replace(/[^a-z0-9:_-]+/gi, '-'), name: cleanName, launcher, kind,
    installDir: folder || null, exe: file || null, sources: [source],
  });
}

async function scanEAFolders(drives, errors) {
  const entries = [];
  const roots = [...programDirectories(), ...drives];
  const seen = new Set();
  for (const root of roots) {
    for (const sub of ['EA Games', 'Origin Games', 'Electronic Arts', path.join('Program Files', 'EA Games'), path.join('Games', 'EA Games')]) {
      const base = path.join(root, sub), key = normalizePath(base);
      if (seen.has(key)) continue;
      seen.add(key);
      for (const entry of await listDir(base, errors)) {
        if (!entry.isDirectory()) continue;
        const installDir = path.join(base, entry.name);
        let name = entry.name;
        try {
          const xml = await fs.readFile(path.join(installDir, '__Installer', 'installerdata.xml'), 'utf8');
          const match = /<gameTitle\b[^>]*>([\s\S]*?)<\/gameTitle\s*>/i.exec(xml);
          if (match) name = match[1].replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').trim() || name;
        } catch {}
        const exe = await findExe(installDir, null, 2, errors);
        addEntry(entries, name, 'EA', installDir, exe);
      }
    }
  }
  return entries;
}

function vdfValue(text, key) {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`"${escaped}"\\s+"([^"]*)"`, 'i').exec(String(text || ''))?.[1] || '';
}

async function scanSteamLibraries(errors, knownGameIds) {
  const roots = [];
  for (const key of ['HKCU\\SOFTWARE\\Valve\\Steam', 'HKLM\\SOFTWARE\\Valve\\Steam']) {
    for (const record of await queryRegistryTree(key)) {
      const root = value(record, 'SteamPath', 'InstallPath');
      if (root) roots.push(path.normalize(root));
    }
  }
  for (const directory of programDirectories()) roots.push(path.join(directory, 'Steam'));
  const libraries = new Map();
  for (const root of roots) if (await isDir(root)) libraries.set(normalizePath(root), root);
  for (const root of [...libraries.values()]) {
    try {
      const content = await fs.readFile(path.join(root, 'steamapps', 'libraryfolders.vdf'), 'utf8');
      for (const match of content.matchAll(/"path"\s+"([^"]+)"/g)) {
        const library = path.normalize(match[1].replace(/\\\\/g, '\\'));
        if (await isDir(library)) libraries.set(normalizePath(library), library);
      }
    } catch (error) {
      if (error?.code !== 'ENOENT') errors.push({ location: path.join(root, 'steamapps', 'libraryfolders.vdf'), message: String(error?.message || error) });
    }
  }
  const entries = [];
  for (const root of libraries.values()) {
    const apps = path.join(root, 'steamapps');
    for (const manifest of await listDir(apps, errors)) {
      const id = /^appmanifest_(\d+)\.acf$/i.exec(manifest.name)?.[1];
      if (!id || !manifest.isFile() || knownGameIds.has(`steam:${id}`)) continue;
      try {
        const text = await fs.readFile(path.join(apps, manifest.name), 'utf8');
        const name = vdfValue(text, 'name'), folder = vdfValue(text, 'installdir');
        const state = Number.parseInt(vdfValue(text, 'StateFlags') || '0', 10);
        if (!name || !folder || !(state & 4) || /^(Steamworks Common Redistributables|Steam Linux Runtime|Proton\b|SteamVR$)/i.test(name) || /redistributable|runtime|dedicated server|\bSDK\b|soundtrack/i.test(name)) continue;
        const installDir = path.join(apps, 'common', folder);
        if (!(await isDir(installDir))) continue;
        entries.push({ id: `steam:${id}`, name, launcher: 'Steam', installDir, launchUri: `steam://rungameid/${id}`, sources: ['Steam'], kind: 'Game' });
      } catch (error) {
        if (error?.code !== 'ENOENT') errors.push({ location: path.join(apps, manifest.name), message: String(error?.message || error) });
      }
    }
  }
  return entries;
}

async function scanGogRegistry(errors, knownGameIds) {
  const registrySets = await Promise.all([queryRegistryTree('HKLM\\SOFTWARE\\GOG.com\\Games')]);
  const entries = [];
  for (const record of mergeRegistryRecords(registrySets)) {
    const name = value(record, 'gameName'), installDir = value(record, 'path');
    if (!name || !installDir || NOT_A_GAME.test(name) || !(await isDir(installDir))) continue;
    const gameId = value(record, 'gameID') || record.key.split('\\').pop();
    if (knownGameIds.has(`gog:${gameId}`)) continue;
    const rawExe = value(record, 'exe');
    const exe = rawExe ? (path.isAbsolute(rawExe) ? rawExe : path.join(installDir, rawExe)) : '';
    entries.push({ id: `gog:${gameId}`, name, launcher: 'GOG', installDir: path.normalize(installDir), exe: exe && await isFile(exe) ? exe : null, sources: ['GOG'], kind: 'Game' });
  }
  return entries;
}

async function scanRegisteredGames(records, errors) {
  const entries = [];
  for (const record of records) {
    const name = value(record, 'DisplayName');
    const publisher = value(record, 'Publisher').toLowerCase();
    const install = value(record, 'InstallLocation');
    const icon = value(record, 'DisplayIcon').replace(/,\d+$/, '');
    const keyName = record.key.split('\\').pop() || '';
    if (!name || NOT_A_GAME.test(name) || keyName.startsWith('Steam App') || keyName.startsWith('Uplay Install')) continue;
    if (publisher.includes('blizzard')) {
      if (/battle\.net|agent/i.test(name)) continue;
      const iconDirectory = icon ? path.dirname(icon) : '';
      const location = install && await isDir(install) ? install : iconDirectory;
      if (!location || !(await isDir(location))) continue;
      const exe = await findExe(location, null, 2, errors);
      addEntry(entries, name, 'Battle.net', location, exe);
      continue;
    }
    if (publisher.includes('electronic arts') || emulatorForName(name)) continue;
    const locationKey = String(install).toLowerCase().replace(/\//g, '\\');
    const recognizedPublisher = GAME_PUBLISHERS.some((part) => publisher.includes(part));
    const gamePath = /\\(?:games|xboxgames)\\/i.test(locationKey);
    if (!recognizedPublisher && !gamePath) continue;
    if (!(await isDir(install))) continue;
    const exe = await findExe(install, null, 2, errors);
    addEntry(entries, name, 'Windows apps', install, exe);
  }
  return entries;
}

async function scanEmulators(records, drives, errors) {
  const entries = [];
  const seen = new Set();
  const add = async (name, folder, exe, source = 'Installed') => {
    const key = `${name}:${normalizePath(folder)}`;
    if (!folder || seen.has(key)) return;
    seen.add(key);
    if (!exe) exe = await findExe(folder, EMULATORS[name]?.exes || [], 2, errors);
    if (exe && await isFile(exe)) addEntry(entries, name, source, folder, exe, 'Emulator');
  };
  for (const record of records) {
    const name = emulatorForName(value(record, 'DisplayName'));
    if (!name) continue;
    const location = value(record, 'InstallLocation');
    const icon = value(record, 'DisplayIcon').replace(/,\d+$/, '');
    const iconDirectory = icon ? path.dirname(icon) : '';
    const folder = location && await isDir(location) ? location : iconDirectory;
    if (folder && await isDir(folder)) await add(name, folder, '');
  }
  const local = process.env.LOCALAPPDATA || '';
  const bases = [...programDirectories()];
  if (local) bases.push(path.join(local, 'Programs'), local);
  const userHome = process.env.USERPROFILE || '';
  if (userHome) bases.push(path.join(userHome, 'scoop', 'apps'));
  for (const drive of drives) bases.push(drive, ...['Emulators', 'Emulation', 'Games', 'Program Files'].map((folder) => path.join(drive, folder)));
  for (const base of bases) {
    for (const [name, data] of Object.entries(EMULATORS)) {
      for (const dirName of data.dirs) {
        const folder = path.join(base, dirName);
        if (await isDir(folder)) await add(name, folder, '');
      }
    }
  }
  return entries;
}

async function runGameNewsHubScan({ settings = {}, knownGameIds = [], onProgress = () => {}, onError = () => {} } = {}) {
  if (process.platform !== 'win32') return [];
  const started = Date.now(), errors = [], entries = [];
  const drives = settings.scanAdditionalLaunchers === true ? await fixedDrives() : [];
  const known = new Set(knownGameIds);
  const sources = settings.sources || {};
  const tasks = [];
  if (sources.Steam !== false) tasks.push(['Steam library locations', () => scanSteamLibraries(errors, known)]);
  if (sources.GOG !== false) tasks.push(['GOG registry locations', () => scanGogRegistry(errors, known)]);
  if (settings.scanAdditionalLaunchers === true) {
    const uninstall = await readUninstallRecords();
    if (sources.EA !== false) tasks.push(['EA install folders', () => scanEAFolders(drives, errors)]);
    tasks.push(['Installed games and Battle.net', () => scanRegisteredGames(uninstall, errors)]);
    if (sources.Cemu !== false || sources.Dolphin !== false) tasks.push(['Installed emulators', () => scanEmulators(uninstall, drives, errors)]);
  }
  if (!tasks.length) return [];
  for (let i = 0; i < tasks.length; i++) {
    const [label, scan] = tasks[i];
    onProgress({ label: `Game News Hub · ${label}`, pct: 0.6 + 0.14 * (i / tasks.length), found: entries.length });
    try { entries.push(...await scan()); }
    catch (error) { errors.push({ location: label, message: String(error?.message || error) }); }
  }
  onProgress({ label: 'Game News Hub discovery complete', pct: 0.74, found: entries.length, duration: Math.round((Date.now() - started) / 100) / 10 });
  const uniqueErrors = [...new Map(errors.map((error) => [`${error.location}\n${error.message}`, error])).values()];
  if (uniqueErrors.length) onError({ source: 'Additional game discovery', message: `Skipped ${uniqueErrors.length} unreadable location${uniqueErrors.length === 1 ? '' : 's'} during discovery.` });
  return entries;
}

function mergeGameHubEntries(all) {
  const byName = new Map(), byPath = new Map(), output = [], standalone = [];
  for (const game of all) {
    if (!game?.name) continue;
    const nameKey = normalize(game.name);
    const pathKey = normalizePath(game.installDir || game.exe || '');
    if (!nameKey) continue;
    const source = game.launcher || game.sources?.[0] || 'Other';
    const kind = game.kind || (source === 'Emulator' ? 'Emulator' : 'Game');
    if (source === 'Manual' || String(game.id || '').startsWith('custom-platform:')) { standalone.push({ ...game, kind }); continue; }
    const nameMapKey = `${kind}:${nameKey}`;
    const pathMapKey = pathKey ? `${kind}:${pathKey}` : '';
    let record = byName.get(nameMapKey) || (pathMapKey ? byPath.get(pathMapKey) : null);
    const rank = SOURCE_RANK[source] || 0;
    if (!record) {
      record = { ...game, kind, sources: [...new Set([...(game.sources || []), source])], _rank: rank };
      output.push(record);
    } else {
      const priorRank = record._rank || 0;
      const mergedSources = [...new Set([...(record.sources || []), ...(game.sources || []), source])];
      if (rank > priorRank && kind === record.kind) {
        const prior = record;
        record = {
          ...prior, ...game, id: game.id || prior.id, name: game.name,
          launcher: game.launcher || prior.launcher, kind,
          installDir: game.installDir || prior.installDir || null,
          exe: game.exe || prior.exe || null,
          launchUri: game.launchUri || prior.launchUri || null,
          launchAumid: game.launchAumid || prior.launchAumid || null,
          shortcut: game.shortcut || prior.shortcut || null,
          cover: game.cover || prior.cover || null,
          coverAlt: game.coverAlt || prior.coverAlt || null,
          icon: game.icon || prior.icon || null,
          sources: mergedSources, _rank: rank,
        };
        const index = output.indexOf(prior);
        if (index >= 0) output[index] = record;
        // The replaced record may be reachable under a DIFFERENT name or
        // path than the one that found it (merged via byPath with another
        // name, or via byName with another path). Re-point every map entry
        // that still references it, or a later game merges into the orphan
        // and its sources/launch data never reach the output list.
        for (const [mapKey, value] of byName) if (value === prior) byName.set(mapKey, record);
        for (const [mapKey, value] of byPath) if (value === prior) byPath.set(mapKey, record);
      }
      record.sources = mergedSources;
      record.installDir ||= game.installDir || null;
      record.exe ||= game.exe || null;
      record.launchUri ||= game.launchUri || null;
      record.launchAumid ||= game.launchAumid || null;
      record.shortcut ||= game.shortcut || null;
      record.cover ||= game.cover || null;
      record.coverAlt ||= game.coverAlt || null;
      record.icon ||= game.icon || null;
      record.kind ||= kind;
    }
    byName.set(nameMapKey, record);
    if (pathMapKey) byPath.set(pathMapKey, record);
  }
  const final = [], keys = new Map();
  for (const record of [...output, ...standalone].sort((a, b) => String(a.name).localeCompare(String(b.name), undefined, { sensitivity: 'base' }))) {
    delete record._rank;
    const source = record.launcher || 'Other';
    if (source === 'Manual' || String(record.id || '').startsWith('custom-platform:')) { final.push(record); continue; }
    const key = `${record.kind || 'Game'}:${normalize(record.name)}`;
    const existing = keys.get(key);
    if (existing && existing !== record) {
      existing.sources = [...new Set([...(existing.sources || []), ...(record.sources || [])])];
      existing.installDir ||= record.installDir || null;
      existing.exe ||= record.exe || null;
      existing.launchUri ||= record.launchUri || null;
    } else { keys.set(key, record); final.push(record); }
  }
  return final;
}

module.exports = { runGameNewsHubScan, mergeGameHubEntries };
