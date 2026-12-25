// All sounds are made on the fly, so there are no audio files to download.
let ctx = null;
let out = null;
let waiting = null;

function boot() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!ctx) {
    ctx = new AC();
    // Keep it gentle on small ears, even when many fingers land at once.
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.ratio.value = 10;
    out = ctx.createGain();
    out.gain.value = 0.6;
    out.connect(comp);
    comp.connect(ctx.destination);
    ctx.onstatechange = () => {
      if (ctx.state !== 'running' || !waiting) return;
      const { fn, at } = waiting;
      waiting = null;
      if (performance.now() - at < 400) fn(ctx.currentTime);
    };
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}

// iOS only lets sound start from a touch, and can pause it again at any time.
for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) {
  addEventListener(type, boot, { capture: true, passive: true });
}
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend().catch(() => {});
  else ctx.resume().catch(() => {});
});

const play = (fn) => {
  if (!ctx) return;
  if (ctx.state === 'running') fn(ctx.currentTime);
  else waiting = { fn, at: performance.now() };
};

function tone(t, { f, to = f, type = 'sine', d = 0.2, g = 0.3, a = 0.005 }) {
  const o = ctx.createOscillator();
  const v = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + d);
  v.gain.setValueAtTime(0.0001, t);
  v.gain.exponentialRampToValueAtTime(g, t + a);
  v.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(v).connect(out);
  o.start(t);
  o.stop(t + d + 0.02);
}

let noiseBuf = null;
function noise(t, { d = 0.1, g = 0.3, f = 1000, q = 1 }) {
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const s = ctx.createBufferSource();
  s.buffer = noiseBuf;
  const b = ctx.createBiquadFilter();
  b.type = 'bandpass';
  b.frequency.value = f;
  b.Q.value = q;
  const v = ctx.createGain();
  v.gain.setValueAtTime(g, t);
  v.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(b).connect(v).connect(out);
  s.start(t, Math.random() * 0.5, d + 0.02);
}

const midi = (n) => 440 * 2 ** ((n - 69) / 12);

function mallet(t, n, g = 0.4) {
  const f = midi(n);
  tone(t, { f, d: 1.1, g });
  tone(t, { f: f * 4, d: 0.22, g: g * 0.25 });
  tone(t, { f: f * 2, d: 0.5, g: g * 0.12, type: 'triangle' });
}

export const note = (n, g) => play((t) => mallet(t, n, g));
export const tune = (notes, step = 0.13) => play((t) => notes.forEach((n, i) => mallet(t + i * step, n, 0.32)));
export const pop = () => play((t) => {
  const f = 320 + Math.random() * 260;
  tone(t, { f, to: f * 2.6, d: 0.11, g: 0.5 });
  noise(t, { d: 0.05, g: 0.25, f: 1800 });
});
export const bloop = () => play((t) => tone(t, { f: 260, to: 520, d: 0.13, g: 0.16 }));
export const lift = () => play((t) => tone(t, { f: 420, to: 640, d: 0.09, g: 0.22 }));
export const nope = () => play((t) => {
  tone(t, { f: 300, to: 250, d: 0.16, g: 0.2 });
  tone(t + 0.15, { f: 250, to: 205, d: 0.2, g: 0.2 });
});
export const flip = () => play((t) => {
  noise(t, { d: 0.09, g: 0.2, f: 2400, q: 0.7 });
  tone(t, { f: 520, to: 700, d: 0.08, g: 0.14 });
});
export const go = () => play((t) => [60, 64, 67].forEach((n, i) => mallet(t + i * 0.07, n, 0.3)));
export const back = () => play((t) => [67, 60].forEach((n, i) => mallet(t + i * 0.09, n, 0.25)));
export const chomp = () => play((t) => {
  for (let i = 0; i < 3; i++) {
    noise(t + i * 0.17, { d: 0.09, g: 0.6, f: 900 + i * 120, q: 0.8 });
    tone(t + i * 0.17, { f: 190, to: 110, d: 0.09, g: 0.3 });
  }
  tone(t + 0.58, { f: 330, to: 495, d: 0.2, g: 0.22 });
});
export const burp = () => play((t) => {
  tone(t, { f: 125, to: 72, d: 0.4, g: 0.2, type: 'sawtooth', a: 0.03 });
  noise(t, { d: 0.35, g: 0.2, f: 220, q: 2 });
});
export const whale = () => play((t) => {
  tone(t, { f: 160, to: 330, d: 0.7, g: 0.28, a: 0.15 });
  tone(t + 0.6, { f: 330, to: 200, d: 0.9, g: 0.28, a: 0.15 });
});
export const swish = () => play((t) => noise(t, { d: 0.4, g: 0.35, f: 1500, q: 0.5 }));
export const tada = () => play((t) => {
  [60, 64, 67, 72].forEach((n, i) => mallet(t + i * 0.1, n, 0.34));
  [64, 67, 72, 76].forEach((n) => mallet(t + 0.48, n, 0.24));
});
