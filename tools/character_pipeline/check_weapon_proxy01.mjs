// Focused offline review test; never starts the game/server or opens a save.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const directory = resolve('client/public/art-review/weapon-proxy01');
const qa = resolve('test-results/weapon-proxy01');
const manifest = JSON.parse(await readFile(resolve(directory, 'manifest.json'), 'utf8'));
assert.equal(manifest.families.length, 9);
assert.equal(manifest.families.reduce((n, f) => n + f.clips.length, 0), 45);
const errors = [];
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1260, height: 960 } });
  page.on('pageerror', error => errors.push(String(error)));
  await page.goto(pathToFileURL(resolve(directory, 'index.html')).href);
  await page.waitForFunction(() => window.__WEAPON_REVIEW__?.clips === 45 &&
    cards.every(c => c.image.complete && c.image.naturalWidth === 2304 && c.image.naturalHeight === 640));
  assert.equal(await page.locator('article').count(), 9);
  await page.getByRole('button', { name: 'Pausar', exact: true }).click();
  for (const kind of ['stance_idle', 'attack_01', 'attack_02', 'attack_03', 'defend_parry_test']) {
    await page.locator('#clip').selectOption(kind);
    await page.getByRole('button', { name: 'Pausar', exact: true }).click();
    for (let frame = 0; frame < 16; frame++) {
      await page.locator('#frame').evaluate((el, value) => { el.value = String(value); el.dispatchEvent(new Event('input')); }, frame);
      await page.waitForFunction(n => [...document.querySelectorAll('.readout')].every(el => el.textContent.includes(`quadro ${n + 1}/16`)), frame);
    }
    await page.getByRole('button', { name: 'Quadro anterior', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('#frameText').textContent === '15 / 16');
    await page.getByRole('button', { name: 'Próximo quadro', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('#frameText').textContent === '16 / 16');
  }
  await page.locator('#clip').selectOption('attack_01');
  await page.locator('#speed').selectOption('.5');
  await page.locator('#mirror').check();
  await page.locator('#joints').check();
  await page.getByRole('button', { name: 'Pausar', exact: true }).click();
  await page.locator('#frame').evaluate(el => { el.value = '7'; el.dispatchEvent(new Event('input')); });
  await page.waitForFunction(() => document.querySelector('#frameText').textContent === '08 / 16');
  await mkdir(qa, { recursive: true });
  await page.screenshot({ path: resolve(qa, 'gallery-desktop.png'), fullPage: true });
  await page.locator('#speed').selectOption('1');
  await page.getByRole('button', { name: 'Reiniciar', exact: true }).click();
  await page.waitForFunction(() => [...document.querySelectorAll('.readout')].every(el => el.textContent.includes('quadro 16/16')));
  const stable = await page.locator('.readout').allTextContents();
  await page.waitForTimeout(150);
  assert.deepEqual(await page.locator('.readout').allTextContents(), stable);
  await page.setViewportSize({ width: 390, height: 844 });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.screenshot({ path: resolve(qa, 'gallery-mobile.png'), fullPage: false });
  assert.equal(await page.locator('#error').textContent(), '');
  assert.deepEqual(errors, []);
  const result = { offline: true, families: 9, clips: 45, framesStepped: 720, controls: 'PASS', finalPoseHold: 'PASS', mobileOverflow: false, javascriptErrors: errors };
  await writeFile(resolve(directory, 'browser-validation.json'), JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result));
} finally { await browser.close(); }
