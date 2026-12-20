// App shell: routing, the search box, the sheet, quick launch, scanning, ambient light and startup.
const PAGES = {
  home: { search: 'Search your library', label: 'Search your library' },
  search: { search: 'Search Steam, GOG and Epic', label: 'Search store games' },
  news: { search: 'Search game news', label: 'Search Google News for a game' },
  settings: { search: 'Search your library', label: 'Search your library' },
  appearance: { search: 'Search your library', label: 'Search your library' },
};

function routeName(hash = location.hash) {
  if (hash.startsWith('#/search')) return 'search';
  if (hash.startsWith('#/news')) return 'news';
  if (hash === '#/settings') return 'settings';
  if (hash === '#/appearance') return 'appearance';
  return 'home';
}

/* ---------- Base pages ---------- */
function renderBase() {
  const name = routeName();
  const changed = state.base !== name;
  state.base = name; state.baseGames = state.games; state.baseDirty = false;
  document.documentElement.dataset.page = name;
  for (const link of document.querySelectorAll('#rail [data-route]')) link.toggleAttribute('aria-current', link.dataset.route === name || (name === 'appearance' && link.dataset.route === 'settings'));
  for (const link of document.querySelectorAll('#rail [data-route][aria-current]')) link.setAttribute('aria-current', 'page');
  syncSearchBox();
  if (name !== 'home') state.slice = null;
  if (name === 'home') renderHome();
  else {
    paintCollections();
    if (name === 'search') {
      view.replaceChildren(renderStoreSearch());
      if (changed) view.scrollTop = 0;
    }
    else if (name === 'news') {
      view.replaceChildren(state.news.activeArticle ? renderNewsReader() : renderNews());
      if (state.news.restoreScrollTop != null) { view.scrollTop = state.news.restoreScrollTop; state.news.restoreScrollTop = null; }
      else if (changed || state.news.activeArticle) view.scrollTop = 0;
    } else {
      view.replaceChildren(name === 'appearance' ? renderCustomizationPage() : renderSettings());
      if (changed) view.scrollTop = 0;
    }
  }
  if (changed) { view.classList.remove('page-in'); void view.offsetWidth; view.classList.add('page-in'); }
}
hooks.render = renderBase;
hooks.relayout = () => relayoutGrid();

function route() {
  const hash = location.hash;
  const game = /^#\/game\/(.+)$/.exec(hash), storeGame = /^#\/search-game\/(.+)$/.exec(hash);
  let detailKey = null;
  try { if (game) detailKey = `library:${decodeURIComponent(game[1])}`; else if (storeGame) detailKey = `discovery:${decodeURIComponent(storeGame[1])}`; } catch {}
  if (state.lastMurkyEventId && state.lastMurkyEventId !== detailKey) { state.lastMurkyEventId = null; stopMurkyEvent(); }
  const name = routeName();
  if (name === 'news' && hash !== '#/news/read') state.news.activeArticle = null;
  if (!game && !storeGame) {
    const fromSheet = sheetIsOpen();
    hideSheet();
    // Closing a sheet over an unchanged page keeps the page (and its scroll) as it was.
    if (fromSheet && state.base === name && state.baseGames === state.games && !state.baseDirty) return;
    renderBase();
    return;
  }
  if (state.base !== name || !view.firstElementChild) renderBase();
  if (game) renderDetail(decodeURIComponent(game[1]));
  else renderStoreGameDetail(decodeURIComponent(storeGame[1]));
}

/* ---------- Sheet ---------- */
const sheet = $('#sheet');
const sheetBody = sheet.querySelector('.sheet-body');
function setSheetModal(open) {
  // Leave the draggable title bar and native window actions available.
  for (const element of document.querySelectorAll('#rail, .stage, .brand a, .app-tools')) element.inert = open;
}
function sheetIsOpen() { return sheet.classList.contains('is-open'); }
function openSheet(content, backHash) {
  sheet.dataset.back = backHash;
  sheetBody.replaceChildren(content);
  sheetBody.scrollTop = 0;
  if (!sheetIsOpen()) {
    state.sheetReturnFocus = document.activeElement;
    sheet.hidden = false;
    void sheet.offsetWidth;
    sheet.classList.add('is-open');
    setSheetModal(true);
    sheet.querySelector('.sheet-close').focus({ preventScroll: true });
  }
}
function hideSheet() {
  if (!sheetIsOpen()) return;
  sheet.classList.remove('is-open');
  setSheetModal(false);
  clearTimeout(hideSheet.timer);
  hideSheet.timer = setTimeout(() => { if (!sheetIsOpen()) { sheet.hidden = true; sheetBody.replaceChildren(); } }, motionEnabled() ? 320 : 0);
  const back = state.sheetReturnFocus;
  if (back?.isConnected) back.focus({ preventScroll: true });
}
function closeSheet(hash = sheet.dataset.back || '#/') { if (location.hash !== hash) location.hash = hash; else { hideSheet(); } }
sheet.querySelector('.sheet-close').addEventListener('click', () => closeSheet());
sheet.querySelector('.sheet-scrim').addEventListener('click', () => closeSheet());

/* ---------- Search box ---------- */
const searchBox = $('#search');
function syncSearchBox() {
  const name = routeName();
  const page = PAGES[name];
  searchBox.placeholder = page.search;
  searchBox.setAttribute('aria-label', page.label);
  const value = name === 'search' ? state.search.query : name === 'news' ? state.news.query : state.query;
  if (searchBox.value !== value) searchBox.value = value;
}
searchBox.addEventListener('input', (e) => {
  const value = e.target.value, name = routeName();
  if (name === 'search') {
    const s = state.search;
    s.query = value; clearTimeout(s.timer);
    if (location.hash !== '#/search') location.hash = '#/search';
    s.sequence++; s.results = []; s.errors = []; s.message = '';
    if (s.query.trim().length < 2) { s.loading = false; renderSearchResults(); return; }
    s.loading = true; renderSearchResults();
    s.timer = setTimeout(() => searchStoresNow(s.query), 300);
    return;
  }
  if (name === 'news') {
    const news = state.news;
    news.query = value;
    if (news.activeArticle) { news.activeArticle = null; if (location.hash !== '#/news') location.hash = '#/news'; }
    Object.assign(news, { items: [], visibleCount: 30, signature: '', loaded: false, failedAt: 0, error: '', warning: '', checkedGames: 0, progressRequestId: 0 });
    clearTimeout(news.timer);
    news.timer = setTimeout(() => { void loadNews(false); renderBase(); }, 400);
    return;
  }
  state.query = value;
  state.homeScroll = 0;
  if (location.hash !== '#/' && location.hash !== '') location.hash = '#/'; else renderBase();
});
searchBox.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && searchBox.value) { e.preventDefault(); e.stopPropagation(); searchBox.value = ''; searchBox.dispatchEvent(new Event('input')); }
});

/* ---------- Quick launch (Ctrl+K) ---------- */
const palette = $('#palette');
const paletteInput = palette.querySelector('input');
const paletteList = palette.querySelector('.palette-list');
let paletteItems = [], paletteIndex = 0;
const PALETTE_ACTIONS = [
  { label: 'Home', hint: 'Go to', run: () => go('#/') },
  { label: 'Find games', hint: 'Go to', run: () => go('#/search') },
  { label: 'News', hint: 'Go to', run: () => go('#/news') },
  { label: 'Settings', hint: 'Go to', run: () => go('#/settings') },
  { label: 'Appearance', hint: 'Go to', run: () => go('#/appearance') },
  { label: 'Scan for games', hint: 'Action', run: () => scan() },
];
function paintPalette() {
  const q = normalizeTitle(paletteInput.value);
  const games = state.games.filter((g) => !g.hidden || state.showHidden);
  const scored = q
    ? games.map((g) => { const n = normalizeTitle(g.name); const i = n.indexOf(q); return { g, rank: i === 0 ? 0 : i > 0 && n[i - 1] === ' ' ? 1 : i > 0 ? 2 : -1 }; })
      .filter((x) => x.rank >= 0).sort((a, b) => a.rank - b.rank || (b.g.lastPlayed || 0) - (a.g.lastPlayed || 0) || a.g.name.localeCompare(b.g.name))
    : games.filter((g) => g.lastPlayed).sort((a, b) => b.lastPlayed - a.lastPlayed).map((g) => ({ g }));
  const actions = PALETTE_ACTIONS.filter((a) => !q || normalizeTitle(a.label).includes(q));
  paletteItems = [...scored.slice(0, 8).map(({ g }) => ({ game: g })), ...actions];
  paletteIndex = Math.min(paletteIndex, Math.max(0, paletteItems.length - 1));
  paletteList.replaceChildren(...paletteItems.map((item, i) => {
    const row = h('li', { class: `palette-item${i === paletteIndex ? ' is-active' : ''}`, role: 'option', id: `pal-${i}`, 'aria-selected': String(i === paletteIndex),
      onpointermove: () => { if (paletteIndex !== i) { paletteIndex = i; paintPalette(); } }, onclick: (e) => runPalette(item, e.shiftKey || e.altKey) },
    item.game ? h('span', { class: 'palette-art' }, cover(item.game, true)) : h('span', { class: 'palette-art palette-glyph', 'aria-hidden': 'true' }, '→'),
    h('span', { class: 'palette-name' }, item.game ? item.game.name : item.label),
    h('small', {}, item.game ? (item.game.lastPlayed ? `${launcherLabel(item.game)} · ${relativeTime(item.game.lastPlayed)}` : launcherLabel(item.game)) : item.hint));
    return row;
  }));
  if (!paletteItems.length) paletteList.append(h('li', { class: 'palette-empty' }, `No game or command matches “${paletteInput.value.trim()}”.`));
  paletteInput.setAttribute('aria-activedescendant', paletteItems.length ? `pal-${paletteIndex}` : '');
  paletteList.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
}
function runPalette(item, details = false) {
  if (!item) return;
  palette.close();
  if (item.game) {
    if (details) { location.hash = `#/game/${encodeURIComponent(item.game.id)}`; return; }
    launchGame(item.game.id).then((result) => { if (result) showNotice(`Launching ${item.game.name}.`, 'success'); state.baseDirty = true; });
  } else item.run();
}
function openPalette() {
  if (palette.open) return;
  paletteInput.value = ''; paletteIndex = 0; paintPalette();
  palette.showModal();
  paletteInput.focus();
}
paletteInput.addEventListener('input', () => { paletteIndex = 0; paintPalette(); });
paletteInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (paletteItems.length) { paletteIndex = (paletteIndex + (e.key === 'ArrowDown' ? 1 : paletteItems.length - 1)) % paletteItems.length; paintPalette(); }
  } else if (e.key === 'Enter') { e.preventDefault(); runPalette(paletteItems[paletteIndex], e.shiftKey || e.altKey); }
});
palette.addEventListener('click', (e) => { if (e.target === palette) palette.close(); });
$('#quickBtn').addEventListener('click', openPalette);

/* ---------- Keyboard ---------- */
window.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && key === 'k') { e.preventDefault(); openPalette(); return; }
  if ((e.ctrlKey || e.metaKey) && key === 'f') {
    e.preventDefault();
    if (palette.open) return;
    const focusSearch = () => { searchBox.focus(); searchBox.select(); };
    if (sheetIsOpen()) {
      window.addEventListener('hashchange', focusSearch, { once: true });
      closeSheet();
    } else focusSearch();
    return;
  }
  if (e.key !== 'Escape' || palette.open || document.querySelector('dialog[open]')) return;
  if (sheetIsOpen()) { e.preventDefault(); closeSheet(); }
  else if (location.hash === '#/news/read') closeNewsReader();
});
window.addEventListener('hashchange', route);

/* ---------- Rail ---------- */
function applyRail() {
  document.documentElement.classList.toggle('rail-collapsed', state.railCollapsed);
  const toggle = $('#railToggle');
  toggle.setAttribute('aria-expanded', String(!state.railCollapsed));
  toggle.setAttribute('aria-label', state.railCollapsed ? 'Expand sidebar' : 'Collapse sidebar');
  toggle.title = toggle.getAttribute('aria-label');
}
$('#railToggle').addEventListener('click', () => {
  state.railCollapsed = !state.railCollapsed;
  saveRailPreference(); applyRail();
  setTimeout(relayoutGrid, 300);
});

/* ---------- Scrolling and resizing ---------- */
// The mouse wheel is left to WebKit: its threaded scrolling animates each
// notch off the main thread, while easing it here by setting scrollTop every
// frame ran on the main thread, capped near 60 fps, and stuttered.

let scrollQueued = false;
view.addEventListener('scroll', () => {
  if (state.base === 'home') state.homeScroll = view.scrollTop;
  document.documentElement.classList.toggle('is-scrolled', view.scrollTop > 0);
  if (!state.slice || scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => { scrollQueued = false; paintSlice(); });
}, { passive: true });
let resizeQueued = false;
new ResizeObserver(() => {
  if (resizeQueued) return;
  resizeQueued = true;
  requestAnimationFrame(() => { resizeQueued = false; layoutContinue(); relayoutGrid(); });
}).observe(view);

/* ---------- Scanning ---------- */
function setScanning(on, label = '') {
  state.scanning = on;
  document.body.classList.toggle('is-scanning', on);
  $('#progress').hidden = !on;
  const button = $('#scanBtn');
  button.disabled = on;
  button.querySelector('.btn-label').textContent = on ? 'Scanning…' : 'Scan';
  if (label) setStatus(label);
}
function onProgress(p) {
  const pct = Math.max(0, Math.min(100, Math.round(p.pct * 100)));
  setScanning(p.pct < 1);
  $('#progress i').style.width = `${pct}%`;
  $('#progress').setAttribute('aria-valuenow', String(pct));
  setStatus(state.scanning ? `${p.label} · ${p.found} found` : `${visibleGameCount()} games`);
}
async function scan() {
  if (state.scanning) return;
  state.scanErrors = [];
  setScanning(true, 'Starting scan');
  try {
    const games = await window.api.scan();
    state.games = games;
    const bySource = new Map();
    for (const game of games) bySource.set(game.launcher || 'Other', (bySource.get(game.launcher || 'Other') || 0) + 1);
    state.lastScanReport = { at: Date.now(), total: games.length, sources: [...bySource].sort(([a], [b]) => a.localeCompare(b)), missingArt: games.filter((g) => !g.cover && !g.coverAlt).length, errors: [...state.scanErrors] };
    setStatus(`${visibleGameCount()} games`);
    route();
  } catch (error) {
    showNotice(`Scan failed: ${error?.message || error}`, 'warning');
  } finally {
    setScanning(false);
  }
}
$('#scanBtn').addEventListener('click', scan);

window.addEventListener('umbrellalib:library-update', (event) => {
  state.games = event.detail;
  // Background updates must not replace a form while the user is editing.
  if (state.base !== 'home' || sheetIsOpen()) { paintCollections(); return; }
  const anchor = scrollAnchor();
  renderBase();
  if (anchor) requestAnimationFrame(() => restoreScrollAnchor(anchor));
});

window.api.onProgress(onProgress);
window.api.onNewsProgress((progress = {}) => {
  const news = state.news;
  if (!news.loading || news.progressRequestId !== Number(progress.requestId)) return;
  news.checkedGames = Number(progress.checked) || 0;
  news.totalGames = Number(progress.total) || news.totalGames;
  const status = $('.news-status');
  if (status) status.textContent = `Searching Google News: ${news.checkedGames} of ${news.totalGames} game${news.totalGames === 1 ? '' : 's'}…`;
});
window.api.onScanError((e) => { state.scanErrors.push({ source: e.source || 'Scan source', message: e.message || 'Unknown error' }); showNotice(`${e.source} scan failed: ${e.message}`, 'warning'); });

/* ---------- Ambient light: the art of the game in focus tints the glass ---------- */
(() => {
  const layer = $('#ambient');
  const [first, second] = layer.children;
  let front = first, current = '', hoverTimer;
  const show = (src) => {
    clearTimeout(hoverTimer);
    if (!src || src === current || document.documentElement.dataset.glass === 'off') return;
    current = src;
    const image = new Image();
    image.onload = () => {
      if (current !== src) return;
      const back = front === first ? second : first;
      back.style.backgroundImage = `url("${src.replace(/"/g, '%22')}")`;
      back.classList.add('on'); front.classList.remove('on'); front = back;
    };
    image.src = src;
  };
  const artOf = (el) => {
    const img = el?.querySelector('img.hero-backdrop, img.art, img.icon-main');
    return img?.currentSrc || img?.src;
  };
  document.addEventListener('load', ({ target }) => {
    if (target.matches?.('.hero-backdrop') && (!sheetIsOpen() || sheet.contains(target))) show(target.currentSrc);
  }, true);
  // Don't fetch and crossfade every cover the pointer crosses on its way to another control.
  let lastScroll = -Infinity;
  view.addEventListener('scroll', () => {
    lastScroll = performance.now();
    clearTimeout(hoverTimer);
  }, {passive:true});
  view.addEventListener('pointerover', (event) => {
    if (performance.now() - lastScroll < 150) return;
    const card = event.target.closest('.card');
    if (card?.contains(event.relatedTarget)) return;
    clearTimeout(hoverTimer);
    if (card) hoverTimer = setTimeout(() => {
      if (card.isConnected && !sheetIsOpen()) show(artOf(card));
    }, 110);
  });
  view.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
  view.addEventListener('focusin', (event) => show(artOf(event.target.closest('.card'))));
  const settle = () => { const focus = sheetIsOpen() ? sheet.querySelector('.game-hero, .search-game-heading') : view.querySelector('.hero') || (!current && view.querySelector('.card')); if (focus) show(artOf(focus)); };
  new MutationObserver(settle).observe(document.documentElement, { attributes: true, attributeFilter: ['data-glass'] });
  new MutationObserver(settle).observe(view, { childList: true });
  new MutationObserver(settle).observe(sheetBody, { childList: true });
})();

/* ---------- Startup ---------- */
loadCustomization();
applyRail();
syncSearchBox();
(async () => {
  const { games, scanning } = await window.api.getLibrary();
  state.games = games;
  if (scanning) setScanning(true, 'Scanning…');
  state.settings = await window.api.getSettings(); state.settingsLoaded = true;
  state.search.discoveryMetadata = await window.api.getDiscoveryMetadata().catch(() => ({}));
  const settingStatus = await window.api.getSettingsStatus();
  state.emulatorStatus = settingStatus.emulators;
  state.folderStatus = settingStatus.folders;
  if (games.length) setStatus(`${visibleGameCount()} games`);
  if (state.settings.showGamePassBadges) state.gamePassStatus = 'Checking PC Game Pass catalog…';
  route();
  if (state.settings.showGamePassBadges) void refreshGamePassCatalog().then(() => { state.baseDirty = true; if (!sheetIsOpen()) route(); });
  if (state.settings.autoUpdateCheck !== false) setTimeout(() => checkForUpdates(false), 1800);
  // The backend starts a scan on launch; pick up its result when it finishes.
  const poll = setInterval(async () => {
    const r = await window.api.getLibrary();
    if (r.scanning) return;
    clearInterval(poll);
    if (state.scanning && !scanning) return;
    setScanning(false);
    const changed = r.games.length !== state.games.length || r.games.some((g, i) => g.id !== state.games[i]?.id || g.cover !== state.games[i]?.cover || g.icon !== state.games[i]?.icon || g.coverAlt !== state.games[i]?.coverAlt || g.name !== state.games[i]?.name);
    if (changed) state.games = r.games;
    setStatus(`${visibleGameCount()} games`);
    if (changed || !state.games.length) { state.baseDirty = true; if (!sheetIsOpen()) route(); }
  }, 700);
})();
