import { shapeNames, SHAPES, block, hole } from '../art.js';
import * as sound from '../sound.js';
import { h, shuffle, makeDrag, flyTo, whenIdle, showHand, party, burst, center } from '../util.js';

const EASY = ['circle', 'square', 'triangle', 'star', 'heart'];

// Put each smiling shape into its hole. Starts with two, grows to four.
export default function mount(stage, scope) {
  let round = 0;
  let last = [];
  let pieces = [];
  let holes = [];

  function deal() {
    const n = Math.min(4, 2 + Math.floor(round / 2));
    const from = round < 2 ? EASY : shapeNames;
    let set;
    do set = shuffle(from).slice(0, n); while (n < 4 && set.some((k) => last.includes(k)) && last.length + n <= from.length);
    last = set;
    const board = h('<div class="board"></div>');
    const pile = h('<div class="pile"></div>');
    stage.style.setProperty('--n', n);
    stage.replaceChildren(board, pile);

    const drag = makeDrag(scope, {
      targets: () => holes.filter((x) => !x.dataset.full),
      fits: (p, t) => p.dataset.k === t.dataset.k && !t.dataset.full,
      onFit,
    });
    holes = set.map((k) => {
      const el = h(`<div class="hole" data-k="${k}">${hole(k)}</div>`);
      board.append(el);
      drag.addTarget(el);
      return el;
    });
    let order;
    do order = shuffle(set); while (order.every((k, i) => k === set[i]));
    pieces = order.map((k, i) => {
      const slot = h('<div class="slot"></div>');
      const el = h(`<div class="piece" data-k="${k}" style="--i:${i}"><div class="bobble">${block(k)}</div></div>`);
      slot.append(el);
      pile.append(slot);
      drag.add(el);
      return el;
    });
  }

  async function onFit(piece, target) {
    target.dataset.full = '1';
    const filled = holes.filter((x) => x.dataset.full).length;
    await flyTo(piece, target, { ms: 180 });
    if (scope.ended) return;
    piece.style.transform = '';
    piece.classList.add('in');
    target.append(piece);
    sound.tune([60 + filled * 4, 67 + filled * 4], 0.09);
    const c = center(target);
    burst(c.x, c.y, { colors: [SHAPES[piece.dataset.k].c, '#fff'], reach: c.w * 0.85, size: 20 });
    if (filled < holes.length) return;
    scope.after(450, () => { party(); pieces.forEach((p) => p.classList.add('yay')); });
    scope.after(3000, () => { round++; deal(); });
  }

  deal();
  whenIdle(scope, stage, () => {
    const p = pieces.find((x) => !x.dataset.done);
    if (p) showHand(p, holes.find((t) => t.dataset.k === p.dataset.k));
  });
}
