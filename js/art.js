// Every picture in the app, as SVG strings.
export const INK = '#2a2140';

const svg = (box, body, cls = '') => `<svg viewBox="${box}" class="${cls}" aria-hidden="true">${body}</svg>`;
const eye = (x, y, r = 5) => `<g class="eye"><circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/></g>`;
const eyes = (x1, x2, y, r) => eye(x1, y, r) + eye(x2, y, r);
const line = (d, w = 3.5, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const oval = (x, y, rx, ry, c, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${more}/>`;
const shape = (d, c, more = '') => `<path d="${d}" fill="${c}" ${more}/>`;
const cheeks = (x1, x2, y, c = '#ff7d8f') => `<g opacity=".55">${oval(x1, y, 6, 4, c)}${oval(x2, y, 6, 4, c)}</g>`;

/* ---------- animals (memory) ---------- */

const ANIMALS = {
  bear: {
    tint: '#ffe2b8', tune: [55, 59],
    body: dot(22, 27, 14, '#a5663a') + dot(78, 27, 14, '#a5663a') + dot(22, 27, 7, '#e3a873') + dot(78, 27, 7, '#e3a873')
      + dot(50, 54, 38, '#a5663a') + oval(50, 67, 18, 14, '#f0cb9c') + eyes(34, 66, 48) + oval(50, 60, 6.5, 4.8, INK)
      + line('M50 64v4M42 69q4 5 8 0q4 5 8 0', 3),
  },
  cat: {
    tint: '#cdeccf', tune: [76, 74],
    body: shape('M14 50 16 12Q18 8 22 11L46 28zM86 50 84 12Q82 8 78 11L54 28z', '#f7982f') + shape('M21 36 23 20 35 29zM79 36 77 20 65 29z', '#ffc9b0')
      + oval(50, 57, 39, 34, '#f7982f') + line('M50 26v11M39 28l2 8M61 28l-2 8', 4.5, '#cf6d12')
      + eyes(33, 67, 53) + shape('M45 62h10l-5 6z', '#e8527a') + line('M50 67v3M42 71q4 5 8 0q4 5 8 0', 3)
      + line('M22 64 6 61M22 70 7 73M78 64l16-3M78 70l15 3', 2.5),
  },
  frog: {
    tint: '#ffd9e6', tune: [50, 50, 57],
    body: dot(27, 28, 16, '#45b04a') + dot(73, 28, 16, '#45b04a') + oval(50, 60, 43, 32, '#45b04a')
      + dot(27, 27, 10.5, '#fff') + dot(73, 27, 10.5, '#fff') + eyes(28, 72, 28, 5.5)
      + line('M24 62q26 24 52 0', 4) + dot(45, 48, 1.8, INK) + dot(55, 48, 1.8, INK) + cheeks(18, 82, 60),
  },
  pig: {
    tint: '#cfeaf7', tune: [62, 57, 62],
    body: shape('M14 16Q34 14 40 28L20 44Q10 30 14 16zM86 16Q66 14 60 28L80 44Q90 30 86 16z', '#ee7ba0') + dot(50, 55, 38, '#ffa6bf')
      + eyes(33, 67, 47) + oval(50, 63, 17, 12, '#ee7ba0') + oval(44, 63, 3, 5, '#a63a62') + oval(56, 63, 3, 5, '#a63a62') + line('M43 81q7 5 14 0', 3),
  },
  chick: {
    tint: '#c9e4ff', tune: [84, 88, 84],
    body: line('M50 20V8M50 18Q42 14 41 7M50 18Q58 14 59 7', 5, '#f2a900') + dot(50, 56, 38, '#ffd23f')
      + eyes(32, 68, 50, 5.5) + shape('M37 60Q50 50 63 60Q50 78 37 60z', '#ff8a1f') + line('M38 60h24', 2.5, '#c65a00') + cheeks(22, 78, 63, '#ff8a4a'),
  },
  bunny: {
    tint: '#fff0b3', tune: [72, 76, 79],
    body: oval(34, 27, 11, 25, '#b9a3e3', 'transform="rotate(-8 34 27)"') + oval(66, 27, 11, 25, '#b9a3e3', 'transform="rotate(8 66 27)"')
      + oval(34, 29, 5, 17, '#ffc4d6', 'transform="rotate(-8 34 29)"') + oval(66, 29, 5, 17, '#ffc4d6', 'transform="rotate(8 66 29)"')
      + oval(50, 64, 34, 31, '#b9a3e3') + eyes(36, 64, 58) + oval(50, 67, 4.5, 3.4, '#e8527a')
      + `<rect x="45" y="75" width="10" height="9" rx="2" fill="#fff"/>` + line('M41 74q4.500 4 9 0q4.500 4 9 0M50 71v3', 3) + cheeks(27, 73, 69),
  },
  panda: {
    tint: '#b8e6c1', tune: [59, 64],
    body: dot(20, 26, 14, INK) + dot(80, 26, 14, INK) + dot(50, 55, 38, '#fff')
      + oval(33, 51, 10, 12.5, INK, 'transform="rotate(25 33 51)"') + oval(67, 51, 10, 12.5, INK, 'transform="rotate(-25 67 51)"')
      + dot(35, 50, 4.5, '#fff') + dot(65, 50, 4.5, '#fff') + dot(35.500, 50.500, 2.6, INK) + dot(64.500, 50.500, 2.6, INK)
      + oval(50, 65, 6, 4.400, INK) + line('M50 69v3M43 73q3.500 4 7 0q3.500 4 7 0', 3) + cheeks(23, 77, 70),
  },
  fox: {
    tint: '#d9d4ff', tune: [69, 65, 69],
    body: shape('M12 48 13 10Q14 6 18 9L46 28zM88 48 87 10Q86 6 82 9L54 28z', '#e8502a') + shape('M19 34 20 19 33 28zM81 34 80 19 67 28z', INK)
      + shape('M10 42Q26 22 50 22T90 42Q88 74 50 92Q12 74 10 42z', '#e8502a')
      + shape('M10 44Q32 46 46 74L50 92Q14 76 10 44zM90 44Q68 46 54 74L50 92Q86 76 90 44z', '#fff')
      + eyes(34, 66, 50) + oval(50, 80, 7, 5.500, INK),
  },
  lion: {
    tint: '#d3f0ea', tune: [48, 55, 48],
    body: Array.from({ length: 12 }, (_, i) => dot(50 + 34 * Math.cos(i * Math.PI / 6), 52 + 34 * Math.sin(i * Math.PI / 6), 12.500, '#d9661c')).join('')
      + dot(50, 52, 30, '#ffc23d') + oval(50, 63, 13, 10, '#ffe7ac') + eyes(38, 62, 47) + shape('M43 56h14l-7 7z', '#8a3b12') + line('M50 62v3M43 66q3.500 4 7 0q3.500 4 7 0', 3),
  },
  elephant: {
    tint: '#ffd3c2', tune: [53, 60, 65],
    body: oval(19, 46, 18, 26, '#7d9fc4') + oval(81, 46, 18, 26, '#7d9fc4') + oval(20, 47, 10, 17, '#f3b3c4') + oval(80, 47, 10, 17, '#f3b3c4')
      + oval(50, 44, 30, 32, '#94b5d8') + `<path d="M50 52V74Q50 88 64 85" fill="none" stroke="#7d9fc4" stroke-width="15" stroke-linecap="round"/>`
      + line('M44 64h12M44 72h12', 2.500, '#5f82a8') + eyes(37, 63, 44) + cheeks(33, 67, 55),
  },
};
export const animalNames = Object.keys(ANIMALS);
export const animalTint = (n) => ANIMALS[n].tint;
export const animalTune = (n) => ANIMALS[n].tune;
export const animal = (n) => svg('0 0 100 100', ANIMALS[n].body);

/* ---------- sea creatures (bubbles) — all face left ---------- */

const fish = (c, d, l) => shape('M68 50 92 28Q97 50 92 72z', d) + shape('M44 26Q58 8 70 28z', d) + oval(44, 50, 34, 25, c)
  + shape('M38 27Q54 50 38 73Q46 75 54 73Q70 50 54 27Q46 25 38 27z', l) + eye(26, 44, 5.500) + line('M16 58q6 5 11 1', 3) + shape('M50 52Q64 48 66 60Q56 66 50 52z', d);
const SEA = [
  fish('#ff8a1f', '#e05f00', '#fff'),
  fish('#ffd23f', '#f0a400', '#ff8fb1'),
  fish('#ff6f91', '#d43e66', '#ffd3df'),
  // octopus
  `<g fill="none" stroke="#a663d6" stroke-width="10" stroke-linecap="round"><path d="M28 62Q26 84 12 80M42 66Q42 88 32 92M58 66Q58 88 68 92M72 62Q74 84 88 80"/></g>`
    + shape('M18 44Q18 10 50 10T82 44Q82 70 50 70T18 44z', '#a663d6') + eyes(37, 63, 42, 6) + line('M43 55q7 6 14 0') + cheeks(27, 73, 53),
  // crab
  line('M26 66 10 76M28 74 16 88M74 66l16 10M72 74l12 14M28 50 16 36M72 50l12-14', 6, '#d3301f') + shape('M14 27 7 14A13 13 0 1 0 21 14zM86 27 79 14A13 13 0 1 0 93 14z', '#ef4b36') + line('M40 44V32M60 44V32', 5, '#d3301f') + oval(50, 62, 32, 22, '#ef4b36')
    + dot(40, 30, 8, '#fff') + dot(60, 30, 8, '#fff') + eyes(39, 59, 31, 4.500) + line('M40 64q10 9 20 0') + cheeks(30, 70, 62, '#ffc2b8'),
  // turtle
  oval(24, 74, 12, 7, '#7cc04f') + oval(74, 74, 12, 7, '#7cc04f') + shape('M84 62 97 66 86 72z', '#7cc04f') + dot(17, 50, 15, '#8fd45f')
    + shape('M24 66Q26 26 58 26T90 66Q58 76 24 66z', '#2f8f5b') + shape('M50 36 64 36 71 48 63 60 49 60 42 48z', '#7cd29a') + eye(13, 46, 4.500) + line('M7 57q5 4 10 0', 3),
  // starfish
  `<path d="M50 12 61 38 89 40 67 58 75 86 50 70 25 86 33 58 11 40 39 38z" fill="#ff9d5c" stroke="#ff9d5c" stroke-width="12" stroke-linejoin="round"/>`
    + eyes(41, 59, 48) + line('M43 58q7 6 14 0') + cheeks(33, 67, 57) + dot(50, 20, 3, '#ffd9b8') + dot(22, 44, 3, '#ffd9b8') + dot(78, 44, 3, '#ffd9b8'),
];
export const seaCount = SEA.length;
export const sea = (i) => svg('0 0 100 100', SEA[i]);
export const whale = () => svg('0 0 300 200',
  `<g class="spout">${line('M100 52V22M100 26Q84 6 72 24M100 26Q116 6 128 24', 9, '#d8f6ff')}</g>`
  + shape('M228 108Q250 92 246 62Q262 62 268 78Q280 66 292 74Q286 112 250 130z', '#2f62b5')
  + shape('M14 118Q14 58 100 58Q170 58 220 104Q240 116 256 108Q250 178 130 178Q14 178 14 118z', '#3f7fdb')
  + shape('M15 128Q60 146 128 140Q160 138 176 160Q152 178 118 178Q22 178 15 128z', '#dcefff')
  + eye(70, 108, 9) + line('M20 130Q50 142 84 134', 5) + cheeks(94, 94, 126) + shape('M136 140Q168 150 160 184Q132 180 136 140z', '#2f62b5'));

/* ---------- food and monsters (feed) ---------- */

export const FOODS = {
  red: { c: '#e8382d', d: '#b3211b', food: shape('M50 30Q30 18 17 34Q8 56 28 82Q38 95 50 88Q62 95 72 82Q92 56 83 34Q70 18 50 30z', '#e8382d') + line('M50 30Q50 16 57 9', 5, '#6b3f1d') + shape('M56 20Q68 6 82 14Q72 28 56 20z', '#4cae4f') + oval(29, 44, 5, 9, '#ff9c92', 'transform="rotate(20 29 44)"') },
  orange: { c: '#ff8a1f', d: '#cf6200', food: line('M50 32Q44 18 32 12M50 32V8M50 32Q56 18 68 12', 8, '#3f9e4a') + shape('M50 96Q33 74 28 44Q30 28 50 28T72 44Q67 74 50 96z', '#ff8a1f') + line('M32 48h12M68 58H57M38 68h9', 3.500, '#cf6200') },
  yellow: { c: '#ffd02e', d: '#d99a00', food: shape('M20 20Q16 62 46 82Q68 96 88 84Q93 78 88 73Q62 72 48 54Q36 38 35 17Q27 10 20 20z', '#ffd02e') + line('M28 26Q30 58 54 74Q66 81 80 80', 3.500, '#e0a100') + shape('M20 20 21 9 32 7 35 18z', '#7a5a1e') + dot(88, 79, 4.500, '#7a5a1e') },
  green: { c: '#62b846', d: '#3b8527', food: line('M50 18Q50 10 56 5', 5, '#6b3f1d') + shape('M50 14Q64 14 66 36Q68 50 80 60Q90 94 50 95Q10 94 20 60Q32 50 34 36Q36 14 50 14z', '#8bcf4e') + shape('M54 12Q64 0 76 6Q70 18 54 12z', '#3f9e4a') + oval(31, 70, 5, 9, '#d3f29c', 'transform="rotate(20 31 70)"') },
  blue: { c: '#3b78e0', d: '#214fa6', food: dot(50, 54, 38, '#3b62c9') + `<path d="M50 24 55 33 66 32 60 41 66 50 55 49 50 58 45 49 34 50 40 41 34 32 45 33z" fill="#1f3a86" stroke="#1f3a86" stroke-width="3" stroke-linejoin="round"/>` + oval(26, 64, 5, 9, '#9db8f5', 'transform="rotate(-20 26 64)"') },
  purple: { c: '#9a55cc', d: '#6b2f9b', food: line('M50 28V8', 5, '#6b3f1d') + shape('M50 16Q66 0 82 10Q74 28 50 16z', '#4cae4f') + [[26, 34], [50, 32], [74, 34], [38, 54], [62, 54], [50, 74]].map(([x, y]) => dot(x, y, 14, '#8a3fc0') + dot(x - 4, y - 5, 3.500, '#cf9bef')).join('') },
};
export const food = (k) => svg('0 0 100 100', FOODS[k].food);

const BODIES = [
  // horns, round
  (c, d) => shape('M46 60 34 14Q58 22 76 44zM154 60 166 14Q142 22 124 44z', '#fff3d6') + shape('M18 128Q18 34 100 34T182 128Q182 214 100 214T18 128z', c),
  // antennae, tall
  (c, d) => line('M74 46Q70 22 52 16M126 46Q130 22 148 16', 7, d) + dot(50, 15, 11, d) + dot(150, 15, 11, d) + `<rect x="26" y="36" width="148" height="178" rx="62" fill="${c}"/>`,
  // big ears, pear
  (c, d) => dot(40, 48, 27, c) + dot(160, 48, 27, c) + dot(40, 48, 14, d) + dot(160, 48, 14, d) + shape('M100 28Q158 28 160 88Q190 128 180 172Q170 214 100 214T20 172Q10 128 40 88Q42 28 100 28z', c),
];
const EYES = [
  () => dot(70, 74, 19, '#fff') + dot(130, 74, 19, '#fff') + eyes(72, 128, 76, 10),
  () => dot(100, 70, 27, '#fff') + eye(100, 73, 14),
  () => dot(58, 78, 15, '#fff') + dot(100, 64, 17, '#fff') + dot(142, 78, 15, '#fff') + eye(60, 80, 8) + eye(100, 67, 9) + eye(140, 80, 8),
];
/** A monster with its favourite food on its tummy. */
export const monster = (k, v = 0, belly = true) => {
  const { c, d } = FOODS[k];
  return svg('0 0 200 230',
    oval(66, 214, 26, 13, d) + oval(134, 214, 26, 13, d) + BODIES[v](c, d) + EYES[v]()
    + `<g class="shut">${line('M72 112Q100 134 128 112', 6)}${shape('M84 119 92 122 87 131zM116 119 108 122 113 131z', '#fff')}</g>`
    + `<g class="wide">${shape('M60 104Q100 96 140 104Q146 152 100 152T60 104z', INK)}${shape('M74 140Q100 122 126 140Q116 152 100 152T74 140z', '#ff6f86')}${shape('M72 103 86 101 80 114zM128 103 114 101 120 114z', '#fff')}</g>`
    + (belly ? `<g class="want">${dot(100, 180, 30, '#fff')}<g transform="translate(78 158) scale(.44)">${FOODS[k].food}</g></g>` : ''), 'monster-art');
};

/* ---------- shapes ---------- */

const poly = (d, y = 50) => ({ d, y });
export const SHAPES = {
  circle: { ...poly('M50 10a40 40 0 1 0 .1 0z'), c: '#ef4136' },
  square: { ...poly('M16 16H84V84H16z'), c: '#2f80ed' },
  triangle: { ...poly('M50 14 90 84H10z', 62), c: '#ffc21a' },
  star: { ...poly('M50 10 62 37 91 40 69 60 76 88 50 73 24 88 31 60 9 40 38 37z', 51), c: '#ff7f1f' },
  heart: { ...poly('M50 86Q10 58 12 34Q15 14 34 15Q46 17 50 29Q54 17 66 15Q85 14 88 34Q90 58 50 86z', 43), c: '#ff6fa3' },
  plus: { ...poly('M37 12H63V37H88V63H63V88H37V63H12V37H37z'), c: '#8e4ec6' },
  egg: { ...poly('M50 8Q80 26 80 60Q78 92 50 92T20 60Q20 26 50 8z', 56), c: '#22a6b3' },
};
export const shapeNames = Object.keys(SHAPES);
export const hole = (k) => svg('0 0 100 100', `<path d="${SHAPES[k].d}" fill="#8a5427" stroke="#8a5427" stroke-width="13" stroke-linejoin="round"/><path d="${SHAPES[k].d}" fill="#a96a35" stroke="#a96a35" stroke-width="6" stroke-linejoin="round" transform="translate(1.500 5) scale(.97)"/>`);
export const block = (k) => {
  const { d, c, y } = SHAPES[k];
  return svg('0 0 100 100', `<path d="${d}" fill="${c}" stroke="${c}" stroke-width="9" stroke-linejoin="round"/>`
    + `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linejoin="round" transform="translate(6 6) scale(.88)"/>`
    + eyes(40, 60, y, 5) + line(`M43 ${y + 10}q7 7 14 0`, 3.500) + cheeks(32, 68, y + 9, '#fff'));
};

/* ---------- odds and ends ---------- */

export const hand = () => svg('0 0 100 100', `<path d="M40 62V17a8.500 8.500 0 0 1 17 0V44Q66 39 70 47Q79 43 82 52Q91 51 91 60V73Q91 94 70 94H57Q46 94 40 85L20 63Q15 54 23 51Q30 49 35 56z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`);
export const house = () => svg('0 0 100 100', shape('M50 12 92 48H80V84Q80 88 76 88H24Q20 88 20 84V48H8z', INK, `stroke="${INK}" stroke-width="7" stroke-linejoin="round"`) + `<rect x="41" y="56" width="18" height="32" rx="7" fill="#fff"/>`);
export const guideStar = () => svg('0 0 100 100', `<path d="${SHAPES.star.d}" fill="#fff" stroke="#fff" stroke-width="16" stroke-linejoin="round"/><path d="${SHAPES.star.d}" fill="#ffd23f" stroke="#ffd23f" stroke-width="7" stroke-linejoin="round"/>` + eyes(41, 59, 50) + line('M43 60q7 6 14 0'));
export const noteArt = (c) => svg('0 0 60 80', oval(20, 64, 16, 12, c, 'transform="rotate(-18 20 64)"') + shape('M30 6h7Q40 22 56 28Q56 40 50 46Q48 34 37 30V64H30z', c));
export const barFace = () => svg('0 0 100 60', eyes(28, 72, 20, 8) + `<g class="shut">${line('M38 36q12 10 24 0', 5)}</g><g class="wide">${oval(50, 42, 12, 14, INK)}${oval(50, 50, 7, 5, '#ff6f86')}</g>`);
export const cardBack = () => svg('0 0 100 100', oval(50, 64, 22, 18, '#fff') + oval(20, 46, 9, 12, '#fff', 'transform="rotate(-25 20 46)"') + oval(39, 28, 9.500, 13, '#fff', 'transform="rotate(-8 39 28)"') + oval(61, 28, 9.500, 13, '#fff', 'transform="rotate(8 61 28)"') + oval(80, 46, 9, 12, '#fff', 'transform="rotate(25 80 46)"'));

export const RAINBOW = ['#ef4136', '#ff8a1f', '#ffd23f', '#3fae5a', '#2f80ed', '#8e4ec6'];
/** A crayon lying down with its tip to the left. A list of colours makes a striped one. */
export const crayon = (c) => {
  const many = Array.isArray(c);
  const list = many ? c : [c];
  const w = 118 / list.length;
  const band = list.map((k, i) => `<rect x="${42 + i * w}" y="8" width="${w + 1}" height="54" fill="${k}"/>`).join('');
  const tip = shape('M44 14 14 27Q4 35 14 43L44 56z', list[0]);
  return svg('0 0 170 70', tip + band + `<rect x="58" y="8" width="8" height="54" fill="${INK}" opacity=".22"/><rect x="142" y="8" width="8" height="54" fill="${INK}" opacity=".22"/>` + `<rect x="42" y="14" width="118" height="8" fill="#fff" opacity=".3"/>`);
};
export const newPage = () => svg('0 0 100 100', shape('M20 8H60L84 32V92H20z', '#fff', `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`) + shape('M60 8V32H84z', '#cfd8e6', `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`) + line('M52 48V74M39 61H65', 7, '#3fae5a'));

/* ---------- menu pictures: each one shows what you do in the game ---------- */

const at = (x, y, s, body, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-50 -50)">${body}</g>`;
const bubble = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".16" stroke="#dffbff" stroke-width="5"/><path d="M${x - r * 0.66} ${y - r * 0.2}Q${x - r * 0.56} ${y - r * 0.62} ${x - r * 0.18} ${y - r * 0.7}" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>`;
const inner = (s) => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');

export const tiles = {
  pop: () => svg('0 0 300 220', `<g class="bob">${at(140, 112, 1.35, SEA[0])}${bubble(140, 112, 88)}</g>` + bubble(254, 58, 28) + bubble(262, 156, 18) + bubble(32, 42, 16) + bubble(34, 178, 24)),
  music: () => svg('0 0 300 220', `<rect x="16" y="72" width="268" height="13" rx="6" fill="#fff" opacity=".5"/><rect x="16" y="138" width="268" height="13" rx="6" fill="#fff" opacity=".5"/>`
    + RAINBOW.map((c, i) => `<rect x="${24 + i * 43}" y="${18 + i * 8}" width="36" height="${184 - i * 16}" rx="14" fill="${c}"/>`).join('')
    + `<g class="bob">${`<path d="M286 206 186 104" stroke="#f3d6a4" stroke-width="13" stroke-linecap="round"/>`}${dot(180, 98, 24, '#fff')}</g>`),
  paint: () => svg('0 0 300 220', `<rect x="22" y="16" width="256" height="188" rx="16" fill="#fff"/>` + ['#ef4136', '#ff8a1f', '#3fae5a', '#2f80ed'].map((c, i) => `<path d="M${50 + i * 21} 176A${100 - i * 21} ${100 - i * 21} 0 0 1 ${250 - i * 21} 176" fill="none" stroke="${c}" stroke-width="22" stroke-linecap="round"/>`).join('')
    + `<g class="bob"><g transform="translate(142 74) rotate(38) scale(1.050)">${inner(crayon('#8e4ec6'))}</g></g>`),
  shapes: () => svg('0 0 300 220', `<rect x="14" y="24" width="150" height="172" rx="26" fill="#e9b06a"/>` + `<g transform="translate(30 48) scale(1.180)">${inner(hole('star'))}</g>` + `<g class="slide"><g transform="translate(160 54) scale(1.180)">${inner(block('star'))}</g></g>`),
  feed: () => svg('0 0 300 220', `<g transform="translate(4 0) scale(.96)" class="menu-monster">${inner(monster('green', 0, false))}</g>` + `<g class="slide"><g transform="translate(194 84) scale(.98)">${FOODS.red.food}</g></g>`),
  memory: () => svg('0 0 300 220', [['-7', 82], ['7', 218]].map(([r, x]) => `<g transform="translate(${x} 110) rotate(${r})" ><rect x="-58" y="-78" width="116" height="156" rx="20" fill="#fff"/><rect x="-49" y="-69" width="98" height="138" rx="13" fill="${ANIMALS.panda.tint}"/><g transform="translate(-45 -45) scale(.9)">${ANIMALS.panda.body}</g></g>`).join('')),
};

export const cloud = () => svg('0 0 200 90', shape('M36 84Q6 84 8 60Q10 40 34 42Q40 12 72 14Q92 -2 118 18Q142 10 154 38Q190 34 190 62Q190 84 164 84z', '#fff'));
export const hills = () => `<svg viewBox="0 0 1200 400" preserveAspectRatio="none" class="hills" aria-hidden="true">${shape('M0 170Q240 30 560 160T1200 90V400H0z', '#8fd08a')}${shape('M0 270Q320 150 680 260T1200 220V400H0z', '#63b768')}</svg>`;
export const appIcon = () => svg('0 0 512 512', `<rect width="512" height="512" fill="#ffb3c7"/><g transform="translate(76 66) scale(1.800)" class="menu-monster">${inner(monster('green', 0, false))}</g><g transform="translate(196 262) scale(1.200)">${FOODS.red.food}</g>`);
