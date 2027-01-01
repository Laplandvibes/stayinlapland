// Ajetaan sivulla: palauttaa kohdat, joissa kesto, kellonaika, päiväväli, hinta tai luku ja yksikkö jakautuvat kahdelle riville.
export const MITTA = () => {
  const Y = ['km/h', 'm/s', 'km', 'cm', 'mm', 'kg', '°\\s?C', '℃', '°', '%', '€', 'EUR', 'euroa?', 'euros?', 'USD', 'h', 'min\\.?', 'm', 'tim\\.?', 'Std\\.?', 'Uhr', 'uur', 'uren', 'tuntia?', 'minuuttia?', 'hours?', 'minutes?', 'Stunden?', 'Minuten?', 'heures?', 'ore', 'ora', 'minuti', 'horas?', 'minutos?', 'timmar', 'timme', 'minuter', 'minuten',
    'päivää', 'päivä', 'yötä', 'viikkoa?', 'kuukautta', 'vuotta', 'henkilöä', 'hlö', 'days?', 'nights?', 'weeks?', 'months?', 'years?', 'people', 'Tagen?', 'Nächten?', 'Wochen', 'Monaten?', 'Jahren?', 'Personen', 'jours?', 'nuits?', 'semaines?', 'mois', 'ans', 'personnes', 'giorni', 'notti', 'notte', 'settimane', 'mesi', 'anni', 'persone', 'días?', 'noches?', 'semanas?', 'meses', 'años', 'personas', 'dagen', 'nachten', 'weken', 'maanden', 'jaar', 'personen', 'dagar', 'nätter', 'veckor', 'månader', 'år', 'dias?', 'noites?', 'anos', 'pessoas',
  'Min\\.?', 'u', 'v', 'vrk', 'kk', 's', 'sek\\.?', 'kt', 'm²', 'km²', 'kWh', 'lux', 'kr', 'NOK', 'SEK', 'Euro', 'tunnin', 'minuutin', 'päivän', 'yön', 'viikon', 'vuoden', 'metriä', 'metrin', 'kilometriä', 'kilometrin', 'astetta', 'prosenttia', 'henkeä', 'kilomet(?:er|re|res|ers)', 'met(?:er|re|res|ers)', 'Kilometern?', 'Metern?', 'kilomètres?', 'mètres?', 'kilómetros?', 'quilômetros?', 'metros?', 'chilometri', 'metri', 'Grad', 'graden', 'grados', 'graus', 'gradi', 'grader', 'degrés', 'degrees', 'percent', 'procent', 'Prozent', 'Woche', 'Nacht', 'Tag', 'Monat', 'Jahr', 'personer', 'dygn', 'vecka', 'dag', 'giorno', 'settimana', 'mese', 'anno'].join('|');
  const C = '(?:時間|時|分|日間|日|泊|週間|か月|ヶ月|年|人|歳|度|ユーロ|小时|分钟|天|晚|周|个月|欧元|公里|岁|시간|시|분|일|박|주|개월|년|명|세|도|유로|월|月)';
  const N = '[−-]?\\d(?:[\\d.,:]|[ \\u00a0\\u202f](?=\\d{3}(?!\\d)))*', V = '\\s?[–−〜～-]\\u2060?\\s?';
  const LOPPU = '(?![\\p{Script=Latin}\\d])', YK = `(?:\\s?(?:${Y})${LOPPU}|\\s?${C})`;
  // Hinta ja mitä kohti se on ("142 € pro Person", "95 €/hlö") sekä päivä ja kuukausi ("28. joulukuuta", "28 de diciembre", "December 28").
  const KOHTI = '(?:\\s?/\\s?|\\s(?:pro|per|par|por|a)\\s|\\s(?=henkilöltä|hengeltä|yöltä|päivältä))(?:[Pp]erson|personne|persona|persoon|pessoa|henkilö(?:ltä)?|hengeltä|hlö|Nacht|nacht|night|nuit|noche|notte|noite|natt|yö(?:ltä)?|Tag|day|jour|día|giorno|dag|dia|päivä(?:ltä)?|vrk|Stunde|hour|heure|hora|ora|uur|timme|tunti|h|Woche|week|semaine|semana|settimana|vecka|viikko|Monat|month|mois|mes|mese|mês|maand|månad|kuukausi|kk|adult|child)(?![\\p{Script=Latin}])';
  const RAHA = '(?:€|EUR|euroa?|euros?|Euro|kr)';
  const KUU = '(?:(?:tammi|helmi|maalis|huhti|touko|kesä|heinä|elo|syys|loka|marras|joulu)kuu\\p{L}*|[Jj]anuar[iy]?|[Ff]ebruar[iy]?|[Mm]ärz|[Mm]arch|[Mm]ars|[Mm]aart|[Aa]pril|[Mm]a[iyj]|[Mm]ei|[Jj]un[ie]|[Jj]ul[iy]|[Aa]ugust(?:i|us)?|[Ss]eptember|[Oo][ck]tober|[Nn]ovember|[Dd]e[cz]ember|janvier|février|avril|juin|juillet|août|septembre|octobre|novembre|décembre|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|gennaio|febbraio|aprile|maggio|giugno|luglio|settembre|ottobre|dicembre|janeiro|fevereiro|março|maio|junho|julho|setembro|outubro|novembro|dezembro)';
  const RE = new RegExp([
  `(?<![\\p{Script=Latin}\\d.,])(?:[€$£]\\s?${N}(?:${V}[€$£]?\\s?${N})?|${N}(?:${V}${N})?\\s?${RAHA})${KOHTI}`, // 142 € pro Person, €95/night
  `(?<![\\p{Script=Latin}\\d.,])\\d{1,2}(?:\\.|er|º)?(?:${V}\\d{1,2}\\.?)?\\s(?:de\\s)?${KUU}(?![\\p{Script=Latin}])`, // 28. joulukuuta, 28 de diciembre
  `(?<![\\p{Script=Latin}])${KUU}\\s\\d{1,2}(?:${V}\\d{1,2})?(?!\\d)`, // December 28
    `(?<![\\p{Script=Latin}\\d.,])(?:[€$£]\\s?)?${N}(?:${V}(?:[€$£]\\s?)?${N})?${YK}(?:\\s?\\d{1,2}(?:${V}\\d{1,2})?(?:${YK}|(?![\\d.,:\\p{Script=Latin}])))?`, // luku, väli tai kesto yksikköineen
    `(?<![\\p{Script=Latin}\\d.,])[€$£]\\s?${N}(?:${V}[€$£]?\\s?${N})?`,                                    // hinta, merkki edessä
    `(?<![\\p{Script=Latin}])(?:klo|kl\\.?)\\s?${N}(?:${V}${N})?`,                                           // klo 18–19
    `\\d{1,2}[月월]\\s?\\d{1,2}[日일]`,                                                            // 1月31日
    `(?<![\\p{Script=Latin}\\d.,])${N}${V}${N}`,                                                            // kellonaika- ja päiväväli
  ].join('|'), 'gu');
  const ULOS = 'script,style,noscript,template,svg,select,textarea,pre,code,.sr-only,[aria-hidden="true"]';
  const lohko = (e) => { while (e && /^(inline|contents)$/.test(getComputedStyle(e).display)) e = e.parentElement; return e; };
  const ryhmat = new Map(), w = document.createTreeWalker(document.body, 4); let n;
  while ((n = w.nextNode())) {
    if (!n.data) continue; const e = n.parentElement; if (!e || e.closest(ULOS)) continue;
    const l = lohko(e); if (!l) continue; if (!ryhmat.has(l)) ryhmat.set(l, []); ryhmat.get(l).push(n);
  }
  const viat = []; let maara = 0;
  for (const [l, solmut] of ryhmat) {
    let t = ''; const alut = solmut.map((s) => { const k = t.length; t += s.data; return k; });
    if (!/\d/.test(t)) continue; const c = getComputedStyle(l); if (c.visibility === 'hidden') continue;
    const kohta = (i, loppu) => { let k = alut.length - 1; while (k > 0 && (alut[k] > i || (loppu && alut[k] === i))) k--; return [solmut[k], i - alut[k]]; };
    // Näkymätön sidos U+2060 pois ennen hakua, muuten sidottu 2時間44分 jäi kokonaan mittaamatta (1.1.2027).
    let puhdas = ''; const paikat = []; for (let i = 0; i < t.length; i++) if (t[i] !== '\u2060') { puhdas += t[i]; paikat.push(i); }
    for (const m of puhdas.matchAll(RE)) {
      const s = m[0], g = document.createRange(), v = s.length - s.trimStart().length; g.setStart(...kohta(paikat[m.index + v])); g.setEnd(...kohta(paikat[m.index + s.trimEnd().length - 1] + 1, true));
      const r = [...g.getClientRects()].filter((q) => q.width > 0.5 && q.height > 2); if (!r.length) continue; maara++;
      const ylin = Math.min(...r.map((q) => q.top + q.height / 2)), alin = Math.max(...r.map((q) => q.top + q.height / 2)), k = Math.min(...r.map((q) => q.height));
      if (alin - ylin < k * 0.7) continue;
      const paikka = l.closest('table') ? 'taulukko' : l.closest('li,dl') ? 'lista' : l.closest('p,blockquote,figcaption') ? 'teksti' : /^H\d$/.test(l.tagName) ? 'otsikko' : 'muu';
      viat.push([paikka, s.replace(/\s+/g, ' ').trim().slice(0, 50), (l.tagName.toLowerCase() + '.' + (l.getAttribute('class') || l.parentElement?.getAttribute('class') || '').split(' ')[0]).slice(0, 50)]);
    }
  }
  const vierii = [...document.querySelectorAll('main table')].filter((e) => { for (let k = e, i = 0; k && i < 3; i++, k = k.parentElement) if (k.scrollWidth > k.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(k).overflowX)) return true; return false; }).map((e) => (e.textContent || '').trim().slice(0, 30));
  // Taulukko, joka ei vieri mutta ylittää palstansa: teksti menee reunan yli.
  for (const e of document.querySelectorAll('main table')) { const k = e.parentElement; if (e.getClientRects().length && e.getBoundingClientRect().right > k.getBoundingClientRect().right + 1 && !/auto|scroll/.test(getComputedStyle(k).overflowX)) vierii.push('YLI PALSTAN ' + e.textContent.trim().slice(0, 30)); }
  if (document.documentElement.scrollWidth > innerWidth + 1) vierii.push('KOKO SIVU');
  // Taulukon ulkoasu (sääntö 145, Hero 1.1.2027): otsikko yli kaksi riviä tai kesken sanan katkennut, kaksi arvoa vinoviivalla samassa solussa, puhelimella purettu selite ja arvo -listaksi.
  const rivit = (g) => { const r = [...g.getClientRects()].filter((q) => q.width > 1 && q.height > 4).map((q) => q.top + q.height / 2).sort((x, y) => x - y); return r.filter((y, i) => !i || y - r[i - 1] > 7).length; };
  // Rivit vain teksteistä (lohkon oma laatikko ei ole rivi). Rivin nimi ja sen alla oleva lisätieto (kaksi lohkoa samassa solussa) lasketaan kumpikin erikseen.
  const tekstirivit = (o) => { const lohkot = new Map(), w = document.createTreeWalker(o, 4); let t; while ((t = w.nextNode())) { if (!t.data.trim()) continue; let l = t.parentElement; while (l !== o && /^inline/.test(getComputedStyle(l).display)) l = l.parentElement; const h = document.createRange(); h.selectNodeContents(t); lohkot.set(l, [...(lohkot.get(l) ?? []), ...h.getClientRects()]); } return Math.max(0, ...[...lohkot.values()].map((r) => rivit({ getClientRects: () => r }))); };
  const taulukot = [];
  for (const tb of document.querySelectorAll('main table')) {
    if (!tb.getClientRects().length || getComputedStyle(tb).visibility === 'hidden') continue; const nimi = 'table.' + (tb.getAttribute('class') || tb.parentElement?.getAttribute('class') || '').split(' ')[0];
    const otsikot = [...tb.querySelectorAll('caption,th')], ed = tb.previousElementSibling ?? tb.parentElement?.previousElementSibling; if (ed && /nimi|caption|otsik|title/i.test(ed.className?.toString() ?? '')) otsikot.push(ed);
    taulukot.push([nimi, tb.querySelector('tr')?.children.length ?? 0, tb.querySelectorAll('tbody tr').length, [...(tb.querySelector('tr')?.children ?? [])].map((c) => c.textContent.trim()).join(' | ').replace(/\s+/g, ' ').slice(0, 90)]);
    for (const o of otsikot) {
      const q = o.getBoundingClientRect(); if (q.width < 8 || q.height < 8 || /rect|inset/.test(getComputedStyle(o).clipPath + getComputedStyle(o.closest('thead') ?? o).clipPath)) continue;
      const n = tekstirivit(o), teksti = o.textContent.trim().replace(/\s+/g, ' ').slice(0, 50); maara++;
      if (n > 2) viat.push(['taulukon otsikko ' + n + ' riviä', teksti, nimi]);
      const k = document.createTreeWalker(o, 4); let s, katkos = null;
      while (!katkos && (s = k.nextNode())) for (const m of s.data.matchAll(/[\p{Script=Latin}\u00AD]{4,}/gu)) { const h = document.createRange(); h.setStart(s, m.index); h.setEnd(s, m.index + m[0].length); if (rivit(h) > 1) { katkos = m[0].replace(/\u00AD/g, ''); break; } }
      if (katkos) viat.push(['taulukon otsikko tavutettu', katkos, nimi]);
    }
    for (const c of tb.querySelectorAll('td')) { const m = /[−-]?\d[\d.,]*\s*(?:°C|€|cm|km|h|min)?\s\/\s[−-]?\d[\d.,]*/.exec(c.textContent.replace(/\u00a0/g, ' ')); if (m && !/\d\s\/\s(?:5|10)$/.test(m[0]) && c.getClientRects().length) viat.push(['kaksi arvoa vinoviivalla', m[0], nimi]); }
    if (innerWidth < 500) { const c = tb.querySelector('tbody tr td:nth-child(2)'); if (c && getComputedStyle(c).display !== 'table-cell' && /[^\s"]/.test((getComputedStyle(c, '::before').content || '').replace(/^(none|normal)$/, ''))) viat.push(['taulukko purettu listaksi', (tb.textContent || '').trim().slice(0, 40), nimi]); }
  }
  // Nimi ja ikäryhmä eivät katkea taulukossa (säännöt 114, 116 ja 145, Vesa 1.1.2027: "Arctic SnowHotel menee kahdelle riville").
  // Nimi = luettelon nimi missä tahansa solussa, tai solun alussa 2–3 isolla alkavaa sanaa (enintään 26 merkkiä) ennen pilkkua, sulkua tai solun loppua.
  // Saksassa kaikki substantiivit ovat isolla, joten siellä käytetään vain luetteloa.
  const NIMET = /Arctic SnowHotel|Snowman World|Joulupukin (?:kammari|Pajakylä|pääposti)|Santa Claus (?:Village|Office|Holiday Village|Main Post Office)|Ranua (?:Wildlife Park|Resort)|Bearhill Husky|Lapland Safaris|Lapland Hotels?|Arctic TreeHouse Hotel|Apukka Resort|Star Arctic Hotel|Snow Village|Snowhotel Kirkenes|Levi Ice Gallery|Korundi House of Culture|Kakslauttanen Arctic Resort|Northern Lights Village|Wilderness Hotel \p{Lu}\p{L}+|Santa[’']s Hotel \p{L}+|Arctic Circle Snowmobile Park|Visit Rovaniemi|Visit Inari|Sámi Museum Siida/gu;
  const IKA = /(?<![\p{L}\d.,])\d{1,2}(?:\s?[–−〜～-]\u2060?\s?\d{1,2})?(?:\s?[-–]?\u2060?\s?(?:vuotia\p{L}*|vuotta|vuoden|vuodesta|jährige\p{L}*|Jahren?|years?(?:[\s-]olds?)?|ans|anni|años|anos|jaar|jarige\p{L}*|åring\p{L}*|år)|\s?v|\u2060?\s?(?:歳|岁|周岁|세))(?![\p{L}\d])/gu;
  const de = document.documentElement.lang.startsWith('de');
  for (const c of document.querySelectorAll('main :is(td,th,[role=cell],[role=rowheader])')) {
    if (!c.getClientRects().length) continue;
    // Solun teksti lohkoittain: eri lohkot (nimi ja sen alla lisätieto) ovat eri rivejä tarkoituksella.
    const lohkot = new Map(), w = document.createTreeWalker(c, 4); let t;
    while ((t = w.nextNode())) { let l = t.parentElement; while (l !== c && /^inline/.test(getComputedStyle(l).display)) l = l.parentElement; lohkot.set(l, [...(lohkot.get(l) ?? []), t]); }
    const luokka = 'table.' + ((c.closest('table,[role=table]')?.getAttribute('class') || c.closest('table')?.parentElement?.getAttribute('class') || '').split(' ')[0]);
    for (const solmut of lohkot.values()) {
      const s = solmut.map((n) => n.data).join(''); if (!s.trim()) continue;
      const kohta = (i) => { for (const n of solmut) { if (i <= n.data.length) return [n, i]; i -= n.data.length; } return [solmut.at(-1), solmut.at(-1).data.length]; };
      const katkeaa = (i, p) => { const h = document.createRange(); h.setStart(...kohta(i)); h.setEnd(...kohta(i + p)); return rivit(h) > 1; };
      const loydot = [...s.matchAll(NIMET)].map((m) => ['nimi', m.index, m[0]]);
      // Sarakeotsikko ei ole nimi, ja nimi on yhtä tekstiä (kentän koodi ja Uusi-merkki ovat omia osiaan). Suomen "Newcastlesta Rovaniemelle" on reitti.
      const alku = de || c.matches('thead *,[role=columnheader],[scope=col]') ? null : /^\s*((?:\p{Lu}[\p{L}’'.-]+)(?:[ \u00a0](?:\p{Lu}[\p{L}’'.-]+)){1,2})(?=\s*(?:[,(]|$))/u.exec(s);
      if (alku && alku[1].length <= 26 && !loydot.length && !/\p{Ll}(?:sta|stä|lta|ltä)[ \u00a0]/u.test(alku[1]) && kohta(alku[0].length - alku[1].length + 1)[0] === kohta(alku[0].length)[0]) loydot.push(['nimi', alku[0].length - alku[1].length, alku[1]]);
      for (const m of s.matchAll(IKA)) loydot.push(['ikä', m.index, m[0]]);
      for (const [laji, i, x] of loydot) { maara++; if (katkeaa(i, x.length)) viat.push([laji + ' katkeaa taulukossa', x.replace(/\s+/g, ' ').slice(0, 50), luokka]); }
    }
  }
  // Jakonappi näkyy palvelun omassa värissä (sääntö 69, Vesa 1.1.2027): taustaväri tai värillinen merkki.
  const PALVELU = [['WhatsApp', /wa\.me|whatsapp\.com\/send|^whatsapp:/, [37, 211, 102]], ['Facebook', /facebook\.com\/(?:sharer|share)/, [8, 102, 255]], ['LinkedIn', /linkedin\.com\/(?:shar|feed)/, [10, 102, 194]], ['X', /(?:twitter|x)\.com\/(?:intent|share)/, [0, 0, 0]], ['Pinterest', /pinterest\.com\/pin/, [189, 8, 28]], ['Telegram', /t\.me\/share/, [38, 165, 228]]];
  for (const a of document.querySelectorAll('a[href]')) {
    const pv = PALVELU.find((x) => x[1].test(a.href)); if (!pv || !a.getClientRects().length) continue; maara++;
    const varit = [a, ...a.querySelectorAll('*')].flatMap((e) => { const k = getComputedStyle(e); return e instanceof SVGElement ? [k.fill, k.stroke] : [k.backgroundColor]; }).map((v) => /rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?/.exec(v || '')).filter((m) => m && m[4] !== '0');
    // X on musta: väritön versio tunnistetaan siitä, että muut saman rivin napit ovat värittömiä, joten raja on tiukempi.
    if (!varit.some((m) => Math.hypot(m[1] - pv[2][0], m[2] - pv[2][1], m[3] - pv[2][2]) < (pv[0] === 'X' ? 20 : 75))) viat.push(['jakonappi väritön', pv[0], (a.closest('ul,section,div')?.getAttribute('class') || '').split(' ')[0].slice(0, 40)]);
  }
  return { viat, maara, vierii, taulukot };
};
