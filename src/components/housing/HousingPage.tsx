import { Fragment, use, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import PageBreadcrumb from '../PageBreadcrumb';
import SourcesDisclosure from '../SourcesDisclosure';
import Newsletter from '../Newsletter';
import AffiliateCTA from '../AffiliateCTA';
import HousingWorkPromo from './HousingWorkPromo';
import SemboUkCodeStrip from '../SemboUkCodeStrip';
import { Arki, Etukortti, Kanavat, KuntaLista, Lahikunnat, TukiLuvut } from './Paikkakunta';
import { Kysymykset, Nuoli, OsionOtsikko, Pari, Ylaosa } from '../osat/osat';
import { ruudut, sido, sidoLuvut, useKieliHtml, valinnat } from '../osat/apu';
import { uniqueCredits } from '../PhotoCredit';
import { creditFor } from '../../data/photoCredits';
import { pageUrl } from '../../lib/meta';
import { useLang, useLocalePath, useLocalPageUrl, type Lang } from '../../i18n/useLang';
import { getCopy } from '../../locales/copy';
import {
  HOME,
  HOUSING_NAV,
  HOUSING_ROUTES,
  HOUSING_UI,
  TOWN_SHORT,
  isHomeLang,
  isL10nLang,
  l10nCommon,
  l10nPage,
  routeHasLang,
  type Card,
  type FactTable,
  type HousingCopyMap,
  type HousingLang,
  type HousingPageKey,
  type HousingRouteKey,
  type Section,
} from '../../housing';
import { kuntaLahteet } from '../../housing/kunnat';
import { townsFor } from '../../housing/labels';
import { paikanNimi } from '../../data/paikat';
import { lataaArki } from '../../housing/lataa';
import { TALVI, TALVIKORTIT, isSummerSeason } from '../../housing/kuvat';

/**
 * Asumissivujen yhteinen runko (rooli §23). Sisältö tulee `src/housing/*.ts`-tiedostoista suomeksi ja englanniksi ja
 * `src/housing/l10n/<kieli>/`-tiedostoista muilla kymmenellä kielellä (15.11.2026). Jokainen kieliversio kanonisoituu omaan
 * osoitteeseensa ja kuuluu samaan hreflang-joukkoon kaikkien 12 kielen kanssa.
 *
 * Uusi ilme 23.12.2026: yläosassa on heti toiminto (paikkakunnan valinta tai sivun osiot), jokainen osio on oma valkoinen
 * paneelinsa, ja tietokoneella teksti täyttää paneelin leveyden kahtena palstana tai taulukon ja kuvan vieressä (SAANNOT 96).
 * Tarkistusmerkintä on lähteiden yhteydessä sivun lopussa, ei yläosassa (Vesa 17.8. ja 18.9.2026).
 *
 * Mittaus (_jobs/06): sivulla ei ole omaa lomaketta, joten pageview riittää; ulos vievät linkit kantavat
 * `data-umami-event="housing_out"` -attribuutin. Affiliate-klikit mitataan Worker-D1:stä sid:llä, ei Umamiin.
 */
interface HousingPageProps {
  route: string;
  /** Perustekstit (en, fi). */
  copy: HousingCopyMap;
  /** Käännöstiedoston nimi `src/housing/l10n/<kieli>/<copyKey>.ts`. */
  copyKey: HousingPageKey;
  heroImage: string;
  heroAlt?: string;
  /** Yläkuvan rajauksen painopiste, kun aihe on kuvan reunassa. */
  heroPos?: string;
  /** Kuva koko ruudun leveydellä ja teksti sen päällä kuten etusivulla. Vaatii 2560 px:n kopion <kuva>-2560.webp. */
  heroLeve?: boolean;
  /** Puhelimen oma rajaus leveästä kuvasta. */
  heroPuhelin?: string;
  /** Paikkakuntasivun tunniste (/rentals/<town>): lukukortti, hakukanavat ja arki. */
  town?: string;
  current: HousingRouteKey;
  /** Paikkakuntasivut: murupolun välitaso. */
  parent?: { route: string; key: HousingRouteKey };
  workPromo?: 'inline' | 'full' | 'none';
  /**
   * Osion perään tuleva lisälohko osion tunnisteen mukaan (esim. mainos sähköosion perään).
   * Tunnisteet ovat kielikohtaisia (fi `sahko`, en `electricity`), joten lohko osuu vain
   * sille kielelle, jonka osiota se koskee.
   */
  inserts?: Record<string, ReactNode>;
  /** Yläosan oma toiminto osioluettelon tilalle (vakuutussivun kolme vastausta). */
  teko?: ReactNode;
}

const OUT_ATTRS = (page: string, target?: string) => ({
  'data-umami-event': 'housing_out',
  'data-umami-event-page': page,
  'data-umami-event-target': target ?? 'link',
});

/** Osio, johon lukija yleensä tuli: siihen vie yläosan pinkki nappi. Muilla sivuilla ensimmäinen osio. */
const PAAOSIO = new Set(['kanavat', 'channels']);
const HINTAOSIO = new Set(['hinnat', 'prices']);
const TUKIOSIO = new Set(['asumistuki', 'housing-allowance']);

/** Vuokrasivun luettelo kaikista 21 kunnasta. */
const KUNNAT_OTSIKKO: Record<Lang, readonly [string, string]> = {
  fi: ['Kaikki Lapin kunnat', 'Missä asunto on vapaana, missä jonotetaan.'],
  en: ['All municipalities in Lapland', 'Where flats are available and where people queue.'],
  sv: ['Alla kommuner i Lappland', 'Var det finns lediga bostäder och var det är kö.'],
  de: ['Alle Gemeinden in Lappland', 'Wo Wohnungen frei sind und wo es Wartelisten gibt.'],
  fr: ['Toutes les communes de Laponie', 'Où il y a des logements libres et où il faut attendre.'],
  es: ['Todos los municipios de Laponia', 'Dónde hay viviendas libres y dónde hay lista de espera.'],
  it: ['Tutti i comuni della Lapponia', 'Dove ci sono alloggi liberi e dove c’è la coda.'],
  nl: ['Alle gemeenten in Lapland', 'Waar woningen vrij zijn en waar een wachtlijst is.'],
  'pt-BR': ['Todos os municípios da Lapônia', 'Onde há moradias livres e onde há fila.'],
  ja: ['ラップランドの全自治体', '空きがある町と、順番待ちの町。'],
  ko: ['라플란드의 모든 지방자치단체', '빈집이 있는 곳과 대기가 긴 곳.'],
  'zh-CN': ['拉普兰所有市镇', '哪里有空房，哪里要排队。'],
};

/** Paikkakunnan valinnan viimeinen ruutu: vie kuntien luetteloon, jossa hakijat ja tyhjät asunnot ovat rinnakkain. */
const VERTAA: Partial<Record<Lang, string>> = { fi: 'Vertaa kuntia', en: 'Compare all' };

/** Paikkakuntakortit saavat talvella saman kuvan kuin paikkakunnan oma sivu. Kesällä niissä on tekstitiedoston kuva. */
const talvikuvat = (s: Section, paikat: boolean): Section => (!s.cards || isSummerSeason() ? s : {
  ...s,
  cards: s.cards.map((k) => {
    const kuva = (k.image && TALVIKORTIT[k.image.src]) || (paikat ? TALVI[k.href?.replace(/\/+$/, '').split('/').pop() ?? '']?.kuva : undefined);
    return kuva ? { ...k, image: { src: kuva.replace('.webp', '-768.webp'), alt: '' } } : k;
  }),
});

const CJK = /[\u3000-\u9fff\uac00-\ud7af]/;
/**
 * Pitkä taulukon nimi lyhyeksi: "Durchschnittsmiete in €/m²/Monat, frei finanzierte Mietwohnungen, 2026Q3" → nimi ennen ensimmäistä pilkkua
 * (yksikkö, kuten "€/kk", pysyy nimessä), loput alahuomautuksen alkuun. Nimi on enintään kaksi riviä joka kielellä.
 */
const jaaNimi = (caption: string): { nimi: string; loput: string } => {
  const osat = caption.split(/(, |、|，)/);
  let n = 1;
  if (osat[2] && osat[2].length <= 14 && /€|kWh|欧元|ユーロ|유로/.test(osat[2])) n = 3;
  const loput = osat.slice(n + 1).join('');
  return { nimi: osat.slice(0, n).join(''), loput: loput && loput[0].toUpperCase() + loput.slice(1) + (/[。.]$/.test(loput) ? '' : CJK.test(loput) && !/[\uac00-\ud7af]/.test(loput) ? '。' : '. ') };
};
/** Rivin nimi ja tarkenne omille riveilleen: "1 000–2 499 kWh (pieni kerrostaloasunto)" ja "Kemi, valtion tukemat asunnot". */
const jaaRivi = (c: string): [string, string?] => {
  const m = /^(.+?)\s*[(（](.+)[)）]$/.exec(c) ?? /^(.+?)(?:, |、|，)(?=\D)(.+)$/.exec(c);
  return m ? [m[1], m[2]] : [c];
};

/** Jos osan lähde antaa vain yhden desimaalin (11,1 ja 9,84), koko palsta näytetään yhdellä, jotta lukuja voi verrata. */
const DESIMAALI = /^(\d+)([.,])(\d+)$/;
const samaTarkkuus = (rows: string[][]): string[][] => {
  const sekaisin = rows[0].map((_, i) => i > 0 && new Set(rows.flatMap((r) => DESIMAALI.exec(r[i])?.[3].length ?? [])).size > 1);
  return rows.map((r) => r.map((c, i) => {
    const m = sekaisin[i] && DESIMAALI.exec(c);
    return m ? (Math.round(Number(`${m[1]}.${m[3]}`) * 10) / 10).toFixed(1).replace('.', m[2]) : c;
  }));
};

/** Lukutaulukko. Puhelimessa rivin nimi on omalla rivillään ja luvut sen alla samoissa palstoissa, joten mikään sana ei katkea (1.1.2027). */
function Table({ t }: { t: FactTable }) {
  const { nimi, loput } = jaaNimi(t.caption ?? '');
  const lukuja = t.head.length - 1;
  return (
    <div className={`st-taulu${lukuja > 1 ? ' st-taulu--monta' : ' st-taulu--yksi'}`} style={{ '--lukuja': lukuja } as CSSProperties}>
      {nimi && <p className="st-taulu-nimi">{sidoLuvut(nimi)}</p>}
      <table role="table" aria-label={t.caption}>
        <thead role="rowgroup">
          <tr role="row">{t.head.map((h, i) => <th key={i} scope="col" role="columnheader">{h}</th>)}</tr>
        </thead>
        <tbody role="rowgroup">
          {samaTarkkuus(t.rows).map((r, ri) => {
            const [rivi, tarkenne] = jaaRivi(r[0]);
            return (
              <tr key={ri} role="row">
                <td role="cell"><b>{sidoLuvut(rivi)}</b>{tarkenne && <small>{sidoLuvut(tarkenne)}</small>}</td>
                {r.slice(1).map((c, ci) => <td key={ci} role="cell">{sidoLuvut(c)}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
      {(loput || t.foot) && <p className="st-taulu-ala">{loput}{t.foot}</p>}
    </div>
  );
}

function CardGrid({ cards, page }: { cards: Card[]; page: string }) {
  const localePath = useLocalePath();
  const html = useKieliHtml();
  return (
    <div className="st-ruudukko">
      {cards.map((c) => {
        const internal = !!c.href && c.href.startsWith('/');
        const numbered = c.title.match(/^(\d+)\.\s+(.+)$/);
        const title = numbered ? numbered[2] : c.title;
        const body = (
          <>
            {c.image && (
              <div className="ev-kortti-kuva"><img src={c.image.src} alt={c.image.alt} loading="lazy" decoding="async" /></div>
            )}
            <div className="ev-kortti-teksti">
              {numbered && <span className="st-numero">{numbered[1]}</span>}
              <h3>{sido(title)}</h3>
              <p dangerouslySetInnerHTML={html(c.body)} />
              {c.href && c.linkLabel && <span className="ev-linkki">{c.linkLabel}<Nuoli suunta={internal ? 'oikea' : 'ulos'} /></span>}
            </div>
          </>
        );
        const cls = `ev-kortti${c.image ? '' : ' ev-kortti--viiva'}`;
        return (
          <div key={c.title}>
            {c.href && internal ? (
              <Link to={localePath(c.href)} className={cls}>{body}</Link>
            ) : c.href ? (
              <a href={c.href} target="_blank" rel="noopener" className={cls} {...OUT_ATTRS(page, c.event)}>{body}</a>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SectionBlock({ s, page }: { s: Section; page: string }) {
  const html = useKieliHtml();
  const teksti = (palstat: boolean) => (
    <>
      {s.paras && (
        <div className={`st-teksti${palstat ? ' st-palstat' : ''}`}>
          {s.paras.map((p, i) => <p key={i} dangerouslySetInnerHTML={html(p)} />)}
        </div>
      )}
      {s.bullets && (
        <ul className={`st-pallot${palstat ? ' st-palstat' : ''}${s.paras ? ' mt-5' : ''}`}>
          {s.bullets.map((b, i) => <li key={i} dangerouslySetInnerHTML={html(b)} />)}
        </ul>
      )}
    </>
  );
  const vinkki = s.note && <aside className="st-vinkki"><b>{s.note.label}</b>{sidoLuvut(s.note.body)}</aside>;

  if (s.cards) {
    return (
      <section id={s.id} className="ev-osio st-osa">
        <div className="ev-sisus">
          <div className="st-otsake"><OsionOtsikko otsikko={<Pari aihe={s.kicker} lause={s.h2} />} johdanto={s.lead} /></div>
          <CardGrid cards={s.cards} page={page} />
          {(s.paras || s.bullets || s.note) && <div className="st-paneeli mt-5">{teksti(true)}{vinkki}</div>}
        </div>
      </section>
    );
  }

  // Taulukko tai kuva on tekstin vieressä, muuten teksti on kahtena palstana otsikon alla.
  const sivulla = s.table || s.image;
  return (
    <section id={s.id} className="ev-osio st-osa">
      <div className="ev-sisus">
        {sivulla ? (
          <div className={`st-paneeli st-paneeli--jako${s.table ? '' : ' st-paneeli--kuva'}`}>
            <div>
              <div className="st-paneeli-otsake"><h2><Pari aihe={s.kicker} lause={s.h2} /></h2></div>
              {s.lead && <p className="st-teksti mb-4">{sidoLuvut(s.lead)}</p>}
              {teksti(false)}
              {s.table && TUKIOSIO.has(s.id) && <TukiLuvut taulu={s.table} />}
              {!s.table && vinkki}
            </div>
            {s.table ? (
              <div><Table t={s.table} />{vinkki}</div>
            ) : (
              <figure className="st-osakehys">
                <div className="st-osakuva"><img src={s.image!.src} alt={s.image!.alt} loading="lazy" decoding="async" /></div>
                {s.image!.caption && <figcaption className="st-kuvateksti">{s.image!.caption}</figcaption>}
              </figure>
            )}
          </div>
        ) : (
          <div className="st-paneeli">
            <div className="st-paneeli-otsake"><h2><Pari aihe={s.kicker} lause={s.h2} /></h2>{s.lead && <p className="st-teksti">{sidoLuvut(s.lead)}</p>}</div>
            {teksti(true)}
            {vinkki}
          </div>
        )}
      </div>
    </section>
  );
}

export default function HousingPage({ route, copy, copyKey, heroImage, heroAlt, heroPos, heroLeve, heroPuhelin, town, current, parent, workPromo = 'inline', inserts, teko }: HousingPageProps) {
  const lang = useLang();
  // Käännöskieli ladataan omasta palastaan (use() odottaa reitin Suspense-rajalla); en ja fi ovat valmiina.
  const l10n = isL10nLang(lang) ? lang : null;
  const common = l10n ? use(l10nCommon(l10n)) : null;
  const c = (l10n ? use(l10nPage(l10n, copyKey)) : null) ?? copy[l10n ? 'en' : (lang as HousingLang)];
  const ui = isHomeLang(lang) ? HOUSING_UI[lang] : (common?.ui ?? HOUSING_UI.en);
  const work = isHomeLang(lang) ? HOME[lang].work : (common?.work ?? HOME.en.work);
  const localePath = useLocalePath();
  const localUrl = useLocalPageUrl();
  // Kanoninen = sivun oma kieliosoite (15.11.2026 alkaen kaikilla 12 kielellä oma sisältö).
  const canonical = localUrl(route);
  const t = getCopy(lang);
  const page = current;
  const html = useKieliHtml();
  // Arjen tekstit: uusilla sivuilla sivun omassa tiedostossa, vanhoilla kuudella omassa tiedostossaan suomeksi ja englanniksi.
  const arki = c.arki ?? (town && !l10n ? use(lataaArki(town))?.[lang as HousingLang] : undefined);
  // Vuokrasivulla valitaan paikkakunta, muilla sivuilla sivun osio.
  const onPaikkaosio = (s: Section) => current === 'rentals' && !parent && !!s.cards?.every((k) => k.href?.startsWith('/'));
  const osiot = (arki ? c.sections.filter((s) => !arki.korvaa?.includes(s.id)) : c.sections).map((s) => talvikuvat(s, onPaikkaosio(s)));

  const crumbs = [
    { '@type': 'ListItem', position: 1, name: t.home.breadcrumbHome, item: localUrl('/') },
    ...(parent
      ? [{ '@type': 'ListItem', position: 2, name: HOUSING_NAV[parent.key][lang], item: localUrl(parent.route) }]
      : []),
    { '@type': 'ListItem', position: parent ? 3 : 2, name: c.breadcrumb, item: localUrl(route) },
  ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: c.metaTitle,
      description: c.metaDescription,
      publisher: { '@id': `${pageUrl('/')}#organization` },
      mainEntityOfPage: canonical,
      inLanguage: lang,
      dateModified: c.modified ?? '2026-12-24',
    },
    { '@type': 'BreadcrumbList', itemListElement: crumbs },
  ];
  if (c.faqs && c.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: c.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }

  const siblings = (Object.keys(HOUSING_ROUTES) as HousingRouteKey[]).filter((k) => k !== current && routeHasLang(k, lang));
  // Kaikki sivun avoimen lisenssin kuvat (hero, kortit, osiokuvat) ⇒ luettelo lähteiden alle.
  const photoCredits = uniqueCredits(
    [heroImage, ...osiot.flatMap((s) => [...(s.cards ?? []).map((k) => k.image?.src), s.image?.src])],
    creditFor,
  );

  // Yläosan rivi otsikon yllä ei toista murupolkua eikä otsikkoa (SAANNOT 19): "Rovaniemi, 66 191 asukasta" → "66 191 asukasta".
  const alku = [c.hero.title, c.breadcrumb].map((x) => x.replace(/[.!?。]+$/, '')).find((x) => c.hero.eyebrow.toLocaleLowerCase().startsWith(x.toLocaleLowerCase()));
  const loppu = alku === undefined ? c.hero.eyebrow : (c.hero.eyebrow.slice(alku.length).match(/^\s*[,:，、：]\s*(.+)$/)?.[1] ?? '');
  const ylarivi = loppu.charAt(0).toLocaleUpperCase() + loppu.slice(1);

  const paikkaosio = osiot.find(onPaikkaosio);
  const paikat = paikkaosio?.cards;
  const paa = osiot.find((s) => PAAOSIO.has(s.id)) ?? osiot[0];
  const muut = osiot.filter((s) => s !== paa);
  const hinta = osiot.find((s) => HINTAOSIO.has(s.id));
  const nimetyt = [...osiot.map((s) => ({ href: `#${s.id}`, nimi: s.kicker ?? s.h2 })), ...(arki ? [{ href: `#${arki.id}`, nimi: arki.kicker }] : [])];
  const lahteet = [...c.sources, ...(town ? kuntaLahteet(lang) : []), ...(arki?.lahteet ?? [])];
  /** Arki tulee hinnan, tuen ja hakukanavien jälkeen, ennen sopimusta ja muita pikkuosioita. */
  const arjenPaikka = Math.max(...osiot.map((s, i) => (PAAOSIO.has(s.id) || HINTAOSIO.has(s.id) || TUKIOSIO.has(s.id) ? i : -1)));
  const leveateko = (
    <>
      <a href={paikat ? `#${paikkaosio!.id}` : `#${paa.id}`} className="ev-nappi ev-nappi--teko">{paikat ? (paikkaosio!.kicker ?? paikkaosio!.h2) : (paa.kicker ?? paa.h2)}<Nuoli suunta="alas" /></a>
      {(hinta ?? muut[0]) && <a href={`#${(hinta ?? muut[0]).id}`} className="ev-nappi st-nappi-reuna">{(hinta ?? muut[0]).kicker ?? (hinta ?? muut[0]).h2}</a>}
    </>
  );
  const osioteko = heroLeve ? leveateko : paikat ? (
    <>
      {/* Kysymys on kirjoitettu etusivun kielillä, muilla kielillä osion oma nimi. */}
      <p className="st-teko-otsake">{isHomeLang(lang) ? HOME[lang].towns.h2 : (paikkaosio?.kicker ?? paikkaosio?.h2)}</p>
      <nav className="st-valinnat st-valinnat--kuusi" aria-label={c.breadcrumb}>
        {paikat.map((k) => (
          <Link key={k.title} to={localePath(k.href!)}>{paikanNimi(TOWN_SHORT[k.href!.replace(/\/+$/, '').split('/').pop()!] ?? k.title, lang)}<Nuoli /></Link>
        ))}
      </nav>
    </>
  ) : (
    <nav aria-label={ui.onThisPage} className="st-osiot">
      <a href={`#${paa.id}`} className="ev-nappi ev-nappi--teko">{paa.kicker ?? paa.h2}<Nuoli suunta="alas" /></a>
      <div className={valinnat(muut.map((s) => s.kicker ?? s.h2))}>
        {muut.map((s) => <a key={s.id} href={`#${s.id}`}>{s.kicker ?? s.h2}<Nuoli suunta="alas" /></a>)}
      </div>
    </nav>
  );

  return (
    <>
      <title>{c.metaTitle}</title>
      <meta name="description" content={c.metaDescription} />
      <link rel="canonical" href={canonical} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />

      <div className="st-sivu">
        <Ylaosa
          iso={heroLeve}
          sivu={heroLeve}
          suuri={heroLeve ? heroImage.replace(/\.webp$/, '-2560.webp') : undefined}
          puhelin={heroPuhelin}
          kuva={heroImage}
          alt={heroAlt}
          sijainti={heroPos}
          murut={<PageBreadcrumb />}
          ylarivi={town && heroLeve ? undefined : ylarivi}
          otsikko={sido(c.hero.title)}
          johdanto={c.hero.subtitle}
        >
          {teko ?? osioteko}
        </Ylaosa>

        {heroLeve && !paikat && <Etukortti slug={town} osiot={nimetyt} label={ui.onThisPage} />}
        {heroLeve && paikat && (
          <section className="ev-osio st-etu">
            <div className="ev-sisus">
              <div className="st-etukortti">
                <p className="st-etukortti-otsake">{isHomeLang(lang) ? HOME[lang].towns.h2 : (paikkaosio?.kicker ?? paikkaosio?.h2)}</p>
                <nav className={`st-valinnat st-valinnat--kolme st-paikkavalinta${VERTAA[lang] ? ' st-paikkavalinta--kaikki' : ''}`} aria-label={c.breadcrumb}>
                  {townsFor(lang).map((k) => <Link key={k.slug} to={localePath(`${HOUSING_ROUTES.rentals}/${k.slug}`)}>{k.nimi}</Link>)}
                  {VERTAA[lang] && <a href="#kunnat">{VERTAA[lang]}<Nuoli suunta="alas" /></a>}
                </nav>
              </div>
            </div>
          </section>
        )}

        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-paneeli">
              <div className="st-ingressi">
                {c.intro.map((p, i) => <p key={i} dangerouslySetInnerHTML={html(p)} />)}
              </div>
              {/* Vuokrasivun yläosassa valitaan paikkakunta, joten sivun osiot ovat tässä. Muilla sivuilla ne ovat yläosassa. */}
              {paikat && (
                <nav aria-label={ui.onThisPage} className={`${valinnat(c.sections.map((s) => s.kicker ?? s.h2))} st-valinnat--rivi mt-6`}>
                  {c.sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.kicker ?? s.h2}<Nuoli suunta="alas" /></a>)}
                </nav>
              )}
            </div>
          </div>
        </section>

        {osiot.map((s, i) => (
          <Fragment key={s.id}>
            {town && PAAOSIO.has(s.id) && s.cards && s.cards.length > 1 ? <Kanavat s={s} page={page} /> : <SectionBlock s={s} page={page} />}
            {inserts?.[s.id]}
            {s === paikkaosio && <KuntaLista otsikko={KUNNAT_OTSIKKO[lang][0]} lause={KUNNAT_OTSIKKO[lang][1]} />}
            {arki && i === arjenPaikka && <Arki a={arki} page={page} />}
          </Fragment>
        ))}

        {town && <Lahikunnat slug={town} />}

        {c.cta && (
          <section className="ev-osio">
            <div className="ev-sisus">
              <div className="ev-paneeli st-jako">
                <div className="st-jako-teksti">
                  <h2 className="ev-h2"><Pari aihe={c.cta.kicker} lause={c.cta.h2} /></h2>
                  <p>{c.cta.lead} <span role="note">{ui.affiliateNote}</span></p>
                </div>
                <div>
                  <div className={ruudut(c.cta.chips.map((k) => k.label))}>
                    {c.cta.chips.map((chip) => (
                      <AffiliateCTA key={chip.sid} partner={c.cta!.partner} sid={chip.sid} destination={chip.destination}>
                        <span>{chip.label}</span>
                        <Nuoli suunta="ulos" />
                      </AffiliateCTA>
                    ))}
                  </div>
                  {/* English hotel chips open sembo.co.uk: Sembo UK's code for November bookings. */}
                  {c.cta.partner === 'hotels' && <SemboUkCodeStrip lang={lang} surface={`housing_${current}`} className="mt-4" />}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Työlinkki sisällön JÄLKEEN, ei johdannon alla (Vesa 23.9.2026: vuokrasivu "poukkoilee"). */}
        {workPromo === 'inline' && <HousingWorkPromo copy={work} placement={`housing_${current}`} variant="strip" />}

        {c.faqs && c.faqs.length > 0 && (
          <section className="ev-osio">
            <div className="ev-sisus">
              <div className="st-otsake"><OsionOtsikko otsikko={<Pari aihe={ui.faqKicker} lause={ui.faqH2} />} /></div>
              <Kysymykset items={c.faqs} />
            </div>
          </section>
        )}

        {workPromo === 'full' && <HousingWorkPromo copy={work} placement={`housing_${current}_full`} />}

        {/* Muut asumisen sivut */}
        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-otsake"><OsionOtsikko otsikko={<Pari aihe={ui.siblingsKicker} lause={ui.siblingsH2} />} /></div>
            <div className="st-ruudut st-ruudut--sivut">
              {(['home', ...siblings] as (HousingRouteKey | 'home')[]).map((k) => (
                <Link key={k} to={localePath(k === 'home' ? '/' : HOUSING_ROUTES[k])}>
                  <span>{k === 'home' ? HOUSING_NAV.housingHome[lang] : HOUSING_NAV[k][lang]}</span>
                  <Nuoli />
                </Link>
              ))}
            </div>
          </div>
        </section>

      {/* Lähteet, tarkistusmerkintä ja kuvien tekijät: yksi suljettu rivi sivun lopussa
          (Vesa 23.9.2026: "ei kait ainakaan näin selkeästi tulisi olla nämä"). */}
        <SourcesDisclosure
        summary={ui.sourcesSummary}
        updated={c.checked ?? ui.updated}
        note={c.authorNote}
        sourcesLead={ui.sourcesLead}
        sources={lahteet}
        photoCredits={photoCredits}
        photosHeading={ui.photosHeading}
        photosLead={ui.photosLead}
        page={page}
      />

        <Newsletter />
      </div>
    </>
  );
}
