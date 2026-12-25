import * as sound from './sound.js';
import { hand } from './art.js';

export const rand = (a, b) => a + Math.random() * (b - a);
export const pick = (list) => list[Math.floor(Math.random() * list.length)];
export const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Build one element from an HTML string. */
export const h = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

export const center = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
};

export const calm = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Everything a game starts (timers, frames, listeners) goes through a scope, so
 * leaving the game stops all of it at once.
 */
export function makeScope() {
  const ac = new AbortController();
  const timers = new Set();
  const enders = [];
  let raf = 0;
  return {
    get ended() { return ac.signal.aborted; },
    on(el, type, fn, opts = {}) { el.addEventListener(type, fn, { ...opts, signal: ac.signal }); },
    after(ms, fn) {
      const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
      return id;
    },
    cancel(id) { clearTimeout(id); timers.delete(id); },
    frame(fn) {
      let last = performance.now();
      const tick = (now) => {
        // Cap the step so nothing jumps after the app was in the background.
        fn(Math.min(0.05, Math.max(0, (now - last) / 1000)), now / 1000);
        last = now;
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    },
    onEnd(fn) { enders.push(fn); },
    end() {
      ac.abort();
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      enders.forEach((fn) => fn());
    },
  };
}

/**
 * A forgiving button. The system "click" is dropped when a small finger lingers
 * or slides a little, so this fires whenever the finger lifts on or near it.
 */
export function press(el, fn, signal) {
  let id = null;
  const release = () => { id = null; el.classList.remove('down'); };
  el.addEventListener('pointerdown', (e) => {
    if (id !== null) return;
    id = e.pointerId;
    el.setPointerCapture(id);
    el.classList.add('down');
  }, { signal });
  el.addEventListener('pointerup', (e) => {
    if (e.pointerId !== id) return;
    release();
    const r = el.getBoundingClientRect();
    const slop = 30;
    if (e.clientX > r.left - slop && e.clientX < r.right + slop
      && e.clientY > r.top - slop && e.clientY < r.bottom + slop) fn(e);
  }, { signal });
  el.addEventListener('pointercancel', (e) => { if (e.pointerId === id) release(); }, { signal });
  // Keyboard and assistive tech arrive as a click with no pointer behind it.
  el.addEventListener('click', (e) => { if (e.detail === 0) fn(e); }, { signal });
}

/** Little burst of something at a point on the screen. */
export function burst(x, y, { n = 10, colors = ['#fff'], size = 14, reach = 90, ms = 550 } = {}) {
  const fx = document.getElementById('fx');
  const count = calm.matches ? Math.ceil(n / 3) : n;
  for (let i = 0; i < count; i++) {
    const s = rand(size * 0.5, size);
    const a = (i / count) * Math.PI * 2 + rand(-0.2, 0.2);
    const r = rand(reach * 0.6, reach);
    const p = h(`<i class="bit" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${pick(colors)}"></i>`);
    fx.append(p);
    p.animate([
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r}px)) scale(.2)`, opacity: 0 },
    ], { duration: ms * rand(0.8, 1.2), easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => p.remove();
  }
}

const CONFETTI = ['#ef4136', '#ff8a1f', '#ffd23f', '#3fae5a', '#2f80ed', '#8e4ec6', '#ff7bac'];

/** Big finish: confetti and a fanfare. */
export function party() {
  sound.tada();
  const fx = document.getElementById('fx');
  const n = calm.matches ? 12 : 60;
  for (let i = 0; i < n; i++) {
    const s = rand(14, 28);
    const p = h(`<i class="bit" style="left:${rand(0, 100)}%;top:-40px;width:${s}px;height:${s * pick([1, 1, 0.55])}px;background:${pick(CONFETTI)};border-radius:${pick(['50%', '4px'])}"></i>`);
    fx.append(p);
    const spin = calm.matches ? 0 : rand(-900, 900);
    p.animate([
      { transform: 'translate(0,0) rotate(0)' },
      { transform: `translate(${rand(-120, 120)}px, ${innerHeight + 90}px) rotate(${spin}deg)` },
    ], { duration: rand(1500, 2900), delay: rand(0, 450), easing: 'cubic-bezier(.3,.2,.7,1)', fill: 'backwards' }).onfinish = () => p.remove();
  }
}

export const clearFx = () => document.getElementById('fx').replaceChildren();

/** Shows a hand doing the move (tap, or drag from one thing to another). */
export function showHand(from, to) {
  const fx = document.getElementById('fx');
  fx.querySelector('.hand')?.remove();
  const el = h(`<div class="hand">${hand()}</div>`);
  fx.append(el);
  const a = center(from);
  const at = (p, s = 1) => `translate(${p.x}px,${p.y}px) scale(${s})`;
  const frames = to
    ? [
      { transform: at(a, 1.25), opacity: 0 },
      { transform: at(a, 1.25), opacity: 1, offset: 0.12 },
      { transform: at(a, 1), opacity: 1, offset: 0.25 },
      { transform: at(center(to), 1), opacity: 1, offset: 0.75 },
      { transform: at(center(to), 1.25), opacity: 1, offset: 0.88 },
      { transform: at(center(to), 1.25), opacity: 0 },
    ]
    : [
      { transform: at(a, 1.3), opacity: 0 },
      { transform: at(a, 1.3), opacity: 1, offset: 0.2 },
      { transform: at(a, 0.95), opacity: 1, offset: 0.4 },
      { transform: at(a, 1.3), opacity: 1, offset: 0.6 },
      { transform: at(a, 0.95), opacity: 1, offset: 0.8 },
      { transform: at(a, 1.3), opacity: 0 },
    ];
  el.animate(frames, { duration: to ? 2300 : 1700, easing: 'ease-in-out' }).onfinish = () => el.remove();
}

/** Calls `fn` when nobody has touched the game for a while, then again, unhurriedly. */
export function whenIdle(scope, stage, fn, first = 4000, again = 9000) {
  let id;
  const arm = (ms) => { scope.cancel(id); id = scope.after(ms, () => { fn(); arm(again); }); };
  scope.on(stage, 'pointerdown', () => {
    document.querySelector('#fx .hand')?.remove();
    arm(again);
  }, { capture: true });
  arm(first);
}

/** Moves `el` (which may already be offset by a drag) on top of `target`. */
export function flyTo(el, target, { scale = 1, ms = 260 } = {}) {
  const from = getComputedStyle(el).transform;
  const m = new DOMMatrix(from === 'none' ? '' : from);
  const a = center(el);
  const b = center(target);
  const to = `translate(${m.e + b.x - a.x}px, ${m.f + b.y - a.y}px) scale(${scale})`;
  const start = `translate(${m.e}px, ${m.f}px) scale(${m.a})`;
  el.style.transform = to;
  return el.animate([{ transform: start }, { transform: to }], { duration: ms, easing: 'cubic-bezier(.3,.9,.4,1)' }).finished;
}

/**
 * Drag a piece onto the thing it belongs to.
 *  - Near enough counts, and the right target pulls the piece in, so lifting
 *    the finger at exactly the right moment doesn't matter.
 *  - Kids who can't drag yet can tap the piece, then tap the target.
 *  - Wrong drops just float home.
 */
export function makeDrag(scope, { targets, fits, onFit, onLift, onLetGo, onMiss }) {
  let picked = null;
  const unpick = () => { picked?.classList.remove('picked'); picked = null; };

  const nearest = (piece, reach, ok = () => true) => {
    const p = center(piece);
    let best = null;
    let bestD = Infinity;
    for (const t of targets()) {
      const c = center(t);
      const d = Math.hypot(c.x - p.x, c.y - p.y);
      if (d < reach * Math.max(c.w, c.h) && d < bestD && ok(t)) { best = t; bestD = d; }
    }
    return best;
  };

  const goHome = (piece) => {
    const from = getComputedStyle(piece).transform;
    piece.style.transform = '';
    piece.animate([{ transform: from }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.3,1.3,.5,1)' });
  };

  const settle = (piece, target) => {
    unpick();
    piece.classList.remove('held');
    piece.dataset.done = '1';
    onLetGo?.(piece);
    onFit(piece, target);
  };

  const miss = (piece, target) => { sound.nope(); onMiss?.(piece, target); };

  return {
    add(piece) {
      let id = null;
      let sx = 0;
      let sy = 0;
      let far = false;
      scope.on(piece, 'pointerdown', (e) => {
        if (id !== null || piece.dataset.done) return;
        id = e.pointerId;
        piece.setPointerCapture(id);
        sx = e.clientX;
        sy = e.clientY;
        far = false;
        if (picked !== piece) unpick();
        piece.getAnimations().forEach((a) => a.cancel());
        piece.classList.add('held');
        piece.style.transform = 'scale(1.12)';
        sound.lift();
        onLift?.(piece);
      });
      scope.on(piece, 'pointermove', (e) => {
        if (e.pointerId !== id) return;
        const dx = e.clientX - sx;
        const dy = e.clientY - sy;
        if (Math.hypot(dx, dy) > 14) far = true;
        piece.style.transform = `translate(${dx}px, ${dy}px) scale(1.12)`;
        const t = far && nearest(piece, 0.34, (x) => fits(piece, x));
        if (t) { id = null; settle(piece, t); }
      });
      scope.on(piece, 'pointerup', (e) => {
        if (e.pointerId !== id) return;
        id = null;
        const right = far && nearest(piece, 0.75, (x) => fits(piece, x));
        if (right) { settle(piece, right); return; }
        piece.classList.remove('held');
        onLetGo?.(piece);
        if (far) {
          const wrong = nearest(piece, 0.6);
          if (wrong) miss(piece, wrong);
          unpick();
        } else {
          picked = piece;
          piece.classList.add('picked');
        }
        goHome(piece);
      });
      scope.on(piece, 'pointercancel', (e) => {
        if (e.pointerId !== id) return;
        id = null;
        piece.classList.remove('held');
        onLetGo?.(piece);
        goHome(piece);
      });
    },
    addTarget(target) {
      scope.on(target, 'pointerdown', () => {
        if (!picked) return false;
        const piece = picked;
        if (fits(piece, target)) settle(piece, target);
        else miss(piece, target);
        return true;
      });
    },
  };
}
