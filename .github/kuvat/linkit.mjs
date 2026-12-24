// Koko sivuston linkkitarkistus: node linkit.mjs <osoite>
// Avaa jokaisen sivukartan sivun selaimessa, kerää kaikki linkit (myös valikoista), tarkistaa sisäiset linkit, _redirects-ohjaukset ja yläpalkin leveyden.
import { chromium } from 'playwright-core'; 
const U = process.argv[2].replace(/\/+$/, ''), OMA = 'https://stayinlapland.com', RINNAN = +(process.env.RINNAN || 8), t0 = Date.now();
const kaikki = async (lista, tee, n = 24) => { const j = [...lista]; await Promise.all(Array.from({ length: n }, async () => { while (j.length) await tee(j.shift()); })); };
const hae = async (u, o = {}) => { for (let i = 0; ; i++) { try { return await fetch(u, { redirect: 'manual', ...o }); } catch (e) { if (i > 2) throw e; await new Promise((r) => setTimeout(r, 700)); } } };
const kartta = await (await hae(U + '/sitemap.xml')).text(); const polut = [...kartta.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const KIELET = ['', '/fi', '/de', '/ja', '/es', '/br', '/cn', '/kr', '/fr', '/it', '/nl', '/sv'];
console.log(`sivukartassa ${polut.length} sivua, joista kohdesivuja ${polut.filter((p) => p.includes('/destinations/')).length}, hreflang-viittauksia kohdesivuihin ${(kartta.match(/\/destinations\//g) || []).length}`);
// 1) Raaka HTML
const raaka = {}, vikaraaka = []; await kaikki(polut, async (p) => { const r = await hae(U + p); const h = await r.text(); if (r.status !== 200) vikaraaka.push(`${r.status} ${p}`); if (h.includes('/destinations/')) vikaraaka.push(`HTML mainitsee kohdesivun ${p}`); raaka[p] = [...h.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => m[1]); });
console.log('raaka HTML:', vikaraaka.length ? vikaraaka.slice(0, 20).join('\n  ') : `${polut.length} sivua 200, ei mainintoja kohdesivuista`);
// 2) Selaimessa piirtyneet linkit
const b = await chromium.launch({ channel: 'chrome' }); const linkit = new Map(), virheet = []; const lisaa = (h, p) => { const k = h.split('#')[0]; if (!/^https?:/.test(k)) return; if (!linkit.has(k)) linkit.set(k, new Set()); linkit.get(k).add(p); };
for (const [p, l] of Object.entries(raaka)) for (const h of l) try { lisaa(new URL(h, OMA + p).href.replace(OMA, U), p); } catch {}
const c = await b.newContext({ viewport: { width: 1600, height: 1000 }, locale: 'en-US' });
await c.route('**/*', (r) => { const q = r.request(); const u = q.url(); return /\.(webp|avif|png|jpe?g|woff2?|mp4)(\?|$)/.test(u) || !(u.startsWith(U) || u.startsWith('data:')) ? r.abort() : r.continue(); });
await c.addInitScript(() => { try { localStorage.setItem('lv_locale_choice', 'x'); localStorage.setItem('lv_qa', '1'); } catch {} });
const keraa = (s) => s.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.href));
let maara = 0; const jono = [...polut];
await Promise.all(Array.from({ length: RINNAN }, async () => { const s = await c.newPage(); s.on('pageerror', (e) => virheet.push(`${s.url().replace(U, '')} ${String(e).slice(0, 140)}`)); while (true) { const p = jono.shift(); if (!p) break;
  try { await s.goto(U + p, { waitUntil: 'domcontentloaded', timeout: 45000 }); await s.waitForSelector('main h1, h1', { timeout: 30000 }); await s.waitForFunction(() => document.querySelectorAll('footer a').length > 3, null, { timeout: 15000 });
    await s.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 900) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 25)); } }); await s.waitForTimeout(250);
    const tuli = new URL(s.url()).pathname; if (tuli !== p) virheet.push(`${p} päätyi osoitteeseen ${tuli}`); for (const h of await keraa(s)) lisaa(h, p); maara++; } catch (e) { virheet.push(`${p} ${String(e).split('\n')[0].slice(0, 140)}`); } } await s.close(); }));
// 3) Valikot auki 12 kielellä: tietokone ja puhelin, yläpalkin mitat
const nimet = {}, mitat = [];
await kaikki(KIELET, async (k) => { const s = await c.newPage(); try { const lev = ['/fr', '/it', '/nl', '/de'].includes(k) ? 1536 : 1280; await s.setViewportSize({ width: lev, height: 900 }); await s.goto(U + k + '/', { waitUntil: 'domcontentloaded' }); await s.waitForSelector('header nav button[aria-haspopup]', { timeout: 30000 });
  const m = await s.evaluate(() => { const n = document.querySelector('header nav').getBoundingClientRect(), v = document.querySelector('header .lv-navvasen').getBoundingClientRect(), o = document.querySelector('header nav').nextElementSibling.getBoundingClientRect(); const kork = [...document.querySelectorAll('header nav > a, header nav > div > button')].map((e) => Math.round(e.getBoundingClientRect().height)); return { vasen: Math.round(n.left - v.right), oikea: Math.round(o.left - n.right), kork: [...new Set(kork)].join('/'), yli: document.documentElement.scrollWidth - innerWidth, loppu: Math.round(innerWidth - o.right) }; });
  mitat.push(`${k || '/en'} ${lev}px: logosta riviin ${m.vasen}, rivistä nappiin ${m.oikea}, reunaan ${m.loppu}, korkeudet ${m.kork}, ylivuoto ${m.yli}`);
  const napit = s.locator('header nav button[aria-haspopup]'); for (let i = 0; i < await napit.count(); i++) { await napit.nth(i).click(); await s.waitForTimeout(120); for (const h of await keraa(s)) lisaa(h, `${k || '/'} valikko`); if (i === 1) nimet[k || '/en'] = `${(await napit.nth(i).innerText()).trim()}: ` + (await s.locator('header nav .st-alavalikko a').evaluateAll((x) => x.map((a) => `${a.textContent.trim()} ${a.getAttribute('href')}`))).join(' | '); }
  await s.setViewportSize({ width: 390, height: 844 }); await s.locator('header button[aria-expanded]:not([aria-haspopup])').last().click(); await s.waitForTimeout(200); for (const h of await keraa(s)) lisaa(h, `${k || '/'} puhelinvalikko`); } catch (e) { virheet.push(`valikko ${k || '/en'} ${String(e).split('\n')[0].slice(0, 160)}`); } await s.close(); }, 4);
await b.close();
console.log(`selaimessa ${maara}/${polut.length} sivua, virheitä ${virheet.length}`); virheet.slice(0, 25).forEach((v) => console.log('  !', v));
console.log('PAIKKAKUNTAVALIKKO'); Object.entries(nimet).forEach(([k, v]) => console.log(' ', k, v)); console.log('YLÄPALKKI'); mitat.sort().forEach((m) => console.log(' ', m));
// 4) Linkkien tila
const sis = [...linkit.keys()].filter((h) => h.startsWith(U) || h.startsWith(OMA)), sisar = [...linkit.keys()].filter((h) => /^https:\/\/(www\.)?lapland[a-z]*\.(com|fi|blog|online)\//.test(h) || /^https:\/\/lapland\.blog\//.test(h)); const huonot = [];
const vanhat = [...linkit.keys()].filter((h) => h.includes('/destinations/') && (h.startsWith(U) || h.startsWith(OMA)));
await kaikki(sis, async (h) => { const u = h.replace(OMA, U); const r = await hae(u); if (r.status === 200) return; const l = r.headers.get('location') || ''; const kohde = l ? new URL(l, u).href : ''; if ([301, 307, 308].includes(r.status) && kohde.replace(/\/$/, '') === u.replace(/\/$/, '')) return; huonot.push(`${r.status} ${u.replace(U, '')} ${kohde.replace(U, '')} <- ${[...linkit.get(h)].slice(0, 4).join(', ')} (${linkit.get(h).size})`); });
await kaikki(sisar, async (h) => { try { let r = await hae(h, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (link check)' }, signal: AbortSignal.timeout(20000) }); if (r.status >= 400 && r.status !== 403 && r.status !== 429) huonot.push(`SISAR ${r.status} ${h} <- ${[...linkit.get(h)].slice(0, 3).join(', ')} (${linkit.get(h).size})`); } catch (e) { huonot.push(`SISAR ei vastaa ${h} ${String(e).slice(0, 60)}`); } }, 10);
console.log(`linkkejä ${linkit.size}: omia ${sis.length}, verkoston ${sisar.length}. Kohdesivuille osoittavia ${vanhat.length}`); vanhat.slice(0, 20).forEach((h) => console.log('  VANHA', h, [...linkit.get(h)].slice(0, 4).join(', '))); console.log(`rikki ${huonot.length}`); huonot.slice(0, 40).forEach((h) => console.log('  ', h));
// 5) Kohdesivujen ohjaukset
const KOHDE = { rovaniemi: 'rentals/rovaniemi/', levi: 'rentals/kittila-levi/', saariselka: 'rentals/ivalo-inari/', inari: 'rentals/ivalo-inari/', yllas: 'rentals/' }; const viat = []; let ok = 0;
await kaikki(KIELET.flatMap((k) => Object.entries(KOHDE).flatMap(([s, o]) => ['', '/'].map((v) => [`${k}/destinations/${s}${v}`, `${k}/${o}`]))), async ([a, z]) => { const r = await hae(U + a); const l = r.headers.get('location') || ''; const k = l && new URL(l, U).pathname; const x = k ? (await hae(U + k)).status : 0; if (r.status === 301 && k === z && x === 200) ok++; else viat.push(`${a} -> ${r.status} ${l} (${x}), piti ${z}`); });
console.log(`ohjauksia oikein ${ok}/120`); viat.slice(0, 20).forEach((v) => console.log('  ', v)); for (const p of ['/destinations/', '/fi/destinations/foo/']) console.log('tuntematon', p, (await hae(U + p)).status);
console.log(`aikaa ${Math.round((Date.now() - t0) / 1000)} s`);
