import { FOODS, food, monster } from '../art.js';
import * as sound from '../sound.js';
import { h, shuffle, pick, makeDrag, flyTo, whenIdle, showHand, party, burst, center } from '../util.js';

// Each monster only eats food of its own colour (it's drawn on its tummy too).
export default function mount(stage, scope) {
  let round = 0;
  let foods = [];
  let monsters = [];

  function deal() {
    const n = round === 0 ? 2 : 3;
    const kinds = shuffle(Object.keys(FOODS)).slice(0, n);
    const looks = shuffle([0, 1, 2]);
    // Everyone gets at least one, then a few extras.
    const menu = [...kinds];
    while (menu.length < Math.min(5, 3 + round)) {
      menu.push(pick(kinds.filter((k) => menu.filter((x) => x === k).length < 2)));
    }
    const row = h('<div class="monsters"></div>');
    const plate = h('<div class="plate"></div>');
    stage.style.setProperty('--n', n);
    stage.replaceChildren(h('<div class="table"></div>'), row, plate);

    const drag = makeDrag(scope, {
      targets: () => monsters.map((m) => m.querySelector('.mouth')),
      fits: (f, t) => f.dataset.k === t.closest('.monster').dataset.k,
      onLift: () => monsters.forEach((m) => m.classList.add('open')),
      onLetGo: () => monsters.forEach((m) => m.classList.remove('open')),
      onMiss: (f, t) => t.closest('.monster').animate(
        [0, -5, 5, -5, 5, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 480 },
      ),
      onFit,
    });
    monsters = kinds.map((k, i) => {
      const el = h(`<div class="monster" data-k="${k}" style="--i:${i}"><div class="sway">${monster(k, looks[i])}</div><div class="mouth"></div></div>`);
      row.append(el);
      drag.addTarget(el.querySelector('.mouth'));
      scope.on(el, 'pointerdown', () => el.animate(
        [{ transform: 'none' }, { transform: 'scale(1.06,.93)' }, { transform: 'none' }], { duration: 260 },
      ));
      return el;
    });
    foods = shuffle(menu).map((k, i) => {
      const slot = h('<div class="slot"></div>');
      const el = h(`<div class="piece" data-k="${k}" style="--i:${i}"><div class="bobble">${food(k)}</div></div>`);
      slot.append(el);
      plate.append(slot);
      drag.add(el);
      return el;
    });
  }

  async function onFit(piece, mouth) {
    const m = mouth.closest('.monster');
    m.classList.add('open');
    const all = foods.every((f) => f.dataset.done);
    await flyTo(piece, mouth, { scale: 0.3, ms: 260 });
    if (scope.ended) return;
    piece.style.visibility = 'hidden';
    m.classList.remove('open');
    m.classList.add('chomp');
    sound.chomp();
    const c = center(mouth);
    burst(c.x, c.y, { colors: [FOODS[piece.dataset.k].c, '#fff'], n: 8, reach: c.w * 0.9, size: 16 });
    scope.after(620, () => m.classList.remove('chomp'));
    if (!all) return;
    scope.after(800, () => { sound.burp(); pick(monsters).classList.add('open'); });
    scope.after(1400, () => { party(); monsters.forEach((x) => x.classList.add('yay')); });
    scope.after(4000, () => { round++; deal(); });
  }

  deal();
  whenIdle(scope, stage, () => {
    const f = foods.find((x) => !x.dataset.done);
    if (f) showHand(f, monsters.find((m) => m.dataset.k === f.dataset.k).querySelector('.mouth'));
  });
}
