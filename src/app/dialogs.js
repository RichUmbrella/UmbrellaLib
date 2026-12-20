// Dialogs: last scan report and the signed update flow.
function showLastScanReport() {
  const report = state.lastScanReport;
  if (!report) return;
  const dialog = h('dialog', { class: 'scan-report-dialog' },
    h('div', { class: 'dialog-heading' }, h('div', {}, h('span', { class: 'eyebrow' }, 'Library diagnostics'), h('h2', {}, 'Last scan')),
      h('button', { class: 'btn small', type: 'button', onclick: () => dialog.close(), 'aria-label': 'Close scan report' }, 'Close')),
    h('p', { class: 'note' }, `${new Date(report.at).toLocaleString()} · ${report.total} ${report.total === 1 ? 'game' : 'games'} found`),
    h('div', { class: 'scan-report-sources' }, report.sources.map(([source, count]) => h('div', { class: 'scan-report-row' }, h('span', {}, source), h('strong', {}, String(count))))),
    report.missingArt ? h('p', { class: 'note' }, `${report.missingArt} ${report.missingArt === 1 ? 'game has' : 'games have'} no cover art. Open a game and choose Find artwork to search for a better match.`) : null,
    report.errors.length ? h('section', { class: 'scan-report-errors' }, h('h3', {}, 'Sources that reported an issue'), report.errors.map((error) => h('p', { class: 'note warning' }, `${error.source}: ${error.message}`)))
      : h('p', { class: 'note success' }, 'All enabled scan sources finished without reporting an error.'),
    h('button', { class: 'btn primary', type: 'button', onclick: () => dialog.close() }, 'Done'));
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
}

function showUpdateDialog(update) {
  const dialog = h('dialog', { class: 'update-dialog' });
  const isPortable = update.portable === true;
  const canPreparePortable = isPortable && update.portableSignatureAvailable === true;
  const installerUnavailable = !isPortable && (!!update.installerFallback || !!update.manifestMissing);
  const initialStatus = isPortable
    ? canPreparePortable ? 'The signed portable package will be downloaded to a temporary folder, verified, and staged. Your current app stays untouched until you choose Apply.'
      : update.portableFallbackAvailable ? 'This release has a portable ZIP but no signature. UmbrellaLib will not apply an unsigned package.' : 'This release does not include a portable ZIP yet.'
    : update.installerFallback
      ? 'The signed installer updater could not be reached. Automatic installation is unavailable for this release; use the release page to review available downloads.'
      : update.manifestMissing
        ? 'This release is missing its signed installer update manifest. Automatic installation is unavailable.'
        : 'The signed update package will be verified before it is installed. UmbrellaLib will restart after installation.';
  const status = h('p', { class: `note${installerUnavailable || (isPortable && !canPreparePortable) ? ' warning' : ''}`, role: 'status', 'aria-live': 'polite' }, initialStatus);
  const progress = h('progress', { class: 'update-progress', hidden: true, max: 100, 'aria-label': 'Update progress' });
  let unlistenProgress = null;
  let portablePrepared = false;
  const updateButton = h('button', { class: 'btn primary', onclick: async () => {
    if (portablePrepared) {
      updateButton.disabled = true;
      updateButton.textContent = 'Applying…';
      status.className = 'note';
      status.textContent = 'UmbrellaLib will close, replace its portable files, and reopen. The previous version is kept until the new app stays open.';
      try {
        await new Promise((resolve) => setTimeout(resolve, 250));
        await window.api.applyPortableUpdate();
      } catch (error) {
        status.className = 'note error';
        status.textContent = `Could not start the update helper: ${cleanDisplayMessage(error?.message) || 'Try again.'}`;
        updateButton.disabled = false;
        updateButton.textContent = 'Apply update and restart';
      }
      return;
    }
    updateButton.disabled = true;
    updateButton.textContent = isPortable ? 'Preparing…' : 'Installing…';
    status.className = 'note';
    status.textContent = isPortable ? 'Downloading the signed portable package…' : 'Downloading and verifying the signed update…';
    progress.hidden = false;
    progress.removeAttribute('value');
    try {
      if (!unlistenProgress) {
        unlistenProgress = await window.api.onUpdateProgress((event) => {
          const total = Number(event?.total) || 0;
          const loaded = Math.max(0, Number(event?.loaded) || 0);
          if (total > 0) {
            progress.max = total;
            progress.value = Math.min(loaded, total);
          } else progress.removeAttribute('value');
          progress.setAttribute('aria-label', cleanDisplayMessage(event?.message) || 'Update progress');
          status.textContent = cleanDisplayMessage(event?.message) || 'Preparing update…';
        });
      }
      if (isPortable) {
        const result = await window.api.preparePortableUpdate(update.version);
        if (!result?.prepared || !result.signatureVerified) throw Error('The portable package was not verified and staged.');
        portablePrepared = true;
        progress.max = 1; progress.value = 1;
        status.className = 'note success';
        status.textContent = `UmbrellaLib ${update.version} is signed and ready. Apply it when you are ready to restart.`;
        updateButton.disabled = false;
        updateButton.textContent = 'Apply update and restart';
      } else {
        await window.api.installUpdate(update.version);
      }
    } catch (error) {
      status.className = 'note error';
      status.textContent = `Update failed: ${cleanDisplayMessage(error?.message) || 'The signature could not be verified or the download failed.'}`;
      updateButton.disabled = false;
      updateButton.textContent = 'Try again';
      progress.hidden = true;
    }
  } }, isPortable ? `Download and verify ${update.version}` : installerUnavailable ? 'Installer update unavailable' : `Update to ${update.version}`);
  updateButton.disabled = isPortable ? !canPreparePortable : installerUnavailable;
  dialog.append(h('h2', {}, `UmbrellaLib ${update.version} is available`),
    h('p', { class: 'note update-notes' }, update.notes || 'A new version is ready to install.'), status,
    progress,
    update.url ? h('a', { class: 'note external-link', href: update.url, target: '_blank', rel: 'noreferrer' }, 'Open this release on GitHub') : null,
    h('div', { class: 'row' }, updateButton, h('button', { class: 'btn', onclick: () => dialog.close() }, 'Later')));
  document.body.append(dialog);
  dialog.addEventListener('close', () => { unlistenProgress?.(); dialog.remove(); }, { once: true });
  dialog.showModal();
}

async function checkForUpdates(manual = false) {
  let result;
  try { result = await window.api.checkForUpdates(); }
  catch (error) {
    const detail = displayErrorMessage(error, 'The update service returned no error details.');
    if (manual) throw Error(`Update check failed: ${detail}`);
    showNotice(`Automatic update check failed: ${detail}`, 'warning');
    return 'Update check failed';
  }
  if (result.available) { showUpdateDialog(result); return `Version ${result.version} is available.`; }
  return 'You’re up to date.';
}
