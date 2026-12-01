import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const EXE = process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const URL = process.env.U || 'http://127.0.0.1:8787';
const browser = await chromium.launch({ executablePath: EXE, headless: true });

for (const width of [1400, 390]) {
  const page = await browser.newPage({
    viewport: { width, height: width < 600 ? 844 : 1000 },
    isMobile: width < 600, hasTouch: width < 600,
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.goto(URL + '/#studio', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);

    const other = page.locator('#wbOther').first();
    if (await other.count() && !(await other.evaluate(el => el.open))) {
      await page.locator('#wbOther summary').first().click();
      await page.waitForTimeout(300);
    }
    await page.locator('#studio [data-pick="expr"]:visible').last().click();
    await page.waitForTimeout(800);

    // All categories are present and the bar is visible regardless of the opening type.
    const initial = await page.evaluate(() => ({
      stripHidden: document.querySelector('#pkPoseTypes').hidden,
      barHidden: document.querySelector('#pkMaterialTypes').hidden,
      tabs: [...document.querySelectorAll('#pkMaterialTypes [data-pk-material]')].map(b => b.dataset.pkMaterial),
      on: document.querySelector('#pkMaterialTypes button.on')?.dataset.pkMaterial,
    }));
    assert.equal(initial.stripHidden, true);
    assert.equal(initial.barHidden, false);
    assert.deepEqual(initial.tabs, ['pose','depth','portrait','costume','anime','dyn','expr','hair','scene','light','prop','furn']);
    assert.equal(initial.on, 'expr');

    // Switch freely between every category directly from the unified bar.
    for (const [type, prefix] of [['light','l:'],['hair','h:'],['scene','s:'],['costume','c:'],['expr','e:']]) {
      await page.locator(`#pkMaterialTypes [data-pk-material="${type}"]`).click();
      await page.waitForTimeout(700);
      const s = await page.evaluate(() => ({
        on: document.querySelector('#pkMaterialTypes button.on')?.dataset.pkMaterial,
        first: document.querySelector('#pkG [data-k]')?.dataset.k,
      }));
      assert.equal(s.on, type);
      assert.ok((s.first || '').startsWith(prefix), `${type} should load ${prefix} items, got ${s.first}`);
    }

    // Switching to pose restores the dedicated strip and hides duplicate pose entries.
    await page.locator('#pkMaterialTypes [data-pk-material="pose"]').click();
    await page.waitForTimeout(700);
    const pose = await page.evaluate(() => ({
      stripHidden: document.querySelector('#pkPoseTypes').hidden,
      stripOn: document.querySelector('#pkPoseTypes button.on')?.dataset.pkType,
      poseEntryHidden: document.querySelector('#pkMaterialTypes [data-pk-material="pose"]').hidden,
      first: document.querySelector('#pkG [data-k]')?.dataset.k,
    }));
    assert.equal(pose.stripHidden, false);
    assert.equal(pose.stripOn, 'pose');
    assert.equal(pose.poseEntryHidden, true);
    assert.ok((pose.first || '').startsWith('p:'));

    // Pose<->depth still works through the dedicated strip.
    await page.locator('#pkPoseTypes [data-pk-type="depth"]').click();
    await page.waitForTimeout(700);
    const depthFirst = await page.evaluate(() => document.querySelector('#pkG [data-k]')?.dataset.k);
    assert.ok((depthFirst || '').startsWith('d:'));

    assert.deepEqual(errors, []);
    console.log(`PASS ${width}px picker category switching`);
  } finally {
    await page.close();
  }
}
await browser.close();
