import { chromium } from 'playwright-core'; import { writeFileSync } from 'node:fs';
// huskykuvat.mjs "<osoite>" : varaussivun Rovaniemen korttien kuvat, 390 ja 1280
const b = await chromium.launch({ channel: 'chrome' }), R = [];
for (const w of [390, 1280]) { const s = await b.newPage({ viewport: { width: w, height: 900 } }); await s.goto(process.argv[2], { waitUntil: 'load' }); await s.waitForTimeout(1200); await s.locator('[data-lv-cookie-prompt] button, [class*=lvl] button').first().click().catch(() => {}); await s.waitForTimeout(1000);
  const o = s.locator('#rovaniemi'); await o.scrollIntoViewIfNeeded(); await s.evaluate(async () => { const e = document.querySelector('#rovaniemi'), y = e.getBoundingClientRect().top + scrollY; for (let d = 0; d < e.offsetHeight + 400; d += 300) { scrollTo(0, y + d); await new Promise((q) => setTimeout(q, 350)); } }); await s.waitForTimeout(2500);
  R.push(w + ' ' + JSON.stringify(await o.evaluate((e) => [...e.querySelectorAll('img')].map((i) => [i.alt.slice(0, 40), i.currentSrc.replace(/^https:\/\/[^/]+/, '').slice(0, 110), i.naturalWidth])), null, 1)); await o.screenshot({ path: `ulos/h-${w}.png` }); await s.close(); }
await b.close(); writeFileSync('ulos/h.txt', R.join('\n'));
