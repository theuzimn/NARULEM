// Focused offline comparison: no game/server/save is opened.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const directory = resolve('client/public/art-review/weapon-proxy02');
const qa = resolve('test-results/weapon-proxy02');
const manifest = JSON.parse(await readFile(resolve(directory, 'manifest.json'), 'utf8'));
const audit = JSON.parse(await readFile(resolve(directory, 'validation.json'), 'utf8'));
assert.equal(manifest.families.length, 9);
assert.equal(manifest.families.reduce((n, f) => n + f.clips.length, 0), 45);
assert.equal(Object.values(audit.changedClips).flat().length, 22);
assert.equal(audit.frames, 352);
assert(audit.maxGripErrorM < 0.0005);
for (const family of manifest.families) {
  assert.equal(createHash('sha256').update(await readFile(resolve(family.source))).digest('hex'), audit.sources[family.id]);
  assert.equal(createHash('sha256').update(await readFile(resolve(directory, family.id + '.png'))).digest('hex'), audit.pixelAtlasSha256[family.id]);
  for (const clip of family.clips) {
    const before = family.beforeClips.find(c => c.name === clip.name);
    assert.equal(clip.frames, before.frames);
    assert.equal(clip.fps, before.fps);
    if (!clip.changed) {
      assert.equal(clip.atlas, family.beforeAtlas);
      assert.deepEqual(clip.joints, before.joints);
    }
  }
}
const errors = [];
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 960 } });
  page.on('pageerror', error => errors.push(String(error)));
  await page.goto(pathToFileURL(resolve(directory, 'index.html')).href);
  await page.waitForFunction(() => window.__WEAPON_REVIEW__?.clips === 45 &&
    [...images.values()].every(i => i.complete && i.naturalWidth === 2304 && i.naturalHeight % 128 === 0));
  assert.equal(await page.locator('#clip').inputValue(), 'attack_03');
  for (const kind of ['attack_03', 'attack_01', 'attack_02', 'defend_parry_test', 'stance_idle']) {
    await page.locator('#clip').selectOption(kind);
    await page.getByRole('button', { name: 'Pausar', exact: true }).click();
    for (let frame = 0; frame < 16; frame++) {
      await page.locator('#frame').evaluate((el, value) => { el.value = String(value); el.dispatchEvent(new Event('input')); }, frame);
      await page.waitForFunction(n => [...document.querySelectorAll('.readout')].every(el => el.textContent.includes(`quadro ${n + 1}/16`)), frame);
    }
  }
  await page.getByRole('button', { name: 'Quadro anterior', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('#frameText').textContent === '15 / 16');
  await page.getByRole('button', { name: 'Próximo quadro', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('#frameText').textContent === '16 / 16');
  await mkdir(qa, { recursive: true });
  await page.locator('#clip').selectOption('attack_03');
  await page.getByRole('button', { name: 'Pausar', exact: true }).click();
  await page.locator('#frame').evaluate(el => { el.value = '8'; el.dispatchEvent(new Event('input')); });
  await page.waitForFunction(() => document.querySelector('#frameText').textContent === '09 / 16');
  await page.screenshot({ path: resolve(qa, 'gallery-desktop.png'), fullPage: true });
  for (const family of manifest.families) {
    await page.locator('#family').selectOption(family.id);
    assert.equal(await page.locator('article:visible').count(), 1);
    for (const speed of ['1', '.5']) {
      await page.locator('#speed').selectOption(speed);
      await page.getByRole('button', { name: 'Reiniciar', exact: true }).click();
      // Reset changes the clock synchronously; the old DOM readout can remain at
      // frame 16 until the next RAF. Require time from this playback as well.
      await page.waitForFunction(() => elapsed > .1 && visible()[0].el.querySelector('.readout').textContent.includes('quadro 16/16'));
      const stable = await page.locator('article:visible .readout').textContent();
      await page.waitForTimeout(80);
      assert.equal(await page.locator('article:visible .readout').textContent(), stable);
    }
  }
  await page.locator('#family').selectOption('greatsword');
  await page.getByRole('button', { name: 'Pausar', exact: true }).click();
  await page.locator('#mirror').check(); await page.locator('#joints').check();
  await page.locator('#frame').evaluate(el => { el.value = '8'; el.dispatchEvent(new Event('input')); });
  await page.waitForFunction(() => document.querySelector('#frameText').textContent === '09 / 16');
  await page.screenshot({ path: resolve(qa, 'greatsword-joints.png'), fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.screenshot({ path: resolve(qa, 'gallery-mobile.png'), fullPage: false });
  assert.equal(await page.locator('#error').textContent(), ''); assert.deepEqual(errors, []);
  const result = { offline: true, families: 9, clips: 45, changedClips: 22, preservedClips: 23,
    pairedFramesStepped: 720, attack03Playback: ['1x', '0.5x'], controls: 'PASS', finalPoseHold: 'PASS',
    mobileOverflow: false, unchangedFpsAndFrameCounts: true, sourceAndAtlasHashes: 'PASS', javascriptErrors: errors };
  await writeFile(resolve(directory, 'browser-validation.json'), JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result));
} finally { await browser.close(); }
