// Jokainen sivu selaimessa: näkyvä pääotsikko, väliotsikot, yläkuva, ylivuoto, rikkinäiset kuvat ja virheet. Ei klikkauksia, ei lähetyksiä.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const { sivut } = JSON.parse(readFileSync('lista.json', 'utf8')); mkdirSync('ulos', { recursive: true });
const selain = await chromium.launch({ channel: 'chrome' }); const tulos = [];
const ESTA = /(umami|clarity\.ms|googletagmanager\.com|google-analytics\.com|doubleclick|getyourguide\.com|facebook\.(com|net)|tpwdg|travelpayouts|tp\.media|cloudflareinsights)/;
const jono = [...sivut];
await Promise.all(Array.from({ length: 7 }, async () => {
  while (jono.length) {
    const [url, w] = jono.shift(); const ctx = await selain.newContext({ viewport: { width: w, height: w < 600 ? 844 : w >= 2000 ? 1270 : 900 }, isMobile: w < 600, hasTouch: w < 600, locale: 'fi-FI', reducedMotion: 'reduce', extraHTTPHeaders: { 'X-LV-QA': '1' } });
    await ctx.addInitScript(() => { try { localStorage.setItem('laplandflights_cookie_consent', 'declined'); localStorage.setItem('lv_locale_choice', 'en'); localStorage.setItem('lv_eco_hint_seen', '1'); localStorage.setItem('lv_eco_hint_seen_2', '1'); localStorage.setItem('lv_app_promo_seen', '1'); } catch { /* */ } });
    await ctx.route((u) => ESTA.test(u.hostname), (r) => r.abort()); await ctx.route('**/*', (r) => (['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.fallback() : r.fulfill({ status: 204, body: '' })));
    const s = await ctx.newPage(); const virheet = []; s.on('pageerror', (e) => virheet.push(String(e.message).slice(0, 120))); s.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith('https://laplandflights.fi')) virheet.push(`${r.status()} ${new URL(r.url()).pathname}`); });
    const t = { url, w };
    try {
      await s.goto(url, { waitUntil: 'load', timeout: 40_000 }); await s.waitForSelector('main h1', { timeout: 15_000 }); await s.evaluate(() => document.fonts.ready); await s.waitForTimeout(350);
      Object.assign(t, await s.evaluate(async () => {
        document.documentElement.style.scrollBehavior = 'auto'; for (let y = 0; y < document.documentElement.scrollHeight; y += 1400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 45)); } scrollTo(0, 0); await new Promise((r) => setTimeout(r, 150));
        const x = (e) => e.innerText.replace(/\s+/g, ' ').trim(); const d = document.documentElement; const nak = (e) => e.getClientRects().length > 0;
        const h1 = document.querySelector('main h1'); const isot = [...document.images].map((i) => [i, i.getBoundingClientRect()]).filter(([, b]) => b.width > 250 && b.height > 120 && b.top + scrollY < 760).map(([i]) => (i.currentSrc || i.src).replace(location.origin, ''));
        return { lang: d.lang, h1: x(h1), h2: [...document.querySelectorAll('main h2')].filter(nak).map(x), ylakuva: isot.slice(0, 2), yli: d.scrollWidth - d.clientWidth, h1yli: h1.scrollWidth > h1.clientWidth + 1, rikki: [...document.images].filter((i) => nak(i) && i.complete && !i.naturalWidth).map((i) => i.src.slice(-80)), korkeus: d.scrollHeight, title: document.title };
      }));
    } catch (e) { t.virhe = String(e.message).split('\n')[0].slice(0, 160); }
    t.virheet = [...new Set(virheet)].slice(0, 4); tulos.push(t); await ctx.close();
  }
}));
await selain.close(); writeFileSync('ulos/tulos.json', JSON.stringify(tulos.map((t) => ({ nimi: `${t.w} ${t.url.replace('https://laplandflights.fi', '')}`, ...t }))));
