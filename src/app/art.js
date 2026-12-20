// Game artwork, platform marks, badges, and launching.

const launcherLabel = (g) => (g.launcher === 'Epic' ? 'Epic Games' : g.launcher);
const badge = (g) => h('span', { class: 'source' }, h('i', { class: `dot ${g.launcher}`, 'aria-hidden': 'true' }), launcherLabel(g));

function gamePassBadge(name) {
  return isGamePassTitle(name) ? h('span', { class: 'gamepass-badge', title: 'Included with PC Game Pass', 'aria-label': 'Included with PC Game Pass' },
    h('img', { src: 'assets/xbox-logo.svg', alt: '', 'aria-hidden': 'true' }), 'Game Pass') : null;
}

function platformTile(name) {
  const normalized = String(name || 'Platform').trim();
  const slug = normalized.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'custom';
  const monograms = { Steam: 'S', Epic: 'E', GOG: 'G', EA: 'EA', Ubisoft: 'U', Cemu: 'C', Dolphin: 'D', Manual: 'M', Shortcut: '↗', Xbox: 'X', Other: '◆' };
  let mark;
  if (['Steam', 'Epic', 'GOG'].includes(normalized)) mark = h('img', { src: `assets/launcher-icons/${normalized.toLowerCase()}.png`, alt: '', draggable: 'false' });
  else if (normalized === 'Xbox') mark = h('img', { src: 'assets/xbox-logo.svg', alt: '', draggable: 'false' });
  else mark = h('span', {}, monograms[normalized] || normalized.split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase());
  return h('span', { class: `platform-mark platform-${slug}`, 'aria-hidden': 'true' }, mark);
}

function placeholder(g) {
  const hu = hue(g.name);
  const icon = g.icon ? h('img', { class: 'ph-icon', src: g.icon, alt: '', onerror: (e) => { logImgError(g, 'placeholder-icon', e.currentTarget.src); e.currentTarget.remove(); } }) : null;
  const box = h('div', { class: 'cover ph' }, icon, h('span', { class: 'ph-name' }, g.name));
  box.style.setProperty('--ph', `${hu}`);
  return box;
}

function iconTile(g, fallback) {
  const box = h('div', { class: 'cover icon-tile' });
  const img = h('img', { class: 'icon-main', src: g.icon, alt: '' });
  // The background scan can recreate a cleared icon file shortly after the tile renders: retry before giving up.
  let attempts = 0;
  img.addEventListener('error', () => {
    if (attempts < 3 && box.isConnected) { attempts++; setTimeout(() => { if (box.isConnected) img.src = g.icon; }, attempts * 1000); return; }
    logImgError(g, 'icon', img.src);
    if (box.isConnected) box.replaceWith(fallback());
  });
  box.append(img);
  return box;
}

// preferIcon: library tiles show whichever of a picked cover or picked icon was chosen last (lastArt).
function cover(g, preferIcon = false) {
  const ph = () => placeholder(g);
  if (preferIcon && g.customIcon && g.icon && g.lastArt !== 'cover') return iconTile(g, () => cover(g));
  if (g.brokenArt || (!g.cover && !g.coverAlt)) return g.icon ? iconTile(g, ph) : ph();
  if (!g.cover && g.icon) return iconTile(g, ph);
  if (!g.cover) return ph();
  const box = h('div', { class: 'cover' });
  const img = h('img', { class: 'art', src: g.cover, alt: '', decoding: 'async' });
  img.addEventListener('error', () => {
    logImgError(g, 'cover', img.src);
    if (g.coverAlt && img.src !== g.coverAlt) img.src = g.coverAlt;
    else { g.brokenArt = true; box.replaceWith(g.icon ? iconTile(g, ph) : ph()); }
  });
  box.append(img);
  return box;
}

// Best wide image for a hero backdrop: the landscape header if there is one, else the cover.
function heroArt(g) {
  const sources = [...new Set([g.coverAlt, g.cover, g.icon].filter(Boolean))];
  if (!sources.length) return null;
  return h('img', { class: 'hero-backdrop', src: sources.shift(), alt: '', 'aria-hidden': 'true',
    onerror: ({ currentTarget: image }) => {
      if (sources.length) image.src = sources.shift();
      else image.remove();
    } });
}

function discoveryArtwork(game) {
  if (!game.cover) return h('div', { class: 'cover ph' }, h('span', { class: 'ph-name' }, game.name));
  const fallback = (event) => {
    const image = event.currentTarget;
    logImgError(game, 'discovery-cover', image.src);
    if (!game.fallbackCover || image.dataset.fallbackUsed) { image.hidden = true; return; }
    image.dataset.fallbackUsed = 'true';
    image.classList.add('fallback-art');
    image.src = game.fallbackCover;
  };
  return h('div', { class: 'cover store-cover' },
    h('img', { class: 'cover-backdrop', src: game.cover, alt: '', 'aria-hidden': 'true', onerror: fallback }),
    h('img', { class: 'art', src: game.cover, alt: '', onerror: fallback }));
}

const artSourceLabel = (s) => ({
  'steam-cache': 'Steam (on your PC)', 'steam-cdn': 'Steam (online)', custom: 'Chosen cover', 'custom-icon': 'Chosen icon',
  folder: 'Game folder', gog: 'GOG', sgdb: 'SteamGridDB', 'icon:cemu': 'Wii U icon', 'icon:folder-ico': 'Game folder icon',
  'icon:shortcut': 'Shortcut icon', 'icon:exe': 'Exe icon', 'icon:gog': 'GOG icon', 'icon:sgdb': 'SteamGridDB icon', 'xbox:logo': 'Xbox package logo',
}[s] || s);

// Launches a game and records the play locally. Returns the bridge result (falsy on failure).
async function launchGame(id) {
  let result = false;
  try { result = await window.api.launch(id); } catch {}
  if (result) {
    state.baseDirty = true;
    const game = state.games.find((g) => g.id === id);
    if (game) { game.lastPlayed = Date.now(); game.playCount = (game.playCount || 0) + 1; }
    if (result.focusFailed) showNotice('Cemu started, but its game window did not appear. The launcher is staying open so you can check Cemu.', 'warning');
  } else showNotice('The game could not be opened. Right-click its tile to check game settings.', 'warning');
  return result;
}

// Play button feedback shared by tiles, the hero and the game panel.
async function launchWithFeedback(button, id, label = 'Play') {
  button.disabled = true; button.classList.add('is-launching');
  const text = button.querySelector('.btn-label') || button;
  text.textContent = 'Launching…';
  const result = await launchGame(id);
  button.classList.remove('is-launching');
  button.classList.add(result ? 'is-ok' : 'is-failed');
  text.textContent = result ? (result.focusFailed ? 'Cemu is running' : 'Launched') : 'Could not launch';
  setTimeout(() => { button.disabled = false; button.classList.remove('is-ok', 'is-failed'); text.textContent = label; }, result?.focusFailed ? 3500 : 1800);
  return result;
}
