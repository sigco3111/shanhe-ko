import { chromium } from 'playwright-core';
const exe = '/usr/bin/google-chrome';
const browser = await chromium.launch({ executablePath: exe, headless: true,
  args: ['--enable-unsafe-swiftshader', '--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push(e.message));
const frames = () => page.evaluate(() => window.__shanhe?.render.stats.frames ?? 0);
async function draw(n=3){ const f = await frames(); await page.waitForFunction(w => (window.__shanhe?.render.stats.frames ?? 0) >= w, f+n, {timeout: 120000}); }
async function shot(name){ await draw(3); await page.screenshot({ path: `/tmp/shots/${name}.png` }); console.log('shot', name); }

await page.goto('http://localhost:4406/shanhe-ko/');
await page.waitForFunction(() => window.__shanhe !== undefined, undefined, { timeout: 150000 });
await shot('01-cover');
// pick Goryeo
await page.evaluate(() => { document.querySelector('[data-nation="goryeo"]')?.click(); });
await page.waitForTimeout(500);
await shot('02-nation-goryeo');
// start game as Goryeo on the real map
await page.evaluate(() => window.__shanhe?.startGame({ nation: 'goryeo', seed: 7 }));
await page.waitForFunction(() => window.__shanhe?.ui.screen === 'game', undefined, { timeout: 150000 });
await shot('03-game');
// open menu (한글 메뉴)
await page.evaluate(() => document.getElementById('menu')?.click());
await page.waitForTimeout(400);
await shot('04-menu');
await page.evaluate(() => document.getElementById('menu-close')?.click());
// open research overlay
await page.evaluate(() => document.getElementById('research')?.click());
await page.waitForTimeout(800);
await shot('05-research');
await page.keyboard.press('Escape');
// open nations/polities overlay
await page.evaluate(() => document.getElementById('polities')?.click());
await page.waitForTimeout(600);
await shot('06-polities');
console.log('console errors:', errors.slice(0,10));
await browser.close();
