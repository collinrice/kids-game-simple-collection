import * as sound from './sound.js';
import { tiles, house, cloud, hills } from './art.js';
import { h, press, makeScope, center, clearFx, calm } from './util.js';
import pop from './games/pop.js';
import music from './games/music.js';
import paint from './games/paint.js';
import shapes from './games/shapes.js';
import feed from './games/feed.js';
import memory from './games/memory.js';

// `world` is both the colour of the menu button and the colour of the game.
const GAMES = [
  { id: 'pop', name: 'Pop the bubbles', world: '#0d8791', mount: pop },
  { id: 'music', name: 'Make music', world: '#54307a', mount: music },
  { id: 'paint', name: 'Draw a picture', world: '#ffc52b', mount: paint },
  { id: 'shapes', name: 'Fit the shapes', world: '#4f9f4a', mount: shapes },
  { id: 'feed', name: 'Feed the monsters', world: '#ffb3c7', mount: feed },
  { id: 'memory', name: 'Find the pairs', world: '#3a68c8', mount: memory },
];
const SKY = '#a9def0';

const menu = document.getElementById('menu');
const stage = document.getElementById('stage');
const home = document.getElementById('home');
let scope = null;
let busy = false;

function paintEdges(color) {
  // The page behind the app shows at the very edges on some iPads.
  document.documentElement.style.background = color;
  document.querySelector('meta[name=theme-color]').content = color;
}

/** A circle of colour grows from `origin`, `swap` runs behind it, then it fades. */
async function wipe(origin, color, swap) {
  if (busy) return;
  busy = true;
  const { x, y } = center(origin);
  const cover = h(`<div class="wipe" style="background:${color}"></div>`);
  document.body.append(cover);
  try {
    if (calm.matches) {
      await cover.animate([{ opacity: 0 }, { opacity: 1 }], 150).finished;
    } else {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      await cover.animate([
        { clipPath: `circle(0px at ${x}px ${y}px)` },
        { clipPath: `circle(${r}px at ${x}px ${y}px)` },
      ], { duration: 380, easing: 'cubic-bezier(.5,0,.6,1)' }).finished;
    }
    paintEdges(color);
    swap();
    busy = false;
    cover.style.pointerEvents = 'none';
    await cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished;
  } finally {
    busy = false;
    cover.remove();
  }
}

function open(game, tile) {
  if (busy) return;
  sound.go();
  wipe(tile, game.world, () => {
    menu.hidden = true;
    stage.hidden = false;
    home.hidden = false;
    stage.className = `game-${game.id}`;
    stage.style.background = game.world;
    scope = makeScope();
    game.mount(stage, scope);
  });
}

press(home, () => {
  if (busy) return;
  sound.back();
  wipe(home, SKY, () => {
    scope?.end();
    scope = null;
    stage.replaceChildren();
    stage.hidden = true;
    home.hidden = true;
    menu.hidden = false;
    clearFx();
  });
});
home.innerHTML = house();

menu.append(h(`<div class="scene"><div class="sun"></div><div class="cloud a">${cloud()}</div><div class="cloud b">${cloud()}</div>${hills()}</div>`));
const grid = h('<div class="grid"></div>');
for (const game of GAMES) {
  const tile = h(`<button class="tile tile-${game.id}" aria-label="${game.name}" style="background:${game.world}">${tiles[game.id]()}</button>`);
  press(tile, () => open(game, tile));
  grid.append(tile);
}
menu.append(grid);
paintEdges(SKY);

// Keep little hands from scrolling, zooming, selecting or opening system menus.
for (const type of ['touchmove', 'gesturestart', 'gesturechange', 'dblclick', 'contextmenu', 'selectstart', 'dragstart']) {
  document.addEventListener(type, (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
