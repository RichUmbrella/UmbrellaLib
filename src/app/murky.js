// Murky Divers easter egg: opening its game page plays a short scream and a full-screen event.
let murkyAudioContext = null;
let murkyAudioGain = null;
let murkyEventTimer = null;
let murkyShakeTimer = null;
function primeMurkyAudio() {
  if (murkyAudioContext || !(window.AudioContext || window.webkitAudioContext)) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    murkyAudioContext = new AudioContextClass();
    murkyAudioContext.resume().catch(() => {});
  } catch { murkyAudioContext = null; }
}
function playMurkySound() {
  primeMurkyAudio();
  const ctx = murkyAudioContext;
  if (!ctx) return false;
  ctx.resume().catch(() => {});
  const now = ctx.currentTime;
  if (murkyAudioGain) {
    try { murkyAudioGain.gain.cancelScheduledValues(now); murkyAudioGain.gain.setTargetAtTime(0, now, .025); } catch {}
  }
  const master = ctx.createGain();
  master.gain.setValueAtTime(.0001, now);
  master.gain.exponentialRampToValueAtTime(.24, now + .055);
  master.gain.setValueAtTime(.24, now + 2.8);
  master.gain.exponentialRampToValueAtTime(.0001, now + 4.1);
  master.connect(ctx.destination); murkyAudioGain = master;
  const tone = (type, start, end, delay, duration, volume, filterType = null, frequency = 900) => {
    const oscillator = ctx.createOscillator(), gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(start, now + delay);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, end), now + delay + duration);
    gain.gain.setValueAtTime(.0001, now + delay);
    gain.gain.exponentialRampToValueAtTime(volume, now + delay + .02);
    gain.gain.exponentialRampToValueAtTime(.0001, now + delay + duration);
    if (filterType) { const filter = ctx.createBiquadFilter(); filter.type = filterType; filter.frequency.value = frequency; oscillator.connect(filter); filter.connect(gain); }
    else oscillator.connect(gain);
    gain.connect(master); oscillator.start(now + delay); oscillator.stop(now + delay + duration + .03);
  };
  tone('sine', 78, 34, 0, 1.05, .8, 'lowpass', 180);
  tone('sawtooth', 180, 43, .025, 1.6, .27, 'lowpass', 320);
  tone('sawtooth', 1350, 320, .055, 1.55, .18, 'bandpass', 1500);
  tone('triangle', 1800, 650, .09, 1.05, .13, 'bandpass', 2200);
  tone('triangle', 920, 240, .1, 1.25, .19, 'bandpass', 1200);
  tone('sine', 520, 270, .7, 2.5, .12, 'bandpass', 820);
  for (let i = 0; i < 5; i++) tone('sine', 390 + (i % 2) * 110, 145, .36 + i * .43, .24, .13, 'bandpass', 680);
  const frames = Math.floor(ctx.sampleRate * 1.35);
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate), data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames) ** 1.5;
  const noise = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), noiseGain = ctx.createGain();
  noise.buffer = buffer; filter.type = 'bandpass'; filter.frequency.setValueAtTime(1450, now); filter.frequency.exponentialRampToValueAtTime(210, now + 1.35); filter.Q.value = .65;
  noiseGain.gain.setValueAtTime(.0001, now); noiseGain.gain.exponentialRampToValueAtTime(.3, now + .035); noiseGain.gain.exponentialRampToValueAtTime(.0001, now + 1.35);
  noise.connect(filter); filter.connect(noiseGain); noiseGain.connect(master); noise.start(now); noise.stop(now + 1.4);
  return true;
}
function stopMurkyEvent() {
  clearTimeout(murkyEventTimer); murkyEventTimer = null;
  clearTimeout(murkyShakeTimer); murkyShakeTimer = null;
  document.querySelector('.murky-event')?.remove();
  document.body.classList.remove('murky-shaking');
  if (murkyAudioContext && murkyAudioGain) {
    try { murkyAudioGain.gain.cancelScheduledValues(murkyAudioContext.currentTime); murkyAudioGain.gain.setTargetAtTime(0, murkyAudioContext.currentTime, .03); } catch {}
  }
}
document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a.card-link[href^="#/game/"]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  const match = /^#\/game\/(.+)$/.exec(href);
  if (!match) return;
  let id; try { id = decodeURIComponent(match[1]); } catch { return; }
  const libraryMatch = state.games.some((game) => game.id === id && normalizeTitle(game.name) === 'murky divers');
  if (libraryMatch) primeMurkyAudio();
}, true);

function startMurkyEvent(gameName, routeKey) {
  if (normalizeTitle(gameName) !== 'murky divers' || state.lastMurkyEventId === routeKey) return;
  state.lastMurkyEventId = routeKey;
  stopMurkyEvent();
  const eventLayer = h('section', { class: 'murky-event', 'aria-label': 'Murky Divers depth warning' },
    h('div', { class: 'murky-event-vignette', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-scanlines', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-hud', 'aria-hidden': 'true' },
      h('span', {}, h('i', {}, ''), 'LIVE SIGNAL · DIVE SITE 08'), h('span', {}, 'DEPTH CRITICAL · 03:17')),
    ...Array.from({ length: 20 }, (_, index) => h('i', { class: 'murky-event-ray', 'aria-hidden': 'true', style: `--angle:${index * 18}deg;--ray-delay:${(index % 5) * 72}ms` })),
    ...[[50, 48, 0], [27, 34, 420], [73, 66, 760]].map(([x, y, delay], index) => h('i', { class: `murky-explosion explosion-${index}`, 'aria-hidden': 'true', style: `--blast-x:${x}%;--blast-y:${y}%;--blast-delay:${delay}ms` })),
    h('div', { class: 'murky-event-ripple ripple-one', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-ripple ripple-two', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-ripple ripple-three', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-warning-stamp', 'aria-hidden': 'true' }, 'BREACH'),
    ...Array.from({ length: 54 }, (_, index) => h('i', { class: `murky-particle particle-${index % 6}`, style: `--x:${(index * 47 + 8) % 100}%;--wait:${(index % 12) * 58}ms;--drift:${((index * 19) % 190) - 95}px;--size:${4 + (index % 6) * 3}px` })),
    ...Array.from({ length: 34 }, (_, index) => h('b', { class: `murky-bubble bubble-${index % 4}`, style: `--x:${(index * 61 + 3) % 100}%;--wait:${(index % 10) * 100}ms;--drift:${((index * 23) % 140) - 70}px;--size:${12 + (index % 7) * 7}px` })),
    h('div', { class: 'murky-event-center' },
      h('span', { class: 'murky-event-kicker' }, 'UNIDENTIFIED SIGNAL · 03:17 AM'),
      h('img', { class: 'murky-event-icon', src: 'assets/murky-divers-icon.png', alt: 'Murky Divers diver lunging out of the dark' }),
      h('h1', { class: 'murky-event-title' }, 'MURKY DIVERS'),
      h('p', { class: 'murky-event-warning' }, 'SOMETHING IS IN THE WATER'),
      h('p', { class: 'murky-event-live-copy' }, 'THE SIGNAL IS COMING FROM INSIDE THE SUB.'),
      h('div', { class: 'murky-event-controls' },
        h('button', { class: 'btn murky-sound-button', type: 'button', onclick: (e) => { if (playMurkySound()) e.currentTarget.textContent = 'Replay scream'; else e.currentTarget.textContent = 'Sound unavailable'; } }, 'Replay scream'),
        h('button', { class: 'btn primary', type: 'button', onclick: stopMurkyEvent }, 'Skip event'))));
  document.body.append(eventLayer);
  document.body.classList.add('murky-shaking');
  murkyShakeTimer = setTimeout(() => document.body.classList.remove('murky-shaking'), 1320);
  const soundStarted = murkyAudioContext?.state === 'running' && playMurkySound();
  if (!soundStarted) eventLayer.querySelector('.murky-sound-button').textContent = 'Enable scream';
  murkyEventTimer = setTimeout(stopMurkyEvent, 6600);
}

