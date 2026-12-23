/**
 * Asumissisällön (rooli §23, Vesa 16.9.2026) tyypit.
 *
 * Sivut kirjoitetaan suomeksi ja englanniksi (Vesan linja: käännetty suomi ei ole
 * suomea). Englanti on muiden kymmenen kielen käännösten lähde: ne ovat 15.11.2026
 * alkaen `src/housing/l10n/<kieli>/`-tiedostoissa natiivilukijan tarkistamina, ja
 * jokainen kielisivu kanonisoituu omaan osoitteeseensa (Vesa 18.10.2026: kieliversio
 * on sivulla jo olevaa lukijaa varten, ei vain hakukonetta).
 *
 * 🔴 Numeroportti: jokainen luku tekstissä on `sources`-listan lähteestä, ja
 * laskettu luku näyttää kaavansa ("18,66 × 30"). Ei arvioita. Käännös ei tuo
 * yhtään lukua, jota englannissa ei ole.
 */
/** Perustekstien kielet (sivutiedostoissa). Muut kielet: `l10n/`. */
export type HousingLang = 'en' | 'fi';

/**
 * Etusivun kielet. Asumisen ALASIVUT ovat en + fi; etusivu on lisäksi ranskaksi ja
 * hollanniksi, koska niillä on mitattu kysyntä (OpenSEO 24.9.2026: vivre en laponie
 * 170/kk, wonen in lapland 110/kk) ja etusivu on se sivu, jolla ne haut laskeutuvat.
 * Laajennetaan sivu kerrallaan mitatun kysynnän mukaan (§25) — ei kerralla 12 kieltä.
 */
export type HomeLang = HousingLang | 'fr' | 'nl';

export interface Source {
  /** Lyhyt tunniste, esim. "tk-vuokrat". */
  id: string;
  label: string;
  url: string;
  /** Nimen kieli, kun se eroaa sivun kielestä (englanninkielinen varakieli). */
  lang?: string;
}

export interface FactTable {
  caption?: string;
  head: string[];
  rows: string[][];
  foot?: string;
}

export interface Card {
  title: string;
  /** Saa sisältää <strong> ja <a> — oma copy, ei käyttäjäsyötettä. */
  body: string;
  href?: string;
  linkLabel?: string;
  /** Umami-eventin data-arvo linkille (link-CTA-sääntö, _jobs/06). */
  event?: string;
  /** Paikkakuntakortin oma valokuva. Jos ruudukossa on yksikin kuva, kuvattomat kortit saavat graafisen taustan
   *  (ei toisen paikan kuvaa). */
  image?: { src: string; alt: string };
}

export interface Section {
  id: string;
  kicker?: string;
  h2: string;
  lead?: string;
  /** Kappaleet; sallittu HTML: <strong>, <a href target rel>. */
  paras?: string[];
  bullets?: string[];
  table?: FactTable;
  cards?: Card[];
  note?: { label: string; body: string };
  image?: { src: string; alt: string; caption?: string; ratio?: '16/9' | '4/3' };
  band?: boolean;
}

export interface Faq {
  q: string;
  a: string;
}

export interface AffiliateChip {
  label: string;
  /** hotels: ss-hakusana · cars: IATA. */
  destination: string;
  sid: string;
}

/** Arjen kortti: neljä samankorkuista korttia (työ, koulut, terveys, liikenne). `t` saa sisältää <strong> ja <a>. */
export interface ArkiKortti {
  id: 'tyo' | 'koulut' | 'terveys' | 'liikenne';
  otsikko: string;
  rivit: readonly { n: string; t: string }[];
  linkki?: { href: string; label: string; event: string };
}

/** Paikkakunnan arki. Kuuden vanhan sivun tekstit ovat `src/housing/arki/<sivu>.ts`, uusilla sivuilla ne ovat sivun omassa tiedostossa. */
export interface TownArki {
  id: string;
  kicker: string;
  h2: string;
  lead?: string;
  kortit: readonly ArkiKortti[];
  /** Sivun vanhat osiot, joiden sisältö on nyt korteissa. */
  korvaa?: readonly string[];
  lahteet: readonly Source[];
}

export type TownArkiMap = Record<HousingLang, TownArki>;

export interface HousingPageCopy {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  hero: { eyebrow: string; title: string; subtitle: string };
  authorNote: string;
  /** Sivun oma tarkistuspäivä, kun se eroaa yhteisestä (`HOUSING_UI.updated`). */
  checked?: string;
  /** schema.org dateModified, kun se eroaa yhteisestä. */
  modified?: string;
  intro: string[];
  sections: Section[];
  faqs?: Faq[];
  arki?: TownArki;
  cta?: {
    partner: 'hotels' | 'discovercars';
    kicker: string;
    h2: string;
    lead: string;
    chips: AffiliateChip[];
  };
  sources: Source[];
}

export type HousingCopyMap = Record<HousingLang, HousingPageCopy>;
