import { Fragment, use, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import PageBreadcrumb from '../PageBreadcrumb';
import SourcesDisclosure from '../SourcesDisclosure';
import Newsletter from '../Newsletter';
import AffiliateCTA from '../AffiliateCTA';
import HousingWorkPromo from './HousingWorkPromo';
import SemboUkCodeStrip from '../SemboUkCodeStrip';
import { Kysymykset, Nuoli, OsionOtsikko, Pari, Ylaosa } from '../osat/osat';
import { ruudut, sido, sidoLuvut, tavuta, useKieliHtml, valinnat } from '../osat/apu';
import { uniqueCredits } from '../PhotoCredit';
import { creditFor } from '../../data/photoCredits';
import { pageUrl } from '../../lib/meta';
import { useLang, useLocalePath, useLocalPageUrl } from '../../i18n/useLang';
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

function Table({ t }: { t: FactTable }) {
  return (
    <div className="st-taulu">
      {t.caption && <p className="st-taulu-nimi">{t.caption}</p>}
      <div className="st-taulu-vieritys">
        <table>
          <thead>
            <tr>{t.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {t.rows.map((r, ri) => (
              <tr key={ri}>{r.map((c, ci) => <td key={ci}>{ci === 0 ? tavuta(sidoLuvut(c)) : sido(c)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {t.foot && <p className="st-taulu-ala">{t.foot}</p>}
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

export default function HousingPage({ route, copy, copyKey, heroImage, heroAlt, heroPos, current, parent, workPromo = 'inline', inserts, teko }: HousingPageProps) {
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
      dateModified: c.modified ?? '2026-11-15',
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
    [heroImage, ...c.sections.flatMap((s) => [...(s.cards ?? []).map((k) => k.image?.src), s.image?.src])],
    creditFor,
  );

  // Yläosan rivi otsikon yllä ei toista murupolkua eikä otsikkoa (SAANNOT 19): "Rovaniemi, 66 191 asukasta" → "66 191 asukasta".
  const alku = [c.hero.title, c.breadcrumb].map((x) => x.replace(/[.!?。]+$/, '')).find((x) => c.hero.eyebrow.toLocaleLowerCase().startsWith(x.toLocaleLowerCase()));
  const loppu = alku === undefined ? c.hero.eyebrow : (c.hero.eyebrow.slice(alku.length).match(/^\s*[,:，、：]\s*(.+)$/)?.[1] ?? '');
  const ylarivi = loppu.charAt(0).toLocaleUpperCase() + loppu.slice(1);

  // Vuokrasivulla valitaan paikkakunta, muilla sivuilla sivun osio.
  const paikkaosio = current === 'rentals' && !parent ? c.sections.find((s) => s.cards?.every((k) => k.href?.startsWith('/'))) : undefined;
  const paikat = paikkaosio?.cards;
  const paa = c.sections.find((s) => PAAOSIO.has(s.id)) ?? c.sections[0];
  const muut = c.sections.filter((s) => s !== paa);
  const osioteko = paikat ? (
    <>
      {/* Kysymys on kirjoitettu etusivun kielillä, muilla kielillä osion oma nimi. */}
      <p className="st-teko-otsake">{isHomeLang(lang) ? HOME[lang].towns.h2 : (paikkaosio?.kicker ?? paikkaosio?.h2)}</p>
      <nav className="st-valinnat st-valinnat--kuusi" aria-label={c.breadcrumb}>
        {paikat.map((k) => (
          <Link key={k.title} to={localePath(k.href!)}>{TOWN_SHORT[k.href!.replace(/\/+$/, '').split('/').pop()!] ?? k.title}<Nuoli /></Link>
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
          kuva={heroImage}
          alt={heroAlt}
          sijainti={heroPos}
          murut={<PageBreadcrumb />}
          ylarivi={ylarivi}
          otsikko={sido(c.hero.title)}
          johdanto={c.hero.subtitle}
        >
          {teko ?? osioteko}
        </Ylaosa>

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

        {c.sections.map((s) => (
          <Fragment key={s.id}>
            <SectionBlock s={s} page={page} />
            {inserts?.[s.id]}
          </Fragment>
        ))}

        {c.cta && (
          <section className="ev-osio">
            <div className="ev-sisus">
              <div className="ev-paneeli st-jako">
                <div className="st-jako-teksti">
                  <h2 className="ev-h2"><Pari aihe={c.cta.kicker} lause={c.cta.h2} /></h2>
                  <p>{c.cta.lead}</p>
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
                  <p className="st-pieni mt-3">{ui.affiliateNote}</p>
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
        sources={c.sources}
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
