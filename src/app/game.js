// The game sheet: slides up over the library with art, play, facts and customization.
async function renderDetail(id) {
  let g;
  try { g = await window.api.getGame(id); } catch {}
  if (location.hash !== `#/game/${encodeURIComponent(id)}`) return;
  if (!g) { closeSheet('#/'); return; }
  const playedAt = h('dd', {}, g.lastPlayed ? new Date(g.lastPlayed).toLocaleString() : 'Never');
  const playCountLabel = h('dt', { hidden: !g.playCount }, 'Launched');
  const playCountValue = h('dd', { hidden: !g.playCount }, `${g.playCount || 0} ${g.playCount === 1 ? 'time' : 'times'}`);
  const play = h('button', { class: 'btn primary hero-play', type: 'button', disabled: !g.launchable, onclick: async () => {
    const result = await launchWithFeedback(play, g.id);
    if (result) {
      const tile = state.games.find((x) => x.id === g.id);
      g.lastPlayed = tile?.lastPlayed || Date.now(); g.playCount = tile?.playCount || (g.playCount || 0) + 1;
      playedAt.textContent = new Date(g.lastPlayed).toLocaleString();
      playCountValue.textContent = `${g.playCount} times`; playCountLabel.hidden = false; playCountValue.hidden = false;
    }
  } }, h('span', { class: 'play-glyph', 'aria-hidden': 'true' }), h('span', { class: 'btn-label' }, 'Play'));
  const refreshBtn = h('button', { class: 'btn glass-btn', type: 'button', onclick: async () => {
    refreshBtn.disabled = true; refreshBtn.textContent = 'Refreshing…';
    try { state.games = await window.api.refreshArt(g.id); renderDetail(g.id); }
    catch (error) { refreshBtn.disabled = false; refreshBtn.textContent = 'Refresh art'; showNotice(`Could not refresh artwork: ${error?.message || error}`, 'warning'); }
  } }, 'Refresh art');
  const backdrop = heroArt(g);
  const content = h('article', { class: 'game' },
    h('header', { class: 'game-hero' },
      backdrop,
      h('div', { class: 'hero-shade', 'aria-hidden': 'true' }),
      h('div', { class: 'game-hero-body' },
        h('div', { class: 'detail-poster' }, cover(g)),
        h('div', { class: 'game-hero-copy' },
          h('div', { class: 'hero-meta' }, badge(g), gamePassBadge(g.name), g.favorite ? h('span', { class: 'fav-chip' }, '★ Favorite') : null, g.hidden ? h('span', { class: 'hidden-chip' }, 'Hidden') : null),
          h('h1', { class: 'hero-title', id: 'sheet-title' }, g.name),
          h('div', { class: 'hero-actions' }, play,
            h('button', { class: 'btn glass-btn', type: 'button', onclick: () => window.api.reveal(g.id) }, 'Open folder'), refreshBtn)))),
    h('div', { class: 'game-body' },
      h('section', { class: 'facts-panel' },
        h('dl', { class: 'facts' },
          h('dt', {}, 'Launcher'), h('dd', {}, launcherLabel(g)),
          h('dt', {}, 'Location'), h('dd', { class: 'path' }, g.installDir || 'Unknown'),
          h('dt', {}, 'Last played'), playedAt,
          playCountLabel, playCountValue,
          h('dt', {}, 'Art from'), h('dd', {}, g.artSource ? artSourceLabel(g.artSource) : 'None found')),
        h('p', { class: 'note' }, 'Refresh art searches again for this game only, if its tile came out wrong or blank.'),
        !g.cover ? h('p', { class: 'note' }, `Art sources tried: ${(g.artTried || []).join(', ') || 'No source returned a cover.'}`) : null,
        g.launchable ? null : h('p', { class: 'note warning' }, g.launcher === 'Cemu' || g.launcher === 'Dolphin'
          ? 'No emulator exe was found for this game. Set it in Settings, then press Scan.'
          : 'No launch method was found for this game.')),
      customizeSection(g)));
  openSheet(content, '#/');
  if (normalizeTitle(g.name) === 'murky divers') startMurkyEvent(g.name, `library:${g.id}`);
}
