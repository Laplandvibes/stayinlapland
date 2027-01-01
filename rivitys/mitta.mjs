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
  return { viat, maara, vierii };
};
