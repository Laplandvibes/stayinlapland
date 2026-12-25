// Lomakkeet, haut ja takaisin-nappi elävällä sivulla niin, ettei mitään lähde: palvelinfunktiot, kumppanilinkit ja
// robottitarkistus vastataan tässä. Lista tehdään ohjelmalla tee-lomakkeet.mjs.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const { ajot } = JSON.parse(readFileSync('lista.json', 'utf8'));
mkdirSync('ulos', { recursive: true });
const selain = await chromium.launch({ channel: 'chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ESTA = /(umami|clarity\.ms|googletagmanager\.com|google-analytics\.com|doubleclick|facebook\.(com|net)|tpwdg|travelpayouts|tp\.media|cloudflareinsights)/;
const ALUE = { fi: 'fi-FI', en: 'en-GB', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE', br: 'pt-BR', cn: 'zh-CN' };
const OMA = /(^|\.)(lapland[\w-]*|stayinlapland)\.(com|fi|online|blog)$|\.pages\.dev$|^example\.com$/;
const Askel = Object.getPrototypeOf(async () => {}).constructor;
const tulos = []; const jarj = ajot.map((x) => x.nimi);
// Talletus jokaisen ajon jälkeen: jos työn aikaraja tulee vastaan, valmiit tulokset ovat tallessa.
const talleta = () => writeFileSync('ulos/tulos.json', JSON.stringify([...tulos].sort((x, y) => jarj.indexOf(x.nimi) - jarj.indexOf(y.nimi)), null, 1));
const OTSAKKEET = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
const ROBOTTI = `(() => { let o; window.turnstile = { render: (e, x) => { o = x; setTimeout(() => x.callback('TESTI-TOKEN'), 60); return 'w1'; }, reset: () => setTimeout(() => o && o.callback('TESTI-TOKEN'), 60), remove: () => {}, getResponse: () => 'TESTI-TOKEN' }; window.__lvTurnstileReady && window.__lvTurnstileReady(); })();`;

async function yksi(a) {
  const puhelin = a.w < 600;
  const ctx = await selain.newContext({
    viewport: { width: a.w, height: puhelin ? 844 : 900 }, isMobile: puhelin || !!a.kosketus, hasTouch: puhelin || !!a.kosketus,
    locale: ALUE[a.kieli] ?? 'en-GB', timezoneId: 'Europe/Helsinki', reducedMotion: a.liike ? 'no-preference' : 'reduce',
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const kori = { pyynnot: [], kumppanit: [], ulos: [], virheet: [], vastaukset: { ...(a.vastaukset ?? {}) } };
  // Evästeet ja ikkunat vastattu valmiiksi, ellei ajo testaa juuri niitä.
  if (!a.puhdas) await ctx.addInitScript(() => {
    try {
      const n = location.hostname.replace(/^www\./, '').split('.');
      for (const k of new Set([n[0], n.slice(0, 2).join(''), n.slice(0, 2).join('_')])) localStorage.setItem(`${k}_cookie_consent`, 'declined');
      for (const k of ['lv_eco_hint_seen', 'lv_eco_hint_seen_2']) localStorage.setItem(k, '1'); localStorage.setItem('lv_locale_choice', 'en');
      localStorage.setItem('lv_geo_prompt_dismissed', String(Date.now()));
      const g = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { return /newsletter|popup|session_shown/i.test(k) && this === window.sessionStorage ? '1' : g.call(this, k); };
    } catch { /* */ }
  });
  if (a.evasteet) await ctx.addInitScript(() => { try { const n = location.hostname.replace(/^www\./, '').split('.'); for (const k of new Set([n[0], n.slice(0, 2).join(''), n.slice(0, 2).join('_')])) localStorage.setItem(`${k}_cookie_consent`, 'declined'); } catch { /* */ } });
  await ctx.route((u) => ESTA.test(u.href) && !OMA.test(u.hostname), (r) => r.abort());  // oma tiedosto travelpayouts-*.js ei saa estyä (huomattu 25.12.2026)
  await ctx.route((u) => u.hostname === 'challenges.cloudflare.com', (r) => (kori.vastaukset.robotti === 'esta' ? r.abort() : r.fulfill({ status: 200, contentType: 'text/javascript', body: ROBOTTI })));
  // Kumppanin sivua ei avata: osoite talteen ja tyhjä sivu tilalle, jotta mikään klikkaus ei näy kumppanille.
  await ctx.route((u) => u.hostname === 'go.laplandvibes.com', (r) => {
    const q = r.request();
    if (q.resourceType() !== 'document') return r.continue();
    kori.kumppanit.push(q.url()); return r.fulfill({ status: 200, contentType: 'text/html', body: '<h1>kumppani</h1>' });
  });
  await ctx.route((u) => /\/functions\/v1\//.test(u.pathname), (r) => {
    const q = r.request(); const nimi = new URL(q.url()).pathname.split('/').pop();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: OTSAKKEET });
    if (q.method() === 'GET') return r.continue();
    let runko; try { runko = JSON.parse(q.postData() ?? '{}'); } catch { runko = String(q.postData()).slice(0, 300); }
    if (runko?.turnstileToken) runko.turnstileToken = 'on';
    kori.pyynnot.push({ nimi, runko });
    const v = kori.vastaukset[nimi] ?? { tila: 200, runko: { ok: true, success: true } };
    if (v.tila === 'katko') return r.abort();
    return r.fulfill({ status: v.tila, contentType: 'application/json', headers: OTSAKKEET, body: JSON.stringify(v.runko) });
  });
  await ctx.route((u) => /\/rest\/v1\//.test(u.pathname), (r) => (['GET', 'HEAD'].includes(r.request().method()) ? r.continue() : r.fulfill({ status: r.request().method() === 'OPTIONS' ? 204 : 201, headers: OTSAKKEET, contentType: 'application/json', body: '[]' })));
  // Esikatselu tuotannon osoitteella: sama verkkotunnus kuin julkaisussa, sisältö esikatselusta (robottitarkistus ja evästeavain toimivat kuten oikeasti).
  if (a.peili) await ctx.route((u) => u.origin === a.peili.tuotanto, async (r) => {
    const q = r.request(); if (!['GET', 'HEAD'].includes(q.method())) return r.fallback(); const u = new URL(q.url());
    try { const v = await ctx.request.fetch(a.peili.esikatselu + u.pathname + u.search, { method: q.method(), maxRedirects: 0, headers: { 'accept-language': q.headers()['accept-language'] ?? '' } }); const h = v.headers(); if (h.location) h.location = h.location.replace(a.peili.esikatselu, a.peili.tuotanto); return r.fulfill({ status: v.status(), headers: h, body: await v.body() }); } catch { return r.abort(); }
  });
  // Viimeinen este (25.12.2026): mikään lähettävä pyyntö ei lähde, vaikka sivustolla olisi oma välikäsi (esim. /api/newsletter).
  await ctx.route('**/*', (r) => {
    const q = r.request(); if (['GET', 'HEAD'].includes(q.method())) return r.fallback();
    const u = new URL(q.url()); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: OTSAKKEET });
    if (/\/rest\/v1\//.test(u.pathname)) return r.fulfill({ status: 201, headers: OTSAKKEET, contentType: 'application/json', body: '[]' });
    if (/challenges\.cloudflare\.com/.test(u.hostname)) return r.fulfill({ status: 200, body: '' });
    const viim = u.pathname.split('/').pop(); const nimi = viim === 'newsletter' ? 'send-welcome-email' : viim;
    let runko; try { runko = JSON.parse(q.postData() ?? '{}'); } catch { runko = String(q.postData()).slice(0, 200); }
    if (runko?.turnstileToken) runko.turnstileToken = 'on';
    if (/collect|cdn-cgi|rum|beacon/.test(u.pathname)) return r.fulfill({ status: 204, body: '' });
    kori.pyynnot.push({ nimi, osoite: u.origin + u.pathname, runko });
    const v = kori.vastaukset[nimi] ?? { tila: 200, runko: { ok: true, success: true } };
    return v.tila === 'katko' ? r.abort() : r.fulfill({ status: v.tila, contentType: 'application/json', headers: OTSAKKEET, body: JSON.stringify(v.runko) });
  });
  // Ulkoinen sivusto (kumppani, VR, Google Maps) pääsivuna: osoite talteen ja tyhjä sivu tilalle, jotta koe ei näy heille käyntinä.
  await ctx.route('**/*', (r) => {
    const q = r.request(); if (q.method() !== 'GET' || q.resourceType() !== 'document') return r.fallback();
    const u = new URL(q.url()); let paasivu = true; try { paasivu = q.frame().parentFrame() === null; } catch { /* uuden välilehden ensimmäinen pyyntö */ }
    if (!paasivu || OMA.test(u.hostname) || !/^https?:$/.test(u.protocol)) return r.fallback();
    kori.ulos.push(q.url()); return r.fulfill({ status: 200, contentType: 'text/html', body: '<h1>ulkoinen</h1>' });
  });
  const s = await ctx.newPage();
  s.on('pageerror', (e) => kori.virheet.push(`sivuvirhe ${String(e.message).slice(0, 160)}`));
  s.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED|ERR_BLOCKED|net::|Failed to load resource/.test(m.text())) kori.virheet.push(`konsoli ${m.text().slice(0, 160)}`); });
  const uudet = []; ctx.on('page', (p) => { if (p !== s) uudet.push(p); });
  let kuvia = 0;
  const apu = {
    ...kori,
    odota: (ms) => s.waitForTimeout(ms),
    vastaa: (nimi, tila, runko = {}) => { kori.vastaukset[nimi] = { tila, runko }; },
    pyynto: () => kori.pyynnot.at(-1) ?? null,
    kuva: async (nimi, sel) => { kuvia++; const p = `ulos/${a.nimi}--${String(kuvia).padStart(2, '0')}-${nimi}.jpg`; await (sel ? s.locator(sel).first() : s).screenshot({ path: p, type: 'jpeg', quality: 80 }).catch(() => {}); },
    // Valinnat, kentät, osoite ja vierityksen kohta yhdellä kutsulla, jotta ennen ja jälkeen voi verrata.
    tila: () => s.evaluate(() => {
      const nakyy = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
      const nimi = (e) => (e.getAttribute('aria-label') || e.innerText || e.name || e.id || '').trim().replace(/\s+/g, ' ').slice(0, 40);
      return {
        osoite: location.pathname + location.search + location.hash, y: Math.round(scrollY), h1: document.querySelector('h1')?.innerText.replace(/\s+/g, ' ').trim().slice(0, 80),
        painettu: [...document.querySelectorAll('main [aria-pressed="true"], main [aria-selected="true"]')].filter(nakyy).map(nimi).slice(0, 12),
        listat: [...document.querySelectorAll('main select')].filter(nakyy).map((e) => e.selectedOptions[0]?.text ?? '').slice(0, 8),
        kentat: [...document.querySelectorAll('main input:not([type=hidden]):not([type=checkbox]):not([type=radio]), main textarea')].filter(nakyy).map((e) => e.value).slice(0, 10),
        valitut: [...document.querySelectorAll('main input[type=radio]:checked, main input[type=checkbox]:checked')].map((e) => e.value).slice(0, 6),
      };
    }),
    teksti: (sel) => s.locator(sel).first().innerText({ timeout: 4000 }).then((t) => t.replace(/\s+/g, ' ').trim().slice(0, 400)).catch(() => null),
    nakyy: (sel) => s.locator(sel).first().isVisible().catch(() => false),
    takaisin: async () => { await s.goBack({ waitUntil: 'domcontentloaded', timeout: 20_000 }).catch(() => {}); await s.waitForTimeout(1500); },
    valmis: async (url) => { await s.goto(url, { waitUntil: 'networkidle', timeout: 45_000 }).catch(() => s.waitForTimeout(3000)); await s.waitForTimeout(900); },
    uusiSivu: async () => { await s.waitForTimeout(1200); const p = uudet.at(-1); return p ? p.url() : null; },
  };
  const r = { nimi: a.nimi, virheet: kori.virheet };
  try {
    await apu.valmis(a.url);
    r.tulos = await Promise.race([new Askel('s', 'a', 'p', a.koodi)(s, apu, a.arvot ?? {}), new Promise((_, h) => setTimeout(() => h(new Error('aika loppui')), a.aikaraja ?? 110_000))]);
  } catch (e) { r.virhe = String(e.message).split('\n').slice(0, 3).join(' ').slice(0, 400); await apu.kuva('virhe'); }
  r.virheet = [...new Set(kori.virheet)].slice(0, 6);
  if (kori.pyynnot.length) r.pyynnot = kori.pyynnot; if (kori.kumppanit.length) r.kumppanit = kori.kumppanit; if (kori.ulos.length) r.ulos = kori.ulos;
  tulos.push(r); talleta(); await ctx.close().catch(() => {});
}
const jono = [...ajot]; console.log(jono.length, 'ajoa');
await Promise.all(Array.from({ length: 6 }, async () => { while (jono.length) await yksi(jono.shift()); }));
await selain.close();
talleta();
