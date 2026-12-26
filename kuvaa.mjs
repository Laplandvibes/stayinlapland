import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const { pohja, kuvat } = JSON.parse(readFileSync('lista.json', 'utf8'));
mkdirSync('ulos', { recursive: true });
const selain = await chromium.launch({ channel: 'chrome' });
const tulos = [];
const ESTA = /(umami|clarity\.ms|googletagmanager\.com|google-analytics\.com|doubleclick|getyourguide\.com|facebook\.(com|net)|tpwdg|travelpayouts|tp\.media)/;
async function yksi(k) {
  const puhelin = k.w < 600;
  const ctx = await selain.newContext({ viewport: { width: k.w, height: k.h ?? (puhelin ? 844 : k.w >= 2000 ? 1270 : 800) }, deviceScaleFactor: k.dpr ?? (puhelin ? 2 : 1), isMobile: puhelin, hasTouch: puhelin, locale: /\/fi(\/|$)/.test(k.url) ? 'fi-FI' : 'en-GB', timezoneId: 'Europe/Helsinki', reducedMotion: 'reduce', ...(k.reitit ? { serviceWorkers: 'block' } : {}) });
  await ctx.addInitScript((kysy) => { try { const g = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { return /newsletter|popup|kirje|lvk|session_shown|app_promo_seen|eco_hint_seen|locale_choice/i.test(k) ? '1' : g.call(this, k); }; localStorage.setItem('lv_app_promo_seen', '1'); sessionStorage.setItem('lv_newsletter_shown', '1'); sessionStorage.setItem('newsletter_popup_shown', '1'); if (!kysy) { const n = location.hostname.replace(/^www\./, '').split('.'); for (const a of new Set(['laplandvibes', n[0], n.slice(0, 2).join(''), n.slice(0, 2).join('_'), n[1]])) localStorage.setItem(`${a}_cookie_consent`, 'declined'); } for (const a of ['lv_eco_hint_seen', 'lv_eco_hint_seen_2']) localStorage.setItem(a, '1'); localStorage.setItem('lv_geo_prompt_dismissed', String(Date.now())); } catch { /* */ } }, !!k.evaste);
  await ctx.route((u) => ESTA.test(u.href) && u.origin !== new URL(pohja).origin, (r) => r.abort());  // oma tiedosto travelpayouts-*.js ei saa estyä
  for (const [osoite, runko] of k.reitit ?? []) await ctx.route((u) => u.pathname === osoite, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(runko) }));
  const sivu = await ctx.newPage(); const virheet = [];
  sivu.on('pageerror', (e) => virheet.push(String(e.message).slice(0, 200)));
  sivu.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(pohja)) virheet.push(`${r.status()} ${r.url().slice(pohja.length)}`); });
  const r = { nimi: k.nimi };
  try {
    await sivu.goto((/^(https?|data):/.test(k.url) ? '' : pohja) + k.url, { waitUntil: 'networkidle', timeout: 45_000 }).catch(() => sivu.waitForTimeout(3000));
    await sivu.evaluate(() => document.fonts.ready);
    await sivu.addStyleTag({ content: '* { content-visibility: visible !important; } [class*="lvk-"], [role="dialog"] { display: none !important; }' }).catch(() => {});
    if (k.koko !== false) await sivu.evaluate(() => { for (const i of document.querySelectorAll('img[loading=lazy]')) i.loading = 'eager'; });
    if (k.koko !== false) { await sivu.evaluate(async () => { document.documentElement.style.scrollBehavior = 'auto'; for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((o) => setTimeout(o, 90)); } window.scrollTo(0, 0); }); await sivu.waitForTimeout(900); }
    for (const t of k.teot ?? []) {
      if (t.klikkaa) await sivu.locator(t.klikkaa).first().click({ timeout: 8000 });
      if (t.kirjoita) await sivu.locator(t.kirjoita[0]).first().fill(t.kirjoita[1]);
      if (t.vierita) await sivu.evaluate((v) => { const e = typeof v === 'string' ? document.querySelector(v) : null; window.scrollTo({ top: e ? e.getBoundingClientRect().top + scrollY - 80 : v, behavior: 'instant' }); }, t.vierita);
      if (t.sisalla) await sivu.evaluate(([v, y]) => { document.querySelector(v).scrollTop = y; }, t.sisalla);
      await sivu.waitForTimeout(t.odota ?? 700);
    }
    r.mitat = await sivu.evaluate(() => {
      const d = document.documentElement; const pienet = new Set(); const yli = [];
      const w = document.createTreeWalker(document.querySelector('main') ?? document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) { const t = n.textContent.trim(); const e = n.parentElement; if (!t || !e || !e.getClientRects().length) continue; const s = getComputedStyle(e); if (parseFloat(s.fontSize) < 14.5 && s.visibility !== 'hidden') pienet.add(`${s.fontSize} ${t.slice(0, 40)}`); }
      for (const e of document.querySelectorAll('main *')) { const b = e.getBoundingClientRect(); if (b.width && b.right > d.clientWidth + 1 && !e.closest('.mi-saat > ul, .mi-sivustot, .hs-naytot')) { yli.push(`${e.tagName}.${String(e.className).slice(0, 40)} ${Math.round(b.right)}`); if (yli.length > 5) break; } }
      const osat = [...document.querySelectorAll('main > section, main > .ev-sivu > section')].map((s) => [s.id || String(s.className).slice(0, 20), Math.round(s.getBoundingClientRect().height)]);
      const rikki = [...document.images].filter((i) => i.getClientRects().length && i.complete && !i.naturalWidth).map((i) => i.src.slice(-70));
      const h1 = document.querySelector('h1');
      const ylakuvat = [...document.images].map((i) => [i, i.getBoundingClientRect()]).filter(([i, b]) => b.width > 250 && b.height > 120 && b.top + scrollY < 700).slice(0, 4).map(([i, b]) => ({ src: i.currentSrc.replace(location.origin, ''), alt: i.alt.slice(0, 120), koko: `${Math.round(b.width)}x${Math.round(b.height)}`, y: Math.round(b.top + scrollY) }));
      return { ylakuvat, korkeus: d.scrollHeight, ylivuoto: d.scrollWidth - d.clientWidth, yli, pienet: [...pienet].slice(0, 12), osat, rikki, h1: h1?.innerText.replace(/\s+/g, ' '), fontti: h1 ? getComputedStyle(h1).fontFamily.split(',')[0] : '', otsikko: document.title };
    });
    if (k.rajaa) { const b = await sivu.locator(k.rajaa).first().evaluate((e) => { const x = e.getBoundingClientRect(); return { y: x.top + scrollY, k: x.height }; }); await sivu.screenshot({ path: `ulos/${k.nimi}.png`, fullPage: true, clip: { x: 0, y: b.y - 10, width: k.w, height: b.k + 20 } }); r.virheet = virheet.slice(0, 8); tulos.push(r); await ctx.close(); return; }
    const kohde = k.osa ? sivu.locator(k.osa).first() : sivu;
    await kohde.screenshot({ path: `ulos/${k.nimi}.jpg`, type: 'jpeg', quality: 84, ...(k.osa ? {} : { fullPage: k.koko !== false }) });
  } catch (e) { r.virhe = String(e.message).split('\n')[0]; }
  r.virheet = virheet.slice(0, 8); tulos.push(r); await ctx.close();
}
const jono = [...kuvat]; await Promise.all(Array.from({ length: 4 }, async () => { while (jono.length) await yksi(jono.shift()); }));
await selain.close(); writeFileSync('ulos/tulos.json', JSON.stringify(tulos.sort((a, b) => a.nimi.localeCompare(b.nimi)), null, 1));
