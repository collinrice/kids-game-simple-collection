import { guideStar, barFace, noteArt } from '../art.js';
import * as sound from '../sound.js';
import { h, rand, party } from '../util.js';

const BARS = [
  [60, '#ef4136'], [62, '#ff8a1f'], [64, '#ffd23f'], [65, '#8bcf4e'],
  [67, '#22a6a0'], [69, '#3f8cf0'], [71, '#b27be8'], [72, '#ff7bac'],
];
// Nursery tunes as bar numbers. The star sits on the next note; it never minds
// what else gets played in between.
const SONGS = [
  '00445543322110' + '44332214433221' + '00445543322110', // Twinkle Twinkle
  '2101222111244' + '2101222211210', // Mary Had a Little Lamb
  '210210' + '00001111' + '210', // Hot Cross Buns
];

export default function mount(stage, scope) {
  let song = 0;
  let step = 0;
  const wrap = h('<div class="xylo"><div class="rail r1"></div><div class="rail r2"></div></div>');
  const bars = BARS.map(([n, c], i) => {
    const el = h(`<div class="bar" style="background:${c};height:${100 - i * 5}%"><div class="face">${barFace()}</div></div>`);
    wrap.append(el);
    return { el, n, c };
  });
  const star = h(`<div class="star"><div class="hop">${guideStar()}</div></div>`);
  wrap.append(star);
  stage.append(wrap);

  const moveStar = () => {
    const { el } = bars[+SONGS[song][step]];
    star.style.transform = `translate(${el.offsetLeft + el.offsetWidth / 2}px, ${el.offsetTop + el.offsetHeight * 0.17}px)`;
    star.firstElementChild.animate(
      [{ transform: 'none' }, { transform: 'translateY(-45%) scale(1.15)' }, { transform: 'none' }],
      { duration: 300, easing: 'ease-out' },
    );
  };
  moveStar();
  new Promise((r) => requestAnimationFrame(r)).then(() => star.classList.add('ready'));
  scope.on(window, 'resize', moveStar);

  function hit(i) {
    const { el, n, c } = bars[i];
    sound.note(n);
    el.classList.add('sing');
    scope.cancel(bars[i].t);
    bars[i].t = scope.after(320, () => el.classList.remove('sing'));
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06, .97)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });

    const flying = h(`<div class="note" style="left:${el.offsetLeft + el.offsetWidth / 2}px">${noteArt(c)}</div>`);
    wrap.append(flying);
    flying.animate([
      { transform: 'translate(-50%, 0) scale(.5)', opacity: 1 },
      { transform: `translate(calc(-50% + ${rand(-70, 70)}px), -${rand(130, 230)}px) rotate(${rand(-30, 30)}deg) scale(1.1)`, opacity: 0 },
    ], { duration: 1100, easing: 'ease-out' }).onfinish = () => flying.remove();

    if (i !== +SONGS[song][step]) return;
    step++;
    if (step === SONGS[song].length) {
      step = 0;
      song = (song + 1) % SONGS.length;
      star.classList.add('away');
      scope.after(500, party);
      scope.after(3000, () => { star.classList.remove('away'); moveStar(); });
    } else moveStar();
  }

  // Slide a finger across the bars, with as many fingers as you like.
  const fingers = new Map();
  const barAt = (x) => {
    const i = bars.findIndex(({ el }) => { const r = el.getBoundingClientRect(); return x >= r.left - 5 && x <= r.right + 5; });
    return i < 0 ? null : i;
  };
  scope.on(stage, 'pointerdown', (e) => {
    const i = barAt(e.clientX);
    fingers.set(e.pointerId, i);
    if (i !== null) hit(i);
  });
  scope.on(stage, 'pointermove', (e) => {
    if (!fingers.has(e.pointerId)) return;
    const i = barAt(e.clientX);
    if (i === null || i === fingers.get(e.pointerId)) return;
    fingers.set(e.pointerId, i);
    hit(i);
  });
  for (const type of ['pointerup', 'pointercancel']) scope.on(window, type, (e) => fingers.delete(e.pointerId));
}
