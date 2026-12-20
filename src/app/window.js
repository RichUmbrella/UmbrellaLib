// Native title bar actions. Tauri handles dragging and double-clicks on the drag region.
(() => {
  const titleBar = $('.topbar');
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--title-bottom', `${titleBar.getBoundingClientRect().bottom}px`);
  }).observe(titleBar);
  const win = window.__TAURI__?.window?.getCurrentWindow();
  if (!win) return;

  const root = document.documentElement;
  const maximize = $('#winMax');
  const report = (error) => showNotice(`Window control failed: ${error.message || error}`, 'warning');
  async function syncMaximized() {
    const full = await win.isMaximized();
    root.classList.toggle('maximized', full);
    maximize.title = full ? 'Restore' : 'Maximize';
    maximize.setAttribute('aria-label', maximize.title);
    maximize.querySelector('svg').setAttribute('viewBox', full ? '0 0 19 19' : '0 0 16 16');
  }
  $('#winMin').onclick = () => win.minimize().catch(report);
  maximize.onclick = () => win.toggleMaximize().then(syncMaximized).catch(report);
  $('#winClose').onclick = () => win.close().catch(report);
  syncMaximized().catch(report);
  let timer;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => syncMaximized().catch(report), 100);
  });

  // Give undecorated Linux windows resize handles, including all four corners.
  for (const edge of ['North','South','East','West','NorthEast','NorthWest','SouthEast','SouthWest']) {
    const grip = h('div', { class: 'window-grip', 'data-edge': edge, 'aria-hidden': 'true',
      onmousedown: (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        win.startResizeDragging(edge).catch(report);
      } });
    document.body.append(grip);
  }
})();
