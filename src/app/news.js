// News: Google News across the library, and the in-app reader.
function newsGames() {
  const byTitle = new Map();
  for (const game of [...state.games].sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0) || a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))) {
    const name = String(game.name || '').trim().replace(/\s+/g, ' ');
    const key = normalizeTitle(name);
    if (name && key && !byTitle.has(key)) byTitle.set(key, { name });
  }
  return [...byTitle.values()];
}

function loadNews(force = false) {
  const news = state.news;
  const query = news.query.trim();
  const games = query ? [{ name: query }] : newsGames();
  const signature = `${query ? `query:${normalizeTitle(query)}` : 'library'}|${games.map((game) => normalizeTitle(game.name)).join('|')}`;
  if (news.loading && news.promise) return news.promise;
  const cacheFresh = Number.isFinite(news.loadedAt) && Date.now() - news.loadedAt < 12 * 60 * 60 * 1000;
  if (!force && news.loaded && news.signature === signature && cacheFresh) return Promise.resolve(news);
  // Auto-retries after a failure are throttled to once a minute so
  // re-renders while offline do not spam Google News. Refresh / Try again
  // force a retry.
  if (!force && news.failedAt && Date.now() - news.failedAt < 60 * 1000) return Promise.resolve(news);
  const request = ++news.requestId;
  news.loading = true;
  news.progressRequestId = request;
  news.checkedGames = 0;
  news.totalGames = games.length;
  news.visibleCount = 30;
  news.error = '';
  news.warning = '';
  news.signature = signature;
  news.promise = window.api.getNews(games, query, force, request).then((result) => {
    if (request !== news.requestId || news.signature !== signature) return news;
    news.items = Array.isArray(result?.items) ? result.items : [];
    news.visibleCount = Math.min(30, news.items.length);
    news.fetchedAt = result?.fetchedAt || null;
    news.warning = cleanDisplayMessage(result?.warning);
    news.error = cleanDisplayMessage(result?.error);
    news.checkedGames = Number(result?.checkedGames) || 0;
    news.totalGames = Number(result?.totalGames) || games.length;
    // A backend error (every search failed, no items) is a failed load, not
    // a fresh one: mark it unloaded so the next visit retries instead of
    // serving the error for the whole 12h cache window.
    const failed = !!result?.error;
    news.loaded = !failed;
    if (!failed) news.loadedAt = Date.now();
    else news.failedAt = Date.now();
    return news;
  }).catch((error) => {
    if (request === news.requestId) {
      news.error = cleanDisplayMessage(error?.message) || 'Google News could not be loaded. Check your internet connection and try again.';
      // Same as above: a thrown load must not be cached as fresh for 12h.
      news.loaded = false;
      news.failedAt = Date.now();
    }
    return news;
  }).finally(() => {
    if (request === news.requestId) {
      news.loading = false;
      news.promise = null;
      if (location.hash === '#/news') hooks.render();
    }
  });
  return news.promise;
}

function renderNews() {
  const news = state.news;
  const query = news.query.trim();
  const games = query ? [{ name: query }] : newsGames();
  const signature = `${query ? `query:${normalizeTitle(query)}` : 'library'}|${games.map((game) => normalizeTitle(game.name)).join('|')}`;
  const page = h('section', { class: 'news-page' });
  const refresh = h('button', { class: 'btn', type: 'button', disabled: news.loading || !games.length, onclick: () => { void loadNews(true); hooks.render(); } }, news.loading ? 'Refreshing…' : 'Refresh news');
  const header = h('div', { class: 'news-heading' },
    h('div', {}, h('span', { class: 'news-eyebrow' }, query ? 'Google News search' : 'All games in your library'), h('h1', {}, 'News'),
      h('p', { class: 'note' }, query ? `News results matching “${query}”.` : 'Recent coverage for games across your installed library.')),
    refresh);
  const disclosure = h('div', { class: 'news-disclosure', role: 'note' },
    h('span', { class: 'news-disclosure-icon', 'aria-hidden': 'true' }, 'i'),
      h('p', {}, query ? 'Search terms are sent to Google News to retrieve matching RSS results. Read in app loads the publisher’s publicly available article text into this window. Some sites may block text extraction or require JavaScript or a subscription.' : 'UmbrellaLib searches Google News RSS using every unique game title in your library, across launchers and emulators. Game names are sent to Google News. Results are cached on this PC for 12 hours. Articles are filtered for game-specific wording and sale coverage is removed. Read in app opens the article text in this window when the publisher makes it available.'));
  const status = h('p', { class: 'news-status note', role: 'status', 'aria-live': 'polite' });
  const list = h('div', { class: 'news-list' });

  if (games.length && (signature !== news.signature || !news.loaded) && !news.loading) void loadNews(false);
  if (!games.length) {
    status.textContent = 'Search for a game or add games to your library to see news here.';
    list.append(h('div', { class: 'news-empty' }, h('h2', {}, 'Search Google News for any game'),
      h('p', { class: 'note' }, 'Use the search box in the top bar to find news for a title, or add games from any launcher to see news across your library.')));
  } else if (news.loading && !news.items.length) {
    status.textContent = news.progressRequestId === news.requestId ? `Searching Google News: ${news.checkedGames} of ${news.totalGames} game${news.totalGames === 1 ? '' : 's'}…` : 'Updating search…';
    list.append(h('div', { class: 'news-empty news-loading' }, h('h2', {}, 'Loading game news'),
      h('p', { class: 'note' }, 'News loads in the background. Your library and other pages remain available.')));
  } else if (news.error && !news.items.length) {
    status.classList.add('error');
    status.textContent = news.error;
    list.append(h('div', { class: 'news-empty' }, h('h2', {}, 'News is unavailable'),
      h('p', { class: 'note' }, 'Check your connection and retry when Google News is reachable.'),
      h('button', { class: 'btn', type: 'button', onclick: () => { void loadNews(true); hooks.render(); } }, 'Try again')));
  } else if (!news.items.length) {
    status.textContent = 'No recent articles passed the game-title and gaming-context checks.';
    list.append(h('div', { class: 'news-empty' }, h('h2', {}, 'No matching articles'),
      h('p', { class: 'note' }, 'Sale and discount coverage is excluded. Try another game title or refresh later.')));
  } else {
    const fetched = news.fetchedAt ? new Date(news.fetchedAt).toLocaleString() : '';
    const checked = query ? `${news.items.length} results for “${query}”` : `Checked ${news.checkedGames} of ${news.totalGames || news.checkedGames} games · ${news.items.length} articles`;
    status.textContent = `${checked}${fetched ? ` · refreshed ${fetched}` : ''}${news.loading ? ' · refreshing' : ''}`;
    if (news.warning) status.classList.add('warning');
    const visibleItems = news.items.slice(0, news.visibleCount);
    list.replaceChildren(...visibleItems.map((article) => {
      const date = article.date ? new Date(article.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Recent';
      const gamesLabel = Array.isArray(article.games) && article.games.length ? article.games.join(', ') : article.game || (query || 'Your library');
      return h('article', { class: 'news-card' },
        h('div', { class: 'news-card-meta' }, h('span', { class: 'news-game-name', title: gamesLabel }, gamesLabel),
          h('span', { class: 'news-meta-separator', 'aria-hidden': 'true' }, '·'), h('span', { class: 'news-publisher', title: article.source || 'Google News' }, newsSourceLabel(article.source)),
          h('time', { datetime: article.date || '' }, date)),
        h('h2', { class: 'news-title' }, article.title),
        article.summary ? h('p', { class: 'news-summary' }, article.summary) : null,
        h('div', { class: 'news-card-actions' }, h('button', { class: 'btn small', type: 'button', onclick: async () => {
          openNewsReader(article);
        } }, 'Read in app')));
    }));
    if (news.items.length > visibleItems.length) list.append(h('button', { class: 'btn small news-more', type: 'button', onclick: () => { news.visibleCount = Math.min(news.items.length, news.visibleCount + 30); hooks.render(); } }, `Show ${Math.min(30, news.items.length - visibleItems.length)} more articles`));
  }
  if (news.warning && !news.error) status.textContent = `${status.textContent} · ${news.warning}`;
  // A failed refresh with cached items used to stay silent: the status
  // still showed the old "refreshed <time>" with no hint the refresh
  // failed (news.error is only rendered when there are no items at all).
  // Surface the failure next to the stale timestamp instead.
  if (news.error && news.items.length) { status.classList.add('warning'); status.textContent = `${status.textContent} · ${news.error}`; }
  if (news.loading && news.items.length) status.textContent = `${status.textContent} · updating`;
  page.append(header, disclosure, status, list);
  return page;
}

function newsSourceLabel(value) {
  const source = String(value || 'Google News').trim();
  try {
    const url = new URL(source);
    if (url.protocol === 'http:' || url.protocol === 'https:') return url.hostname.replace(/^www\./i, '');
  } catch {}
  return source.replace(/\/$/, '') || 'Google News';
}

function openNewsReader(article) {
  state.news.returnScrollTop = view.scrollTop;
  state.news.restoreScrollTop = 0;
  state.news.activeArticle = article;
  state.news.readerContent = null;
  state.news.readerLoading = true;
  state.news.readerError = '';
  const requestId = ++state.news.readerRequestId;
  if (location.hash !== '#/news/read') location.hash = '#/news/read';
  else hooks.render();
  void loadNewsArticle(article, requestId);
}

async function loadNewsArticle(article, requestId) {
  try {
    let page = await window.api.getNewsArticle(article.url);
    const extractor = window.umbrellalibNewsReaderExtractor;
    if (!extractor || typeof DOMParser !== 'function') throw new Error('Reader mode could not start its article parser.');
    if (new URL(page.publisherUrl).hostname.toLowerCase() === 'news.google.com') {
      const linkData = extractor.readGoogleNewsLinkData(page.html, page.publisherUrl);
      const publisherUrl = await window.api.resolveNewsArticle(linkData.id, linkData.timestamp, linkData.signature);
      const publisher = new URL(publisherUrl);
      if (publisher.protocol !== 'https:' || publisher.hostname.toLowerCase() === 'news.google.com') {
        throw new Error('Google News did not resolve this story to a publisher page.');
      }
      page = await window.api.getNewsArticlePage(publisher.href, publisher.hostname);
    }
    const result = await extractor.collectArticlePages(page, (url, publisherHost) => window.api.getNewsArticlePage(url, publisherHost), article.title);
    if (requestId !== state.news.readerRequestId || state.news.activeArticle?.id !== article.id) return;
    state.news.readerContent = result;
    state.news.readerError = result?.error || '';
  } catch (error) {
    if (requestId !== state.news.readerRequestId || state.news.activeArticle?.id !== article.id) return;
    state.news.readerError = cleanDisplayMessage(error?.message) || 'The full article could not be loaded.';
  } finally {
    if (requestId === state.news.readerRequestId && state.news.activeArticle?.id === article.id) {
      state.news.readerLoading = false;
      hooks.render();
    }
  }
}

function closeNewsReader() {
  state.news.readerRequestId++;
  state.news.activeArticle = null;
  state.news.readerLoading = false;
  state.news.restoreScrollTop = state.news.returnScrollTop;
  if (location.hash !== '#/news') location.hash = '#/news';
  else hooks.render();
}

function renderNewsReader() {
  const article = state.news.activeArticle;
  if (!article) return renderNews();
  const page = h('section', { class: 'news-reader-page' });
  const toolbar = h('div', { class: 'news-reader-toolbar' },
    h('button', { class: 'btn news-reader-back', type: 'button', onclick: closeNewsReader }, '← Back to News'),
    h('span', { class: 'news-reader-mode' }, 'Reader'),
    h('div', { class: 'news-reader-size', role: 'group', 'aria-label': 'Reader text size' },
      h('button', { class: 'btn small', type: 'button', 'aria-label': 'Decrease text size', title: 'Decrease text size', onclick: () => setReaderScale(state.news.readerScale - 10) }, 'A−'),
      h('button', { class: 'btn small', type: 'button', 'aria-label': 'Increase text size', title: 'Increase text size', onclick: () => setReaderScale(state.news.readerScale + 10) }, 'A+')));
  const reader = state.news.readerContent;
  const dateValue = reader?.date || article.date;
  const parsedDate = Date.parse(dateValue || '');
  const date = Number.isFinite(parsedDate) ? new Date(parsedDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'Recent';
  const gameLabels = Array.isArray(article.games) && article.games.length ? article.games.join(', ') : article.game || state.news.query || 'Your library';
  const content = Array.isArray(reader?.content) ? reader.content : [];
  const articleContent = state.news.readerLoading
    ? h('div', { class: 'news-reader-state', role: 'status', 'aria-live': 'polite' }, h('span', { class: 'news-reader-spinner', 'aria-hidden': 'true' }), h('p', {}, `Loading the full article from ${newsSourceLabel(article.source)}…`))
    : reader?.available && content.length
      ? h('div', { class: 'news-reader-body' }, ...content.map((block) => {
        const item = typeof block === 'string' ? { type: 'paragraph', text: block } : block;
        if (item.type === 'image') return h('figure', { class: 'news-reader-figure' },
          h('img', { src: item.src, alt: item.alt || item.caption || '', loading: 'lazy', referrerpolicy: 'no-referrer' }),
          item.caption ? h('figcaption', {}, item.caption) : null);
        return item.type === 'heading' ? h(`h${Math.min(4, Math.max(2, Number(item.level) || 2))}`, {}, item.text) : h('p', {}, item.text);
      }))
      : h('div', { class: 'news-reader-unavailable', role: 'status' },
        h('h2', {}, 'The full article could not be displayed'),
        h('p', { class: 'news-reader-copy' }, state.news.readerError || reader?.error || 'The publisher did not provide readable article text.'),
        article.summary ? h('p', { class: 'news-reader-excerpt' }, h('strong', {}, 'Publisher preview: '), article.summary) : null,
        h('button', { class: 'btn small', type: 'button', onclick: () => {
          state.news.readerContent = null;
          state.news.readerLoading = true;
          state.news.readerError = '';
          const retryId = ++state.news.readerRequestId;
          hooks.render();
          void loadNewsArticle(article, retryId);
        } }, 'Try loading again'));
  const readingPane = h('article', { class: 'news-reader-article', style: `--reader-scale:${state.news.readerScale / 100}` },
    h('div', { class: 'news-reader-kicker' }, 'Reader mode'),
    h('h1', {}, reader?.title || article.title),
    h('div', { class: 'news-reader-byline' }, h('strong', {}, newsSourceLabel(article.source)), reader?.author ? h('span', {}, `· ${reader.author}`) : null, h('span', { 'aria-hidden': 'true' }, '·'), h('time', { datetime: dateValue || '' }, date)),
    h('p', { class: 'news-reader-game' }, `Game${Array.isArray(article.games) && article.games.length > 1 ? 's' : ''}: ${gameLabels}`),
    h('div', { class: 'news-reader-divider', 'aria-hidden': 'true' }),
    articleContent,
    reader?.available ? h('p', { class: 'news-reader-attribution' }, 'Article text is presented from the publisher’s public page.') : null,
    h('button', { class: 'btn primary news-reader-source', type: 'button', onclick: async () => {
      try { await window.api.openNewsSource(article.url); }
      catch (error) { showNotice(cleanDisplayMessage(error?.message) || 'Could not open the publisher page.', 'warning'); }
    } }, `Open original story at ${newsSourceLabel(article.source)}`));
  page.append(toolbar, readingPane);
  return page;
}
