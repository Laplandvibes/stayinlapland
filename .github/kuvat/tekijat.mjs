// Näkyykö tekijä tai lisenssi kuvan päällä tai vieressä: node tekijat.mjs <osoite> [kielet pilkuin, esim. fi,en]
import { chromium } from 'playwright-core';
const U = process.argv[2].replace(/\/+$/, ''), K = (process.argv[3] || process.env.KIELET || 'fi,en').split(','), t0 = Date.now();
const kartta = await (await fetch(U + '/sitemap.xml')).text(); const KAIKKI = ['fi', 'de', 'ja', 'es', 'br', 'cn', 'kr', 'fr', 'it', 'nl', 'sv'];
const kieli = (p) => { const s = p.split('/')[1]; return KAIKKI.includes(s) ? s : 'en'; };
const polut = [...kartta.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).filter((p) => K.includes(kieli(p)));
const b = await chromium.launch({ channel: 'chrome' }); const c = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US' });
await c.route('**/*', (r) => { const u = r.request().url(); return /\.(woff2?|mp4|webm)(\?|$)/.test(u) || !(u.startsWith(U) || u.startsWith('data:')) ? r.abort() : r.continue(); });
await c.addInitScript(() => { try { localStorage.setItem('lv_qa', '1'); } catch {} });
const osumat = new Map(); let n = 0, vika = []; const jono = [...polut];
await Promise.all(Array.from({ length: 8 }, async () => { const s = await c.newPage(); while (jono.length) { const p = jono.shift(); try {
  await s.goto(U + p, { waitUntil: 'domcontentloaded', timeout: 45000 }); await s.waitForSelector('h1', { timeout: 30000 }); await s.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 1000) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 20)); } }); await s.waitForTimeout(200);
  const o = await s.evaluate(() => { const R = /CC[ -]BY|CC0|Wikimedia|Pexels|Unsplash|Pixabay|(^|[\s(])(Kuva|Kuvaaja|Photo|Photo by|Foto|Bild|Credit|写真|撮影|사진|摄影)\s?[:：]/; const w = document.createTreeWalker(document.body, 4), out = []; let t;
    while ((t = w.nextNode())) { const s = t.data.replace(/\s+/g, ' ').trim(); if (!s || !R.test(s)) continue; const e = t.parentElement; if (e.closest('script,style,noscript')) continue; if (e.closest('details:not([open])') && !e.closest('summary')) continue; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); if (r.width < 2 || r.height < 2 || cs.visibility === 'hidden' || cs.opacity === '0') continue; const f = e.closest('footer'); out.push((f ? '[alaosa] ' : '') + s.slice(0, 140)); } return out; });
  n++; for (const x of o) { if (!osumat.has(x)) osumat.set(x, new Set()); osumat.get(x).add(p); } } catch (e) { vika.push(p + ' ' + String(e).split('\n')[0].slice(0, 100)); } } await s.close(); }));
await b.close(); console.log(`TEKIJÄT ${U}: ${n}/${polut.length} sivua (${K.join(', ')}), näkyviä mainintoja ${osumat.size}, virheitä ${vika.length}, ${Math.round((Date.now() - t0) / 1000)} s`);
[...osumat].sort((x, y) => y[1].size - x[1].size).slice(0, 60).forEach(([k, v]) => console.log(`  ${v.size} sivua | ${k} | ${[...v].slice(0, 3).join(', ')}`)); vika.slice(0, 8).forEach((v) => console.log('  !', v));
