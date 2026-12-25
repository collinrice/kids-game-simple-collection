import { crayon, newPage, RAINBOW } from '../art.js';
import * as sound from '../sound.js';
import { h, press, rand } from '../util.js';

const COLORS = ['#ef4136', '#ff8a1f', '#ffd23f', '#3fae5a', '#2f80ed', '#8e4ec6', '#2a2140', 'rainbow'];
const NOTES = [60, 62, 64, 67, 69, 72, 57, 74];

// The picture stays put while the app is open, even after visiting another game.
let kept = null;
let chosen = 0;

export default function mount(stage, scope) {
  const paper = h('<canvas class="paper"></canvas>');
  const tray = h('<div class="tray"></div>');
  stage.append(paper, tray);
  const g = paper.getContext('2d');
  let ratio = 1;
  let hue = 0;

  function fit() {
    const w = paper.clientWidth;
    const hh = paper.clientHeight;
    if (!w || !hh) return;
    const old = document.createElement('canvas');
    const src = kept || paper;
    old.width = src.width;
    old.height = src.height;
    old.getContext('2d').drawImage(src, 0, 0);
    const had = kept !== null;
    ratio = Math.min(2, window.devicePixelRatio || 1);
    paper.width = Math.round(w * ratio);
    paper.height = Math.round(hh * ratio);
    g.fillStyle = '#fff';
    g.fillRect(0, 0, paper.width, paper.height);
    if (had) {
      // After turning the iPad, show the whole picture, centred.
      const s = Math.min(paper.width / old.width, paper.height / old.height);
      g.drawImage(old, (paper.width - old.width * s) / 2, (paper.height - old.height * s) / 2, old.width * s, old.height * s);
    }
    kept = paper;
    g.lineCap = 'round';
    g.lineJoin = 'round';
  }
  fit();
  scope.on(window, 'resize', fit);

  const ink = () => (COLORS[chosen] === 'rainbow' ? `hsl(${hue % 360} 90% 55%)` : COLORS[chosen]);
  const width = () => Math.max(16, Math.min(innerWidth, innerHeight) * 0.032) * ratio;
  const spot = (e) => {
    const r = paper.getBoundingClientRect();
    return { x: (e.clientX - r.left) * ratio, y: (e.clientY - r.top) * ratio };
  };
  const blob = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = ink(); g.fill(); };

  const strokes = new Map();
  scope.on(paper, 'pointerdown', (e) => {
    paper.setPointerCapture(e.pointerId);
    const p = spot(e);
    strokes.set(e.pointerId, { last: p, mid: p, far: 0 });
    hue += 25;
    blob(p.x, p.y, width() / 2);
    sound.note(NOTES[chosen], 0.16);
  });
  scope.on(paper, 'pointermove', (e) => {
    const s = strokes.get(e.pointerId);
    if (!s) return;
    const steps = e.getCoalescedEvents?.() ?? [];
    for (const ev of steps.length ? steps : [e]) {
      const p = spot(ev);
      const d = Math.hypot(p.x - s.last.x, p.y - s.last.y);
      if (d < 1) continue;
      s.far += d;
      hue += d / ratio / 3;
      const mid = { x: (s.last.x + p.x) / 2, y: (s.last.y + p.y) / 2 };
      g.beginPath();
      g.moveTo(s.mid.x, s.mid.y);
      g.quadraticCurveTo(s.last.x, s.last.y, mid.x, mid.y);
      g.strokeStyle = ink();
      g.lineWidth = width();
      g.stroke();
      s.last = p;
      s.mid = mid;
    }
  });
  scope.on(paper, 'pointerup', (e) => {
    const s = strokes.get(e.pointerId);
    strokes.delete(e.pointerId);
    if (!s || s.far > 12 * ratio) return;
    // Just a tap: make a big happy splat.
    const w = width();
    const turn = rand(0, 6);
    blob(s.last.x, s.last.y, w * 1.25);
    for (let i = 0; i < 8; i++) {
      const a = turn + (i * Math.PI) / 4 + rand(-0.2, 0.2);
      const r = w * rand(1.3, 2.3);
      hue += 12;
      blob(s.last.x + Math.cos(a) * r, s.last.y + Math.sin(a) * r, w * rand(0.2, 0.5));
    }
    sound.pop();
  });
  scope.on(paper, 'pointercancel', (e) => strokes.delete(e.pointerId));

  const names = ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Purple', 'Black', 'Rainbow'];
  const crayons = COLORS.map((c, i) => {
    const b = h(`<button class="crayon" aria-label="${names[i]}">${crayon(c === 'rainbow' ? RAINBOW : c)}</button>`);
    press(b, () => {
      chosen = i;
      show();
      sound.note(NOTES[i], 0.3);
    });
    tray.append(b);
    return b;
  });
  const show = () => crayons.forEach((b, i) => { b.classList.toggle('on', i === chosen); b.setAttribute('aria-pressed', i === chosen); });
  show();

  const fresh = h(`<button class="fresh" aria-label="New page">${newPage()}</button>`);
  press(fresh, () => {
    // The old page flies away and a clean one is underneath.
    const old = document.createElement('canvas');
    old.width = paper.width;
    old.height = paper.height;
    old.getContext('2d').drawImage(paper, 0, 0);
    old.className = 'paper leaving';
    Object.assign(old.style, { left: `${paper.offsetLeft}px`, top: `${paper.offsetTop}px`, width: `${paper.offsetWidth}px`, height: `${paper.offsetHeight}px` });
    stage.append(old);
    g.fillStyle = '#fff';
    g.fillRect(0, 0, paper.width, paper.height);
    sound.swish();
    old.animate([{ transform: 'none' }, { transform: 'translate(-110vw, -30vh) rotate(-25deg)' }], { duration: 650, easing: 'ease-in', fill: 'forwards' }).onfinish = () => old.remove();
  });
  tray.append(fresh);
}
