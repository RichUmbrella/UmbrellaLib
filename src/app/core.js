// Shared state, DOM helper, diagnostics, formatting and appearance settings.
const $ = (selector) => document.querySelector(selector);
const view = document.getElementById('view');
const motionEnabled = () => !document.body.classList.contains('no-animations') && !matchMedia('(prefers-reduced-motion: reduce)').matches;

// Text is always set via textContent, so game names can never inject markup.
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, '');
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) el.append(k);
  return el;
}

/* ---------- Diagnostics: one line per event to diagnostics.log via the bridge.
   Never throws, never logs args (they can carry keys or paths), URLs are host+path only. */
function stripLogUrl(value) {
  try {
    const raw = String(value || '').trim();
    if (!raw) return '';
    try {
      const u = new URL(raw, 'file://');
      return u.protocol === 'file:' ? `file://${u.pathname}` : `${u.protocol}//${u.host}${u.pathname}`;
    } catch { return raw.split(/[?#]/)[0].slice(0, 500); }
  } catch { return ''; }
}
function diagLog(level, scope, message) {
  try {
    const text = String(message ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, 1000);
    if (!text || typeof window.api?.diagnosticsLog !== 'function') return;
    window.api.diagnosticsLog(level, scope, text)?.catch?.(() => {});
  } catch {}
}
async function safeApi(method, ...args) {
  try { return await window.api[method](...args); }
  catch (error) {
    diagLog('ERROR', 'frontend', `bridge-error method=${method} error=${String(error?.message || error).replace(/[\r\n]+/g, ' ').slice(0, 300)}`);
    throw error;
  }
}
const diagSeen = new Set();
function logImgError(game, slot, src) {
  try {
    const key = `${game?.id || ''}|${slot}|${stripLogUrl(src)}`;
    if (diagSeen.has(key)) return;
    diagSeen.add(key);
    diagLog('ERROR', 'frontend', `img-error game=${game?.id || ''} name=${String(game?.name || '').replace(/\s+/g, ' ').slice(0, 80)} slot=${slot} src=${stripLogUrl(src)}`);
  } catch {}
}
(function installDiagnosticsCapture() {
  try {
    const formatArg = (arg) => typeof arg === 'string' ? arg : arg instanceof Error ? arg.message || String(arg) : (() => { try { return JSON.stringify(arg) ?? String(arg); } catch { return String(arg); } })();
    const origError = console.error.bind(console), origWarn = console.warn.bind(console);
    console.error = (...args) => { try { origError(...args); } catch {} diagLog('ERROR', 'frontend', `console-error ${args.map(formatArg).join(' ').slice(0, 800)}`); };
    console.warn = (...args) => { try { origWarn(...args); } catch {} diagLog('WARN', 'frontend', `console-warn ${args.map(formatArg).join(' ').slice(0, 800)}`); };
    window.addEventListener('error', (e) => diagLog('ERROR', 'frontend', `window-error message=${String(e?.message || '').slice(0, 300)} source=${stripLogUrl(e?.filename || '')} line=${e?.lineno || ''} col=${e?.colno || ''}`));
    window.addEventListener('unhandledrejection', (e) => diagLog('ERROR', 'frontend', `unhandledrejection reason=${String(e?.reason?.message || e?.reason || '').slice(0, 300)}`));
  } catch {}
})();

/* ---------- Formatting ---------- */
function cleanDisplayMessage(value) {
  if (typeof value !== 'string') return '';
  const message = value.trim();
  return /^(?:null|undefined|\[object object\])$/i.test(message) ? '' : message;
}
const displayErrorMessage = (error, fallback = '') => cleanDisplayMessage(typeof error === 'string' ? error : error?.message) || fallback;
function numberOrNull(value) {
  if (value == null || typeof value === 'string' && !value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
function percentValue(value) {
  const number = numberOrNull(typeof value === 'string' ? value.trim().replace(/%$/, '') : value);
  return number == null ? 0 : Math.max(0, Math.min(100, Math.abs(number)));
}
function priceDiscount(price) {
  if (!price || typeof price !== 'object') return 0;
  const explicit = percentValue(price.discountPercent ?? price.discount_percent ?? price.discountPercentage ?? price.discount_percentage ?? price.discount ?? price.salePercent ?? price.sale_percent);
  const amount = numberOrNull(price.amount ?? price.currentPrice ?? price.current_price ?? price.salePrice ?? price.sale_price ?? price.finalPrice ?? price.final_price ?? price.final);
  const original = numberOrNull(price.originalAmount ?? price.original_amount ?? price.originalPrice ?? price.original_price ?? price.initialAmount ?? price.initial_amount ?? price.initialPrice ?? price.initial_price ?? price.regularPrice ?? price.regular_price ?? price.initial);
  if (amount == null || original == null || original <= 0 || amount >= original) return explicit;
  return Math.max(explicit, Math.max(1, Math.round((1 - amount / original) * 100)));
}
function priceIsOnSale(price) {
  if (!price || typeof price !== 'object') return false;
  return [price.onSale, price.isOnSale, price.is_on_sale, price.isDiscounted, price.is_discounted, price.discounted, price.is_sale, price.hasDiscount, price.has_discount].includes(true) || priceDiscount(price) > 0;
}
const hue = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
const normalizeTitle = (value) => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
function formatPrice(value, currency) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return 'Price unavailable';
  try { return new Intl.NumberFormat(undefined, { style: 'currency', currency: /^[A-Z]{3}$/.test(String(currency || '')) ? currency : 'CAD' }).format(amount); }
  catch { return `${amount.toFixed(2)} ${currency || 'CAD'}`; }
}
const formatBytes = (n) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`;
function relativeTime(ms) {
  if (!ms) return 'Never';
  const diff = Date.now() - ms, day = 86400000;
  if (diff < 3600000) return 'Just now';
  if (diff < day) return `${Math.round(diff / 3600000)} h ago`;
  if (diff < day * 2) return 'Yesterday';
  if (diff < day * 30) return `${Math.round(diff / day)} days ago`;
  return new Date(ms).toLocaleDateString();
}

/* ---------- Appearance ---------- */
const THEME_PRESETS = [
  ['black', 'Umbrella Black', '#000000'], ['umbrella', 'Umbrella Blue', '#172331'], ['midnight', 'Midnight Blue', '#171f2b'],
  ['forest', 'Forest Green', '#1b211d'], ['warm', 'Warm Charcoal', '#211e1b'], ['light', 'Soft Light', '#ffffff'],
];
const ACCENT_PRESETS = [
  ['umbrella-blue', 'Umbrella Blue', '#58c4ff'], ['violet', 'Violet', '#b69aff'],
  ['mint', 'Mint', '#61d6b5'], ['coral', 'Coral', '#ff897a'], ['gold', 'Gold', '#f2bd65'], ['ice', 'Ice Blue', '#7baeff'],
];
const GLASS_MODES = {
  default: { blur: 10, opacity: '24%', saturate: '1.6' },
  subtle: { blur: 4, opacity: '16%', saturate: '1.3' },
  frosted: { blur: 20, opacity: '40%', saturate: '1.7' },
  custom: { blur: 10, opacity: '26%', saturate: '1.5' },
};
const FILTER_KEYS = ['All', 'Favorites', 'Steam', 'Epic', 'GOG', 'EA', 'Ubisoft', 'Cemu', 'Dolphin', 'Shortcut', 'Manual', 'Xbox', 'No art'];
const CUSTOM_DEFAULTS = Object.freeze({
  theme: 'black', themeColor: '#438bd0', accent: '#58c4ff', accentMode: 'umbrella-blue', density: 'comfortable', cardWidth: 150,
  textScale: 100, cardRadius: 10, sidebarWidth: 212, font: 'system', showCounts: true,
  showSort: true, showGameSource: true, showHiddenToggle: true, animations: true, visibleOnlyCounts: false,
  liquidGlass: true, glassMode: 'default', glassBlur: 10,
  visibleFilters: Object.fromEntries(FILTER_KEYS.map((key) => [key, true])),
});
const CUSTOM_STORAGE_KEY = 'umbrellalib.customization.v1';
const SIDEBAR_STORAGE_KEY = 'umbrellalib.sidebars.v1';
const READER_SCALE_KEY = 'umbrellalib.readerScale.v1';
const PRIMARY_LAUNCHERS = new Set(['Steam', 'Epic', 'GOG', 'Xbox']);
const defaultCustomization = () => ({ ...CUSTOM_DEFAULTS, visibleFilters: { ...CUSTOM_DEFAULTS.visibleFilters } });
const savedSidebars = (() => { try { const v = JSON.parse(localStorage.getItem(SIDEBAR_STORAGE_KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } })();
const savedReaderScale = (() => { try { const v = Number(localStorage.getItem(READER_SCALE_KEY)); return Number.isFinite(v) && v ? Math.min(140, Math.max(80, v)) : 100; } catch { return 100; } })();

const state = {
  games: [], settingsLoaded: false, query: '', launcher: 'All', scanning: false, scanLabel: '',
  railCollapsed: savedSidebars.railCollapsed === true, settingsPanel: 'library',
  showHidden: false, slice: null, tagFilter: '',
  lastScanReport: null, scanErrors: [], lastMurkyEventId: null, cacheInfo: null,
  customization: defaultCustomization(),
  settings: { cemuExe: '', dolphinExe: '', extraEmuFolders: [], customPlatforms: [], scanAdditionalLaunchers: false, sgdbKey: '', ggDealsKey: '', autoStart: false, showGamePassBadges: false, sortBy: 'name', sources: {} },
  search: { query: '', results: [], errors: [], config: null, discoveryMetadata: {}, loading: false, weekly: null, weeklyLoading: false, weeklyRequested: false, weeklyError: '', timer: null, sequence: 0, priceRange: 'any', sortBy: 'relevance', dealsOnly: false, hideOwned: false, message: '', view: null },
  news: { items: [], visibleCount: 30, loading: false, loaded: false, loadedAt: 0, failedAt: 0, signature: '', query: '', timer: null, fetchedAt: null, warning: '', error: '', promise: null, requestId: 0, progressRequestId: 0, checkedGames: 0, totalGames: 0, activeArticle: null, returnScrollTop: 0, restoreScrollTop: null, readerScale: savedReaderScale, readerContent: null, readerLoading: false, readerError: '', readerRequestId: 0 },
  gamePassTitles: [], gamePassKeys: new Set(), gamePassUpdatedAt: null, gamePassStatus: 'Off', gamePassCatalogReady: false,
};

// Set by shell.js: re-render the current route, and re-measure the grid after a layout change.
const hooks = { render: () => {}, relayout: () => {} };

function saveRailPreference() {
  try { localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify({ ...savedSidebars, railCollapsed: state.railCollapsed })); }
  catch { showNotice('Sidebar preference could not be saved on this device.', 'warning'); }
}
function setReaderScale(value) {
  state.news.readerScale = Math.min(140, Math.max(80, value));
  try { localStorage.setItem(READER_SCALE_KEY, String(state.news.readerScale)); } catch {}
  hooks.render();
}

function loadCustomization() {
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOM_STORAGE_KEY) || '{}');
    const value = { ...CUSTOM_DEFAULTS, ...(saved && typeof saved === 'object' ? saved : {}) };
    const numberInRange = (key, min, max) => { const n = Number(value[key]); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : CUSTOM_DEFAULTS[key]; };
    const hex = (v, fallback) => typeof v === 'string' && /^#[\da-f]{6}$/i.test(v) ? v : fallback;
    state.customization = {
      ...value,
      theme: ['black', 'dark', 'umbrella', 'midnight', 'forest', 'warm', 'light', 'custom'].includes(value.theme) ? (value.theme === 'dark' ? 'umbrella' : value.theme) : CUSTOM_DEFAULTS.theme,
      themeColor: hex(value.themeColor, CUSTOM_DEFAULTS.themeColor),
      accent: hex(value.accent, CUSTOM_DEFAULTS.accent),
      accentMode: ['custom', ...ACCENT_PRESETS.map(([key]) => key)].includes(value.accentMode) ? value.accentMode
        : (ACCENT_PRESETS.find(([, , c]) => c.toLowerCase() === String(value.accent || '').toLowerCase())?.[0] || 'custom'),
      density: ['compact', 'comfortable', 'spacious'].includes(value.density) ? value.density : CUSTOM_DEFAULTS.density,
      font: ['system', 'segoe', 'arial', 'trebuchet', 'mono'].includes(value.font) ? value.font : CUSTOM_DEFAULTS.font,
      cardWidth: numberInRange('cardWidth', 120, 240), textScale: numberInRange('textScale', 85, 125),
      cardRadius: numberInRange('cardRadius', 0, 20), sidebarWidth: numberInRange('sidebarWidth', 180, 280),
      showCounts: value.showCounts !== false, showSort: value.showSort !== false,
      showGameSource: value.showGameSource !== false, showHiddenToggle: value.showHiddenToggle !== false,
      animations: value.animations !== false, visibleOnlyCounts: value.visibleOnlyCounts === true,
      liquidGlass: value.liquidGlass !== false,
      glassMode: Object.hasOwn(GLASS_MODES, value.glassMode) ? value.glassMode : 'default',
      glassBlur: numberInRange('glassBlur', 0, 40),
      visibleFilters: { ...CUSTOM_DEFAULTS.visibleFilters, ...(value.visibleFilters && typeof value.visibleFilters === 'object' ? value.visibleFilters : {}) },
    };
    if (!Object.values(state.customization.visibleFilters).some(Boolean)) state.customization.visibleFilters.All = true;
  } catch { state.customization = defaultCustomization(); }
  applyCustomization();
}

function applyCustomization() {
  const c = state.customization, root = document.documentElement, set = (k, v) => root.style.setProperty(k, v);
  root.dataset.theme = c.theme;
  for (const p of ['--bg', '--panel', '--raised', '--hover', '--line', '--text', '--muted']) root.style.removeProperty(p);
  if (c.theme === 'custom') {
    const { h: hu, s } = hexToHsl(c.themeColor);
    const sat = Math.max(12, Math.min(42, s * 0.42));
    const surface = (l) => `hsl(${Math.round(hu)}, ${Math.round(sat)}%, ${l}%)`;
    set('--bg', surface(5)); set('--panel', surface(9)); set('--raised', surface(13)); set('--hover', surface(18)); set('--line', surface(22));
    set('--text', '#eef1f5'); set('--muted', '#a3afbd');
  }
  root.dataset.density = c.density;
  root.dataset.font = c.font;
  root.dataset.glass = c.liquidGlass ? 'on' : 'off';
  const glass = GLASS_MODES[c.glassMode] || GLASS_MODES.default;
  set('--glass-blur', `${c.glassBlur}px`);
  set('--glass-saturate', glass.saturate);
  set('--accent', c.accent);
  set('--accent-ink', colorInk(c.accent));
  set('--card-width', `${c.cardWidth}px`);
  set('--rail-width', `${c.sidebarWidth}px`);
  const scale = c.textScale / 100;
  set('--ui-scale', scale);
  document.body.style.fontSize = `${14 * scale}px`;
  const gaps = c.density === 'compact' ? [10, 12] : c.density === 'spacious' ? [24, 28] : [18, 22];
  set('--grid-gap-x', `${gaps[0]}px`);
  set('--grid-gap-y', `${gaps[1]}px`);
  set('--card-radius', `${c.cardRadius}px`);
  const flags = { 'no-animations': !c.animations, 'hide-counts': !c.showCounts, 'hide-sort': !c.showSort, 'hide-game-source': !c.showGameSource, 'hide-hidden-toggle': !c.showHiddenToggle };
  for (const [name, on] of Object.entries(flags)) document.body.classList.toggle(name, on);
  hooks.relayout();
}

function saveCustomization() {
  applyCustomization();
  try { localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(state.customization)); }
  catch { showNotice('Customization changes are active, but could not be saved on this device.', 'warning'); refreshStatus(); return false; }
  refreshStatus();
  return true;
}

function colorInk(hex) {
  const value = hex.replace('#', '');
  if (!/^[\da-f]{6}$/i.test(value)) return '#06202e';
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255).map((n) => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) > 0.42 ? '#0b0d12' : '#ffffff';
}
function hexToHsl(hex) {
  const value = hex.replace('#', '');
  if (!/^[\da-f]{6}$/i.test(value)) return { h: 200, s: 100, l: 67 };
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
  let hh = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    hh = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    hh *= 60; if (hh < 0) hh += 360;
  }
  return { h: hh, s: s * 100, l: l * 100 };
}
function hslToHex(hh, s, l) {
  const part = ((hh % 360) + 360) % 360 / 60, chroma = (1 - Math.abs(2 * l / 100 - 1)) * s / 100, x = chroma * (1 - Math.abs(part % 2 - 1));
  const rgb = part < 1 ? [chroma, x, 0] : part < 2 ? [x, chroma, 0] : part < 3 ? [0, chroma, x] : part < 4 ? [0, x, chroma] : part < 5 ? [x, 0, chroma] : [chroma, 0, x];
  const m = l / 100 - chroma / 2;
  return `#${rgb.map((n) => Math.round((n + m) * 255).toString(16).padStart(2, '0')).join('')}`;
}

/* ---------- Status and notices ---------- */
const visibleGameCount = () => state.customization.visibleOnlyCounts ? state.games.filter((g) => !g.hidden).length : state.games.length;
function setStatus(text) { const el = $('#status'); if (el) el.textContent = text; }
function refreshStatus() { if (!state.scanning) setStatus(`${visibleGameCount()} games`); }
let noticeTimer = 0;
function showNotice(message, kind = 'warning') {
  const notice = $('#notice');
  notice.replaceChildren(h('span', { class: 'notice-dot', 'aria-hidden': 'true' }), h('span', {}, message));
  notice.className = `notice ${kind}`;
  notice.hidden = false;
  requestAnimationFrame(() => notice.classList.add('is-in'));
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.classList.remove('is-in'); setTimeout(() => { notice.hidden = true; }, 260); }, 6000);
}

/* ---------- PC Game Pass ---------- */
function gamePassTitleKey(value) {
  return normalizeTitle(value)
    .replace(/\b(?:for pc|pc edition|windows edition|windows)\b/g, ' ')
    .replace(/\s+(?:standard|deluxe|premium|ultimate|complete|definitive|collector s|goty|game of the year|anniversary)\s+edition$/g, '')
    .replace(/\s+/g, ' ').trim();
}
function isGamePassTitle(value) {
  const key = gamePassTitleKey(value);
  return state.settings.showGamePassBadges === true && !!key && state.gamePassKeys.has(key);
}
async function refreshGamePassCatalog() {
  state.gamePassStatus = 'Checking PC Game Pass catalog…';
  state.gamePassCatalogReady = false;
  try {
    const catalog = await window.api.getGamePassCatalog();
    state.gamePassTitles = Array.isArray(catalog?.titles) ? catalog.titles : [];
    state.gamePassKeys = new Set(state.gamePassTitles.map(gamePassTitleKey).filter(Boolean));
    state.gamePassUpdatedAt = catalog?.updatedAt || null;
    state.gamePassCatalogReady = !catalog?.error || state.gamePassTitles.length > 0;
    state.gamePassStatus = catalog?.error
      ? (state.gamePassTitles.length ? `Using saved catalog (${state.gamePassTitles.length} games); refresh failed.` : `Could not load catalog: ${cleanDisplayMessage(catalog.error)}`)
      : `${state.gamePassTitles.length} PC Game Pass games · refreshed ${state.gamePassUpdatedAt ? new Date(state.gamePassUpdatedAt).toLocaleDateString() : 'now'}`;
    return catalog;
  } catch (error) {
    state.gamePassCatalogReady = false;
    state.gamePassStatus = `Could not load PC Game Pass catalog: ${cleanDisplayMessage(error?.message) || 'Check your internet connection.'}`;
    return null;
  }
}

/* ---------- Routing ---------- */
function go(hash) { if (location.hash !== hash) location.hash = hash; else hooks.render(); }
