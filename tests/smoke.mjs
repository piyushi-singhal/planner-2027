// Opens the planner on a laptop and a phone size, walks through every page and checks that data survives a reload.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import assert from 'node:assert/strict';

const root = new URL('..', import.meta.url).pathname;
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    const file = await readFile(join(root, path === '/' ? 'index.html' : path));
    res.writeHead(200, { 'content-type': types[extname(path)] || 'text/html' }).end(file);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const url = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });

for (const [name, viewport] of Object.entries({
  laptop: { width: 1280, height: 800 },
  phone: { width: 390, height: 844 },
})) {
  const page = await (await browser.newContext({ viewport })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));

  await page.goto(url);
  await page.click('#opn .sk');
  await page.waitForSelector('#opn', { state: 'detached' });

  for (const view of ['board', 'book', 'journal', 'progress', 'skills', 'people', 'curious', 'today']) {
    await page.click('#dial');
    await page.waitForTimeout(1200);
    await page.click(`#orb [data-v=${view}]`);
    await page.waitForFunction(
      (v) => location.hash === '#' + v && !document.querySelector('#orb').open,
      view,
    );
    await page.waitForTimeout(700);
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(wide <= 5, `${name}/${view} is ${wide}px too wide`);
  }

  const missing = await page.evaluate(() =>
    [...document.querySelectorAll('.ob img')]
      .filter((i) => !i.naturalWidth)
      .map((i) => i.parentNode.dataset.n),
  );
  assert.deepEqual(missing, [], 'every object in the room has its picture');

  // a new visitor finds empty places, not somebody else's plans
  assert.equal(await page.locator('.task').count(), 0);
  assert.equal(await page.locator('.slotrow').count(), 4);
  await page.click('[data-a=edtop] >> nth=0');
  await page.fill('#dlg [name=t]', 'Write the first page');
  await page.click('#dlg button.main');
  await page.click('[data-a=top] >> nth=0');
  await page.fill('#habs [name=t]', 'Read');
  await page.click('#habs form button');
  await page.click('#gls');
  await page.click('#brand');
  await page.fill('#dlg [name=n]', 'Asha');
  await page.click('#dlg button.main');

  // vision book: add from an empty tile, edit through the dialog
  await page.goto(url + '#book');
  await page.waitForTimeout(900);
  await page.click('.cover');
  await page.waitForTimeout(1700);
  assert.equal(await page.locator('.coll .slot').count(), 9);
  await page.click('.coll button >> nth=0');
  await page.waitForTimeout(1700);
  await page.fill('.ttl', 'Learn to swim');
  await page.setInputFiles('#stage .big input[type=file]', join(root, 'img/rose.webp'));
  await page.waitForFunction(() => document.querySelector('#stage .big img')?.src.startsWith('blob:'));
  await page.click('#bnav [data-a=bookedit]');
  await page.fill('#dlg [name=bookT]', 'my quiet year');
  await page.click('#dlg [data-a=bkadd]');
  await page.fill('#dlg .bkrow >> nth=1 >> textarea', 'Paint the room');
  await page.click('#dlg .bkrow >> nth=1 >> [data-a=bkup]');
  await page.click('#dlg button.main');
  await page.click('#bnav button:has-text("Vision")');
  await page.waitForTimeout(1700);

  // vision board: every heading is there, a card takes a picture later
  await page.click('#nav [data-v=board]');
  await page.waitForTimeout(1500);
  assert.equal(await page.locator('.it h3').count(), 9);
  assert.equal(await page.locator('.cut').count(), 0);
  await page.click('.it .blank >> nth=0');
  await page.fill('#dlg [name=t]', 'A small balcony garden');
  await page.click('#dlg button.main');
  await page.setInputFiles('.cut .addimg input', join(root, 'img/daisy.webp'));
  await page.waitForFunction(() => document.querySelector('.cut .f img')?.src.startsWith('blob:'));

  // skills
  await page.evaluate(() => (location.hash = 'skills'));
  await page.waitForTimeout(1200);
  assert.equal(await page.locator('.sky section').count(), 0);
  await page.fill('form[data-f=skill] input', 'Chess');
  await page.click('form[data-f=skill] button');
  await page.click('[data-a=lvl]');

  await page.goto(url + '#today');
  await page.reload();
  await page.waitForTimeout(900);
  assert.equal(await page.textContent('#brand'), "Asha's 2027");
  assert.equal(await page.textContent('#nstars'), '1');
  assert.equal(await page.textContent('#wn'), '1');
  await page.evaluate(() => (location.hash = 'book'));
  await page.waitForTimeout(1200);
  assert.equal(await page.textContent('.cover'), "Asha's", 'the cover carries the name that was typed');
  await page.click('.cover');
  await page.waitForTimeout(1700);
  assert.equal(await page.textContent('#stage .hand'), 'my quiet year');
  assert.equal(await page.locator('.coll img[src^=blob]').count(), 1, 'photo survives a reload');
  assert.deepEqual(errors, []);
  console.log(name, 'ok');
}
await browser.close();
server.close();
