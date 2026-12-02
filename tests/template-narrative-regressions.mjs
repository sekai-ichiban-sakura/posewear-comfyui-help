// Regression: narrative mode must honor the editable template's chosen fields,
// and applying a template must regenerate BOTH language drafts.
import { chromium } from 'playwright-core';
const EXE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const U = 'http://127.0.0.1:8787/#studio';
const HEADLESS = process.env.HEADED !== '1';
const browser = await chromium.launch({ executablePath: EXE, headless: HEADLESS });
const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
const page = await ctx.newPage();
page.setDefaultTimeout(8000);
const errs = [];
page.on('pageerror', e => errs.push(e.message));
page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
const clickJS = s => page.evaluate(x => { const e = document.querySelector(x); if (e) { e.click(); return true; } return false; }, s);
const setVal = (s, v, input = false) => page.evaluate(([sel, val, fire]) => {
  const e = document.querySelector(sel); if (!e) return false;
  e.value = val; if (fire) e.dispatchEvent(new Event('input', { bubbles: true })); return true;
}, [s, v, input]);
const prompt = () => page.evaluate(() => document.querySelector('#wbPrompt')?.value || '');
const R = [], ck = (n, c, x = '') => { R.push([n, c]); console.log(`  ${c ? 'PASS' : 'FAIL'} ${n} ${x}`); };
const STYLE_RE = /写实摄影质感|photorealistic|高细节|best quality|不要文字|no watermark/i;
const SUBJECT_RE = /成年主体|adult subject|一位成年/i;

await page.goto(U, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(1800);

// Add one pose so Pose has content
await clickJS('#studio [data-pick="pose"]'); await page.waitForTimeout(700);
await page.evaluate(() => { const c = document.querySelector('#pkG [data-k]'); if (c) c.click(); });
await page.waitForTimeout(250); await clickJS('#pkDone'); await page.waitForTimeout(400);

// --- 1) Default template: narrative still emits Style (backward compatible) ---
const pDefault = await prompt();
ck('默认模板叙事仍含风格句', STYLE_RE.test(pDefault), pDefault.slice(0, 90));

// --- 2) Template = Camera+Pose only => narrative drops Style/Subject/Outfit, EN & ZH ---
await clickJS('#wbTplBox > summary'); await page.waitForTimeout(200);
await setVal('#wbTpl', '{{Camera}}{{Pose}}');
await clickJS('#wbTplApply'); await page.waitForTimeout(500);
const pEn = await prompt();
ck('精简模板英文去掉风格句', !STYLE_RE.test(pEn), pEn.slice(0, 100));
ck('精简模板英文去掉人物描述', !SUBJECT_RE.test(pEn));
await clickJS('[data-pl="zh"]'); await page.waitForTimeout(500);
const pZh = await prompt();
ck('精简模板中文去掉风格句', !STYLE_RE.test(pZh), pZh.slice(0, 100));
ck('精简模板中文去掉人物描述', !SUBJECT_RE.test(pZh));

// --- 3) Manual edit in ZH then switch back to EN: EN regenerated per new template, no stale Style ---
await setVal('#wbPrompt', '她坐在地上。', true); await page.waitForTimeout(200);
await clickJS('[data-pl="en"]'); await page.waitForTimeout(500);
const pEnBack = await prompt();
ck('中文手动编辑后切英文仍无风格句', !STYLE_RE.test(pEnBack), pEnBack.slice(0, 100));
// switch to ZH again: manual edit preserved
await clickJS('[data-pl="zh"]'); await page.waitForTimeout(400);
const pZhBack = await prompt();
ck('切回中文保留手动编辑', pZhBack === '她坐在地上。', pZhBack.slice(0, 60));

// --- 4) Reset template restores Style in both languages ---
await clickJS('#wbTplReset'); await page.waitForTimeout(500);
const pZhReset = await prompt();
ck('恢复默认模板中文含风格句', STYLE_RE.test(pZhReset), pZhReset.slice(0, 90));
await clickJS('[data-pl="en"]'); await page.waitForTimeout(500);
const pEnReset = await prompt();
ck('恢复默认模板英文含风格句', STYLE_RE.test(pEnReset), pEnReset.slice(0, 90));

// --- 5) struct mode still honors template (unchanged) ---
await setVal('#wbTpl', '{{Camera}}{{Pose}}'); await clickJS('#wbTplApply'); await page.waitForTimeout(400);
await clickJS('#wbOutSeg [data-out="struct"]'); await page.waitForTimeout(400);
const pStruct = await prompt();
ck('结构模式精简模板无Style行', !STYLE_RE.test(pStruct) && !/Style:/.test(pStruct), pStruct.slice(0, 120));

ck('无JS报错', errs.length === 0, errs.slice(0, 5).join(' | '));
console.log('\n=== 结果 ===', R.every(r => r[1]) ? 'ALL PASS' : 'HAS FAIL');
await browser.close();
process.exit(R.every(r => r[1]) ? 0 : 1);
