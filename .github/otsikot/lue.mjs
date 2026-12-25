// node lue.mjs <osoitteet.json> <tulos.json>  Avaa sivut ja kirjaa näkyvän titlen, H1:n ja H2:t. Ei muuta mitään.
import fs from 'fs'; import { chromium } from 'playwright-core';
const [F, O] = process.argv.slice(2); const jono = JSON.parse(fs.readFileSync(F, 'utf8')), kaikki = jono.length, out = {}, alku = Date.now(); let n = 0;
const b = await chromium.launch({ channel: 'chrome', args: ['--disable-gpu'] });
async function tyo() {
  const c = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US' });
  await c.addInitScript(() => { try { localStorage.setItem('cookie-consent', 'declined') } catch {} });
  await c.route('**/*', r => { const q = r.request(), h = new URL(q.url()).host; return ['image', 'font', 'media'].includes(q.resourceType()) || !/lapland/.test(h) || q.method() !== 'GET' ? r.abort() : r.continue() });
  const p = await c.newPage();
  while (jono.length && Date.now() - alku < 9.5 * 60e3) {
    const u = jono.shift();
    for (let y = 0; y < 2; y++) try {
      const v = await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 25000 });
      await p.waitForFunction(() => document.querySelectorAll('h1').length && document.querySelectorAll('h2').length, null, { timeout: 6000 }).catch(() => {});
      let ed = '', r; for (let i = 0; i < 12; i++) {
        r = await p.evaluate(() => { const t = e => e.innerText.replace(/[\u00ad\u2060\u200b]/g, '').replace(/\s+/g, ' ').trim(), a = e => e.closest('footer,nav,[role=dialog]');
          return { polku: location.pathname, title: document.title, h1: [...document.querySelectorAll('h1')].map(t), h2: [...document.querySelectorAll('h2')].filter(e => !a(e)).map(e => { const s = e.querySelector(':scope > small'); if (!s) return t(e); const k = e.cloneNode(true); k.querySelector(':scope > small').remove(); return k.textContent.replace(/[\u00ad\u2060\u200b]/g, '').replace(/\s+/g, ' ').trim() + ' / ' + t(s) }).filter(Boolean) } });
        const s = JSON.stringify(r); if (s === ed && r.h1.length) break; ed = s; await p.waitForTimeout(150) }
      out[u] = { tila: v?.status(), ...r }; break;
    } catch (e) { out[u] = { virhe: String(e).slice(0, 120) } }
    if (++n % 100 === 0) console.log(n, '/', kaikki, Math.round((Date.now() - alku) / 1000) + ' s');
  }
  await c.close();
}
await Promise.all([1, 2, 3, 4, 5].map(tyo)); await b.close();
fs.writeFileSync(O, JSON.stringify(out)); const v = Object.values(out);
console.log('luettu', v.length, '/', kaikki, 'virheitä', v.filter(x => x.virhe).length, 'ei 200', v.filter(x => x.tila && x.tila !== 200).length, 'ilman H2', v.filter(x => x.h2 && !x.h2.length).length);
