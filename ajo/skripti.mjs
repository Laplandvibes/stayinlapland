import { chromium } from 'playwright-core'; import { writeFileSync } from 'node:fs';
// videot.mjs "<osoite>" : Pajakylän videot käynnistyvät painalluksesta ja pysähtyvät, kortit samalta korkeudelta, 390 ja 1280 px, fi ja de
const O = process.argv[2], b = await chromium.launch({ channel: 'chrome' }), R = []; let ei = 0; const t = (h, n) => { h || ei++; R.push((h ? 'OK    ' : 'VIRHE ') + n); };
await Promise.all([390, 1280].flatMap((w) => ['/fi/', '/de/', '/de/santa-village/'].map(async (p) => { const c = await b.newContext({ viewport: { width: w, height: w < 500 ? 844 : 800 }, hasTouch: w < 500 }), s = await c.newPage(), N = `${w} ${p}`; try {
  await s.route((u) => /functions\/v1\/|\/api\/newsletter/.test(u.href), (r) => r.abort()); await s.goto(O + p, { waitUntil: 'load', timeout: 45000 }); await s.waitForTimeout(1200);
  await s.locator('[data-lv-cookie-prompt] button, [class*=lvl] button').first().click({ timeout: 8000 }).catch(() => {}); await s.waitForTimeout(1500);
  const rivi = s.locator('.lc-omat-videot'); await rivi.evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 110, behavior: 'instant' })); await s.waitForTimeout(1200);
  const y = await rivi.evaluate((e) => [...e.children].map((k) => Math.round(k.querySelector('.lc-oma-kuva').getBoundingClientRect().top))); t(y.length === 3 && Math.max(...y) - Math.min(...y) <= 1, `${N} korttien yläreunat ${y}`);
  await s.screenshot({ path: `ulos/rivi${p.replace(/\W+/g, '_')}${w}.png` });
  for (let i = 0; i < 3; i++) { const k = rivi.locator(':scope > *').nth(i); await k.scrollIntoViewIfNeeded(); await k.click(); const v = k.locator('video'); await v.waitFor({ timeout: 8000 }); await s.waitForTimeout(2500); const a = await v.evaluate((e) => [e.currentTime, e.paused]); await v.evaluate((e) => e.pause()); await s.waitForTimeout(600); const q = await v.evaluate((e) => [e.currentTime, e.paused]); t(a[0] > 0.3 && !a[1] && q[1], `${N} video ${i + 1} kului ${a[0].toFixed(1)} s, pysähtyi ${q[1]}`); }
  t(await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${N} ei sivuvieritystä`); } catch (e) { t(false, `${N} ${String(e).slice(0, 160)}`); } await c.close(); })));
await b.close(); R.push(`yhteensä virheitä ${ei}`); writeFileSync('ulos/v.txt', R.join('\n'));
