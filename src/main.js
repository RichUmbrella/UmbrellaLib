const { invoke, convertFileSrc } = window.__TAURI__.core;
const { listen } = window.__TAURI__.event;

const bridge = (action, payload = {}) => invoke('bridge', { action, payload });
const convert = (value) => {
  if (typeof value !== 'string' || !value.startsWith('file:///')) return value;
  try { return convertFileSrc(decodeURIComponent(new URL(value).pathname).replace(/^\/(\w:)/, '$1')); }
  catch { return value; }
};
window.api = {
  getLibrary: () => bridge('library:get'), scan: () => bridge('scan:start'),
  getGame: (id) => bridge('game:get', { id }), refreshArt: (id) => bridge('game:refresh-art', { id }),
  searchArtwork: (id) => bridge('game:artwork-search', { id }), applyArtwork: (id, url) => bridge('game:artwork-apply', { id, url }),
  addManualGame: (name, exe) => bridge('manual:add', { name, exe }),
  launch: async (id) => {
    const result = await bridge('game:launch', { id });
    const started = typeof result === 'object' ? !!result?.started : !!result;
    if (started && !result?.focusFailed) { await new Promise((resolve) => setTimeout(resolve, 450)); await invoke('minimize_app'); }
    return result;
  },
  reveal: (id) => bridge('game:reveal', { id }),
  onProgress: (cb) => listen('scan:progress', (e) => cb(e.payload)),
  onScanError: (cb) => listen('scan:error', (e) => cb(e.payload)),
  onLibraryUpdate: (cb) => listen('library:update', (e) => cb(e.payload)),
  getSettings: () => bridge('settings:get'), getSettingsStatus: (draft) => bridge('settings:status', { draft }),
  setGamePassBadges: (enabled) => bridge('settings:gamepass-badges', { enabled }),
  getGamePassCatalog: () => bridge('gamepass:catalog'),
  saveSort: (sortBy) => bridge('settings:sort', { sortBy }),
  getSearchConfig: () => bridge('store-search:config'), saveSearchStores: (stores) => bridge('settings:search-stores', { stores }),
  getWeeklyGames: () => bridge('store-search:weekly'), openWeeklyGame: (id) => bridge('store-search:open-weekly', { id }),
  searchStoreGames: (query) => bridge('store-search:search', { query }), getStoreGame: (id) => bridge('store-search:details', { id }),
  getNews: (games, query = '', refresh = false, requestId = 0) => bridge('news:get', { games, query, refresh, requestId }),
  getNewsArticle: (url) => bridge('news:article', { url }),
  getNewsArticlePage: (url, publisherHost) => bridge('news:article-page', { url, publisherHost }),
  resolveNewsArticle: (articleId, timestamp, signature) => bridge('news:resolve', { articleId, timestamp, signature }),
  openNewsSource: (url) => {
    let target;
    try { target = new URL(String(url || '')); } catch { throw new Error('This article link is invalid.'); }
    if (target.protocol !== 'https:' || target.hostname !== 'news.google.com') throw new Error('The publisher link is not a secure Google News article.');
    return window.__TAURI__.opener.openUrl(target.href);
  },
  onNewsProgress: (cb) => listen('news:progress', (e) => cb(e.payload)),
  saveDiscoveryMetadata: (name, metadata) => bridge('store-search:metadata:set', { name, ...metadata }),
  getDiscoveryMetadata: () => bridge('store-search:metadata:get'),
  openStoreGame: (id, store) => bridge('store-search:open', { id, store }),
  checkForUpdates: () => invoke('check_for_updates'), installUpdate: (version) => invoke('install_update', { version }),
  preparePortableUpdate: (version) => invoke('prepare_portable_update', { version }),
  applyPortableUpdate: () => invoke('apply_portable_update'),
  onUpdateProgress: (cb) => listen('update:progress', (e) => cb(e.payload)),
  saveSettings: (s) => bridge('settings:set', { settings: s }),
  resetSettings: () => bridge('settings:reset'), testKey: (key) => bridge('settings:test-key', { key }),
  testGGDealsKey: (key) => bridge('settings:test-gg-key', { key }),
  getAppVersion: () => invoke('app_version'),
  cacheInfo: () => bridge('cache:info'), clearCache: (kind) => bridge('cache:clear', { kind }),
  diagnosticsLog: (level, scope, message) => bridge('diagnostics:log', { level, scope, message }),
  diagnosticsRead: (limit) => bridge('diagnostics:read', { limit }),
  diagnosticsClear: () => bridge('diagnostics:clear'),
  saveCustom: (id, c) => bridge('custom:set', { id, custom: c }),
  clearCustom: (id) => bridge('custom:clear', { id }),
  pickFile: (kind) => invoke('pick_file', { kind }),
  pickFolder: () => invoke('pick_folder'),
  setAutostart: (enabled) => invoke('set_autostart', { enabled }),
};
for (const method of ['getGame']) {
  const original = window.api[method];
  window.api[method] = async (...args) => {
    const result = await original(...args);
    if (result) for (const key of ['cover', 'coverAlt', 'icon']) result[key] = convert(result[key]);
    return result;
  };
}
for (const method of ['getLibrary', 'scan', 'saveSettings', 'resetSettings', 'refreshArt', 'applyArtwork', 'saveCustom', 'clearCustom', 'addManualGame']) {
  const original = window.api[method];
  window.api[method] = async (...args) => {
    const result = await original(...args);
    const games = Array.isArray(result) ? result : result?.games;
    for (const game of games || []) for (const key of ['cover', 'coverAlt', 'icon']) game[key] = convert(game[key]);
    return result;
  };
}
const libraryListener = window.api.onLibraryUpdate((games) => {
  for (const game of games || []) for (const key of ['cover', 'coverAlt', 'icon']) game[key] = convert(game[key]);
  window.dispatchEvent(new CustomEvent('umbrellalib:library-update', { detail: games || [] }));
});
void libraryListener;
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => bridge('scan:background').catch((error) => console.error('Initial game scan failed', error)), 300);
});
