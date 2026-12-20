// Game customization and the artwork finder, shown inside the game sheet.
function customizeSection(g) {
  const nameInput = h('input', { class: 'field', value: g.customName || '', placeholder: g.baseName || g.name });
  const coverInput = h('input', { class: 'field', value: g.customCover || '', placeholder: 'Custom cover image (blank = automatic)' });
  const argsInput = h('input', { class: 'field', value: g.customArgsStr || '', placeholder: 'Extra launch arguments' });
  const favCheck = h('input', { type: 'checkbox', checked: !!g.favorite });
  const hidCheck = h('input', { type: 'checkbox', checked: !!g.hidden });
  const saveBtn = h('button', { class: 'btn primary', onclick: async () => {
    saveBtn.disabled = true; saveBtn.textContent = 'Saving…';
    try {
      state.games = await window.api.saveCustom(g.id, {
        name: nameInput.value.trim(),
        cover: coverInput.value.trim(),
        launchArgs: argsInput.value.trim(),
        favorite: favCheck.checked,
        hidden: hidCheck.checked,
      });
      showNotice('Game settings saved.', 'success');
      route();
    } catch (error) {
      saveBtn.disabled = false; saveBtn.textContent = 'Save customization';
      showNotice(`Could not save game settings: ${error?.message || error}`, 'warning');
    }
  } }, 'Save customization');
  const resetBtn = h('button', { class: 'btn', onclick: async () => {
    try { state.games = await window.api.clearCustom(g.id); route(); }
    catch (error) { showNotice(`Could not reset game settings: ${error?.message || error}`, 'warning'); }
  } }, 'Reset');
  return h('section', { class: 'customize' },
    h('h2', {}, 'Customize'),
    h('label', {}, 'Display name'), nameInput,
    h('label', {}, 'Cover image'),
    h('div', { class: 'row' }, coverInput,
      h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFile('image'); if (p) coverInput.value = p; } }, 'Browse'),
      h('button', { class: 'btn', onclick: () => openArtworkFinder(g, (cover) => { coverInput.value = cover; route(); }) }, 'Find artwork')),
    h('label', {}, 'Launch arguments'), argsInput,
    h('p', { class: 'note' }, 'Launch arguments only apply when the game starts through an exe file (emulators, GOG, shortcuts). Steam and Epic launches use their client links.'),
    h('label', { class: 'check' }, favCheck, ' Favorite (shows in the Favorites tab)'),
    h('label', { class: 'check' }, hidCheck, ' Hide from the library'),
    h('div', { class: 'row' }, saveBtn, resetBtn));
}

async function openArtworkFinder(game, onPicked) {
  const dialog = h('dialog', { class: 'artwork-finder-dialog' });
  const status = h('p', { class: 'note', role: 'status', 'aria-live': 'polite' }, 'Searching for portrait covers and icons…');
  const hint = h('p', { class: 'note' }, 'Results come from SteamGridDB when an API key is set, otherwise from Steam’s public catalog. Click a cover or an icon to save it locally.');
  const choices = h('div', { class: 'artwork-choice-grid' });
  const retry = h('button', { class: 'btn', type: 'button', hidden: true }, 'Try again');
  const close = h('button', { class: 'btn', type: 'button', onclick: () => dialog.close() }, 'Close');
  dialog.replaceChildren(
    h('div', { class: 'dialog-heading' }, h('div', {}, h('span', { class: 'eyebrow' }, 'Artwork search'), h('h2', {}, `Choose artwork for ${game.name}`)), close),
    status, hint, choices, h('div', { class: 'row' }, retry));
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();

  const runSearch = async () => {
    retry.hidden = true;
    status.className = 'note';
    status.textContent = 'Searching for portrait covers and icons…';
    choices.replaceChildren();
    try {
      const payload = await safeApi('searchArtwork', game.id);
      if (!dialog.isConnected) return;
      // searchArtworkCandidates returns { results, iconsFailed, iconsFound };
      // accept a bare array too, so an older bridge still works.
      const results = Array.isArray(payload) ? payload : (payload?.results || []);
      const iconsFailed = !Array.isArray(payload) && payload?.iconsFailed === true;
      const iconCount = results.filter((r) => r.kind === 'icon').length;
      if (iconsFailed) {
        status.textContent = results.length
          ? `${results.length} covers found. The icon search failed, so only covers are shown — try again to load icons.`
          : 'No covers found, and the icon search failed. Try again.';
        retry.hidden = false;
      } else {
        status.textContent = results.length
          ? (iconCount ? `${results.length} covers and icons found. Choose one to save it locally.`
            : `${results.length} covers found. No icons are available for this title.`)
          : 'No covers or icons found for this title. Try a different name or add a SteamGridDB API key in Settings.';
      }
      choices.replaceChildren(...results.map((result) => h('button', {
        class: 'artwork-choice', type: 'button', title: `Use ${result.title} ${result.kind === 'icon' ? 'icon' : 'cover'}`,
        onclick: async (event) => {
          const button = event.currentTarget;
          button.disabled = true; button.classList.add('is-saving'); status.textContent = result.kind === 'icon' ? 'Downloading and saving your icon…' : 'Downloading and saving your cover…';
          try {
            const applied = await safeApi('applyArtwork', game.id, result.url);
            // The toast must reflect what was actually stored: a resolved
            // call without the expected field is a failure, not a success.
            const stored = result.kind === 'icon' ? applied?.icon : applied?.cover;
            if (!stored) {
              const message = 'The artwork was not saved. Try another image.';
              diagLog('ERROR', 'frontend', `apply-failed game=${game.id} kind=${result.kind} reason=missing-stored-field`);
              button.disabled = false; button.classList.remove('is-saving');
              status.className = 'note error';
              status.textContent = message;
              showNotice(message, 'warning');
              return;
            }
            state.games = applied.games;
            if (applied.cover) onPicked?.(applied.cover);
            else if (applied.icon) route();
            diagLog('INFO', 'frontend', `apply-ok game=${game.id} kind=${result.kind}`);
            showNotice(applied.icon ? 'Icon updated.' : 'Cover updated.', 'success');
            dialog.close();
          } catch (error) {
            const message = cleanDisplayMessage(error?.message) || (result.kind === 'icon' ? 'Could not save this icon.' : 'Could not save this cover.');
            button.disabled = false; button.classList.remove('is-saving');
            status.className = 'note error';
            status.textContent = message;
            showNotice(message, 'warning');
          }
        },
      }, h('img', { src: result.kind === 'icon' && result.thumb ? result.thumb : result.url, alt: '', loading: 'lazy', decoding: 'async', onerror: (event) => {
        const img = event.currentTarget;
        // Icon previews use SteamGridDB's server-rendered PNG thumb: the
        // full .ico URL does not render in this webview. If the thumb
        // itself fails, try the full URL once (it renders for PNG/JPG
        // icons), and only then hide the image. A failed preview never
        // makes the choice unclickable.
        logImgError(game, 'dialog-preview', img.src);
        if (!img.dataset.previewTriedFull && result.url && img.src !== result.url) { img.dataset.previewTriedFull = 'true'; img.src = result.url; return; }
        img.hidden = true; img.closest('.artwork-choice')?.classList.add('artwork-choice-image-failed');
      } }), h('span', {}, result.kind === 'icon' ? `${result.title} (icon)` : result.title))));
    } catch (error) {
      status.className = 'note error';
      status.textContent = cleanDisplayMessage(error?.message) || 'Artwork search could not load.';
      retry.hidden = false;
    }
  };
  retry.onclick = runSearch;
  await runSearch();
}
