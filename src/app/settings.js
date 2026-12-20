// Settings: five panels (library, sources, services, preferences, about).
function renderSettings() {
  const s = state.settings;
  const cemuStatusNote = h('p', { class: 'note warning' }, 'Checking Cemu path…');
  const dolphinStatusNote = h('p', { class: 'note warning' }, 'Checking Dolphin path…');
  const folderStatusText = {};
  let updateStatus = null;
  const cemuInput = h('input', { class: 'field', value: s.cemuExe || '', placeholder: 'Cemu executable path (blank = auto-detect)',
    oninput: (e) => { s.cemuExe = e.target.value; }, onchange: () => updateStatus?.() });
  const dolphinInput = h('input', { class: 'field', value: s.dolphinExe || '', placeholder: 'Dolphin executable path (blank = auto-detect)',
    oninput: (e) => { s.dolphinExe = e.target.value; }, onchange: () => updateStatus?.() });
  const manualNameInput = h('input', { class: 'field', placeholder: 'Game name (optional)' });
  const manualExeInput = h('input', { class: 'field', readonly: true, placeholder: 'Select the game executable' });
  const manualStatus = h('span', { class: 'note', role: 'status' });
  const addManualButton = h('button', { class: 'btn primary', disabled: true, onclick: async () => {
    addManualButton.disabled = true; addManualButton.textContent = 'Adding…'; manualStatus.textContent = '';
    try {
      state.games = await window.api.addManualGame(manualNameInput.value.trim(), manualExeInput.value.trim());
      manualNameInput.value = ''; manualExeInput.value = '';
      showNotice('Game added to your library.', 'success');
      setStatus(`${visibleGameCount()} games`);
      hooks.render();
    } catch (error) {
      manualStatus.textContent = error?.message || 'Could not add this game.';
      manualStatus.className = 'note error';
      addManualButton.disabled = !manualExeInput.value;
      addManualButton.textContent = 'Add game';
    }
  } }, 'Add game');
  const updateManualButton = () => { addManualButton.disabled = !manualExeInput.value.trim(); };
  const manualGameGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Add a game manually'),
    h('p', { class: 'note' }, 'For a regular PC game, choose its main executable. The entry is kept across scans.'),
    h('label', {}, 'Display name'), manualNameInput,
    h('label', {}, 'Game executable'),
    h('div', { class: 'row' }, manualExeInput,
      h('button', { class: 'btn', onclick: async () => {
        const file = await window.api.pickFile('exe');
        if (file) {
          manualExeInput.value = file;
          if (!manualNameInput.value.trim()) manualNameInput.value = file.split(/[\\/]/).pop().replace(/\.(exe|sh|appimage|bin)$/i, '');
          manualStatus.textContent = '';
          updateManualButton();
        }
      } }, 'Browse')),
    h('div', { class: 'row' }, addManualButton, manualStatus));
  const sgdbInput = h('input', { class: 'field', type: 'password', value: s.sgdbKey || '', placeholder: 'SteamGridDB API key (optional)',
    oninput: (e) => { s.sgdbKey = e.target.value; } });
  const ggDealsInput = h('input', { class: 'field', type: 'password', value: s.ggDealsKey || '', placeholder: 'GG.deals API key (optional)', autocomplete: 'new-password',
    oninput: (e) => { s.ggDealsKey = e.target.value; } });
  const folderList = h('div', { class: 'folders' }, s.extraEmuFolders.map((f, i) => {
    const line = h('span', { class: 'path-status' }, `${f} · Checking…`); folderStatusText[f] = line;
    return h('div', { class: 'folderrow' }, line,
      h('button', { class: 'btn small', onclick: () => { s.extraEmuFolders.splice(i, 1); hooks.render(); } }, 'Remove'));
  }));
  const customPlatforms = Array.isArray(s.customPlatforms) ? s.customPlatforms : (s.customPlatforms = []);
  const platformRows = h('div', { class: 'platform-list' });
  const platformStatusText = new Map();
  const makePlatformRow = (platform, index) => {
    const title = h('strong', {}, platform.name || (platform.mode === 'launcher' ? 'Custom launcher' : 'Custom emulator'));
    const summaryStatus = h('span', { class: 'platform-summary-status' }, 'Needs setup');
    const name = h('input', { class: 'field', value: platform.name || '', placeholder: 'Name, e.g. RetroArch', oninput: (e) => { platform.name = e.target.value; title.textContent = e.target.value || 'Custom emulator / launcher'; } });
    const summarySubtitle = h('small', {}, platform.mode === 'launcher' ? 'Game shortcuts and executables' : 'ROM and disc library');
    const mode = h('select', { class: 'field', onchange: (e) => { platform.mode = e.target.value; title.textContent = platform.name || (platform.mode === 'launcher' ? 'Custom launcher' : 'Custom emulator'); summarySubtitle.textContent = platform.mode === 'launcher' ? 'Game shortcuts and executables' : 'ROM and disc library'; exeGroup.hidden = e.target.value === 'launcher'; argsGroup.hidden = e.target.value === 'launcher'; updateStatus?.(); } },
      h('option', { value: 'emulator' }, 'Emulator: scan ROM/disc files and pass them to an emulator'),
      h('option', { value: 'launcher' }, 'Launcher: scan game executables and shortcuts in a folder'));
    mode.value = platform.mode === 'launcher' ? 'launcher' : 'emulator';
    const exe = h('input', { class: 'field', value: platform.exe || '', placeholder: 'Emulator or launcher executable path', oninput: (e) => { platform.exe = e.target.value; }, onchange: () => updateStatus?.() });
    const gamesFolder = h('input', { class: 'field', value: platform.gamesFolder || '', placeholder: 'Folder containing games or ROMs', oninput: (e) => { platform.gamesFolder = e.target.value; }, onchange: () => updateStatus?.() });
    const args = h('input', { class: 'field', value: platform.args || '"{game}"', placeholder: 'Launch arguments; use {game} for the game path', oninput: (e) => { platform.args = e.target.value; } });
    const status = h('div', { class: 'platform-health pending', role: 'status' }, 'Checking paths…');
    const mark = h('span', { class: 'health-mark bad' }, '×');
    platformStatusText.set(platform.id, { line: status, mark, platform });
    const chooseExe = h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFile('exe'); if (p) { platform.exe = p; exe.value = p; updateStatus?.(); } } }, 'Browse');
    const chooseFolder = h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFolder(); if (p) { platform.gamesFolder = p; gamesFolder.value = p; updateStatus?.(); } } }, 'Browse');
    const exeGroup = h('div', {}, h('label', {}, 'Emulator executable'), h('div', { class: 'row' }, exe, chooseExe));
    const argsGroup = h('div', {}, h('label', {}, 'Launch arguments'), args, h('p', { class: 'note' }, 'Use {game} where the game file path should go.'));
    exeGroup.hidden = platform.mode === 'launcher';
    argsGroup.hidden = platform.mode === 'launcher';
    const card = h('details', { class: 'platform-card' },
      h('summary', { class: 'platform-summary' }, h('span', { class: 'platform-summary-copy' }, title, summarySubtitle), summaryStatus, mark),
      h('div', { class: 'platform-card-body' },
        h('div', { class: 'platform-card-head' }, h('div', {}, h('p', { class: 'note' }, 'Configure this entry once; it stays saved for future scans.')),
          h('button', { class: 'btn small danger-quiet', title: 'Remove this entry', 'aria-label': 'Remove platform', onclick: (e) => { e.preventDefault(); customPlatforms.splice(index, 1); hooks.render(); } }, '×')),
        h('label', {}, 'Entry type'), mode,
        h('label', {}, 'Display name'), name,
        exeGroup,
        h('label', {}, 'Games folder'), h('div', { class: 'row' }, gamesFolder, chooseFolder),
        argsGroup, status));
    return card;
  };
  customPlatforms.forEach((platform, index) => platformRows.append(makePlatformRow(platform, index)));
  const addPlatform = h('button', { class: 'btn', onclick: () => {
    const id = globalThis.crypto?.randomUUID?.() || `platform-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    customPlatforms.push({ id, name: '', mode: 'emulator', exe: '', gamesFolder: '', args: '"{game}"' });
    hooks.render();
  } }, '+ Add platform');
  const addGameFolder = h('button', { class: 'btn', onclick: async () => {
    const folder = await window.api.pickFolder();
    if (!folder) return;
    const id = globalThis.crypto?.randomUUID?.() || `folder-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const name = folder.replace(/[\\/]+$/, '').split(/[\\/]/).pop() || 'Game folder';
    customPlatforms.push({ id, name, mode: 'launcher', exe: '', gamesFolder: folder, args: '"{game}"' });
    hooks.render();
  } }, '+ Add game folder');
  const cacheStatus = h('span', { class: 'note' }, state.cacheInfo ? `Art cache ${formatBytes(state.cacheInfo.artBytes)} · Icon cache ${formatBytes(state.cacheInfo.iconBytes)}` : 'Reading cache size…');
  const sourceLabels = [['Steam','Steam'],['Epic','Epic Games'],['GOG','GOG'],['EA','EA app'],['Ubisoft','Ubisoft Connect'],['Shortcut','Shortcuts'],['Cemu','Cemu'],['Dolphin','Dolphin'],['Xbox','Xbox']];
  const gatedSources = new Set(['EA', 'Ubisoft', 'Shortcut']);
  const sourceToggles = sourceLabels.map(([key, label]) => h('label', { class: `check ${gatedSources.has(key) ? 'additional-source' : ''}` },
    h('input', { type: 'checkbox', checked: s.sources?.[key] !== false, disabled: gatedSources.has(key) && !s.scanAdditionalLaunchers, onchange: (e) => { s.sources[key] = e.target.checked; } }), label));
  updateStatus = async () => {
    try {
      const status = await window.api.getSettingsStatus(s);
      state.emulatorStatus = status.emulators; state.folderStatus = status.folders;
      for (const [key, note] of [['Cemu', cemuStatusNote], ['Dolphin', dolphinStatusNote]]) {
        const value = status.emulators[key];
        note.className = `note ${value.exists ? 'success' : 'warning'}`;
        note.textContent = `${key === 'Cemu' ? (s.cemuExe ? 'Selected path' : 'Auto-detected') : (s.dolphinExe ? 'Selected path' : 'Auto-detected')}: ${value.path || 'No executable found'} · ${value.exists ? 'File exists' : 'File not found'}`;
      }
      for (const [folder, line] of Object.entries(folderStatusText)) {
        const ok = !!status.folders[folder];
        line.replaceChildren(h('span', { class: `health-mark ${ok ? 'ok' : 'bad'}`, 'aria-label': ok ? 'Valid path' : 'Invalid path' }, ok ? '✓' : '×'), document.createTextNode(`${folder} · ${ok ? 'Folder found' : 'Folder not found'}`));
      }
      for (const platform of customPlatforms) {
        const item = platformStatusText.get(platform.id); if (!item) continue;
        const { line } = item;
        const value = status.platforms?.[platform.id] || {};
        const exeOk = platform.mode === 'launcher' || !!value.exeExists;
        const folderOk = !!value.folderExists;
        const allOk = exeOk && folderOk;
        line.className = `platform-health ${allOk ? 'valid' : 'invalid'}`;
        line.replaceChildren(h('span', { class: `health-mark ${allOk ? 'ok' : 'bad'}` }, allOk ? '✓' : '×'),
          document.createTextNode(allOk ? 'Ready to scan and launch games' : `${!exeOk ? 'Executable missing or not a valid executable path' : ''}${!exeOk && !folderOk ? ' · ' : ''}${!folderOk ? 'Games folder not found' : ''}`));
        item.mark.textContent = allOk ? '✓' : '×';
        item.mark.className = `health-mark ${allOk ? 'ok' : 'bad'}`;
        item.line.parentElement.closest('.platform-card')?.querySelector('.platform-summary-status')?.replaceChildren(document.createTextNode(allOk ? 'Ready' : 'Needs setup'));
      }
    } catch (error) {
      for (const { line, mark } of platformStatusText.values()) {
        line.className = 'platform-health invalid';
        line.replaceChildren(h('span', { class: 'health-mark bad' }, '×'), document.createTextNode(`Could not check paths: ${error?.message || error}`));
        mark.textContent = '×'; mark.className = 'health-mark bad';
      }
    }
  };
  const testStatus = h('span', { class: 'note', role: 'status' });
  const ggDealsTestStatus = h('span', { class: 'note', role: 'status' });
  const updaterStatus = h('span', { class: 'note', role: 'status' });
  const versionStatus = h('span', { class: 'version-number', role: 'status' }, 'Loading…');
  const startupStatus = h('span', { class: `note${s.autoStart ? ' success' : ''}`, role: 'status' }, s.autoStart ? 'Enabled for this user account.' : 'Off by default.');
  const startupToggle = h('input', { type: 'checkbox', checked: s.autoStart === true, onchange: async (e) => {
    const enabled = e.target.checked;
    e.target.disabled = true;
    startupStatus.className = 'note'; startupStatus.textContent = enabled ? 'Enabling…' : 'Disabling…';
    try {
      await window.api.setAutostart(enabled);
      s.autoStart = enabled; state.settings.autoStart = enabled;
      startupStatus.className = `note${enabled ? ' success' : ''}`;
      startupStatus.textContent = enabled ? 'UmbrellaLib will open when you sign in.' : 'UmbrellaLib will not open at sign-in.';
    } catch (error) {
      e.target.checked = !enabled;
      startupStatus.className = 'note error';
      startupStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not change the startup setting.';
    } finally { e.target.disabled = false; }
  } });
  const gamePassStatus = h('span', { class: 'note', role: 'status' }, state.gamePassStatus);
  const gamePassToggle = h('input', { type: 'checkbox', checked: s.showGamePassBadges === true, onchange: async (e) => {
    const enabled = e.target.checked;
    e.target.disabled = true;
    gamePassStatus.className = 'note'; gamePassStatus.textContent = enabled ? 'Enabling badge and loading catalog…' : 'Turning off badges…';
    try {
      await window.api.setGamePassBadges(enabled);
      s.showGamePassBadges = enabled; state.settings.showGamePassBadges = enabled;
      if (enabled) {
        state.gamePassCatalogReady = false;
        await refreshGamePassCatalog();
        gamePassStatus.textContent = state.gamePassStatus;
        gamePassStatus.className = state.gamePassTitles.length ? 'note success' : 'note warning';
      } else {
        state.gamePassTitles = []; state.gamePassKeys = new Set(); state.gamePassStatus = 'Off';
        state.gamePassCatalogReady = false;
        gamePassStatus.textContent = 'PC Game Pass badges are off.';
      }
    } catch (error) {
      e.target.checked = !enabled;
      gamePassStatus.className = 'note error';
      gamePassStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not change the Game Pass badge setting.';
    } finally { e.target.disabled = false; }
  } });
  const updaterButton = h('button', { class: 'btn', onclick: async () => { updaterStatus.textContent = 'Checking…'; try { const result = await checkForUpdates(true); updaterStatus.textContent = result; } catch (error) { updaterStatus.textContent = displayErrorMessage(error, 'Could not check for updates.'); updaterStatus.className = 'note error'; } } }, 'Check for updates');
  const testKey = h('button', { class: 'btn', onclick: async () => { testStatus.textContent = 'Testing…'; const r = await window.api.testKey(sgdbInput.value); testStatus.textContent = r.message; testStatus.className = `note ${r.ok ? 'success' : 'error'}`; } }, 'Test key');
  const testGGDealsKey = h('button', { class: 'btn', onclick: async () => {
    testGGDealsKey.disabled = true; ggDealsTestStatus.textContent = 'Testing…'; ggDealsTestStatus.className = 'note';
    try {
      const result = await window.api.testGGDealsKey(ggDealsInput.value);
      ggDealsTestStatus.textContent = result.message;
      ggDealsTestStatus.className = `note ${result.ok ? 'success' : 'error'}`;
    } catch (error) {
      ggDealsTestStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not reach GG.deals.';
      ggDealsTestStatus.className = 'note error';
    } finally { testGGDealsKey.disabled = false; }
  } }, 'Test key');
  const cacheButtons = h('div', { class: 'row' },
    h('button', { class: 'btn', onclick: async () => { try { const cleared = await window.api.clearCache('art'); const clearErrors = cleared === false ? ['Some cached files could not be removed.'] : (cleared && Array.isArray(cleared.errors) ? cleared.errors : []); if (clearErrors.length) throw Error(clearErrors.join('; ')); state.cacheInfo = await window.api.cacheInfo(); cacheStatus.textContent = `Art cache ${formatBytes(state.cacheInfo.artBytes)} · Icon cache ${formatBytes(state.cacheInfo.iconBytes)}`; } catch (error) { showNotice(`Could not clear the art cache: ${error?.message || error}`, 'warning'); } } }, 'Clear art cache'),
    h('button', { class: 'btn', onclick: async () => { try { const cleared = await window.api.clearCache('icons'); const clearErrors = cleared === false ? ['Some cached files could not be removed.'] : (cleared && Array.isArray(cleared.errors) ? cleared.errors : []); if (clearErrors.length) throw Error(clearErrors.join('; ')); state.cacheInfo = await window.api.cacheInfo(); cacheStatus.textContent = `Art cache ${formatBytes(state.cacheInfo.artBytes)} · Icon cache ${formatBytes(state.cacheInfo.iconBytes)}`; } catch (error) { showNotice(`Could not clear the icon cache: ${error?.message || error}`, 'warning'); } } }, 'Clear icon cache'));
  const save = h('button', { class: 'btn primary', onclick: async () => {
    // The settings page can render (and be saved) before the boot-time
    // getSettings() resolves; until then state.settings is the hardcoded
    // initial object (empty key, empty sources, no searchStores), and
    // saving it would wipe the stored key and reset every source.
    // Refuse to save until the real settings have loaded.
    if (!state.settingsLoaded) { showNotice('Settings are still loading. Wait a moment, then save again.', 'warning'); return; }
    save.disabled = true; save.textContent = 'Saving…';
    try {
      const games = await window.api.saveSettings(s);
      state.games = games;
      const status = await window.api.getSettingsStatus(); state.emulatorStatus = status.emulators; state.folderStatus = status.folders;
      setStatus(`${visibleGameCount()} games`);
      route();
    } catch (error) {
      showNotice(`Settings could not be saved or the scan failed: ${error?.message || error}`, 'warning');
    } finally {
      save.disabled = false; save.textContent = 'Save and rescan';
    }
  } }, 'Save and rescan');
  const emulatorGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Emulator locations'),
    h('p', { class: 'note' }, 'Leave exe paths blank for auto-detect. Extra folders are scanned for Wii U dumps, .wua/.wux files, and GameCube/Wii disc images.'),
    h('label', {}, 'Cemu exe'),
    h('div', { class: 'row' }, cemuInput,
      h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFile('exe'); if (p) { s.cemuExe = p; hooks.render(); } } }, 'Browse')),
    cemuStatusNote,
    h('label', {}, 'Dolphin exe'),
    h('div', { class: 'row' }, dolphinInput,
      h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFile('exe'); if (p) { s.dolphinExe = p; hooks.render(); } } }, 'Browse')),
    dolphinStatusNote,
    h('label', {}, 'Extra emulator game folders'), folderList,
    h('button', { class: 'btn', onclick: async () => {
      const p = await window.api.pickFolder();
      if (p && !s.extraEmuFolders.includes(p)) { s.extraEmuFolders.push(p); hooks.render(); }
    } }, 'Add folder'));
  const artworkGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Cover art'),
    h('label', {}, 'SteamGridDB API key (optional)'),
    h('div', { class: 'row' }, sgdbInput),
    h('p', { class: 'note' }, 'A free key from steamgriddb.com unlocks community cover art. Without a key, Find artwork still searches Steam’s public catalog for covers. The key stays in your local app settings.'),
    h('div', { class: 'row' }, testKey, testStatus));
  const pricesGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Game discovery prices'),
    h('label', {}, 'GG.deals API key (optional)'), h('div', { class: 'row' }, ggDealsInput),
    h('p', { class: 'note' }, 'Add your key to see GG.deals retail and keyshop price ranges in Find games. The key is stored in your local app settings. GG.deals price data is attributed on each game page.'),
    h('a', { class: 'note external-link', href: 'https://gg.deals/api/', target: '_blank', rel: 'noreferrer' }, 'Get an API key and view API details'),
    h('div', { class: 'row key-test-row' }, testGGDealsKey, ggDealsTestStatus));
  const startupGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'App behavior'),
    h('label', { class: 'check startup-setting' }, startupToggle, ' Open UmbrellaLib when I sign in'), startupStatus,
    h('p', { class: 'note' }, 'This creates an autostart entry for this user account. It is off by default.'));
  const gamePassGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Library badges'),
    h('label', { class: 'check' }, gamePassToggle, ' Show PC Game Pass badges'), gamePassStatus,
    h('p', { class: 'note' }, 'Matches your library against the current Canada PC Game Pass catalog. When enabled, catalog matches are removed from Find games recommendations. The catalog is cached locally and refreshes about twice a day.'));
  const updatesGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Updates'),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: s.autoUpdateCheck !== false, onchange: (e) => { s.autoUpdateCheck = e.target.checked; } }), ' Check for updates when UmbrellaLib starts'),
    h('p', { class: 'note' }, 'UmbrellaLib checks for a newer release at startup and asks before installing. Updates are never installed silently. Portable updates require a newer release with a signed ZIP.'),
    h('div', { class: 'row' }, updaterButton, updaterStatus));
  const sourcesGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Launcher and scan sources'),
    h('label', { class: 'check scan-master' }, h('input', { type: 'checkbox', checked: !!s.scanAdditionalLaunchers, onchange: (e) => { s.scanAdditionalLaunchers = e.target.checked; document.querySelectorAll('.additional-source input').forEach((input) => { input.disabled = !e.target.checked; }); } }), h('span', {}, h('strong', {}, 'Automatically scan other launchers'), h('small', {}, 'EA app, Ubisoft Connect and game shortcuts. Off by default.'))),
    h('p', { class: 'note' }, 'Xbox scanning is controlled by its own checkbox and runs independently of the optional launcher group. Steam, Epic Games and GOG keep their existing settings.'), h('div', { class: 'checks' }, sourceToggles));
  const platformGroup = h('section', { class: 'settings-group settings-card-wide' },
    h('div', { class: 'section-heading' }, h('div', {}, h('h3', {}, 'Custom emulator or launcher'), h('p', { class: 'note' }, 'Choose an entry type and game folder. Emulators also need an executable; missing paths are marked.')), h('div', { class: 'row' }, addGameFolder, addPlatform)),
    platformRows);
  const cacheGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Cache'),
    h('p', { class: 'note' }, 'Clearing a cache leaves settings and customizations untouched. Art downloads again during the next scan.'), cacheStatus, cacheButtons);
  const versionGroup = h('section', { class: 'settings-group settings-version' },
    h('div', {}, h('h3', {}, 'Version'), h('p', { class: 'note' }, 'The installed app version.')),
    h('div', { class: 'version-pill' }, h('span', {}, 'Current'), versionStatus));
  const guide = h('details', { class: 'settings-guide' },
    h('summary', {}, 'Adding games and emulators'),
    h('ul', {},
      h('li', {}, 'Xbox scanning is controlled by its own checkbox. EA app, Ubisoft Connect, and game shortcut scans are off by default; turn on “Automatically scan other launchers” to include them.'),
      h('li', {}, 'For a regular PC game, use “Add a game manually” and select the game’s main executable.'),
      h('li', {}, 'For another emulator, add its executable and games folder below. The launcher scans common ROM and disc formats; use {game} in launch arguments where the game file path belongs.'),
      h('li', {}, 'For Cemu, set the Cemu executable path and save. Existing Cemu Game Paths and installed titles are scanned. To add a dump manually, use “Add folder” for the folder directly containing game folders with meta/meta.xml plus code or content, or .wua/.wux files.'),
      h('li', {}, 'For Dolphin, set the Dolphin executable and use “Add folder” to select a folder containing .iso, .wbfs, .rvz, .ciso, .gcm, or .wia games. Dolphin’s configured ISO paths are also scanned.')));

  // Diagnostics log viewer: reads diagnostics.log through the backend
  // (never the file directly) when the Data & version section is opened.
  const diagLogView = h('pre', { class: 'diagnostics-log' }, 'No diagnostics logged yet.');
  const diagStatus = h('p', { class: 'note', role: 'status' }, 'Recent log lines, newest last. The log is capped at about 200 KB and only keeps the last 1000 lines.');
  async function refreshDiagnostics() {
    if (typeof window.api?.diagnosticsRead !== 'function') { diagLogView.textContent = 'Diagnostics logging is not available in this build.'; return; }
    diagStatus.textContent = 'Loading diagnostics…';
    try {
      const result = await safeApi('diagnosticsRead', 200);
      const text = typeof result === 'string' ? result : (result?.text || '');
      diagLogView.textContent = text || 'No diagnostics logged yet.';
      diagStatus.textContent = result && typeof result.count === 'number' && result.count > 0 ? `Showing the last ${text.split('\n').filter(Boolean).length} of ${result.count} logged lines.` : 'Recent log lines, newest last. The log is capped at about 200 KB and only keeps the last 1000 lines.';
    } catch (error) {
      diagLogView.textContent = 'Could not load the diagnostics log.';
      diagStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not load the diagnostics log.';
    }
  }
  async function copyDiagnostics() {
    const text = diagLogView.textContent || '';
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); }
      else {
        const area = document.createElement('textarea');
        area.value = text; area.style.position = 'fixed'; area.style.opacity = '0';
        document.body.append(area); area.select();
        document.execCommand('copy'); area.remove();
      }
      diagStatus.textContent = 'Diagnostics copied to the clipboard.';
    } catch { diagStatus.textContent = 'Could not copy the diagnostics log.'; }
  }
  const diagnosticsGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Diagnostics'),
    h('p', { class: 'note' }, 'When something fails without a visible error, the trail lands here: image load failures, failed artwork saves, downloads, and icon conversions. Share these lines when reporting a problem.'),
    diagLogView, diagStatus,
    h('div', { class: 'row' },
      h('button', { class: 'btn', type: 'button', onclick: () => refreshDiagnostics() }, 'Refresh'),
      h('button', { class: 'btn', type: 'button', onclick: () => copyDiagnostics() }, 'Copy'),
      h('button', { class: 'btn', type: 'button', onclick: async () => {
        if (!globalThis.confirm('Clear the diagnostics log? This cannot be undone.')) return;
        if (typeof window.api?.diagnosticsClear !== 'function') { diagStatus.textContent = 'Diagnostics logging is not available in this build.'; return; }
        try { await safeApi('diagnosticsClear'); await refreshDiagnostics(); diagStatus.textContent = 'Diagnostics log cleared.'; }
        catch (error) { diagStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not clear the diagnostics log.'; }
      } }, 'Clear')));
  const pageDefinitions = [
    { id: 'library', label: 'Library', detail: 'Add games and emulator paths', title: 'Library setup', description: 'Add a game manually or point UmbrellaLib to your emulator and game folders.', groups: [manualGameGroup, emulatorGroup, guide] },
    { id: 'sources', label: 'Sources', detail: 'Choose what to scan', title: 'Game sources', description: 'Control launcher scans and configure custom platforms.', groups: [sourcesGroup, platformGroup] },
    { id: 'services', label: 'Services', detail: 'Artwork and price lookup', title: 'Connected services', description: 'Optional API keys stay in your local app settings.', groups: [artworkGroup, pricesGroup] },
    { id: 'preferences', label: 'Preferences', detail: 'Startup, badges, and updates', title: 'Preferences', description: 'Set how UmbrellaLib starts, labels games, and checks for releases.', groups: [startupGroup, gamePassGroup, updatesGroup] },
    { id: 'about', label: 'Data & version', detail: 'Caches and app information', title: 'Data and version', description: 'Manage local artwork caches and check the installed app version.', groups: [cacheGroup, versionGroup, diagnosticsGroup] },
  ];
  const navButtons = new Map();
  const panels = new Map();
  const panelTitle = h('h2', {}, 'Library setup');
  const panelDescription = h('p', { class: 'note' }, 'Add a game manually or point UmbrellaLib to your emulator and game folders.');
  const panelBody = h('div', { class: 'settings-panel-body' });
  const settingsNav = h('nav', { class: 'settings-nav', 'aria-label': 'Settings sections' });
  for (const [index, definition] of pageDefinitions.entries()) {
    const button = h('button', { class: 'settings-nav-item', type: 'button', 'aria-current': index === 0 ? 'page' : null,
      onclick: () => activateSettingsPanel(definition.id) },
      h('span', { class: 'settings-nav-copy' }, h('strong', {}, definition.label), h('small', {}, definition.detail)));
    const panel = h('section', { class: 'settings-panel', 'data-settings-panel': definition.id, hidden: index !== 0 });
    for (const group of definition.groups) panel.append(group);
    navButtons.set(definition.id, button);
    panels.set(definition.id, panel);
    settingsNav.append(button);
    panelBody.append(panel);
  }
  function activateSettingsPanel(id) {
    const selected = pageDefinitions.find((definition) => definition.id === id) || pageDefinitions[0];
    state.settingsPanel = selected.id;
    if (selected.id === 'about') refreshDiagnostics();
    for (const definition of pageDefinitions) {
      const active = definition.id === selected.id;
      navButtons.get(definition.id).toggleAttribute('aria-current', active);
      if (active) navButtons.get(definition.id).setAttribute('aria-current', 'page');
      panels.get(definition.id).hidden = !active;
    }
    panelTitle.textContent = selected.title;
    panelDescription.textContent = selected.description;
  }
  activateSettingsPanel(state.settingsPanel || 'library');
  const settings = h('section', { class: 'settings settings-redesigned' },
    h('div', { class: 'settings-page-header' },
      h('div', {}, h('h1', {}, 'Settings'), h('p', { class: 'note' }, 'Make UmbrellaLib fit the way you find, organize, and play games.')),
      h('button', { class: 'btn', onclick: () => { go('#/appearance'); } }, 'Appearance')),
    h('div', { class: 'settings-workspace' }, settingsNav,
      h('div', { class: 'settings-detail' }, h('div', { class: 'settings-panel-header' }, panelTitle, panelDescription), panelBody)),
    h('div', { class: 'row settings-actions' }, save,
      h('button', { class: 'btn', onclick: async () => { if (!globalThis.confirm('Reset all settings to defaults? This erases your saved API keys, emulator paths, custom platforms, and scan sources. This cannot be undone.')) return; try { if (state.settings.autoStart) await window.api.setAutostart(false); state.games = await window.api.resetSettings(); state.settings = await window.api.getSettings(); state.settingsLoaded = true; const status = await window.api.getSettingsStatus(); state.emulatorStatus = status.emulators; state.folderStatus = status.folders; hooks.render(); } catch (error) { showNotice(`Could not reset settings: ${error?.message || error}`, 'warning'); } } }, 'Reset settings')));
  window.api.cacheInfo().then((info) => { state.cacheInfo = info; cacheStatus.textContent = `Art cache ${formatBytes(info.artBytes)} · Icon cache ${formatBytes(info.iconBytes)}`; }).catch(() => { cacheStatus.textContent = 'Cache size unavailable.'; });
  window.api.getAppVersion().then((version) => { versionStatus.textContent = String(version || '').match(/^\d+\.\d+\.\d+/)?.[0] || version; }).catch(() => { versionStatus.textContent = 'Unavailable'; });
  updateStatus();
  return settings;
}

