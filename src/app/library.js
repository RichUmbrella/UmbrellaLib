// Home: the hero, Continue playing, and the library grid. Also fills the rail's collection list.
// Keep ordinary libraries mounted to avoid decoding covers again during scroll.
const VIRTUAL_MIN = 96;
const COLLECTION_LABELS = { All: 'All games', Epic: 'Epic Games', EA: 'EA app', Ubisoft: 'Ubisoft Connect', Shortcut: 'Shortcuts', Manual: 'Manual', 'No art': 'Missing artwork', Other: 'Other platforms' };

const compareGameNames = new Intl.Collator(undefined, { sensitivity: 'base' }).compare;
function filtered() {
  const q = state.query.trim().toLowerCase();
  return state.games.filter((g) => {
    if (!state.showHidden && g.hidden) return false;
    if (state.launcher === 'Favorites' && !g.favorite) return false;
    if (state.launcher === 'No art' && !g.brokenArt && (!!g.cover || !!g.coverAlt)) return false;
    if (state.launcher === 'Other' && PRIMARY_LAUNCHERS.has(g.launcher)) return false;
    if (!['All', 'Favorites', 'No art', 'Other'].includes(state.launcher) && g.launcher !== state.launcher) return false;
    if (state.tagFilter) {
      const tags = state.search.discoveryMetadata?.[normalizeTitle(g.name)]?.tags;
      if (!Array.isArray(tags) || !tags.some((tag) => String(tag).toLowerCase() === state.tagFilter.toLowerCase())) return false;
    }
    return !q || g.name.toLowerCase().includes(q);
  }).sort((a, b) => {
    const byName = () => compareGameNames(a.name, b.name);
    if (state.settings.sortBy === 'lastPlayed') return (b.lastPlayed || 0) - (a.lastPlayed || 0) || byName();
    if (state.settings.sortBy === 'recentlyAdded') return (b.firstSeen || 0) - (a.firstSeen || 0) || byName();
    if (state.settings.sortBy === 'launcher') return a.launcher.localeCompare(b.launcher) || byName();
    return byName();
  });
}

/* ---------- Collections (rail) ---------- */
function collections() {
  const counted = state.customization.visibleOnlyCounts ? state.games.filter((g) => !g.hidden) : state.games;
  const counts = { All: counted.length };
  let fav = 0;
  for (const g of counted) { counts[g.launcher] = (counts[g.launcher] || 0) + 1; if (g.favorite) fav++; }
  const order = ['Steam', 'Epic', 'GOG', 'EA', 'Ubisoft', 'Cemu', 'Dolphin', 'Shortcut', 'Manual'];
  for (const platform of state.settings.customPlatforms || []) {
    const name = String(platform.name || platform.exe?.split(/[\\/]/).pop()?.replace(/\.exe$/i, '') || '').trim();
    if (name && counts[name] && !order.includes(name)) order.push(name);
  }
  order.push('Xbox');
  const show = state.customization.visibleFilters;
  const platforms = order.filter((k) => counts[k] && show[k] !== false);
  const main = platforms.filter((k) => PRIMARY_LAUNCHERS.has(k));
  const other = platforms.filter((k) => !PRIMARY_LAUNCHERS.has(k));
  const noArt = counted.filter((g) => g.brokenArt || (!g.cover && !g.coverAlt)).length;
  const items = [];
  if (show.All !== false) items.push({ key: 'All', count: counts.All });
  if (show.Favorites !== false && fav) items.push({ key: 'Favorites', count: fav });
  for (const k of main) items.push({ key: k, count: counts[k], platform: true });
  if (other.length) {
    items.push({ key: 'Other', count: other.reduce((n, k) => n + counts[k], 0), group: true });
    for (const k of other) items.push({ key: k, count: counts[k], platform: true, child: true });
  }
  if (show['No art'] !== false && noArt) items.push({ key: 'No art', count: noArt });
  if (!items.length) items.push({ key: 'All', count: counts.All });
  return items;
}

function paintCollections() {
  const host = $('#collections');
  if (!host) return;
  const items = collections();
  if (!items.some((i) => i.key === state.launcher)) state.launcher = items[0].key;
  const onHome = routeName() === 'home';
  const icons = { All: '▦', Favorites: '★', 'No art': '◌', Other: '◆' };
  host.replaceChildren(...items.map((item) => {
    const active = onHome && (state.launcher === item.key || (item.group && !PRIMARY_LAUNCHERS.has(state.launcher) && !icons[state.launcher]));
    const label = COLLECTION_LABELS[item.key] || item.key;
    return h('button', { class: `rail-item collection${item.child ? ' is-child' : ''}`, type: 'button', title: label, 'aria-current': active ? 'page' : null,
      onclick: () => { state.launcher = item.key; state.homeScroll = 0; if (routeName() !== 'home') go('#/'); else { hooks.render(); view.scrollTo({ top: libraryTop(), behavior: motionEnabled() ? 'smooth' : 'instant' }); } } },
    item.platform ? platformTile(item.key) : h('span', { class: 'rail-glyph', 'aria-hidden': 'true' }, icons[item.key] || '▦'),
    h('span', { class: 'rail-label' }, label), h('small', { class: 'rail-count' }, String(item.count)));
  }));
}
function libraryViewportTop() {
  return view.getBoundingClientRect().top;
}
function libraryTop() {
  const head = view.querySelector('.shelf-head.library-head');
  return head ? Math.max(0, head.getBoundingClientRect().top - libraryViewportTop() + view.scrollTop - 28) : 0;
}

// Arrow keys move between rail items.
document.addEventListener('keydown', (e) => {
  if (!['ArrowUp', 'ArrowDown'].includes(e.key) || !e.target.closest?.('#rail')) return;
  const rows = [...document.querySelectorAll('#rail .rail-item')].filter((r) => r.getClientRects().length);
  const i = rows.indexOf(document.activeElement);
  if (i < 0) return;
  e.preventDefault();
  rows[(i + (e.key === 'ArrowDown' ? 1 : rows.length - 1)) % rows.length].focus();
});

/* ---------- Tiles ---------- */
function cardEl(g) {
  const play = h('button', { class: 'tile-play', type: 'button', 'aria-label': `Play ${g.name}`, onclick: (e) => { e.stopPropagation(); launchWithFeedback(play, g.id); } },
    h('span', { class: 'play-glyph', 'aria-hidden': 'true' }), h('span', { class: 'btn-label' }, 'Play'));
  const art = h('a', { class: 'tile-art', href: `#/game/${encodeURIComponent(g.id)}`, 'data-game-id': g.id, 'aria-label': `${g.name} details` }, cover(g, true));
  return h('article', { class: `card${g.hidden ? ' is-hidden' : ''}`, 'data-game-id': g.id, oncontextmenu: (e) => { e.preventDefault(); openGameSettings(g.id); } },
    h('div', { class: 'tile' }, art, play, gamePassBadge(g.name), g.favorite ? h('span', { class: 'fav-mark', title: 'Favorite', 'aria-label': 'Favorite' }, '★') : null),
    h('div', { class: 'card-meta' }, h('a', { class: 'name', href: `#/game/${encodeURIComponent(g.id)}`, title: g.name }, g.name),
      h('div', { class: 'sub' }, badge(g), g.hidden ? h('span', { class: 'hidden-chip' }, 'Hidden') : null)));
}

function openGameSettings(id) {
  const target = `#/game/${encodeURIComponent(id)}`;
  if (location.hash === target) route(); else location.hash = target;
}

/* ---------- Virtualized grid ---------- */
function gridMetrics(list, wrap) {
  const styles = getComputedStyle(document.documentElement);
  const width = Math.max(200, (wrap || state.slice?.wrap)?.clientWidth || view.clientWidth - 48);
  const minW = parseFloat(styles.getPropertyValue('--card-width')) || 150;
  const colGap = parseFloat(styles.getPropertyValue('--grid-gap-x')) || 18;
  const rowGap = parseFloat(styles.getPropertyValue('--grid-gap-y')) || 22;
  const cols = Math.max(1, Math.floor((width + colGap) / (minW + colGap)));
  const colW = (width - (cols - 1) * colGap) / cols;
  const scale = state.customization.textScale / 100;
  const meta = 10 + 20 * scale + (state.customization.showGameSource ? 18 * scale : 0);
  return { cols, rowH: colW * 1.5 + meta + rowGap, rows: Math.ceil(list.length / cols), rowGap };
}

function paintSlice() {
  const s = state.slice;
  if (!s || !s.grid.isConnected) return;
  const { list, cols, rows } = s;
  const viewRect = view.getBoundingClientRect();
  const contentTop = s.topSpacer.getBoundingClientRect().top - viewRect.top + view.scrollTop;
  const top = Math.max(0, view.scrollTop - contentTop);
  const vh = view.clientHeight || 600;
  const startRow = Math.max(0, Math.floor(top / s.rowH) - 2);
  const endRow = Math.min(rows, Math.ceil((top + vh) / s.rowH) + 2);
  if (s.startRow === startRow && s.endRow === endRow) return;
  s.startRow = startRow; s.endRow = endRow;
  s.topSpacer.style.height = `${startRow * s.rowH}px`;
  s.bottomSpacer.style.height = `${Math.max(0, (rows - endRow) * s.rowH)}px`;
  // Reuse attached tiles: re-appending an attached node makes this webview reload its <img>, so only missing or misplaced cards move.
  const wanted = new Set();
  for (let i = startRow * cols; i < Math.min(endRow * cols, list.length); i++) wanted.add(list[i].id);
  for (const child of [...s.grid.children]) if (!wanted.has(child.dataset.gameId)) s.grid.removeChild(child);
  let at = 0;
  for (let i = startRow * cols; i < Math.min(endRow * cols, list.length); i++) {
    let card = s.cards.get(list[i].id);
    if (!card) { card = cardEl(list[i]); s.cards.set(list[i].id, card); }
    if (s.grid.children[at] !== card) s.grid.insertBefore(card, s.grid.children[at] || null);
    at++;
  }
  // Retain two spare rows for reversing direction, not the entire scroll history.
  const limit = wanted.size + 2 * cols;
  if (s.cards.size > limit) {
    for (const id of s.cards.keys()) {
      if (!wanted.has(id)) s.cards.delete(id);
      if (s.cards.size <= limit) break;
    }
  }
  // The formula is an estimate: correct the row height from a real card once, then repaint.
  const first = s.grid.firstElementChild;
  if (first && !s.measured) {
    s.measured = true;
    const real = first.getBoundingClientRect().height + s.rowGap;
    if (real > 20 && Math.abs(real - s.rowH) > 1) { s.rowH = real; s.startRow = s.endRow = -1; paintSlice(); }
  }
}

function relayoutGrid() {
  const s = state.slice;
  if (!s) return;
  Object.assign(s, gridMetrics(s.list, s.wrap), { startRow: -1, endRow: -1, measured: false });
  paintSlice();
}

/* ---------- Home ---------- */
function heroGame() {
  const visible = state.games.filter((g) => !g.hidden);
  const played = visible.filter((g) => g.lastPlayed).sort((a, b) => b.lastPlayed - a.lastPlayed);
  return played[0] || [...visible].sort((a, b) => (b.firstSeen || 0) - (a.firstSeen || 0))[0] || null;
}

function renderHero(g) {
  const backdrop = heroArt(g);
  const play = h('button', { class: 'btn primary hero-play', type: 'button', disabled: !g.launchable, onclick: () => launchWithFeedback(play, g.id) },
    h('span', { class: 'play-glyph', 'aria-hidden': 'true' }), h('span', { class: 'btn-label' }, 'Play'));
  const lead = g.lastPlayed ? `Last played ${relativeTime(g.lastPlayed).toLowerCase()}` : 'Newest in your library';
  return h('section', { class: 'hero', 'aria-label': `Featured: ${g.name}` },
    backdrop,
    h('div', { class: 'hero-shade', 'aria-hidden': 'true' }),
    h('div', { class: 'hero-body' },
      h('div', { class: 'hero-cover' }, cover(g, true)),
      h('div', { class: 'hero-copy' },
        h('p', { class: 'hero-lead' }, lead),
        h('h1', { class: 'hero-title' }, g.name),
        h('div', { class: 'hero-meta' }, badge(g), gamePassBadge(g.name), g.playCount ? h('span', {}, `${g.playCount} ${g.playCount === 1 ? 'session' : 'sessions'}`) : null),
        h('div', { class: 'hero-actions' }, play,
          h('a', { class: 'btn glass-btn', href: `#/game/${encodeURIComponent(g.id)}` }, 'Details'),
          h('button', { class: 'btn ghost', type: 'button', onclick: () => window.api.reveal(g.id) }, 'Open folder')))));
}

function renderContinue(exclude) {
  const recent = state.games.filter((g) => g.lastPlayed && !g.hidden && g.id !== exclude).sort((a, b) => b.lastPlayed - a.lastPlayed).slice(0, 10);
  if (recent.length < 1) return null;
  const row = h('div', { class: 'strip' }, recent.map((g) => {
    const play = h('button', { class: 'strip-play', type: 'button', 'aria-label': `Play ${g.name}`, onclick: () => launchWithFeedback(play, g.id, '') },
      h('span', { class: 'play-glyph', 'aria-hidden': 'true' }), h('span', { class: 'btn-label' }));
    return h('article', { class: 'strip-item card', 'data-game-id': g.id, oncontextmenu: (e) => { e.preventDefault(); openGameSettings(g.id); } },
      h('a', { class: 'strip-art', href: `#/game/${encodeURIComponent(g.id)}`, 'aria-label': `${g.name} details` }, cover(g, true)),
      h('div', { class: 'strip-copy' }, h('a', { class: 'strip-name', href: `#/game/${encodeURIComponent(g.id)}`, title: g.name }, g.name),
        h('small', {}, relativeTime(g.lastPlayed))), play);
  }));
  const step = (direction) => {
    if (row.children.length < 2) return;
    const stride = row.children[1].offsetLeft - row.children[0].offsetLeft;
    row.scrollBy({ left: direction * stride * Number(row.style.getPropertyValue('--slots')),
      behavior: motionEnabled() ? 'smooth' : 'instant' });
  };
  const arrow = (direction, label) => h('button', { type: 'button', 'aria-label': label, title: label,
    onclick: () => step(direction) }, direction < 0 ? '‹' : '›');
  const prev = arrow(-1, 'Previous recently played games');
  const next = arrow(1, 'Next recently played games');
  const controls = h('div', { class: 'strip-controls', hidden: true }, prev, next);
  row.addEventListener('scroll', () => syncContinue(row), { passive: true });
  row.addEventListener('keydown', (event) => {
    if (controls.hidden || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    const card = event.target.closest('.strip-item');
    if (!card) return;
    event.preventDefault();
    const neighbor = event.key === 'ArrowLeft' ? card.previousElementSibling : card.nextElementSibling;
    neighbor?.querySelector('.strip-name').focus();
  });
  return h('section', { class: 'shelf' }, h('div', { class: 'shelf-head' }, h('h2', {}, 'Continue playing'), controls), row);
}

function syncContinue(row) {
  const controls = row.previousElementSibling.querySelector('.strip-controls');
  const max = row.scrollWidth - row.clientWidth;
  controls.hidden = max <= 1;
  controls.firstElementChild.disabled = row.scrollLeft <= 1;
  controls.lastElementChild.disabled = row.scrollLeft >= max - 1;
}

function layoutContinue() {
  const row = view.querySelector('.strip');
  if (!row) return;
  const gap = 12;
  const min = 216 * Math.max(1, state.customization.textScale / 100);
  const slots = Math.max(1, Math.floor((row.clientWidth + gap) / (min + gap)));
  row.style.setProperty('--slots', slots);
  syncContinue(row);
}

function renderHome() {
  state.slice = null;
  paintCollections();
  const list = filtered();
  const featured = state.launcher === 'All' && !state.query.trim() && !state.tagFilter ? heroGame() : null;
  const parts = [];
  if (featured) parts.push(renderHero(featured), renderContinue(featured.id));

  const libraryTags = [...new Set(Object.values(state.search.discoveryMetadata || {}).flatMap((item) => Array.isArray(item?.tags) ? item.tags : []).map((t) => String(t).trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  if (state.tagFilter && !libraryTags.includes(state.tagFilter)) state.tagFilter = '';
  const sortSelect = h('select', { class: 'select', 'aria-label': 'Sort games', onchange: async (e) => {
    state.settings.sortBy = e.target.value;
    try { await window.api.saveSort(state.settings.sortBy); } catch { showNotice('Sort order could not be saved.', 'warning'); }
    hooks.render();
  } }, h('option', { value: 'name' }, 'Name A–Z'), h('option', { value: 'lastPlayed' }, 'Last played'),
  h('option', { value: 'recentlyAdded' }, 'Recently added'), h('option', { value: 'launcher' }, 'Launcher'));
  sortSelect.value = state.settings.sortBy || 'name';
  const tagSelect = libraryTags.length ? h('select', { class: 'select', 'aria-label': 'Filter by tag', onchange: (e) => { state.tagFilter = e.target.value; hooks.render(); } },
    h('option', { value: '' }, 'All tags'), ...libraryTags.map((t) => h('option', { value: t, selected: state.tagFilter === t }, t))) : null;
  const toolbar = h('div', { class: 'toolbar' },
    tagSelect,
    state.lastScanReport ? h('button', { class: 'btn small glass-btn', type: 'button', onclick: showLastScanReport }, 'Last scan') : null,
    h('label', { class: 'toggle-chip show-hidden' }, h('input', { type: 'checkbox', checked: state.showHidden, onchange: (e) => { state.showHidden = e.target.checked; hooks.render(); } }), h('span', {}, 'Show hidden')),
    h('label', { class: 'sort-control' }, h('span', { class: 'visually-hidden' }, 'Sort by'), sortSelect));
  const title = COLLECTION_LABELS[state.launcher] || state.launcher;
  const resultCount = state.customization.visibleOnlyCounts ? list.filter((g) => !g.hidden).length : list.length;
  const summary = state.query.trim() ? `${resultCount} ${resultCount === 1 ? 'match' : 'matches'} for “${state.query.trim()}”` : `${resultCount} ${resultCount === 1 ? 'game' : 'games'}`;
  parts.push(h('div', { class: 'shelf-head library-head' }, h('div', { class: 'heading' }, h('h2', {}, title), h('span', { class: 'count' }, summary)), toolbar));

  if (!state.games.length) {
    parts.push(h('div', { class: 'empty' },
      h('h2', {}, state.scanning ? 'Looking for games…' : 'No games found yet'),
      h('p', {}, state.scanning ? 'Checking Steam, Epic Games, GOG, Xbox, the optional launchers, shortcuts and your emulator folders.'
        : 'No installed games were found in the enabled sources. Check scan sources and emulator locations in Settings, then scan again.'),
      state.scanning ? null : h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: scan }, 'Scan for games'), h('a', { class: 'btn glass-btn', href: '#/settings' }, 'Open settings'))));
  } else if (!list.length) {
    parts.push(h('div', { class: 'empty' }, h('h2', {}, 'No games to show'),
      h('p', {}, state.query.trim() ? `Nothing in ${title} matches “${state.query.trim()}”. Clear the search or pick another collection.` : 'Nothing in this collection right now. Pick another collection, or turn on Show hidden.')));
  } else {
    const wrap = h('div', { class: 'grid-wrap' });
    if (list.length > VIRTUAL_MIN) {
      const topSpacer = h('div', {}), grid = h('div', { class: 'grid' }), bottomSpacer = h('div', {});
      wrap.append(topSpacer, grid, bottomSpacer);
      state.slice = { list, grid, topSpacer, bottomSpacer, wrap, cards: new Map() };
    } else wrap.append(h('div', { class: 'grid' }, list.map(cardEl)));
    parts.push(wrap);
  }
  const page = h('section', { class: 'home page' }, ...parts.filter(Boolean));
  const scroll = state.homeScroll || 0;
  view.replaceChildren(page);
  layoutContinue();
  // Spacers have no height until the first paint, so restoring scroll first would clamp it to 0.
  if (state.slice) { Object.assign(state.slice, gridMetrics(list, state.slice.wrap)); paintSlice(); }
  view.scrollTop = scroll;
  if (state.slice) paintSlice();
}

/* ---------- Scroll anchoring across library updates ---------- */
function scrollAnchor() {
  const viewTop = libraryViewportTop();
  const candidate = [...view.querySelectorAll('.grid .card')].map((el) => ({ el, rect: el.getBoundingClientRect() }))
    .filter(({ rect }) => rect.bottom > viewTop + 1).sort((a, b) => a.rect.top - b.rect.top)[0];
  if (!candidate) return null;
  const id = candidate.el.dataset.gameId;
  return { id, index: (state.slice?.list || filtered()).findIndex((g) => g.id === id), top: candidate.rect.top - viewTop };
}
function restoreScrollAnchor(anchor) {
  const list = state.slice?.list || filtered();
  if (!list.length) return;
  let index = list.findIndex((g) => g.id === anchor.id);
  if (index < 0) index = Math.min(Math.max(anchor.index, 0), list.length - 1);
  const s = state.slice;
  const m = s || gridMetrics(list, view.querySelector('.grid-wrap'));
  const ref = s ? s.topSpacer : view.querySelector('.grid');
  if (!ref) return;
  const contentTop = ref.getBoundingClientRect().top - libraryViewportTop() + view.scrollTop;
  view.scrollTop = Math.max(0, contentTop + Math.floor(index / m.cols) * m.rowH - anchor.top);
  paintSlice();
}
