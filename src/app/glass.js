// WebKitGTK supports displacement on images but ignores SVG backdrop filters.
// Refract the artwork layer itself. A rounded rectangle's distance gradient gives
// the surface normal, including around the corners. Red/green store X/Y offsets.
(() => {
  const root = document.documentElement;
  const bar = $('.topbar'), rail = $('#rail'), ambient = $('#ambient');
  const ns = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, parent) {
    const el = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    parent.append(el);
    return el;
  }
  const defs = svg('svg', {width:0, height:0, 'aria-hidden':'true', style:'position:absolute'}, document.body);
  function lens(id) {
    const filter = svg('filter', { id, x:0, y:0, width:'100%', height:'100%', 'color-interpolation-filters':'sRGB' }, defs);
    const image = svg('feImage', { width:'100%', height:'100%', preserveAspectRatio:'none', result:'normals' }, filter);
    svg('feDisplacementMap', { in:'SourceGraphic', in2:'normals', xChannelSelector:'R', yChannelSelector:'G', scale:48 }, filter);
    let geometry = '';
    return (width, height, panes) => {
      const key = JSON.stringify([width, height, panes]);
      if (geometry === key || !width || !height) return;
      geometry = key;
      const map = document.createElement('canvas');
      map.width = Math.ceil(width / 2);
      map.height = Math.ceil(height / 2);
      const ctx = map.getContext('2d');
      const pixels = ctx.createImageData(map.width, map.height);
      new Uint32Array(pixels.data.buffer).fill(0xff808080);
      for (const {x,y,w,h,r} of panes) {
        const edge = Math.min(18, r * .85);
        for (let j = Math.max(0, Math.floor(y/2)); j < Math.min(map.height,(y+h)/2); j++) {
          const py = j*2+1-y;
          const dy = py - Math.max(r,Math.min(h-r,py));
          for (let i = Math.max(0,Math.floor(x/2)); i < Math.min(map.width,(x+w)/2); i++) {
            const px = i*2+1-x;
            const dx = px - Math.max(r,Math.min(w-r,px));
            const distance = Math.sqrt(dx*dx + dy*dy);
            const depth = r - distance;
            if (depth < 0 || depth >= edge || !distance) continue;
            // The rounded lip pulls the scene inwards. Flatten the slope at
            // the inner boundary so the clear center has no visible seam.
            const power = (1-depth/edge) ** 1.7;
            const shift = Math.min(122,edge*7) * power / distance;
            // Magnify along the tangent too, so even straight vertical lines
            // curve as they cross the long edges of a horizontal pane.
            const tangent = Math.min(70,edge*4) * power;
            const k = 4 * (j * map.width + i);
            pixels.data[k] = 128 - dx * shift - (2*px/w-1) * tangent * Math.abs(dy)/distance;
            pixels.data[k+1] = 128 - dy * shift - (2*py/h-1) * tangent * Math.abs(dx)/distance;
          }
        }
      }
      ctx.putImageData(pixels, 0, 0);
      image.setAttributeNS('http://www.w3.org/1999/xlink','href',map.toDataURL());
    };
  }
  const sceneMap = lens('scene-lens');
  const page = location.href.split('#')[0];
  root.style.setProperty('--scene-lens', `url("${page}#scene-lens")`);
  const passing = h('div', {class:'passing-art', 'aria-hidden':'true'});
  bar.prepend(passing);
  let timer, frame;
  function measure(el) {
    const rect = el.getBoundingClientRect();
    return {x:rect.left, y:rect.top, w:rect.width, h:rect.height,
      r:Math.min(rect.width/2, rect.height/2, parseFloat(getComputedStyle(el).borderTopLeftRadius))};
  }
  function layout() {
    if (root.dataset.glass !== 'on') {
      art = null;
      canvas.width = canvas.height = 0;
      return;
    }
    const b = measure(bar);
    const scene = measure(ambient.firstElementChild);
    const panes = [b, measure(rail), measure(bar.querySelector('.searchbox'))];
    const active = rail.querySelector('.rail-nav [aria-current]');
    if (active) panes.push(measure(active));
    const hero = view.querySelector('.hero');
    if (hero) {
      const box = hero.getBoundingClientRect();
      // Ignore the temporary transform applied by the page entrance animation.
      const originY = box.top + view.scrollTop;
      hero.style.setProperty('--scene-x', `${-box.left}px`);
      hero.style.setProperty('--scene-y', `${-originY}px`);
      for (const el of hero.querySelectorAll('.glass-btn,.hero-play')) {
        const pane = measure(el);
        pane.y += originY - box.top;
        panes.push(pane);
      }
    }
    sceneMap(scene.w,scene.h,panes);
    const box = passing.getBoundingClientRect(), search = panes[2];
    art = {x:box.left, y:box.top, w:box.width, h:box.height};
    rims = [{x:0, y:0, w:art.w, h:art.h}, {x:search.x-art.x, y:search.y-art.y, w:search.w, h:search.h}];
    invalidate();
    lift();
  }

  // Sheets and dialogs bend the rail and page behind them. The title bar is
  // left out of the filter, so its text is never resampled while visible.
  const sheet = $('#sheet'), stage = $('.stage');
  const behind = [[rail, lens('rail-lens')], [stage, lens('stage-lens')]];
  root.style.setProperty('--rail-lens', `url("${page}#rail-lens")`);
  root.style.setProperty('--stage-lens', `url("${page}#stage-lens")`);
  function floating() {
    if (root.dataset.glass !== 'on') return;
    if (sheet.classList.contains('is-open')) {
      // Offsets ignore the panel's entrance transform.
      const panel = sheet.querySelector('.sheet-panel'), box = sheet.getBoundingClientRect();
      return {x:box.left+panel.offsetLeft, y:box.top+panel.offsetTop, w:panel.offsetWidth, h:panel.offsetHeight,
        r:parseFloat(getComputedStyle(panel).borderTopLeftRadius)};
    }
    const dialog = document.querySelector('dialog[open]');
    if (dialog) return measure(dialog.querySelector('.palette-box') || dialog);
  }
  function lift() {
    const pane = floating();
    root.classList.toggle('lens-behind', !!pane);
    if (pane) for (const [el, map] of behind) {
      const box = el.getBoundingClientRect();
      map(box.width, box.height, [{...pane, x:pane.x-box.left, y:pane.y-box.top}]);
    }
  }
  let liftTimer;
  function relift() {
    lift();
    clearTimeout(liftTimer);
    liftTimer = setTimeout(lift, 340);
  }
  new MutationObserver(relift).observe(sheet, {attributes:true, attributeFilter:['class']});
  new MutationObserver(relift).observe(document.body, {subtree:true, attributes:true, attributeFilter:['open']});
  const floatResize = new ResizeObserver(relift);
  floatResize.observe(sheet.querySelector('.sheet-panel'));
  floatResize.observe($('.palette-box'));
  const resize = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(layout, 140);
  });
  resize.observe(bar);
  resize.observe(rail);
  resize.observe(bar.querySelector('.searchbox'));
  new MutationObserver(() => {
    invalidate();
    clearTimeout(timer);
    timer = setTimeout(layout, 60);
  }).observe(view, {childList:true});
  new MutationObserver(layout).observe(root,{attributes:true,attributeFilter:['data-glass']});

  // The title bar is glass over the page scrolling past beneath it. The images
  // under the bar are drawn small into a scene canvas (the downscale is the
  // blur), then copied out with the rim rows and columns sampled from further
  // inside: the bend at a glass edge. Plain 2D drawing, so it repaints in the
  // same frame as the scroll and never depends on WebKit's filter layers.
  const canvas = h('canvas', {class:'passing-canvas'});
  passing.append(canvas);
  const out = canvas.getContext('2d'), [scene, pass, soft] = [0, 0, 0].map(() => document.createElement('canvas'));
  const sctx = scene.getContext('2d'), pctx = pass.getContext('2d'), soft2 = soft.getContext('2d');
  const BLUR = 2, BAND = 12, BEND = 8; // CSS px: per scene pixel, rim width, rim pull
  // WebKitGTK's canvas has no ctx.filter, so blur with three averaged taps per
  // axis (alpha 1, 1/2, 1/3 gives equal weights) on top of the downscale.
  function blur(from, to, ctx, dx, dy) {
    ctx.clearRect(0, 0, to.width, to.height);
    [[0, 1], [-1, 1/2], [1, 1/3]].forEach(([o, a]) => { ctx.globalAlpha = a; ctx.drawImage(from, o*dx, o*dy); });
    ctx.globalAlpha = 1;
  }
  let art, rims = [], sources;
  function collect() {
    sources = [];
    for (const el of view.querySelectorAll('img')) {
      const style = getComputedStyle(el), clips = [];
      for (let p = el.parentElement; p && p !== view; p = p.parentElement)
        if (getComputedStyle(p).overflow !== 'visible') clips.push(p);
      const at = style.objectPosition.split(' ').map(v => v.endsWith('%') ? parseFloat(v)/100 : .5);
      sources.push({el, clips, fit:style.objectFit, px:at[0], py:at[1] ?? .5, alpha:+style.opacity});
    }
  }
  // Each image is scaled down once to its on-screen size; frames only copy it.
  function small(s, w, h) {
    const key = `${s.el.currentSrc} ${w} ${h}`;
    if (s.key !== key) {
      s.key = key;
      s.bmp = Object.assign(document.createElement('canvas'), {width:w, height:h});
      const ctx = s.bmp.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(s.el, 0, 0, w, h);
    }
    return s.bmp;
  }
  function drawScene() {
    const {x:ox, y:oy, w, h} = art;
    sctx.clearRect(0, 0, scene.width, scene.height);
    for (const s of sources) {
      const el = s.el;
      if (!el.isConnected || !el.complete || !el.naturalWidth) continue;
      const r = el.getBoundingClientRect();
      if (!r.width || r.bottom <= oy || r.top >= oy + h || r.right <= ox || r.left >= ox + w) continue;
      let l = r.left, t = r.top, rr = r.right, b = r.bottom;
      for (const c of s.clips) {
        const q = c.getBoundingClientRect();
        l = Math.max(l, q.left); t = Math.max(t, q.top); rr = Math.min(rr, q.right); b = Math.min(b, q.bottom);
      }
      if (rr <= l || b <= t || b <= oy || t >= oy + h) continue;
      let dw = r.width, dh = r.height, dx = r.left, dy = r.top;
      if (s.fit === 'cover' || s.fit === 'contain') {
        const k = Math[s.fit === 'cover' ? 'max' : 'min'](dw / el.naturalWidth, dh / el.naturalHeight);
        dw = el.naturalWidth * k; dh = el.naturalHeight * k;
        dx += (r.width - dw) * s.px; dy += (r.height - dh) * s.py;
      }
      sctx.save();
      sctx.beginPath();
      sctx.rect((l-ox)/BLUR, (t-oy)/BLUR, (rr-l)/BLUR, (b-t)/BLUR);
      sctx.clip();
      sctx.globalAlpha = s.alpha;
      sctx.drawImage(small(s, Math.max(1, Math.round(dw/BLUR)), Math.max(1, Math.round(dh/BLUR))), (dx-ox)/BLUR, (dy-oy)/BLUR, dw/BLUR, dh/BLUR);
      sctx.restore();
    }
  }
  function paint() {
    frame = 0;
    if (!art || root.dataset.glass !== 'on') return;
    if (!sources) collect();
    const dpr = devicePixelRatio || 1, W = Math.round(art.w * dpr), H = Math.round(art.h * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const sw = Math.ceil(art.w / BLUR), sh = Math.ceil(art.h / BLUR);
    if (scene.width !== sw || scene.height !== sh) for (const c of [scene, pass, soft]) { c.width = sw; c.height = sh; }
    drawScene();
    blur(scene, pass, pctx, 1, 0);
    blur(pass, soft, soft2, 0, 1);
    out.clearRect(0, 0, W, H);
    out.imageSmoothingQuality = 'high';
    const k = dpr * BLUR;
    out.drawImage(soft, 0, 0, sw * k, sh * k);
    // One device-pixel row or column at a time, strongest at the very edge.
    const step = 1 / dpr, src = step / BLUR;
    for (const {x, y, w, h} of rims) for (let i = 0; i < BAND; i += step) {
      const t = 1 - i / BAND, pull = i + BEND * t * t;
      out.drawImage(soft, x/BLUR, (y+pull)/BLUR, w/BLUR, src, x*dpr, (y+i)*dpr, w*dpr, 1);
      out.drawImage(soft, x/BLUR, (y+h-pull)/BLUR - src, w/BLUR, src, x*dpr, (y+h-i)*dpr - 1, w*dpr, 1);
      out.drawImage(soft, (x+pull)/BLUR, y/BLUR, src, h/BLUR, (x+i)*dpr, y*dpr, 1, h*dpr);
      out.drawImage(soft, (x+w-pull)/BLUR - src, y/BLUR, src, h/BLUR, (x+w-i)*dpr - 1, y*dpr, 1, h*dpr);
    }
  }
  function refresh() {
    if (!frame && root.dataset.glass === 'on') frame = requestAnimationFrame(paint);
  }
  function invalidate() {
    sources = null;
    refresh();
  }
  // Scroll events run before the frame paints: page, Continue strip, touchpad.
  view.addEventListener('scroll', () => {
    if (frame) cancelAnimationFrame(frame);
    paint();
  }, {passive:true, capture:true});
  view.addEventListener('transitionend', refresh, true);
  view.addEventListener('animationend', refresh, true);
  new MutationObserver(invalidate).observe(view, {childList:true, subtree:true});
  view.addEventListener('load', ({target}) => {
    if (target.matches?.('.strip-art img') && target.currentSrc) {
      target.closest('.strip-item')?.style.setProperty('--artwork', `url("${target.currentSrc.replace(/"/g, '%22')}")`);
    }
    refresh();
  }, true);
})();
