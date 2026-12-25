import { sea, seaCount, whale } from '../art.js';
import * as sound from '../sound.js';
import { h, rand, burst } from '../util.js';

// Bubbles float up with sea creatures inside. Touch or swipe to set them free.
export default function mount(stage, scope) {
  const bubbles = new Set();
  let popped = 0;
  let bag = [];
  let next = 0;

  stage.append(h('<div class="sand"></div>'));
  for (const [x, s, d] of [[6, 1, 0], [15, 0.7, 1], [84, 0.8, 0.5], [93, 1.1, 1.5]]) {
    stage.append(h(`<div class="weed" style="left:${x}%;--s:${s};animation-delay:-${d}s"></div>`));
  }

  const creature = () => {
    if (!bag.length) bag = [...Array(seaCount).keys()].sort(() => Math.random() - 0.5);
    return bag.pop();
  };

  function add(y) {
    const base = Math.min(innerWidth, innerHeight);
    const r = base * rand(0.1, 0.145);
    const el = h(`<div class="bubble" style="width:${r * 2}px;height:${r * 2}px"><div class="in">${sea(creature())}</div></div>`);
    // Of a few spots, take the one with the most room around it.
    let x = 0;
    let room = -1;
    for (let i = 0; i < 6; i++) {
      const tryX = rand(r + 10, innerWidth - r - 10);
      let gap = Infinity;
      for (const b of bubbles) gap = Math.min(gap, Math.hypot(b.x - tryX, b.y - y) - b.r - r);
      if (gap > room || i === 0) { room = gap; x = tryX; }
    }
    const b = { el, r, x, x0: x, y, v: base * rand(0.075, 0.13), sway: rand(10, 28), p: rand(0, 6), sp: rand(0.7, 1.3) };
    stage.append(el);
    bubbles.add(b);
  }
  for (let i = 0; i < 6; i++) add(innerHeight * (0.25 + i * 0.16));

  function burstOne(b) {
    bubbles.delete(b);
    popped++;
    sound.pop();
    burst(b.x, b.y, { n: 12, colors: ['#fff', '#c9f6ff', '#8fe6f2'], reach: b.r * 1.7, size: b.r * 0.24 });
    b.el.classList.add('free');
    const left = b.x > innerWidth / 2 || Math.random() < 0.3;
    const away = left ? -b.x - b.r * 3 : innerWidth - b.x + b.r * 3;
    const face = left ? 1 : -1;
    const pos = (x, y, s, rot) => ({ transform: `translate(${b.x - b.r + x}px, ${b.y - b.r + y}px) scale(${s * face}, ${s}) rotate(${rot}deg)` });
    b.el.animate(
      [pos(0, 0, 1, 0), { ...pos(0, -b.r * 0.4, 1.35, -14), offset: 0.16 }, { ...pos(0, 0, 1.2, 8), offset: 0.3 }, pos(away, rand(-160, 80), 1.1, 0)],
      { duration: 1900, easing: 'ease-in-out', fill: 'forwards' },
    ).onfinish = () => b.el.remove();
    if (popped % 10 === 0) scope.after(400, whaleGoesBy);
  }

  function whaleGoesBy() {
    sound.whale();
    const el = h(`<div class="whale">${whale()}</div>`);
    stage.append(el);
    const w = el.offsetWidth;
    el.animate(
      [{ transform: `translate(${innerWidth + 20}px, 0) rotate(2deg)` }, { transform: `translate(${(innerWidth - w) / 2}px, -30px) rotate(-3deg)` }, { transform: `translate(${-w - 20}px, 10px) rotate(2deg)` }],
      { duration: 6500, fill: 'both' },
    ).onfinish = () => el.remove();
  }

  const touch = (e, down) => {
    if (!down && !e.buttons) return; // a mouse or Apple Pencil just hovering
    for (const b of bubbles) {
      if (Math.hypot(b.x - e.clientX, b.y - e.clientY) < b.r * 1.15) { burstOne(b); return; }
    }
    if (down) {
      sound.bloop();
      burst(e.clientX, e.clientY, { n: 5, colors: ['#c9f6ff'], size: 16, reach: 46 });
    }
  };
  scope.on(stage, 'pointerdown', (e) => touch(e, true));
  scope.on(stage, 'pointermove', (e) => touch(e, false));

  scope.frame((dt, t) => {
    for (const b of bubbles) {
      b.y -= b.v * dt;
      b.x = b.x0 + Math.sin(t * b.sp + b.p) * b.sway;
      if (b.y < -b.r * 1.2) { bubbles.delete(b); b.el.remove(); continue; }
      b.el.style.transform = `translate(${b.x - b.r}px, ${b.y - b.r}px)`;
    }
    next -= dt;
    if (bubbles.size < 8 && next <= 0) { add(innerHeight + 130); next = bubbles.size < 4 ? 0.25 : 0.8; }
  });
}
