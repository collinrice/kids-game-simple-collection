import { animalNames, animal, animalTint, animalTune, cardBack } from '../art.js';
import * as sound from '../sound.js';
import { h, shuffle, whenIdle, showHand, party, burst, center } from '../util.js';

const PAIRS = [2, 3, 4, 6]; // then it alternates between the last two

export default function mount(stage, scope) {
  let round = 0;
  let cards = [];
  let up = [];
  let ready = false;
  let hideLater;

  const layout = () => {
    const table = stage.querySelector('.cards');
    if (!table) return;
    // Pick the number of columns that makes the cards biggest.
    const n = cards.length;
    const w = table.clientWidth;
    const hh = table.clientHeight;
    let best = { s: 0, cols: 2 };
    for (let cols = 2; cols <= n / 2; cols++) {
      if (n % cols) continue;
      const s = Math.min(w / cols, hh / (n / cols) / 1.15);
      if (s > best.s) best = { s, cols };
    }
    const s = Math.min(best.s, 300);
    table.style.setProperty('--cols', best.cols);
    table.style.setProperty('--card', `${Math.floor(s - 22)}px`);
  };

  function deal() {
    const pairs = round < PAIRS.length ? PAIRS[round] : PAIRS[2 + (round % 2)];
    const set = shuffle(animalNames).slice(0, pairs);
    const table = h('<div class="cards"></div>');
    stage.replaceChildren(table);
    up = [];
    ready = false;
    cards = shuffle([...set, ...set]).map((name, i) => {
      const el = h(`<div class="card up" data-k="${name}" style="--i:${i}"><div class="turn"><div class="front" style="background:${animalTint(name)}">${animal(name)}</div><div class="back">${cardBack()}</div></div></div>`);
      table.append(el);
      scope.on(el, 'pointerdown', () => turn(el));
      return el;
    });
    layout();
    // Everyone gets a good look first.
    scope.after(1300 + pairs * 350, () => {
      cards.forEach((c) => c.classList.remove('up'));
      sound.flip();
      ready = true;
    });
  }

  const hide = () => {
    scope.cancel(hideLater);
    up.forEach((c) => c.classList.remove('up'));
    up = [];
  };

  function turn(card) {
    if (!ready || card.classList.contains('up')) return;
    if (up.length === 2) hide(); // no waiting around for the last two
    card.classList.add('up');
    up.push(card);
    sound.flip();
    if (up.length < 2) return;
    const [a, b] = up;
    if (a.dataset.k !== b.dataset.k) {
      hideLater = scope.after(1300, hide);
      return;
    }
    up = [];
    a.dataset.done = b.dataset.done = '1';
    const all = cards.every((c) => c.dataset.done);
    scope.after(330, () => {
      const t = animalTune(a.dataset.k);
      sound.tune([...t, t[0] + 12]);
      for (const c of [a, b]) {
        c.classList.add('found');
        const p = center(c);
        burst(p.x, p.y, { colors: ['#ffd23f', '#fff'], reach: p.w * 0.95, size: 20 });
      }
    });
    if (!all) return;
    ready = false;
    scope.after(1200, () => { party(); cards.forEach((c) => c.classList.add('yay')); });
    scope.after(3900, () => { round++; deal(); });
  }

  scope.on(window, 'resize', layout);
  deal();
  whenIdle(scope, stage, () => {
    const c = ready && cards.find((x) => !x.classList.contains('up'));
    if (c) showHand(c);
  }, 6000);
}
