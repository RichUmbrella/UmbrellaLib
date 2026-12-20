// Find games: store search, weekly shelves, filters and the store details sheet.
function renderStoreSearch() {
  const s = state.search;
  const status = h('div', { class: 'discovery-status', role: 'status' });
  const filters = h('div', { class: 'store-filters', role: 'group', 'aria-label': 'Search stores' });
  const refinements = h('div', { class: 'discovery-refinements', role: 'group', 'aria-label': 'Discovery filters' });
  const shelves = h('div', { class: 'discovery-shelves' });
  const resultsHeading = h('div', { class: 'discovery-results-heading', hidden: true });
  const grid = h('div', { class: 'grid discovery-grid' });
  const sidebarFooter = h('div', { class: 'filter-summary', role: 'status', 'aria-live': 'polite' },
    h('span', { class: 'sidebar-footer-primary' }, 'Loading stores…'), h('small', { class: 'sidebar-footer-summary' }, 'Any price · Best match'));
  const filterBar = h('div', { class: 'discover-filters glass' },
    h('div', { class: 'discover-filter-row' }, filters, refinements), sidebarFooter);
  const list = h('section', { class: 'discover page' },
    h('header', { class: 'page-head' }, h('h1', {}, 'Find your next game'),
      h('p', { class: 'lede' }, 'Search Steam, GOG and Epic at once, or browse what is selling this week.')),
    filterBar, shelves, resultsHeading, status, grid);
  s.view = { status, filters, refinements, shelves, resultsHeading, grid, sidebarFooter, page: list };
  if (s.config) paintStoreFilters(); else window.api.getSearchConfig().then((config) => {
    s.config = config && typeof config === 'object' ? config : null;
    s.discoveryMetadata = s.config?.discoveryMetadata && typeof s.config.discoveryMetadata === 'object' ? s.config.discoveryMetadata : {};
    if (s.view?.filters === filters) { paintStoreFilters(); renderSearchResults(); }
  }).catch((error) => { status.textContent = cleanDisplayMessage(error?.message) || 'Could not load store settings.'; });
  paintDiscoveryRefinements();
  if (!s.weeklyRequested) loadWeeklyGames();
  renderDiscoveryShelves();
  renderSearchResults();
  return list;
}

function paintStoreFilters() {
  const s = state.search, filters = s.view?.filters;
  if (!filters || !s.config) return;
  filters.replaceChildren(...['Steam', 'GOG', 'Epic'].map((store) => {
    const selected = !!s.config.selected[store];
    const toggle = h('input', { type: 'checkbox', checked: !!s.config.selected[store], onchange: async (e) => {
      const row = e.target.closest('.store-filter');
      row?.classList.toggle('is-selected', e.target.checked);
      const selected = { ...s.config.selected, [store]: e.target.checked };
      try { s.config = await window.api.saveSearchStores(selected); state.settings.searchStores = { ...s.config.selected }; paintDiscoverySidebarFooter(); if (s.query.trim().length > 1) searchStoresNow(s.query); }
      catch (error) { e.target.checked = !e.target.checked; row?.classList.toggle('is-selected', e.target.checked); showNotice(error.message || 'Could not save store filters.', 'warning'); }
    } });
    toggle.className = 'store-switch';
    return h('label', { class: `store-filter${selected ? ' is-selected' : ''}`, 'aria-label': `${store}${s.config.installed[store] ? ', Installed' : ''}` },
      platformTile(store), h('span', { class: 'store-filter-copy' }, h('span', { class: 'store-filter-name' }, store),
        s.config.installed[store] ? h('small', {}, 'Installed') : null), toggle);
  }));
  paintDiscoverySidebarFooter();
}

function paintDiscoverySidebarFooter() {
  const s = state.search, footer = s.view?.sidebarFooter;
  if (!footer) return;
  const selectedCount = Object.values(s.config?.selected || {}).filter(Boolean).length;
  footer.querySelector('.sidebar-footer-primary').textContent = s.config ? `${selectedCount} ${selectedCount === 1 ? 'store' : 'stores'} selected` : 'Loading stores…';
  const priceLabels = { any:'Any price', free:'Free', under10:'Under $10', '10to25':'$10–$24.99', '25to50':'$25–$49.99', '50plus':'$50+' };
  const sortLabels = { relevance:'Best match', 'price-asc':'Price: low to high', 'price-desc':'Price: high to low', discount:'Biggest discount', title:'Title A–Z' };
  const active = [priceLabels[s.priceRange] || 'Any price', sortLabels[s.sortBy] || 'Best match'];
  if (s.dealsOnly) active.push('Deals only');
  if (s.hideOwned) active.push('Hide owned');
  footer.querySelector('.sidebar-footer-summary').textContent = active.join(' · ');
}

function paintDiscoveryRefinements() {
  const s = state.search, controls = s.view?.refinements;
  if (!controls) return;
  const price = h('select', { class: 'discovery-select', 'aria-label': 'Price range', onchange: (e) => { s.priceRange = e.target.value; paintDiscoveryRefinements(); renderSearchResults(); } },
    ...[['any','Any price'],['free','Free'],['under10','Under $10'],['10to25','$10–$24.99'],['25to50','$25–$49.99'],['50plus','$50 and up']].map(([value, label]) => h('option', { value, selected: s.priceRange === value }, label)));
  const sort = h('select', { class: 'discovery-select', 'aria-label': 'Sort games', onchange: (e) => { s.sortBy = e.target.value; paintDiscoveryRefinements(); renderSearchResults(); } },
    ...[['relevance','Best match'],['price-asc','Price: low to high'],['price-desc','Price: high to low'],['discount','Biggest discount'],['title','Title A–Z']].map(([value, label]) => h('option', { value, selected: s.sortBy === value }, label)));
  const deals = h('input', { class: 'filter-switch', type: 'checkbox', checked: s.dealsOnly, onchange: (e) => { s.dealsOnly = e.target.checked; paintDiscoveryRefinements(); renderSearchResults(); } });
  const hideOwned = h('input', { class: 'filter-switch', type: 'checkbox', checked: s.hideOwned, onchange: (e) => { s.hideOwned = e.target.checked; paintDiscoveryRefinements(); renderSearchResults(); } });
  const filtersActive = s.priceRange !== 'any' || s.sortBy !== 'relevance' || s.dealsOnly || s.hideOwned;
  controls.replaceChildren(
    h('label', { class: 'discovery-control' }, h('span', {}, 'Price'), price),
    h('label', { class: 'discovery-control' }, h('span', {}, 'Sort by'), sort),
    h('label', { class: 'discovery-check switch-row' }, deals, h('span', {}, 'Deals only')),
    h('label', { class: 'discovery-check switch-row' }, hideOwned, h('span', {}, 'Hide owned')),
    ...(filtersActive ? [h('button', { class: 'discovery-clear', onclick: () => { s.priceRange = 'any'; s.sortBy = 'relevance'; s.dealsOnly = false; s.hideOwned = false; paintDiscoveryRefinements(); renderSearchResults(); } }, 'Reset filters')] : []));
  paintDiscoverySidebarFooter();
}

function discoveryPriceInfo(game) {
  if (!game || typeof game !== 'object') return { amount: null, discount: 0, onSale: false };
  const rawPrice = game.price;
  const price = rawPrice && typeof rawPrice === 'object' ? rawPrice : null;
  const amount = numberOrNull(price ? (price.amount ?? price.currentPrice ?? price.current_price ?? price.salePrice ?? price.sale_price ?? price.finalPrice ?? price.final_price ?? price.final) : rawPrice);
  if (game.freeToPlay === true || game.isFreeToPlay === true) return { amount: 0, discount: 0, onSale: false };
  const gameSale = game.onSale === true || game.hasActiveDiscount === true || game.isOnSale === true || game.is_on_sale === true || game.discounted === true;
  const gameDiscount = percentValue(game.discountPercent ?? game.discount_percent ?? game.discountPercentage);
  const salePrice = price ? { ...price,
    amount: price.amount ?? price.currentPrice ?? price.current_price ?? price.salePrice ?? price.sale_price ?? price.finalPrice ?? price.final_price ?? price.final,
    originalAmount: price.originalAmount ?? price.original_amount ?? price.originalPrice ?? price.original_price ?? price.initialAmount ?? price.initial_amount ?? price.initialPrice ?? price.initial_price ?? price.regularPrice ?? price.regular_price ?? game.originalPrice ?? game.original_price,
    discountPercent: price.discountPercent ?? price.discount_percent ?? price.discountPercentage ?? price.discount_percentage ?? price.discount ?? price.salePercent ?? gameDiscount,
    onSale: price.onSale ?? price.isOnSale ?? price.is_on_sale ?? gameSale,
  } : null;
  const storeRows = Object.values(game.stores || {}).filter((store) => store && typeof store === 'object');
  const entries = storeRows.map((store) => store.price || store).filter((entry) => entry && typeof entry === 'object');
  const entryAmounts = entries.map((entry) => numberOrNull(entry.amount ?? entry.currentPrice ?? entry.current_price ?? entry.salePrice ?? entry.sale_price ?? entry.finalPrice ?? entry.final_price ?? entry.final)).filter((value) => value != null);
  const storeSale = storeRows.some((store) => store.isFreeToPlay !== true && store.freeToPlay !== true && (priceIsOnSale(store.price || store) || store.hasActiveDiscount === true || store.onSale === true));
  const isFree = amount === 0 || (entryAmounts.length > 0 && Math.min(...entryAmounts) <= 0) || storeRows.some((store) => store.isFreeToPlay === true || store.freeToPlay === true);
  if (isFree) return { amount: 0, discount: Math.max(gameDiscount, priceDiscount(salePrice || {}), ...entries.map(priceDiscount)), onSale: false };
  const discount = Math.max(gameDiscount, priceDiscount(salePrice || {}), ...entries.map(priceDiscount));
  const onSale = gameSale || priceIsOnSale(salePrice) || storeSale || entries.some(priceIsOnSale);
  if (amount != null) return { amount, discount, onSale };
  const bestAmount = entryAmounts.length ? Math.min(...entryAmounts) : null;
  return {
    amount: bestAmount,
    discount,
    onSale,
  };
}

function discoveryMetadataFor(name) {
  const key = normalizeTitle(typeof name === 'string' ? name : name?.name);
  const metadata = state.search.discoveryMetadata?.[key];
  return metadata && typeof metadata === 'object' ? metadata : { owned: false, tags: [], note: '' };
}
function discoveryTagsFor(name) {
  const tags = discoveryMetadataFor(name).tags;
  return Array.isArray(tags) ? tags.map(cleanDisplayMessage).filter(Boolean).slice(0, 2) : [];
}

async function saveDiscoveryMetadata(name, updates) {
  const result = await window.api.saveDiscoveryMetadata(name, updates);
  const key = cleanDisplayMessage(result?.key) || normalizeTitle(name);
  const metadata = result?.value && typeof result.value === 'object' ? result.value : { owned: false, tags: [], note: '' };
  state.search.discoveryMetadata = { ...(state.search.discoveryMetadata || {}) };
  if (metadata.owned || metadata.tags?.length || metadata.note) state.search.discoveryMetadata[key] = metadata;
  else delete state.search.discoveryMetadata[key];
  return metadata;
}

function discoveryGameOwned(game) {
  if (!game?.name) return false;
  return state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name)) || discoveryMetadataFor(game.name).owned === true;
}

function discoveryOwnedButton(game) {
  const inLibrary = state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name));
  const markedOwned = discoveryMetadataFor(game.name).owned === true;
  const button = h('button', {
    class: `discovery-own-toggle${inLibrary || markedOwned ? ' is-owned' : ''}`,
    type: 'button',
    'aria-pressed': inLibrary || markedOwned ? 'true' : 'false',
    title: inLibrary ? 'This game is already in your library' : markedOwned ? 'Remove the owned mark' : 'Mark this game as owned',
    disabled: inLibrary,
    onclick: async () => {
      if (inLibrary) return;
      const previousOwned = discoveryMetadataFor(game.name).owned === true;
      button.disabled = true;
      button.textContent = 'Saving…';
      try {
        await saveDiscoveryMetadata(game.name, { owned: !previousOwned });
        renderSearchResults();
      } catch (error) {
        button.disabled = false;
        button.textContent = previousOwned ? '✓ Owned' : '+ Mark owned';
        button.title = cleanDisplayMessage(error?.message) || 'Could not save the owned mark. Click to retry.';
        showNotice('Could not save the owned mark. Please try again.', 'warning');
      }
    },
  }, inLibrary ? 'In library' : markedOwned ? '✓ Owned' : '+ Mark owned');
  return button;
}

function filterDiscoveryGames(games) {
  const s = state.search;
  return games.filter((game) => {
    if (s.hideOwned && discoveryGameOwned(game)) return false;
    const { amount, onSale } = discoveryPriceInfo(game);
    if (s.dealsOnly && (game.freeToPlay === true || amount === 0 || !onSale)) return false;
    if (s.priceRange !== 'any') {
      if (amount == null) return false;
      if (s.priceRange === 'free' && amount !== 0) return false;
      if (s.priceRange === 'under10' && !(amount > 0 && amount < 10)) return false;
      if (s.priceRange === '10to25' && !(amount >= 10 && amount < 25)) return false;
      if (s.priceRange === '25to50' && !(amount >= 25 && amount < 50)) return false;
      if (s.priceRange === '50plus' && amount < 50) return false;
    }
    return true;
  });
}

function sortDiscoveryGames(games) {
  const sorted = [...games], sortBy = state.search.sortBy;
  if (sortBy === 'title') return sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === 'price-asc' || sortBy === 'price-desc') return sorted.sort((a, b) => {
    const aa = discoveryPriceInfo(a).amount, bb = discoveryPriceInfo(b).amount;
    if (aa == null) return 1; if (bb == null) return -1;
    return (sortBy === 'price-asc' ? aa - bb : bb - aa) || a.name.localeCompare(b.name);
  });
  if (sortBy === 'discount') return sorted.sort((a, b) => discoveryPriceInfo(b).discount - discoveryPriceInfo(a).discount || a.name.localeCompare(b.name));
  return sorted;
}

async function searchStoresNow(query) {
  const s = state.search, seq = ++s.sequence;
  s.loading = true; s.results = []; s.errors = []; s.message = ''; renderSearchResults();
  try {
    const response = await window.api.searchStoreGames(query.trim());
    if (seq !== s.sequence || query.trim() !== s.query.trim()) return;
    s.results = (Array.isArray(response?.results) ? response.results : []).filter((game) => game && typeof game === 'object' && cleanDisplayMessage(game.name));
    s.errors = (Array.isArray(response?.errors) ? response.errors : []).map((error) => {
      const store = cleanDisplayMessage(typeof error === 'object' && error ? error.store : '');
      const message = cleanDisplayMessage(typeof error === 'string' ? error : error?.message);
      if (!message && !store) return null;
      return { store, message: message || `${store} search could not load. Try again.` };
    }).filter(Boolean);
    s.message = cleanDisplayMessage(response?.message);
  } catch (error) { if (seq === s.sequence) { s.results = []; s.errors = [{ message: cleanDisplayMessage(error?.message) || 'Store search failed. Try again.' }]; s.message = ''; } }
  if (seq === s.sequence) { s.loading = false; renderSearchResults(); }
}

async function loadWeeklyGames() {
  const s = state.search;
  s.weeklyRequested = true; s.weeklyLoading = true; s.weeklyError = '';
  renderDiscoveryShelves();
  try { s.weekly = await window.api.getWeeklyGames(); }
  catch (error) { s.weeklyError = cleanDisplayMessage(error?.message) || 'Weekly picks could not be loaded.'; }
  s.weeklyLoading = false;
  renderDiscoveryShelves();
}

function discoveryShelfCard(game) {
  const inLibrary = state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name));
  const alreadyOwned = inLibrary || discoveryMetadataFor(game.name).owned === true;
  const art = discoveryArtwork(game);
  art.append(h('span', { class: 'rank-badge' }, `#${game.rank}`));
  if (alreadyOwned) art.append(h('span', { class: 'owned-badge' }, inLibrary ? 'In library' : 'Owned'));
  const movement = game.movement === 'new' ? 'New this week' : game.movement === 'up' ? `↑ ${game.movementBy}` : game.movement === 'down' ? `↓ ${game.movementBy}` : 'Holding rank';
  const price = game.freeToPlay ? 'Free to play' : game.price == null ? 'Price unavailable' : formatPrice(game.price, 'CAD');
  const priceInfo = discoveryPriceInfo(game);
  const priceMeta = priceInfo.discount > 0 ? `${priceInfo.discount}% off` : priceInfo.onSale ? 'On sale' : (game.weeks ? `${game.weeks} ${game.weeks === 1 ? 'week' : 'weeks'} on chart` : 'Steam price');
  const personalTags = discoveryTagsFor(game.name);
  const detailsUrl = `#/search-game/${encodeURIComponent(`weekly:${game.id}`)}`;
  const open = h('a', { class: 'discovery-open', href: detailsUrl }, 'Prices & stores');
  return h('article', { class: 'card discovery-card shelf-card' },
    h('a', { class: 'card-link', href: detailsUrl, 'aria-label': `View ${game.name} prices and stores` }, art, h('div', { class: 'name', title: game.name }, game.name)),
    gamePassBadge(game.name),
    h('div', { class: 'search-providers' }, h('span', { class: 'provider-chip' }, h('i', { class: 'dot Steam', 'aria-hidden': 'true' }), 'Steam'), h('span', { class: `rank-movement ${game.movement}` }, movement)),
    personalTags.length ? h('div', { class: 'personal-card-tags' }, personalTags.map((tag) => h('span', { class: 'personal-tag' }, tag))) : null,
    h('div', { class: 'discovery-price' }, h('strong', {}, price), h('small', {}, priceMeta)),
    h('div', { class: 'discovery-card-actions' }, discoveryOwnedButton(game), open));
}

function renderDiscoveryShelves() {
  const s = state.search, shelves = s.view?.shelves;
  if (!shelves) return;
  const searching = s.query.trim().length >= 2;
  shelves.hidden = searching;
  if (searching) return;
  if (s.weeklyLoading) {
    shelves.replaceChildren(h('section', { class: 'discovery-shelf' }, h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'This week'), h('h2', {}, 'Recommended'), h('p', { class: 'note' }, 'Loading this week’s Steam picks and prices…')))));
    return;
  }
  const sourceGames = s.weekly?.games || [];
  if (!sourceGames.length) {
    shelves.replaceChildren(h('section', { class: 'discovery-shelf' }, h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'This week'), h('h2', {}, 'Recommended'), h('p', { class: 'note' }, s.weeklyError || 'Weekly recommendations are temporarily unavailable. You can still search above.')))));
    return;
  }
  const games = sortDiscoveryGames(filterDiscoveryGames(sourceGames));
  if (!games.length) {
    shelves.replaceChildren(h('section', { class: 'discovery-shelf no-discovery-matches' }, h('h2', {}, 'No games match these filters'), h('p', { class: 'note' }, 'Try a wider price range or reset your discovery filters.'), h('button', { class: 'btn small', onclick: () => { s.priceRange = 'any'; s.sortBy = 'relevance'; s.dealsOnly = false; s.hideOwned = false; paintDiscoveryRefinements(); renderSearchResults(); } }, 'Reset filters')));
    return;
  }
  const candidates = games.filter((game) => !discoveryGameOwned(game) && !isGamePassTitle(game.name));
  const recommended = [...candidates.filter((game) => game.movement !== 'down'), ...candidates.filter((game) => game.movement === 'down')].slice(0, 12);
  const date = s.weekly.weekOf ? new Date(`${s.weekly.weekOf}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
  const passCatalogPending = state.settings.showGamePassBadges && !state.gamePassCatalogReady;
  const checkingPassCatalog = state.gamePassStatus.startsWith('Checking');
  const recommendationSection = passCatalogPending
    ? h('section', { class: 'discovery-shelf gamepass-recommendations-paused' },
      h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'This week'), h('h2', {}, 'Recommended'),
        h('p', { class: 'note' }, checkingPassCatalog ? 'Checking PC Game Pass titles before showing recommendations…' : 'Recommendations are paused because the PC Game Pass catalog is unavailable.'))),
      !checkingPassCatalog ? h('button', { class: 'btn small', type: 'button', onclick: () => { void refreshGamePassCatalog().then(() => { if (location.hash === '#/search') hooks.render(); }); } }, 'Try catalog again') : null)
    : h('section', { class: 'discovery-shelf' },
      h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'This week'), h('h2', {}, 'Recommended'), h('p', { class: 'note' }, 'Trending picks you don’t already own.'))),
      recommended.length ? h('div', { class: 'shelf-grid' }, recommended.map(discoveryShelfCard)) : h('p', { class: 'note' }, state.settings.showGamePassBadges ? 'This week’s picks are already owned or included with PC Game Pass. Try the full chart below.' : 'You already own this week’s picks. Try the full chart below.'));
  const popularSection = h('section', { class: 'discovery-shelf' },
    h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'Steam chart'), h('h2', {}, 'Popular this week'), h('p', { class: 'note' }, `${s.weekly.source || 'Steam weekly chart'}${date ? ` · week of ${date}` : ''} · ranked by sales`))),
    h('div', { class: 'shelf-grid' }, games.slice(0, 18).map(discoveryShelfCard)));
  shelves.replaceChildren(recommendationSection, popularSection);
}

function renderSearchResults() {
  const s = state.search, viewData = s.view;
  if (!viewData?.grid) return;
  const queryActive = s.query.trim().length >= 2;
  const visibleResults = sortDiscoveryGames(filterDiscoveryGames(s.results));
  viewData.resultsHeading.hidden = !queryActive;
  viewData.resultsHeading.replaceChildren(h('h2', {}, 'Search results'), h('span', {}, `${visibleResults.length} of ${s.results.length} games`));
  viewData.grid.replaceChildren(...visibleResults.map((game) => {
    const inLibrary = state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name));
    const alreadyOwned = inLibrary || discoveryMetadataFor(game.name).owned === true;
    const pricing = discoveryPriceInfo(game);
    const art = discoveryArtwork(game);
    if (alreadyOwned) art.append(h('span', { class: 'owned-badge' }, inLibrary ? 'In library' : 'Owned'));
    const personalTags = discoveryTagsFor(game.name);
    const providers = h('div', { class: 'search-providers' }, Object.keys(game.stores || {}).map((store) =>
      h('span', { class: 'provider-chip' }, h('i', { class: `dot ${store}`, 'aria-hidden': 'true' }), store)));
    return h('article', { class: 'card discovery-card' },
      h('a', { class: 'card-link', href: `#/search-game/${encodeURIComponent(game.id)}` }, art,
        h('div', { class: 'name', title: game.name }, game.name), providers),
      gamePassBadge(game.name),
      personalTags.length ? h('div', { class: 'personal-card-tags' }, personalTags.map((tag) => h('span', { class: 'personal-tag' }, tag))) : null,
      h('div', { class: 'discovery-price result-price' }, h('strong', {}, pricing.amount === 0 ? 'Free' : pricing.amount == null ? 'Check prices' : formatPrice(pricing.amount, 'CAD')), h('small', {}, pricing.discount > 0 ? `${pricing.discount}% off` : pricing.onSale ? 'On sale' : 'Best listed price')),
      h('div', { class: 'discovery-card-actions' }, discoveryOwnedButton(game), h('a', { class: 'discovery-open', href: `#/search-game/${encodeURIComponent(game.id)}` }, 'Store details')));
  }));
  const notes = [];
  if (s.loading) notes.push(h('p', { class: 'note' }, 'Searching stores…'));
  if (!s.loading && s.query.trim().length === 1) notes.push(h('p', { class: 'note' }, 'Enter one more character to search.'));
  if (!s.loading && queryActive && !s.results.length) notes.push(h('p', { class: 'note' }, s.message || 'No matching games found.'));
  else if (!s.loading && queryActive && !visibleResults.length) notes.push(h('p', { class: 'note' }, 'No results match these filters. Try a wider price range or reset the filters.'));
  for (const error of (Array.isArray(s.errors) ? s.errors : [])) {
    const store = cleanDisplayMessage(typeof error === 'object' && error ? error.store : '');
    const message = cleanDisplayMessage(typeof error === 'string' ? error : error?.message);
    if (message) notes.push(h('p', { class: 'note warning' }, `${store ? `${store}: ` : ''}${message}`));
  }
  viewData.status.replaceChildren(...notes);
  if (s.config) paintStoreFilters();
  renderDiscoveryShelves();
}

async function renderStoreGameDetail(id) {
  state.slice = null;
  const currentId = id;
  openSheet(h('div', { class: 'sheet-loading' }, h('span', { class: 'spinner', 'aria-hidden': 'true' }), 'Loading store details…'), '#/search');
  let game;
  try { game = await window.api.getStoreGame(id); }
  catch (error) { if (location.hash === `#/search-game/${encodeURIComponent(currentId)}`) openSheet(h('div', { class: 'empty' }, h('h2', {}, 'Could not load game details'), h('p', {}, cleanDisplayMessage(error?.message) || 'Search for the game again.')), '#/search'); return; }
  if (location.hash !== `#/search-game/${encodeURIComponent(currentId)}`) return;
  const inLibrary = state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name));
  let metadata = discoveryMetadataFor(game.name);
  const alreadyOwned = inLibrary || metadata.owned === true;
  const hero = discoveryArtwork(game);
  const ownedBadge = h('span', { class: 'owned-badge', hidden: !alreadyOwned }, inLibrary ? 'In library' : 'Owned');
  hero.append(ownedBadge);
  const gameEyebrow = h('span', { class: 'eyebrow' }, inLibrary ? 'In your library · store discovery' : metadata.owned ? 'Owned · store discovery' : 'Store discovery · not in your library');
  const gameTitle = h('div', { class: 'game-title-line' }, h('h1', {}, game.name), gamePassBadge(game.name));
  const ownedStatus = h('span', { class: 'note', role: 'status' });
  const personalStatus = h('span', { class: 'note', role: 'status' });
  const ownedButton = h('button', { class: `btn${!inLibrary && !metadata.owned ? ' primary' : ''}`, type: 'button', disabled: inLibrary, onclick: async () => {
    ownedButton.disabled = true; ownedButton.textContent = 'Saving…'; ownedStatus.textContent = 'Saving owned status…';
    try {
      metadata = await saveDiscoveryMetadata(game.name, { owned: metadata.owned !== true });
      ownedBadge.hidden = !(inLibrary || metadata.owned);
      ownedBadge.textContent = inLibrary ? 'In library' : 'Owned';
      gameEyebrow.textContent = inLibrary ? 'In your library · store discovery' : metadata.owned ? 'Owned · store discovery' : 'Store discovery · not in your library';
      ownedButton.textContent = inLibrary ? 'In your library' : metadata.owned ? 'Remove owned mark' : 'Mark as owned';
      ownedButton.className = `btn${!inLibrary && !metadata.owned ? ' primary' : ''}`;
      ownedButton.disabled = inLibrary;
      ownedStatus.textContent = metadata.owned ? 'Marked as owned on this device.' : 'Owned mark removed.';
      renderSearchResults();
    } catch (error) {
      ownedStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not save owned status.';
      ownedButton.disabled = inLibrary;
      ownedButton.textContent = metadata.owned ? 'Remove owned mark' : inLibrary ? 'In your library' : 'Mark as owned';
    }
  } }, inLibrary ? 'In your library' : metadata.owned ? 'Remove owned mark' : 'Mark as owned');
  const savedTags = Array.isArray(metadata.tags) ? metadata.tags.map(cleanDisplayMessage).filter(Boolean) : [];
  const tagsInput = h('input', { class: 'field', type: 'text', maxlength: '240', value: savedTags.join(', '), placeholder: 'Xbox, co-op, backlog', 'aria-label': 'Game tags, separated by commas' });
  const noteInput = h('textarea', { class: 'field personal-note-input', maxlength: '240', rows: '3', placeholder: 'A short reminder for later', 'aria-label': 'Personal note for this game' }, typeof metadata.note === 'string' ? metadata.note : '');
  const tagsPreview = h('div', { class: 'personal-tag-list', 'aria-label': 'Saved tags' }, savedTags.map((tag) => h('span', { class: 'personal-tag' }, tag)));
  tagsPreview.hidden = !savedTags.length;
  const savePersonalButton = h('button', { class: 'btn', type: 'button', onclick: async () => {
    const tags = [...new Set(tagsInput.value.split(',').map((tag) => tag.trim().replace(/\s+/g, ' ').slice(0, 28)).filter(Boolean))].slice(0, 8);
    const note = noteInput.value.trim().slice(0, 240);
    savePersonalButton.disabled = true; savePersonalButton.textContent = 'Saving…'; personalStatus.textContent = 'Saving your tags and note…';
    try {
      metadata = await saveDiscoveryMetadata(game.name, { tags, note });
      const currentTags = Array.isArray(metadata.tags) ? metadata.tags.map(cleanDisplayMessage).filter(Boolean) : [];
      tagsPreview.replaceChildren(...currentTags.map((tag) => h('span', { class: 'personal-tag' }, tag)));
      tagsPreview.hidden = !currentTags.length;
      personalStatus.textContent = 'Saved on this device.';
      renderSearchResults();
    } catch (error) { personalStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not save your game details.'; }
    savePersonalButton.disabled = false; savePersonalButton.textContent = 'Save details';
  } }, 'Save details');
  const personalPanel = h('section', { class: 'settings-group discovery-personal' },
    h('div', { class: 'personal-heading' }, h('div', {}, h('h2', {}, 'Your notes & tags'), h('p', { class: 'note' }, 'Keep a short reminder and your own labels for this game.'))),
    h('label', { class: 'personal-field' }, 'Tags', tagsInput),
    h('p', { class: 'note personal-help' }, 'Separate tags with commas. For example: Xbox, co-op, backlog.'), tagsPreview,
    h('label', { class: 'personal-field' }, 'Note', noteInput),
    h('div', { class: 'personal-footer' }, savePersonalButton, personalStatus));
  const priceRows = [];
  const addRow = (label, price, currency, detail, action = null, highlight = false, extraClass = '') => {
    const unavailable = price == null;
    const amount = unavailable ? 'No current offer' : formatPrice(price, currency);
    priceRows.push(h('div', { class: `price-row${highlight ? ' lowest' : ''}${unavailable ? ' unavailable' : ''}${extraClass ? ` ${extraClass}` : ''}` }, h('div', {}, h('strong', {}, label), detail ? h('small', {}, detail) : null), h('span', { class: 'price-value' }, amount), action));
  };
  const storeOrder = ['Steam', 'GOG'];
  for (const store of ['Steam', 'GOG', 'Epic']) {
    if (!game.selected[store] || !game.stores[store]) continue;
    const item = game.stores[store], direct = game.direct[store];
    const urlOk = item.url && ['Steam', 'GOG', 'Epic'].includes(store);
    const open = urlOk ? h('button', { class: 'btn small', onclick: async () => {
      try { if (!await window.api.openStoreGame(id, store)) showNotice(`Could not resolve the ${store} store page.`, 'warning'); }
      catch (error) { showNotice(error.message || `Could not open ${store}.`, 'warning'); }
    } }, `Open ${store} page`) : null;
    const directPrice = direct?.price || (store === 'GOG' ? item.price : null);
    const updated = directPrice?.updatedAt ? ` · source updated ${new Date(directPrice.updatedAt).toLocaleDateString()}` : '';
    const label = store === 'Epic' ? 'Epic direct · EGDATA' : `${store} direct`;
    addRow(label, directPrice?.amount, directPrice?.currency, `${directPrice?.discountPercent ? `${directPrice.discountPercent}% off` : directPrice ? 'Store listing' : 'No current price returned by this store'}${updated}`, open);
  }
  const gg = game.gg;
  if (gg) {
    const retail = Number.isFinite(gg.currentRetail) ? gg.currentRetail : null;
    const keyshop = Number.isFinite(gg.currentKeyshops) ? gg.currentKeyshops : null;
    const values = [retail, keyshop].filter((value) => value != null);
    const best = values.length ? Math.min(...values) : null;
    const bestLabel = retail != null && retail === best ? 'Authorized retailer' : 'Third-party keyshop';
    const compare = () => h('a', { class: 'btn small', href: gg.url || 'https://gg.deals/', target: '_blank', rel: 'noreferrer' }, 'See offers');
    if (best != null) priceRows.push(h('div', { class: 'gg-best' },
      h('span', { class: 'gg-best-icon', 'aria-hidden': 'true' }, 'BEST'),
      h('div', {}, h('small', {}, 'Current best price'), h('strong', {}, formatPrice(best, gg.currency)), h('span', {}, `Lowest at an ${bestLabel.toLowerCase()}`))));
    const historic = (value) => Number.isFinite(value) ? `Historical low ${formatPrice(value, gg.currency)}` : 'No historical low available';
    addRow('Authorized retailers', retail, gg.currency, historic(gg.historicalRetail), compare(), retail != null && retail === best, 'gg-price-row');
    addRow('Third-party keyshops', keyshop, gg.currency, `${historic(gg.historicalKeyshops)} · resale marketplace`, compare(), keyshop != null && keyshop === best, 'gg-price-row');
    priceRows.push(h('p', { class: 'price-disclaimer' }, 'Retail offers come from authorized sellers. Third-party keyshop offers are resale listings and may have different buyer protections.'));
  } else if (!game.hasKey) {
    const ggSearch = new URL('https://gg.deals/games/'); ggSearch.searchParams.set('title', game.name);
    priceRows.push(h('div', { class: 'price-key-hint' }, h('span', { class: 'price-key-icon', 'aria-hidden': 'true' }, '↗'), h('div', {}, h('strong', {}, 'Unlock live price comparison'), h('p', {}, 'Add your GG.deals API key to compare authorized retail and third-party keyshop lows here.'), h('a', { class: 'external-link', href: '#/settings' }, 'Open settings'))));
    priceRows.push(h('a', { class: 'btn small external-link', href: ggSearch.href, target: '_blank', rel: 'noreferrer' }, 'Compare this game on GG.deals'));
  } else {
    const ggSearch = new URL('https://gg.deals/games/'); ggSearch.searchParams.set('title', game.name);
    if (game.ggError) priceRows.push(h('div', { class: 'price-error', role: 'status' }, h('span', { class: 'price-error-icon', 'aria-hidden': 'true' }, '!'), h('div', {}, h('strong', {}, 'GG.deals needs attention'), h('p', {}, game.ggError), h('div', { class: 'price-error-actions' },
      h('button', { class: 'btn small', onclick: () => renderStoreGameDetail(currentId) }, 'Retry prices'),
      h('a', { class: 'external-link', href: 'https://gg.deals/', target: '_blank', rel: 'noreferrer' }, 'Open GG.deals'),
      h('a', { class: 'external-link', href: '#/settings' }, 'API key settings')))));
    priceRows.push(h('a', { class: 'btn small external-link', href: ggSearch.href, target: '_blank', rel: 'noreferrer' }, 'Compare this game on GG.deals'));
  }
  if (!priceRows.length) priceRows.push(h('p', { class: 'note' }, 'No enabled store has a verified listing for this result.'));
  const priceHeading = h('div', { class: 'price-panel-heading' }, h('div', {}, h('span', { class: 'price-kicker' }, 'Price comparison'), h('h2', {}, 'Prices & stores')),
    gg ? h('span', { class: 'price-live-chip' }, h('i', {}, ''), `CANADA · ${gg.currency || 'CAD'}`) : h('span', { class: 'price-live-chip muted' }, 'STORE PRICES'));
  const content = h('div', { class: 'search-game-detail' },
      h('div', { class: 'search-game-heading' }, hero, h('div', {}, gameEyebrow, gameTitle, game.description ? h('p', { class: 'note' }, game.description) : null, h('div', { class: 'discovery-owned-control' }, ownedButton, ownedStatus))),
    h('section', { class: 'settings-group price-panel' }, priceHeading, ...priceRows,
      gg ? h('p', { class: 'note attribution' }, 'Price data by ', h('a', { href: gg.url || 'https://gg.deals/', target: '_blank', rel: 'noreferrer' }, 'GG.deals')) : null),
    personalPanel);
  openSheet(content, '#/search');
}
