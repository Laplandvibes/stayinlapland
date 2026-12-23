import type { CSSProperties } from 'react';
import { useLocalePath } from '../../i18n/useLang';

/** Osion alaväri (`ala`) on aina seuraavan osion yläväri (`yla`), joten rajakohdassa väri ei taitu. */
const VARIT = { lumi: 'var(--ev-lumi)', jaa: 'var(--ev-jaa)' } as const;
export type Vari = keyof typeof VARIT;

export const taustat = (yla: Vari, ala: Vari): CSSProperties =>
  ({ '--yla': VARIT[yla], '--ala': VARIT[ala], ...(yla === ala ? { '--keski': VARIT[ala] } : {}) }) as CSSProperties;

/**
 * Kuvan pienempi kopio: yläkuvista 768 px ja valintojen pikkukuvista 400 px, jotta puhelin ei lataa työpöydän kokoista kuvaa.
 * Kopio on samassa kansiossa nimellä <kuva>-768.webp tai <kuva>-400.webp. Vain pienennys, ei rajausta (CC BY-SA).
 */
export const pienempi = (kuva: string, leveys: 400 | 768): string => kuva.replace(/\.webp(?=\?|$)/, `-${leveys}.webp`);

/** Korttikuvan osoitteet: puhelimen riveillä 400 px:n kopio, muualla täysi kuva. */
export const korttikuva = (kuva: string) => ({ src: kuva, srcSet: `${pienempi(kuva, 400)} 400w, ${kuva} 1000w`, sizes: '(max-width: 639px) 250px, 640px' });

/** Luku ja sen yksikkö, pykälämerkki, tuhansien väli, puhelinnumero, katuosoite ja lukuväli (1–9) pysyvät samalla rivillä. Käy myös HTML-tekstiin. */
export const sidoLuvut = (t: string): string => t
  .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
  .replace(/(\d{3}) (?=\d{4}(?!\d))/g, '$1\u00a0')
  .replace(/(\d\.?)–(?=\d)/g, '$1–\u2060')
  .replace(/(\p{L}(?:tie|katu|raitti)) (\d+)(?: ([A-Z])(?!\p{L}))?/gu, (_, tie: string, nro: string, rappu?: string) => `${tie}\u00a0${nro}${rappu ? `\u00a0${rappu}` : ''}`)
  .replace(/(\d) (?=(?:€|Std|Min|km|cm|mm|min|h|m²|%|§|°C|kWh)(?![\p{L}\d])|l\/)/gu, '$1\u00a0');

/**
 * Sama kuin sidoLuvut, ja lisäksi viimeinen sana tulee samalle riville edellisen kanssa, kun pari on lyhyt.
 * Kiinan, japanin ja korean otsikot rivittää shared/cjk fraaseittain, joten niihin ei lisätä sitovaa väliä.
 */
export const sido = (t: string): string => (/[\u3000-\u9fff\uac00-\ud7af]/.test(t) ? sidoLuvut(t) : sidoLuvut(t)
  .replace(/(\S+) (\S+)$/, (koko, a: string, b: string) => (a.length + b.length <= 15 ? `${a}\u00a0${b}` : koko)));

/** Taulukon ensimmäisen palstan pitkät yhdyssanat saavat katketa sanarajasta, jotta neljä palstaa mahtuu puhelimen leveyteen. */
export const tavuta = (t: string): string => t.replace(
  /vuokra(?=suhte)|neu(?=vermiet)|zweizimmer(?=wohnung)|laubengang(?=h)|mehrfamilien(?=h)|huur(?=contract)|tweekamer(?=woning)|appartementen(?=blok|gebouw)|flerbostads(?=hus)|tages(?=länge)|mittel(?=temperatur)|medel(?=temperatur)/gi,
  '$&\u00ad',
);

// Tekstin sisäiset linkit (esim. /moving-to-lapland/) viedään lukijan omaan kielipuuhun kuten navigaatiossa (gate:kielietuliite).
// Valmiiksi kielietuliitteinen linkki (suomenkielisen tekstin /fi/…) ja //-alkuinen jäävät ennalleen.
const KIELI = /^\/(fi|de|ja|es|br|cn|kr|fr|it|nl|sv)(\/|$)/;
export function useKieliHtml(): (html: string) => { __html: string } {
  const to = useLocalePath();
  return (html) => ({
    // Kaupan nimi (K-Market, S-market) ei katkea väliviivasta.
    __html: sidoLuvut(html).replace(/\b[KS]-\p{L}+/gu, '<span class="whitespace-nowrap">$&</span>').replace(/href="(\/[^"]*)"/g, (koko, polku: string) => (polku.startsWith('//') || KIELI.test(polku) ? koko : `href="${to(polku)}"`)),
  });
}

/** Onko jokin nimi liian pitkä puolikkaaseen puhelimen riviin? Kiinan, japanin ja korean merkki on leveämpi. */
const LEVEA = /[\u3000-\u9fff\uac00-\ud7af]/g;
const pitka = (nimet: readonly string[], raja: number) => nimet.some((n) => n.length + (n.match(LEVEA)?.length ?? 0) * 0.8 > raja);

/** Nappien ja linkkiruutujen luokat: pitkät nimet ovat puhelimella yhtenä palstana, jotta mikään nappi ei mene kahdelle riville. */
export const valinnat = (nimet: readonly string[]): string => (pitka(nimet, 15) ? 'st-valinnat st-valinnat--pitka' : 'st-valinnat');
export const ruudut = (nimet: readonly string[]): string => (pitka(nimet, 10) ? 'st-ruudut st-ruudut--pitka' : 'st-ruudut');
