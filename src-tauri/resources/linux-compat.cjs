'use strict';
// Shared Linux/Freedesktop helpers for the UmbrellaLib node service.
// The original application targets Windows; this module contains the small
// platform shims that keep the same features working on Fedora Linux.
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const os = require('os');
const { execFile } = require('child_process');

const IS_WIN = process.platform === 'win32';
const HOME = os.homedir();
const XDG_DATA = process.env.XDG_DATA_HOME || path.join(HOME, '.local', 'share');
const XDG_CONFIG = process.env.XDG_CONFIG_HOME || path.join(HOME, '.config');

function runCommand(command, args, timeout = 12000) {
  return new Promise((resolve) => {
    execFile(command, args, { timeout, maxBuffer: 8e6 }, (error, stdout) => resolve(error ? null : String(stdout || '')));
  });
}

async function firstCommand(candidates) {
  for (const [command, args] of candidates) {
    const out = await runCommand(command, args);
    if (out !== null) return out;
  }
  return null;
}

// Open a URI or folder with the desktop environment's default handler.
async function openWithDesktop(target) {
  if (!target) return false;
  const result = await firstCommand([
    ['xdg-open', [String(target)]],
    ['gio', ['open', String(target)]],
    ['kde-open5', [String(target)]],
    ['kde-open', [String(target)]],
  ]);
  return result !== null;
}

function resolveExecutable(command) {
  if (!command) return null;
  const cleaned = String(command).trim().replace(/^['"]|['"]$/g, '');
  if (path.isAbsolute(cleaned)) return fs.existsSync(cleaned) ? cleaned : null;
  if (cleaned.includes('/')) {
    const candidate = path.resolve(cleaned);
    return fs.existsSync(candidate) ? candidate : null;
  }
  const paths = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  for (const dir of paths) {
    const candidate = path.join(dir, cleaned);
    try {
      if (fs.statSync(candidate).isFile() && (fs.statSync(candidate).mode & 0o111)) return candidate;
    } catch {}
  }
  return null;
}

function desktopApplicationDirs() {
  return [
    path.join(XDG_DATA, 'applications'),
    '/usr/local/share/applications',
    '/usr/share/applications',
    '/var/lib/snapd/desktop/applications',
    path.join(XDG_DATA, 'flatpak/exports/share/applications'),
    '/var/lib/flatpak/exports/share/applications',
    ...String(process.env.XDG_DATA_DIRS || '').split(':').filter(Boolean).map((dir) => path.join(dir, 'applications')),
    path.join(HOME, 'Desktop'),
    path.join(HOME, '.local', 'share', 'applications'),
  ].filter((dir, index, all) => all.indexOf(dir) === index);
}

function unescapeDesktopValue(value) {
  return String(value || '')
    .replace(/\\([a-z])/gi, (_, letter) => ({ n: '\n', r: '\r', t: '\t' }[letter.toLowerCase()] || letter))
    .trim();
}

function parseDesktopEntry(content, file) {
  const result = { file, name: '', exec: '', icon: '', tryExec: '', noDisplay: false, hidden: false, terminal: false, type: '', categories: [], workingDir: '' };
  let group = '';
  for (const line of String(content).split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) { group = trimmed.slice(1, -1); continue; }
    if (group !== 'Desktop Entry') continue;
    const eq = trimmed.indexOf('=');
    if (eq < 0) continue;
    const key = trimmed.slice(0, eq).trim();
    const raw = unescapeDesktopValue(trimmed.slice(eq + 1));
    const localized = (base) => key === base || key.startsWith(`${base}[`);
    if (localized('Name') && !result.name) result.name = raw;
    else if (localized('Exec') && !result.exec) result.exec = raw;
    else if (localized('Icon') && !result.icon) result.icon = raw;
    else if (key === 'Categories') result.categories = raw.split(';');
    else if (key === 'Path') result.workingDir = raw;
    else if (key === 'TryExec') result.tryExec = raw;
    else if (key === 'Type') result.type = raw;
    else if (key === 'NoDisplay' || key === 'Hidden') result[key === 'NoDisplay' ? 'noDisplay' : 'hidden'] = /^(1|true)$/i.test(raw);
    else if (key === 'Terminal') result.terminal = /^(1|true)$/i.test(raw);
  }
  return result;
}

const LAUNCHER_DESKTOP = /^(?:steam|steam-silent|heroic|com\.heroicgameslauncher\.hgl|epic-games-launcher|lutris|net\.lutris\.Lutris|info\.cemu\.Cemu|cemu|org\.DolphinEmu\.dolphin|dolphin-emu|org\.prismlauncher\.PrismLauncher|io\.github\.xpl0itu\.wiiudownloader|xodus-nexus|org\.xodusgaming\.nexus|umbrella(?:lib|-store))\.desktop$/i;

function desktopTokens(entry) {
  const args = [];
  for (const match of String(entry.exec || '').matchAll(/"((?:[^"\\]|\\.)*)"|'([^']*)'|((?:[^\s"\\]|\\.)+)/g)) {
    args.push((match[1] ?? match[2] ?? match[3]).replace(/\\([\s"\\\x60$])/g, '$1'));
  }
  return args;
}

function desktopExecutable(entry) {
  if (entry.tryExec && !resolveExecutable(entry.tryExec)) return null;
  return resolveExecutable(desktopTokens(entry)[0]);
}

async function findDesktopEntry(id) {
  for (const dir of desktopApplicationDirs()) {
    const file = path.join(dir, id);
    try {
      const entry = parseDesktopEntry(await fsp.readFile(file, 'utf8'), file);
      const executable = desktopExecutable(entry);
      return executable && !entry.hidden ? { ...entry, executable } : null;
    } catch {}
  }
  return null;
}

async function listDesktopEntries() {
  const entries = [];
  const seenFiles = new Set();
  const seenCommands = new Set();
  for (const dir of desktopApplicationDirs()) {
    let files;
    try { files = await fsp.readdir(dir, { withFileTypes: true }); } catch { continue; }
    for (const item of files) {
      if ((!item.isFile() && !item.isSymbolicLink()) || !item.name.endsWith('.desktop') || seenFiles.has(item.name)) continue;
      seenFiles.add(item.name);
      if (LAUNCHER_DESKTOP.test(item.name)) continue;
      const file = path.join(dir, item.name);
      let entry;
      try { entry = parseDesktopEntry(await fsp.readFile(file, 'utf8'), file); } catch { continue; }
      if (entry.noDisplay || entry.hidden || !entry.name || entry.type !== 'Application') continue;
      const gameCategory = entry.categories.includes('Game') || entry.categories.some((category) => category.endsWith('Game'));
      const gameLink = /(?:heroic:\/\/launch|lutris:rungame|roblox-player:|steam:\/\/(?:rungameid|run)\/)/i.test(entry.exec);
      if (!gameCategory && !gameLink) continue;
      entry.executable = desktopExecutable(entry);
      if (!entry.executable) continue;
      const key = JSON.stringify([entry.executable, ...desktopArgs(entry)]);
      if (seenCommands.has(key)) continue;
      seenCommands.add(key);
      entries.push(entry);
    }
  }
  return entries;
}

function desktopArgs(entry, gamePath) {
  return desktopTokens(entry).slice(1)
    .filter((token) => token !== '@@' && token !== '@@u')
    .map((token) => token.replace(/%[%a-zA-Z]/g, (value) => ({
      '%%': '%', '%f': gamePath || '', '%F': gamePath || '', '%u': gamePath || '', '%U': gamePath || '',
      '%c': entry.name, '%k': entry.file,
    }[value] ?? '')))
    .filter(Boolean);
}

function flatpakConfig(app, ...parts) {
  return path.join(HOME, '.var', 'app', app, 'config', ...parts);
}

function flatpakData(app, ...parts) {
  return path.join(HOME, '.var', 'app', app, 'data', ...parts);
}

async function emulatorCommand(app) {
  const entry = await findDesktopEntry(`${app}.desktop`);
  const flatpak = entry?.executable && path.basename(entry.executable) === 'flatpak';
  return flatpak ? { exe: entry.executable, prefix: ['run', app] } : null;
}

function iconSearchDirs() {
  return [
    path.join(XDG_DATA, 'icons'),
    path.join(HOME, '.icons'),
    '/usr/local/share/icons',
    '/usr/share/icons',
    '/usr/share/pixmaps',
    path.join(XDG_DATA, 'flatpak/exports/share/icons'),
    '/var/lib/flatpak/exports/share/icons',
  ];
}

async function resolveDesktopIcon(icon) {
  if (!icon) return null;
  if (path.isAbsolute(icon) && fs.existsSync(icon)) return icon;
  const sizes = ['256x256', '128x128', '96x96', '64x64', '48x48', '32x32'];
  const themes = [];
  const themeEnv = process.env.XDG_THEME || 'Adwaita';
  try {
    const index = await fsp.readFile(path.join(XDG_CONFIG, 'gtk-3.0', 'settings.ini'), 'utf8');
    const found = /gtk-icon-theme-name\s*=\s*(.+)/i.exec(index);
    if (found) themes.push(found[1].trim());
  } catch {}
  themes.push(themeEnv, 'hicolor', 'Adwaita', 'gnome', 'breeze');
  for (const base of iconSearchDirs()) {
    if (fs.existsSync(path.join(base, icon))) return path.join(base, icon);
  }
  for (const theme of themes) {
    for (const base of iconSearchDirs()) {
      for (const size of sizes) {
        for (const category of ['apps', 'applications', 'categories']) {
          for (const ext of ['png', 'svg', 'xpm']) {
            const candidate = path.join(base, theme, size, category, `${icon}.${ext}`);
            if (fs.existsSync(candidate)) return candidate;
          }
        }
      }
      for (const ext of ['png', 'svg', 'xpm']) {
        const candidate = path.join(base, theme, 'scalable', 'apps', `${icon}.${ext}`);
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }
  return null;
}

async function isExecutableFile(target) {
  if (!target) return false;
  try {
    const stat = await fsp.stat(target);
    if (!stat.isFile() || !(stat.mode & 0o111)) return false;
    const fd = await fsp.open(target, 'r');
    try {
      const magic = Buffer.alloc(4);
      await fd.read(magic, 0, 4, 0);
      // ELF binaries and scripts are both valid Linux games/emulators.
      return magic[0] === 0x7f && magic.toString('ascii', 1, 4) === 'ELF' || magic.toString('ascii', 0, 2) === '#!';
    } finally { await fd.close(); }
  } catch { return false; }
}

function steamRoots() {
  const roots = [
    path.join(HOME, '.steam', 'steam'),
    path.join(HOME, '.steam', 'root'),
    path.join(HOME, '.local', 'share', 'Steam'),
    path.join(XDG_DATA, 'Steam'),
    path.join(HOME, 'snap', 'steam', 'common', 'Steam', '.steam', 'steam'),
    flatpakData('com.valvesoftware.Steam', 'Steam'),
  ];
  return roots.filter((root, index) => allUnique(root, roots, index));
}

function allUnique(value, list, index) { return list.indexOf(value) === index; }

function emulatorCandidates(name) {
  const names = name === 'cemu'
    ? ['Cemu', 'cemu', 'Cemu-x64', 'cemu-x64', 'Cemu.AppImage', 'cemu.AppImage']
    : ['dolphin', 'dolphin-emu', 'Dolphin', 'Dolphin.exe', 'dolphin-emu-nogui'];
  const dirs = [
    path.join(HOME, 'Applications'), path.join(HOME, 'apps'), path.join(HOME, 'Downloads'),
    path.join(HOME, '.local', 'bin'), '/usr/local/bin', '/usr/bin', '/opt', '/opt/Cemu', '/opt/dolphin',
  ];
  const candidates = names.map(resolveExecutable).filter(Boolean);
  for (const dir of dirs) for (const exe of names) candidates.push(path.join(dir, exe));
  return candidates;
}

function configDir(...parts) {
  return path.join(XDG_CONFIG, ...parts);
}

module.exports = {
  IS_WIN, HOME, XDG_DATA, XDG_CONFIG,
  runCommand, openWithDesktop, resolveExecutable,
  desktopApplicationDirs, parseDesktopEntry, listDesktopEntries, findDesktopEntry, desktopExecutable, desktopArgs, resolveDesktopIcon,
  flatpakConfig, flatpakData, emulatorCommand,
  isExecutableFile, steamRoots, emulatorCandidates, configDir,
};
