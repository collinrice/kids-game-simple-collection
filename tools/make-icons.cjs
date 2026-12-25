// Redraws icons/ from appIcon() in js/art.js. Needs Playwright:
//   node tools/make-icons.cjs
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const root = path.join(__dirname, '..');
  const src = fs.readFileSync(path.join(root, 'js/art.js'), 'utf8');
  const { appIcon } = await import(`data:text/javascript;base64,${Buffer.from(src).toString('base64')}`);
  const browser = await chromium.launch();
  for (const size of [180, 192, 512]) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(`<style>body{margin:0}svg{display:block;width:100vw;height:100vh}.shut{display:none}</style>${appIcon()}`);
    await page.screenshot({ path: path.join(root, `icons/icon-${size}.png`) });
    await page.close();
  }
  await browser.close();
})();
