// Rivitysmittari: pysyykö kesto, kellonaika, päiväväli, hinta ja luku yksikköineen yhdellä rivillä (SAANNOT.md, 1.1.2027).
//   node rivitys.mjs sivusto.fi 0/4 ulos.json [--osoite https://esikatselu...] [--kaikki] [--polku /fi/blog/]
// Ajetaan GitHubissa, käynnistys: rivitys-github.py. Ei lähetä mitään, muut kuin GET-pyynnöt pysäytetään.
import { chromium } from 'playwright-core';
import { writeFileSync } from 'node:fs';
import { MITTA } from './mitta.mjs';
const a = process.argv.slice(2), arvo = (n) => (a.includes(n) ? a[a.indexOf(n) + 1] : null);
const d = a[0], [osa, osia] = a[1].split('/').map(Number), P = (arvo('--osoite') || 'https://' + d).replace(/\/+$/, ''), KAIKKI = a.includes('--kaikki'), ALKU = arvo('--polku');
const LEVEYDET = [360, 390, 430, 1280, 2560]; // 2560 vain sivuilla, joilla on taulukko
const KIELET = new Set('en fi sv de fr es it nl ja zh ko pt br cn kr jp'.split(' '));
const kieli = (p) => { const k = p.split('/')[1]?.toLowerCase().split('-')[0]; return KIELET.has(k) ? k : 'en'; };
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36';
const hae = async (u) => { try { return await (await fetch(u, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) })).text(); } catch { return ''; } };
const loc = (x) => [...x.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => new URL(m[1]).pathname);
let x = await hae(P + '/sitemap.xml'), polut = loc(x);
if (x.includes('<sitemapindex')) polut = (await Promise.all(polut.slice(0, 60).map((p) => hae(P + p)))).flatMap(loc);
polut = [...new Set(polut.length ? polut : ['/'])].filter((p) => !ALKU || p.startsWith(ALKU) || p.includes(ALKU));
if (!KAIKKI) { // suomi, englanti ja saksa (pisimmät sanat), enintään 40 sivua kieltä kohti tasaisin välein
  polut = ['en', 'fi', 'de'].flatMap((k) => { const l = polut.filter((p) => kieli(p) === k); return l.length > 40 ? Array.from({ length: 40 }, (_, i) => l[Math.floor((i * l.length) / 40)]) : l; });
}
const omat = polut.filter((_, i) => i % osia === osa), viat = [], vierii = [], virheet = [], taulukot = []; let avattu = 0, tarkistettu = 0; const valmiit = new Set();
const selain = await chromium.launch({ channel: 'chrome' });
const yksi = async (p) => {
  const ctx = await selain.newContext({ viewport: { width: 390, height: 900 }, isMobile: false, hasTouch: true, serviceWorkers: 'block', userAgent: UA }), s = await ctx.newPage();
  await s.route('**/*', (r) => (r.request().method() !== 'GET' || ['media', 'image'].includes(r.request().resourceType()) ? r.abort() : r.continue()));
  try {
    await s.goto(P + p, { waitUntil: 'domcontentloaded', timeout: 30000 }); await s.waitForSelector('h1', { timeout: 15000 }); await s.waitForTimeout(700);
    await s.evaluate(async () => { for (let y = 0, h = document.documentElement.scrollHeight; y < h && y < 30000; y += 1800) { scrollTo(0, y); await new Promise((q) => setTimeout(q, 25)); } document.querySelectorAll('main details').forEach((e) => { e.open = true; }); await document.fonts.ready; });
    await s.waitForTimeout(300);
    for (const W of LEVEYDET) {
      if (W === 2560 && !(await s.$('main :is(table,[role=table])'))) continue;
      await s.setViewportSize({ width: W, height: 900 }); await s.waitForTimeout(120);
      const r = await s.evaluate(MITTA); tarkistettu += r.maara;
      for (const v of r.viat) viat.push([p, W, ...v]); for (const t of r.vierii) vierii.push([p, W, t]); if (W === 390) for (const t of r.taulukot ?? []) taulukot.push([p, ...t]);
    }
    avattu++; valmiit.add(p);
  } catch (e) { virheet.push(`${p}: ${String(e).slice(0, 90)}`); }
  await ctx.close();
};
const jono = [...omat]; await Promise.all(Array.from({ length: 6 }, async () => { while (jono.length) { const p = jono.shift(); await Promise.race([yksi(p), new Promise((q) => { const a = setTimeout(() => { if (!valmiit.has(p)) virheet.push(`${p}: JUMI, ei valmis 90 sekunnissa`); q(); }, 90000); a.unref(); })]); } }));
await Promise.race([selain.close(), new Promise((q) => setTimeout(q, 10000))]);
writeFileSync(a[2], JSON.stringify({ sivusto: d, osoite: P, sivuja: omat.length, avattu, tarkistettu, viat, vierii, virheet, taulukot }));
console.log(d, a[1], omat.length, avattu, tarkistettu, viat.length);
process.exit(0);
