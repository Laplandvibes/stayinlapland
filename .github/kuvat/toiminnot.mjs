// Lomakkeet, haut ja valinnat kävijänä alusta loppuun, 390 ja 1280 px. Lähetykset siepataan, mitään ei lähde oikeasti.
// node toiminnot.mjs <osoite> <ulos>
import { mkdirSync } from 'node:fs';
import { chromium as KONE } from 'playwright-core';
const [U, OUT] = process.argv.slice(2); mkdirSync(OUT, { recursive: true });
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';
const b = await KONE.launch({ channel: 'chrome' }); const t0 = Date.now(); let viat = 0;
const vaadi = (ehto, viesti) => { if (!ehto) throw new Error(viesti); };
const teko = async (nimi, f) => { try { const r = await f(); console.log('ok   ', nimi, r === undefined ? '' : JSON.stringify(r), ((Date.now() - t0) / 1000).toFixed(0) + ' s'); } catch (e) { viat++; console.log('VIRHE', nimi, String(e).split('\n')[0].slice(0, 400)); } };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
const TURNSTILE = "window.turnstile={ready:f=>f(),render:(e,o)=>{setTimeout(()=>o.callback&&o.callback('koe-token'),60);return 'koe'},execute:(e,o)=>{setTimeout(()=>o&&o.callback&&o.callback('koe-token'),60)},reset:()=>{},remove:()=>{},getResponse:()=>'koe-token',isExpired:()=>false};for(const s of document.scripts){const m=/onload=([^&]+)/.exec(s.src||'');if(m&&typeof window[m[1]]==='function')window[m[1]]()}";
for (const w of [390, 1280]) {
  const OIKEA = 'https://laplandhuskysafaris.com';
  const uusi = async (polku, { evasteet = true, oikea = false } = {}) => {
    const c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 800 }, deviceScaleFactor: w < 700 ? 2 : 1, isMobile: w < 700, hasTouch: w < 700, userAgent: UA, locale: 'fi-FI' });
    const pyynnot = []; const vastaus = { tila: 200, runko: { success: true } };
    await c.route(/\/api\/kennel-photo|umami|google-analytics|googletagmanager|go\.laplandvibes\.com\/_ev/, (r) => r.abort());
    await c.route(/challenges\.cloudflare\.com\/turnstile/, (r) => r.fulfill({ status: 200, contentType: 'application/javascript', body: TURNSTILE }));
    await c.route(/functions\/v1\/|\/api\/newsletter/, (r) => { if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS }); pyynnot.push({ osoite: r.request().url().split('/').pop(), runko: r.request().postDataJSON() }); return r.fulfill({ status: vastaus.tila, headers: CORS, contentType: 'application/json', body: JSON.stringify(vastaus.runko) }); });
    if (oikea) await c.route(OIKEA + '/**', async (r) => { if (/\/api\//.test(r.request().url())) return r.abort(); const x = await r.fetch({ url: r.request().url().replace(OIKEA, U) }); return r.fulfill({ response: x }); });
    const p = await c.newPage(); const v = await p.goto((oikea ? OIKEA : U) + polku, { waitUntil: 'load', timeout: 60000 }); await p.waitForSelector('h1'); await p.waitForTimeout(1200);
    if (evasteet) { await p.locator('.lvl-kyltti [data-t=vain]').first().click({ timeout: 8000 }).catch(() => {}); await p.waitForTimeout(400); }
    await p.addStyleTag({ content: '[class*="nudge"],.lv-eco-hint-pill,.lv-eco-hint-arrow{display:none!important}' });
    return { c, p, v, pyynnot, vastaus };
  };
  const kuva = (p, n) => p.screenshot({ path: `${OUT}/${n}-${w}.jpg`, type: 'jpeg', quality: 80 });
  const T = (n) => `${w} ${n}`;

  { const { c, p } = await uusi('/fi/', { evasteet: false });
    await teko(T('evästekyltti: näkyy, valinta sulkee, ei palaa'), async () => { const k = p.locator('.lvl-kyltti').first(); await k.waitFor({ state: 'visible', timeout: 12000 }); await kuva(p, 'evasteet'); await p.locator('.lvl-kyltti [data-t=vain]').first().click(); await k.waitFor({ state: 'hidden', timeout: 6000 }); await p.reload(); await p.waitForTimeout(3500); vaadi(!(await p.locator('.lvl-kyltti').first().isVisible().catch(() => false)), 'kyltti palasi latauksen jälkeen'); });
    await c.close(); }

  { const { c, p } = await uusi('/fi/'); const N = p.locator('.hs-valinnat button');
    await teko(T('valitsin: neljä valintaa vaihtaa retken ja linkin'), async () => { const n = await N.count(); vaadi(n === 4, 'valintoja ' + n); const t = []; for (let i = 0; i < n; i++) { await N.nth(i).click(); await p.waitForTimeout(150); vaadi((await N.nth(i).getAttribute('aria-pressed')) === 'true', 'ei valittu ' + i); t.push([await p.locator('.hs-valittu h3').innerText(), (await p.locator('.hs-valittu a.ev-nappi').getAttribute('href')).match(/_t(\d+)/)?.[1]]); } vaadi(new Set(t.map((x) => x[0])).size === 4 && new Set(t.map((x) => x[1])).size === 4, JSON.stringify(t)); return t; });
    await teko(T('valitsin: valinta säilyy takaisin-napilla'), async () => { await N.nth(2).click(); const e = await p.locator('.hs-valittu h3').innerText(); await p.locator('[data-umami-event="hero_types_tyypit"] a').click(); await p.waitForURL(/types-of-safaris/); await p.waitForTimeout(500); await p.goBack(); await p.waitForSelector('.hs-valinnat'); await p.waitForTimeout(600); const j = await p.locator('.hs-valittu h3').innerText(); vaadi(e === j, `${e} → ${j}`); await p.locator('.hs-valitsin').scrollIntoViewIfNeeded(); await kuva(p, 'valitsin'); return j; });
    await c.close(); }

  { const { c, p } = await uusi('/fi/book/');
    await teko(T('varaussivu: kohdelinkki vie omaan kohtaansa'), async () => { const t = []; for (const k of ['rovaniemi', 'levi', 'ruka']) { await p.locator(`.hs-osiot a[href="#${k}"]`).click(); await p.waitForTimeout(900); const y = await p.locator('#' + k).evaluate((e) => e.getBoundingClientRect().top); vaadi(y >= 40 && y < 420, `${k} y=${Math.round(y)}`); t.push([k, Math.round(y)]); } await kuva(p, 'varaus-ruka'); return t; });
    await teko(T('varaussivu: jokaisella kortilla on seurattu varauslinkki'), async () => { const t = await p.locator('main a[href*="go.laplandvibes.com"]').evaluateAll((L) => L.map((a) => [a.rel, a.target, /sid=/.test(a.href)])); vaadi(t.length >= 12 && t.every((x) => /sponsored/.test(x[0]) && x[1] === '_blank' && x[2]), JSON.stringify(t.slice(0, 3)) + t.length); return t.length; });
    await c.close(); }

  { const { c, p } = await uusi('/fi/safari-companies/');
    await teko(T('yritykset: nimi vie esittelyyn'), async () => { await p.locator('a[href="#hetta-huskies"]:visible').first().click(); await p.waitForTimeout(900); const y = await p.locator('#hetta-huskies').evaluate((e) => e.getBoundingClientRect().top); vaadi(y >= 40 && y < 420, 'y=' + Math.round(y)); vaadi(await p.locator('#hetta-huskies h3').isVisible(), 'nimi ei näy'); await kuva(p, 'yritys'); return Math.round(y); });
    if (w < 700) await teko(T('yritykset: lisätiedot avautuvat'), async () => { const d = p.locator('#hetta-huskies details'); await d.locator('summary').click(); await p.waitForTimeout(300); vaadi(await d.locator('dl').isVisible(), 'tiedot eivät näy'); });
    await c.close(); }

  { const { c, p } = await uusi('/fi/husky-safari-rovaniemi/'); await teko(T('kohdeopas: nappi vie vertailuun'), async () => { await p.locator('.hs-hero a[href="#vertailu"]').click(); await p.waitForTimeout(1100); const y = await p.locator('#vertailu').evaluate((e) => Math.round(e.getBoundingClientRect().top)); vaadi(y > 20 && y < 200, 'y=' + y); const t = (await p.locator('.hs-hero .hs-levy-johdanto').innerText()).length; vaadi(t < 230, 'johdanto pitkä ' + t); return [y, t]; }); await c.close(); }

  { const { c, p, pyynnot, vastaus } = await uusi('/fi/faq/'); const L = p.locator('.lvuk form'); await p.addStyleTag({ content: '.lvk{display:none!important}' }); const lah = L.locator('button[type=submit]'); const sp = L.locator('input[type=email]'); const ok = L.locator('input[type=checkbox]');
    await teko(T('uutiskirje: tyhjä, väärä osoite ja puuttuva suostumus eivät lähde'), async () => { await lah.scrollIntoViewIfNeeded(); await lah.click(); vaadi(await sp.evaluate((e) => !e.checkValidity()), 'tyhjä kelpasi'); await sp.fill('ei-osoite'); await lah.click(); vaadi(await sp.evaluate((e) => !e.checkValidity()), 'väärä kelpasi'); await sp.fill('koe@example.com'); await lah.click(); vaadi(await ok.evaluate((e) => !e.checkValidity()), 'suostumus puuttui'); vaadi(pyynnot.length === 0, 'lähti ' + pyynnot.length); });
    await teko(T('uutiskirje: palvelimen virhe näkyy ja osoite säilyy'), async () => { vastaus.tila = 500; vastaus.runko = {}; await ok.check(); await lah.click(); await p.locator('.lvuk-virhe').waitFor({ timeout: 6000 }); vaadi((await sp.inputValue()) === 'koe@example.com', 'osoite katosi'); await kuva(p, 'kirje-virhe'); return p.locator('.lvuk-virhe').innerText(); });
    await teko(T('uutiskirje: kiitos'), async () => { vastaus.tila = 200; vastaus.runko = { success: true }; await lah.click(); await p.locator('.lvuk-valmis').waitFor({ timeout: 6000 }); await kuva(p, 'kirje-kiitos'); const r = pyynnot.at(-1).runko; vaadi(r.site && r.language === 'fi' && r.consent === true, JSON.stringify(r)); return [r.site, r.source, r.language, pyynnot.length]; });
    await c.close(); }

  { const { c, p, pyynnot } = await uusi('/fi/ethical-safaris/');
    await teko(T('kirjeikkuna: aukeaa sivun lopussa, lähettää ja kiittää'), async () => { const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < H * 0.86; y += 600) { await p.evaluate((q) => scrollTo(0, q), y); await p.waitForTimeout(60); } const k = p.locator('.lvk-kortti'); await k.waitFor({ state: 'visible', timeout: 9000 }); await kuva(p, 'ikkuna'); const r = await k.evaluate((e) => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(innerWidth - b.right), Math.round(innerHeight - b.bottom)]; }); vaadi(r.every((x) => x >= 0), 'yli reunan ' + r); await k.locator('input[type=email]').fill('koe@example.com'); await k.locator('input[type=checkbox]').check(); await k.locator('button[type=submit]').click(); await p.locator('.lvk-kiitos').waitFor({ timeout: 6000 }); await kuva(p, 'ikkuna-kiitos'); await p.keyboard.press('Escape'); await p.waitForTimeout(400); vaadi(pyynnot.length === 1, 'pyyntöjä ' + pyynnot.length); return r; });
    await c.close(); }

  { const { c, p, pyynnot } = await uusi('/fi/about/', { oikea: true }); await p.addStyleTag({ content: '.lvk{display:none!important}' });
    await teko(T('palaute: virhe tyhjästä, kiitos täytetystä'), async () => { await p.getByRole('button', { name: /Huomasitko virheen/ }).click(); const d = p.getByRole('dialog'); await d.waitFor(); await d.locator('button[type=submit]').click(); await p.waitForTimeout(300); const virhe = await d.locator('form p').last().innerText(); await kuva(p, 'palaute-virhe'); vaadi(pyynnot.length === 0, 'tyhjä lähti'); await d.locator('#cf-name').fill('Koe'); await d.locator('#cf-email').fill('koe@example.com'); await d.locator('#cf-message').fill('Koeviesti, pyyntö on siepattu.'); await d.locator('button[type=submit]').click(); await p.waitForFunction(() => { const x = document.querySelector('[role=dialog]'); return x && !x.querySelector('form'); }, null, { timeout: 9000 }); await kuva(p, 'palaute-kiitos'); return [virhe, pyynnot.length]; });
    await c.close(); }

  { const { c, p } = await uusi('/fi/types-of-safaris/');
    await teko(T('kieli: sama sivu saksaksi'), async () => { await p.locator('header button[aria-haspopup="listbox"]:visible').first().click(); await p.waitForTimeout(400); await kuva(p, 'kielet'); vaadi((await p.locator('li[role=option]').count()) === 12, 'kieliä ' + (await p.locator('li[role=option]').count())); await p.locator('li[role=option]', { hasText: 'Deutsch' }).locator('a, button').first().click(); await p.waitForURL(/\/de\/types-of-safaris/, { timeout: 8000 }); return p.locator('h1').first().innerText(); });
    if (w < 700) await teko(T('puhelimen valikko: aukeaa, vie sivulle ja sulkeutuu'), async () => { await p.locator('header button[aria-expanded]').last().click(); await p.waitForTimeout(500); await kuva(p, 'valikko'); const n = await p.locator('.hs-valikko a').count(); await p.locator('.hs-valikko a[href*="/faq"]').first().click(); await p.waitForURL(/faq/); await p.waitForTimeout(500); vaadi(!(await p.locator('.hs-valikko').first().isVisible().catch(() => false)), 'jäi auki'); return n; });
    await teko(T('verkostovalikko aukeaa'), async () => { await p.locator('.lv-eco-btn, [class*="lv-eco"] button').first().click(); await p.waitForTimeout(700); await kuva(p, 'verkosto'); });
    await c.close(); }

  { const { c, p } = await uusi('/fi/husky-safari-levi/'); await p.addStyleTag({ content: '.lvk{display:none!important}' });
    await teko(T('jaa-nappi avaa kohteet'), async () => { const n = p.locator('.hs-levy button[aria-expanded]').first(); await n.click(); await p.waitForTimeout(400); const m = await p.locator('.hs-levy ul[role=list] li').count(); vaadi(m >= 4, 'kohteita ' + m); await kuva(p, 'jaa'); return m; });
    await c.close(); }

  { const { c, p, v } = await uusi('/fi/tata-ei-ole/'); await teko(T('puuttuva sivu: 404 ja tie takaisin'), async () => { vaadi(v.status() === 404, 'tila ' + v.status()); await p.locator('a.text-white').first().click(); await p.waitForURL(/\/fi\/$/); return 404; }); await c.close(); }
}
await b.close(); console.log('VIKOJA', viat);
