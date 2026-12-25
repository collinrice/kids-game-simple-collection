# Little Games

Six simple games for kids aged 2 to 4, made for the iPad. The menu is six big
picture buttons, and nothing in the app needs reading.

| Game | What you do | Roughly |
| --- | --- | --- |
| Bubbles | Touch or swipe bubbles to free the sea creatures. A whale visits every ten pops. | 2+ |
| Xylophone | Tap or slide across the bars. Follow the star to play a nursery tune, or ignore it. | 2+ |
| Drawing | Draw with chunky crayons (including a rainbow one). A tap makes a splat. | 2+ |
| Shapes | Put two, then three, then four shapes into their holes. | 2½+ |
| Monsters | Feed each monster the food that matches its colour and its tummy. | 2½+ |
| Pairs | Find the matching animals: two pairs, growing to six. | 3+ |

There are no scores, timers, adverts, links, accounts or tracking, and no way to
lose. Wrong answers just float back. If nobody touches a matching game for a few
seconds, a hand appears and shows the move. Pieces can be dragged, or tapped and
then the target tapped.

## Put it on an iPad

1. Host the folder over HTTPS. With GitHub Pages: **Settings → Pages → Deploy
   from a branch**, then pick the branch and `/ (root)`.
2. Open the address in Safari on the iPad.
3. Tap **Share → Add to Home Screen**.
4. Open it from the Home Screen once while online. After that it works offline.

To stop little hands leaving the app, turn on **Settings → Accessibility →
Guided Access**, open the app and triple-click the top (or Home) button. If there
is no sound, check that Silent Mode is off in Control Center.

## Working on it

Plain HTML, CSS and JavaScript: no build step and no dependencies.

    python3 -m http.server 8000

- `js/app.js`: menu, and moving in and out of games
- `js/games/*.js`: one file per game, each exporting `mount(stage, scope)`
- `js/util.js`: shared pieces such as dragging, hints and confetti
- `js/art.js`: all the pictures, as SVG
- `js/sound.js`: all the sounds, made with Web Audio
- `sw.js`: offline support; add any new file to its `FILES` list

To add a game, write a file in `js/games/`, add its menu picture to `tiles` in
`js/art.js`, and list it in `GAMES` in `js/app.js` and `FILES` in `sw.js`.
`node tools/make-icons.cjs` redraws the app icons.
