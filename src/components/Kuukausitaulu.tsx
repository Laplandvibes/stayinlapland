import { useState, type CSSProperties } from 'react';
import type { FactTable } from '../housing/types';
import type { Lang } from '../i18n/useLang';
import { sidoLuvut } from './osat/apu';

/**
 * Lapin vuosi lukuina (/when-to-go): kuukausi riviä kohti, päivänvalo palkkina, lämpötila ja lumi omina lukuinaan.
 *
 * 1.1.2027: edellinen taulukko tavutti saksan sarakeotsikot ("Mittel-temperatur"), näytti kaksi lämpötilaa samassa solussa
 * ("−10,3 / −12,5 °C") ja jätti kuukauden ilmiön puhelimella pois. Nyt lämpötila on yhdeltä paikkakunnalta kerrallaan
 * (napit), eikä sarakeotsikoita tarvita, koska merkitys näkyy palkista ja yksiköstä. Sama rakenne joka leveydellä.
 * Tiedot luetaan `table.rows`-riveistä (`src/housing/whentogo.ts` ja `l10n/<kieli>/whentogo.ts`), joten luvut ovat yhdessä paikassa.
 * Taulukon roolit ovat merkinnöissä, koska ruudukko (display: grid) poistaa ne joiltakin ruudunlukijoilta.
 */
const TEKSTIT: Record<Lang, { lahde: string; lisaa: string }> = {
  fi: { lahde: 'Ilmatieteen laitos 1991–2020, timeanddate.com 2027', lisaa: 'Tietoa luvuista' },
  en: { lahde: 'Finnish Meteorological Institute 1991–2020, timeanddate.com 2027', lisaa: 'About the figures' },
  de: { lahde: 'Finnisches Meteorologisches Institut 1991–2020, timeanddate.com 2027', lisaa: 'Zu den Zahlen' },
  ja: { lahde: 'フィンランド気象研究所 1991〜2020年、timeanddate.com 2027年', lisaa: '数値について' },
  es: { lahde: 'Instituto Meteorológico de Finlandia 1991–2020, timeanddate.com 2027', lisaa: 'Sobre las cifras' },
  'pt-BR': { lahde: 'Instituto Meteorológico da Finlândia 1991–2020, timeanddate.com 2027', lisaa: 'Sobre os números' },
  'zh-CN': { lahde: '芬兰气象研究所 1991–2020，timeanddate.com 2027', lisaa: '数据说明' },
  ko: { lahde: '핀란드 기상청 1991–2020, timeanddate.com 2027', lisaa: '수치 설명' },
  fr: { lahde: 'Institut météorologique finlandais 1991–2020, timeanddate.com 2027', lisaa: 'À propos des chiffres' },
  it: { lahde: 'Istituto meteorologico finlandese 1991–2020, timeanddate.com 2027', lisaa: 'Informazioni sui dati' },
  nl: { lahde: 'Fins Meteorologisch Instituut 1991–2020, timeanddate.com 2027', lisaa: 'Over de cijfers' },
  sv: { lahde: 'Finlands meteorologiska institut 1991–2020, timeanddate.com 2027', lisaa: 'Om siffrorna' },
};

/** "Mitteltemperatur (Rovaniemi / Sodankylä)" → nimi ja paikat. */
const otsikko = (h: string): { nimi: string; paikat: string[] } => {
  const [, nimi = h, suluissa = ''] = /^(.*?)\s*[(（](.*)[)）]$/.exec(h) ?? [];
  return { nimi, paikat: suluissa ? suluissa.split(/\s*\/\s*/) : [] };
};
/** Päivän pituus tunteina: "4 h 15 min", "11 Std. 37 Min." ja "4時間15分". Sulkeissa oleva selite ("ei laske") on sama kuin rivin ilmiö. */
const kesto = (c: string): { teksti: string; tunnit: number } => {
  const teksti = c.replace(/\s*[(（].*$/, '');
  const [t = 0, m = 0] = (teksti.match(/\d+/g) ?? []).map(Number);
  return { teksti, tunnit: t + m / 60 };
};
const jaa = (c?: string): { luku: string; yksikko: string } | null => {
  const m = /^([−-]?[\d.,]+)\s*(\D+)$/.exec((c ?? '').trim());
  return m ? { luku: m[1], yksikko: m[2].trim() } : null;
};

export default function Kuukausitaulu({ table, lang }: { table: FactTable; lang: Lang }) {
  const [paikka, setPaikka] = useState(0);
  const t = TEKSTIT[lang];
  const nimi = table.caption ?? '';
  const selite = /[.。]$/.test(nimi) ? nimi : nimi + (lang === 'ja' || lang === 'zh-CN' ? '。' : '.');
  const [kuukausi, paiva, lampo, lumi, ilmio] = table.head;
  const { nimi: lampoNimi, paikat } = otsikko(lampo);
  const valo = lumi.replace(otsikko(lumi).nimi, otsikko(paiva).nimi);
  // Pisin kesto em-yksikköinä: puhelimella jokainen palkki on yhtä pitkä, vaikka luku olisi yksi- tai kaksinumeroinen.
  const kestoEm = Math.max(...table.rows.map((r) => [...kesto(r[1]).teksti].reduce((n, c) => n + (c > '\u2e80' ? 1 : /[\s.]/.test(c) ? 0.27 : 0.6), 0)));
  return (
    <div className="st-kkt" style={{ '--kesto': `${kestoEm.toFixed(2)}em` } as CSSProperties}>
      <div className="st-kkt-ala">
        <div className="st-kkt-valinta" role="group" aria-label={lampoNimi}>
          <b>{lampoNimi}</b>
          <span>
            {paikat.map((p, i) => <button key={p} type="button" aria-pressed={i === paikka} onClick={() => setPaikka(i)}>{p}</button>)}
          </span>
        </div>
        <ul aria-hidden="true">
          <li><i className="st-kkt-aurinko" />{valo}</li>
          <li><i className="st-kkt-lumi" />{lumi}</li>
        </ul>
      </div>
      <div role="table" aria-label={table.caption}>
        <div role="rowgroup" className="sr-only">
          <div role="row">{[`${kuukausi}, ${ilmio}`, `${lampoNimi}, ${paikat[paikka]}`, lumi, valo].map((h) => <span key={h} role="columnheader">{h}</span>)}</div>
        </div>
        <div role="rowgroup" className="st-kkt-rivit">
          {table.rows.map((r, i) => {
            const k = kesto(r[1]), aste = jaa(`${r[2].replace(/\s*°C$/, '').split(/\s*\/\s*/)[paikka]}°C`), cm = jaa(r[3]);
            return (
              <div role="row" key={r[0]} className="st-kkt-rivi">
                <div role="cell" className="st-kkt-kuu"><a href={`#kk-${i + 1}`}>{r[0]}</a><span>{sidoLuvut(r[4])}</span></div>
                <div role="cell" className="st-kkt-luku">{aste && <><b>{aste.luku}</b><small>{aste.yksikko}</small></>}</div>
                <div role="cell" className={`st-kkt-luku${cm ? ' st-kkt-luku--lumi' : ''}`}>{cm && <><b>{cm.luku}</b><small>{cm.yksikko}</small></>}</div>
                <div role="cell" className="st-kkt-valo"><span aria-hidden="true"><i style={{ width: `${Math.min(100, (k.tunnit / 24) * 100).toFixed(1)}%` }} /></span><b>{sidoLuvut(k.teksti)}</b></div>
              </div>
            );
          })}
        </div>
      </div>
      <details className="st-kkt-lahde">
        <summary><span>{t.lahde}</span> <b>{t.lisaa}</b></summary>
        <p>{selite} {table.foot}</p>
      </details>
    </div>
  );
}
