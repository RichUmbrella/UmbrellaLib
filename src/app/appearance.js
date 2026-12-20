// Appearance page: theme, accent, glass, layout and library display options.
function paintColorWheel(canvas, marker, selected) {
  const size = canvas.width;
  const radius = size / 2 - 1;
  if (!canvas.dataset.drawn) {
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const dx = (x + .5 - size / 2) / radius, dy = (y + .5 - size / 2) / radius;
      const distance = Math.hypot(dx, dy);
      if (distance > 1) continue;
      const hueValue = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
      const hex = hslToHex(hueValue, distance * 100, 58);
      const offset = (y * size + x) * 4;
      image.data[offset] = parseInt(hex.slice(1, 3), 16);
      image.data[offset + 1] = parseInt(hex.slice(3, 5), 16);
      image.data[offset + 2] = parseInt(hex.slice(5, 7), 16);
      image.data[offset + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    canvas.dataset.drawn = 'true';
  }
  const { h: hueValue, s } = hexToHsl(selected);
  const angle = hueValue * Math.PI / 180;
  marker.style.left = `${size / 2 + Math.cos(angle) * radius * s / 100}px`;
  marker.style.top = `${size / 2 + Math.sin(angle) * radius * s / 100}px`;
  canvas.setAttribute('aria-valuenow', String(Math.round(hueValue)));
  canvas.setAttribute('aria-valuetext', `${selected}, hue ${Math.round(hueValue)} degrees`);
}


function renderCustomizationPage() {
  const c = state.customization;
  const blurOutput = h('output', { class: 'range-value' }, `${c.glassBlur} px`);
  const blurInput = h('input', { class: 'custom-range', type: 'range', min: 0, max: 40, step: 1, value: c.glassBlur,
    oninput: (e) => {
      c.glassBlur = Number(e.target.value);
      c.glassMode = 'custom';
      blurOutput.value = `${c.glassBlur} px`;
      blurOutput.textContent = blurOutput.value;
      saveCustomization();
    } });
  const control = (title, description, input) => h('div', { class: 'custom-control' },
    h('div', { class: 'custom-control-copy' }, h('strong', {}, title), h('small', {}, description)), input);
  const select = (value, items, onChange) => {
    const el = h('select', { class: 'field custom-select', onchange: (e) => { onChange(e.target.value); saveCustomization(); } },
      items.map(([key, label]) => h('option', { value: key }, label)));
    el.value = value;
    return el;
  };
  const range = (value, min, max, step, onChange, suffix = '') => {
    const output = h('output', { class: 'range-value' }, `${value}${suffix}`);
    const input = h('input', { class: 'custom-range', type: 'range', min, max, step, value,
      oninput: (e) => { onChange(Number(e.target.value)); output.value = `${e.target.value}${suffix}`; output.textContent = output.value; saveCustomization(); } });
    return h('div', { class: 'custom-range-wrap' }, input, output);
  };
  const toggle = (key, title, description) => {
    const onChange = value => { c[key] = value; saveCustomization(); };
    const input = h('input', { type: 'checkbox', checked: c[key], onchange: (e) => onChange(e.target.checked) });
    return control(title, description, h('label', { class: 'switch' }, input, h('span', { class: 'switch-track' })));
  };
  const makeColorWheel = (selected, label, onChange) => {
    const marker = h('span', { class: 'color-wheel-marker' });
    const input = h('input', { class: 'custom-color', type: 'color', value: selected, 'aria-label': `${label} exact color` });
    const canvas = h('canvas', { class: 'color-wheel', width: 176, height: 176, tabindex: '0', role: 'slider',
      'aria-label': `${label} color wheel`, 'aria-valuemin': '0', 'aria-valuemax': '359' });
    const update = (hex) => { onChange(hex); input.value = hex; paintColorWheel(canvas, marker, hex); saveCustomization(); };
    const choose = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width, scaleY = canvas.height / rect.height;
      const dx = (e.clientX - rect.left) * scaleX - canvas.width / 2;
      const dy = (e.clientY - rect.top) * scaleY - canvas.height / 2;
      const radius = canvas.width / 2 - 1;
      const distance = Math.min(1, Math.hypot(dx, dy) / radius);
      const hueValue = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
      update(hslToHex(hueValue, distance * 100, 58));
    };
    canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); canvas.setPointerCapture(e.pointerId); choose(e); });
    canvas.addEventListener('pointermove', (e) => { if (e.buttons === 1) choose(e); });
    canvas.addEventListener('keydown', (e) => {
      if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault(); const current = hexToHsl(input.value); const amount = e.shiftKey ? 5 : 2;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') current.h += amount; else current.h -= amount;
      update(hslToHex(current.h, current.s, 58));
    });
    input.addEventListener('input', (e) => update(e.target.value));
    paintColorWheel(canvas, marker, selected);
    return h('div', { class: 'color-wheel-wrap' }, h('div', { class: 'color-wheel-display' }, canvas, marker), input);
  };
  const themePresets = h('div', { class: 'theme-presets' },
    ...THEME_PRESETS.map(([key, label, sample]) => h('button', { class: `theme-preset${c.theme === key ? ' active' : ''}`, type: 'button', 'aria-pressed': c.theme === key,
      onclick: () => { c.theme = key; saveCustomization(); hooks.render(); } },
    h('span', { class: 'theme-swatch', style: `--swatch:${sample}` }), label)),
    h('button', { class: `theme-preset${c.theme === 'custom' ? ' active' : ''}`, type: 'button', 'aria-pressed': c.theme === 'custom',
      onclick: () => { c.theme = 'custom'; saveCustomization(); hooks.render(); } },
    h('span', { class: 'theme-swatch custom-swatch' }), 'Custom…'));
  const accentPresets = h('div', { class: 'accent-presets' },
    ...ACCENT_PRESETS.map(([key, label, hex]) => h('button', { class: `accent-preset${c.accentMode === key ? ' active' : ''}`, type: 'button', 'aria-pressed': c.accentMode === key,
      title: label, onclick: () => { c.accentMode = key; c.accent = hex; saveCustomization(); hooks.render(); } },
    h('span', { class: 'accent-swatch', style: `--swatch:${hex}` }), label)),
    h('button', { class: `accent-preset custom-accent${c.accentMode === 'custom' ? ' active' : ''}`, type: 'button', 'aria-pressed': c.accentMode === 'custom',
      onclick: () => { c.accentMode = 'custom'; saveCustomization(); hooks.render(); } },
    h('span', { class: 'accent-swatch custom-swatch' }), 'Custom…'));
  const filterOptions = [['All','All games'],['Favorites','Favorites'],['Steam','Steam'],['Epic','Epic Games'],['GOG','GOG'],['EA','EA app'],['Ubisoft','Ubisoft Connect'],['Xbox','Xbox'],['Cemu','Cemu'],['Dolphin','Dolphin'],['Shortcut','Shortcuts'],['Manual','Manual'],['No art','Missing artwork']];
  for (const platform of state.settings.customPlatforms || []) {
    const name = String(platform.name || '').trim();
    if (name && !filterOptions.some(([key]) => key === name)) filterOptions.push([name, name]);
  }
  const filterToggles = h('div', { class: 'filter-options' }, filterOptions.map(([key, title]) => h('label', { class: 'filter-option' },
    h('input', { type: 'checkbox', checked: c.visibleFilters[key] !== false, onchange: (e) => {
      c.visibleFilters[key] = e.target.checked;
      let enabled = filterOptions.filter(([filter]) => c.visibleFilters[filter] !== false).map(([filter]) => filter);
      if (!enabled.length) { c.visibleFilters.All = true; enabled = ['All']; }
      if (!enabled.includes(state.launcher)) state.launcher = enabled[0];
      saveCustomization();
    } }), h('span', {}, title))));
  return h('section', { class: 'settings customization-page' },
    h('button', { class: 'back settings-back', onclick: () => { go('#/settings'); } }, '‹ Back to Settings'),
    h('div', { class: 'customization-title' }, h('div', {}, h('h1', {}, 'Appearance & layout'), h('p', { class: 'note' }, 'Changes apply immediately and stay on this device.')),
      h('button', { class: 'btn reset-custom', onclick: () => {
        // saveCustomization() already warns when the write fails; only
        // claim the reset succeeded when it actually persisted, otherwise
        // the user sees a warning and a success notice for the same click.
        state.customization = defaultCustomization(); const saved = saveCustomization(); hooks.render(); if (saved) showNotice('Customizations reset to the UmbrellaLib defaults.', 'success');
      } }, 'Reset to defaults')),
    h('div', { class: 'customization-grid' },
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '◐'), h('div', {}, h('h3', {}, 'Colors & mood'), h('p', { class: 'note' }, 'Choose a complete palette, then tune the accent to match.'))),
      control('Main color theme', 'Pick a coordinated set of panel, surface, and text colors.', themePresets),
      c.theme === 'custom' ? control('Custom theme color', 'Choose the hue for a coordinated dark palette.', makeColorWheel(c.themeColor, 'Theme', (hex) => { c.themeColor = hex; })) : null,
      control('Accent color', 'Set the highlight color used on buttons, controls, and active filters.', accentPresets),
      c.accentMode === 'custom' ? control('Custom accent color', 'Pick any exact accent shade from the wheel.', makeColorWheel(c.accent, 'Accent', (hex) => { c.accent = hex; })) : null),
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '◍'), h('div', {}, h('h3', {}, 'Liquid glass'), h('p', { class: 'note' }, 'Game artwork bends along the edges of the navigation and title bar.'))),
      toggle('liquidGlass', 'Liquid Glass', 'Translucent surfaces that pick up color from your game art.'),
      control('Glass profile', 'Start from a preset, then fine-tune the blur below.', select(c.glassMode, [['default','Default'],['subtle','Subtle'],['frosted','Frosted'],['custom','Custom']], (v) => {
        c.glassMode = v;
        if (Object.hasOwn(GLASS_MODES, v)) {
          c.glassBlur = GLASS_MODES[v].blur;
          blurInput.value = c.glassBlur;
          blurOutput.value = `${c.glassBlur} px`;
          blurOutput.textContent = blurOutput.value;
        }
      })),
      control('Blur strength', 'How much the content behind each glass surface is softened.', h('div', { class: 'custom-range-wrap' }, blurInput, blurOutput))),
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '▦'), h('div', {}, h('h3', {}, 'Library layout'), h('p', { class: 'note' }, 'Shape the game grid and how much fits on screen.'))),
      control('Game tile width', 'Smaller tiles show more games; larger tiles give covers more room.', range(c.cardWidth, 120, 240, 10, (v) => { c.cardWidth = v; }, ' px')),
      control('Sidebar width', 'Adjust the width of the navigation sidebar.', range(c.sidebarWidth, 180, 280, 10, (v) => { c.sidebarWidth = v; }, ' px')),
      control('Interface spacing', 'Choose a tighter or roomier library grid.', select(c.density, [['compact','Compact'],['comfortable','Comfortable'],['spacious','Spacious']], (v) => { c.density = v; })),
      control('Cover corner roundness', 'Adjust the shape of game covers.', range(c.cardRadius, 0, 20, 1, (v) => { c.cardRadius = v; }, ' px'))),
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, 'Aa'), h('div', {}, h('h3', {}, 'Type & readability'), h('p', { class: 'note' }, 'Set the interface text to a size and style you like.'))),
      control('Interface scale', 'Scale the interface without changing your system display settings.', range(c.textScale, 85, 125, 5, (v) => { c.textScale = v; }, '%')),
      control('Font style', 'Choose a familiar system font or a clean modern look.', select(c.font, [['system','System default'],['segoe','Segoe UI'],['arial','Arial'],['trebuchet','Trebuchet'],['mono','Monospace']], (v) => { c.font = v; }))),
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '☷'), h('div', {}, h('h3', {}, 'Library details'), h('p', { class: 'note' }, 'Choose which extra information and controls stay visible.'))),
      toggle('showCounts', 'Show item counts', 'Show the number of games beside filters and the collection total.'),
      toggle('visibleOnlyCounts', 'Exclude hidden games from counts', 'Counts include only games that are not hidden.'),
      toggle('showSort', 'Show sorting options', 'Keep the sort control beside the collection.'),
      toggle('showGameSource', 'Show platform labels', 'Show where each game comes from below its cover.'),
      toggle('showHiddenToggle', 'Show “Show hidden” control', 'Keep the library filter for games you have hidden.'),
      toggle('animations', 'Use interface animations', 'Enable small transitions and the scan progress shimmer.')),
    h('section', { class: 'settings-group custom-section custom-section-wide' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '☰'), h('div', {}, h('h3', {}, 'Library filters'), h('p', { class: 'note' }, 'Choose which collections and platforms appear in the sidebar.'))), filterToggles)),
    h('div', { class: 'custom-footer' }, h('p', { class: 'note' }, 'Your library, games, and launcher settings are not changed by personalization.'), h('button', { class: 'btn', onclick: () => { go('#/settings'); } }, 'Done')));
}

