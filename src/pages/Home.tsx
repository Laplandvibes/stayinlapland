import { Suspense, use } from 'react';
import ProductRail, { type RailLang } from '../shared/ads/ProductRail'
import finlaysonRail from '../shared/ads/rails/finlayson'
import finlaysonPicks from '../shared/ads/data/finlaysonPicks'
import { Link } from 'react-router-dom';
import { SiteLink } from '../lib/movedToStays';
import Hero from '../components/Hero';
import Saatavuus from '../components/Saatavuus';
import Newsletter from '../components/Newsletter';
import SourcesDisclosure from '../components/SourcesDisclosure';
import { KuvaLinkki, Kysymykset, Nuoli, OsionOtsikko, Pari } from '../components/osat/osat';
import { korttikuva, sido, taustat } from '../components/osat/apu';
import TripTypeRecommender from '../components/TripTypeRecommender';
import WorkInLaplandPromo from '../components/WorkInLaplandPromo';
import CabinBand from '../components/CabinBand';
import HomeAdSlots, { MainPartnerBanner } from '../shared/HomeAdSlots';
import { AD_SLOTS } from '../data/adSlots';
import { allCategoriesSummary } from '../data/properties';
import { isL10nLang, l10nPage } from '../housing/l10n';
import { TALVI, isSummerSeason } from '../housing/kuvat';
import { pageUrl } from '../lib/meta';
import { useLang, useLocalePath, useLocalPageUrl } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import { AppPromoHero } from '../components/AppPromo';
import { uniqueCredits } from '../components/PhotoCredit';
import { creditFor, PHOTO_LIST_TEXT, SOVELLUSKUVAT } from '../data/photoCredits';
import { TRIP_IMAGES } from '../data/tripImages';
import { KORTTI_ALT } from '../data/korttiAlt';

// Per-question links to the pages that back each FAQ answer (Vesa 2026-07-07:
// FAQ answers must point to our own supporting content). Labels reuse the
// existing nav translations; "Rovaniemi" is a proper noun in every locale.
const FAQ_LINKS: { route: string; navKey?: 'longStays' | 'glassIgloos'; literal?: string }[][] = [
  [{ route: '/long-stays', navKey: 'longStays' }],                                                  // 1 what counts as a long stay
  [{ route: '/long-stays', navKey: 'longStays' }, { route: '/glass-igloos', navKey: 'glassIgloos' }], // 2 long stays vs igloos
  [{ route: '/glass-igloos', navKey: 'glassIgloos' }],                                              // 3 Kakslauttanen worth it
  [{ route: '/rentals/rovaniemi', literal: 'Rovaniemi' }, { route: '/long-stays', navKey: 'longStays' }], // 4 remote-work base
];

/**
 * Paikkakunnat ovat samat kortit kuin vuokrasivulla (src/housing/l10n/<kieli>/rentals.ts), joten nimi, kuva ja linkki
 * ovat yhdessä paikassa. Kieli ladataan omasta palastaan: osiot odottavat omalla Suspense-rajallaan, yläosa ei.
 */
function useTowns() {
  const lang = useLang();
  const page = isL10nLang(lang) ? use(l10nPage(lang, 'rentals')) : null;
  const osio = page?.sections.find((s) => s.cards?.every((k) => k.href?.startsWith('/')));
  if (!osio?.cards) return undefined;
  // Vuokrasivun johdannon toinen virke kertoo korttien alla olevasta kuntaluettelosta, jota etusivulla ei ole.
  const lauseet = osio.lead?.match(/[^.。]+[.。]\s*/g) ?? [];
  return {
    ...osio,
    lead: lauseet.length === 3 ? lauseet[0] + lauseet[2] : osio.lead,
    // Talvella sama kuva kuin paikkakunnan omalla sivulla ja vuokrasivun korteissa.
    cards: osio.cards.map((k) => {
      const talvi = isSummerSeason() ? undefined : TALVI[k.href!.replace(/\/+$/, '').split('/').pop()!]?.kuva;
      return { ...k, image: talvi ? { src: talvi.replace('.webp', '-768.webp'), alt: '' } : k.image };
    }),
  };
}

function Towns() {
  const localePath = useLocalePath();
  const towns = useTowns();
  if (!towns) return null;
  return (
    <section className="ev-osio" style={taustat('lumi', 'jaa')}>
      <div className="ev-sisus">
        <OsionOtsikko otsikko={<Pari aihe={towns.kicker} lause={towns.h2} />} johdanto={towns.lead} />
        <div className="st-ruudukko st-kohteet ev-rivit st-kortit st-rivit">
          {towns.cards.map((k) => (
            <div key={k.title}>
              <KuvaLinkki to={localePath(k.href!)} kuva={k.image!.src} alt={k.image!.alt} nimi={k.title} linkki={k.linkLabel!} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Tarkistusmerkintä ja kuvien tekijät sivun lopussa yhtenä rivinä. */
function Sources() {
  const lang = useLang();
  const t = getCopy(lang);
  const towns = useTowns();
  return (
    <SourcesDisclosure
      summary={t.authorByline.reviewed}
      note={t.home.authorNote}
      photoCredits={uniqueCredits([...allCategoriesSummary.map((x) => x.imageSrc), ...(towns?.cards ?? []).map((k) => k.image?.src), ...TRIP_IMAGES.map((x) => x.imageSrc), ...SOVELLUSKUVAT], creditFor)}
      photosHeading={PHOTO_LIST_TEXT[lang].heading}
      photosLead={PHOTO_LIST_TEXT[lang].lead}
      page="home"
    />
  );
}

export default function Home() {
  const lang = useLang();
  const localUrl = useLocalPageUrl();
  const localePath = useLocalePath();
  const t = getCopy(lang);
  const h = t.home;

  const localizedCategories = allCategoriesSummary.map((cat) => {
    const key =
      cat.slug === 'long-stays' ? 'longStays'
      : cat.slug === 'hotels' ? 'hotels'
      : cat.slug === 'glass-igloos' ? 'glassIgloos'
      : 'wilderness';
    return {
      ...cat,
      name: h.categoryNames[key as keyof typeof h.categoryNames],
      description: h.categoryDescriptions[key as keyof typeof h.categoryDescriptions],
    };
  });

  return (
    <>
      <title>{h.metaTitle}</title>
      <meta name="description" content={h.metaDescription} />
      <link rel="canonical" href={localUrl('/')} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': `${localUrl('/')}#webpage`,
                url: localUrl('/'),
                name: h.schemaName,
                isPartOf: { '@id': `${pageUrl('/')}#website` },
                inLanguage: lang,
                about: { '@type': 'Place', name: 'Finnish Lapland' },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: h.breadcrumbHome, item: localUrl('/') },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: h.faqs.map(({ q, a }) => ({
                  '@type': 'Question',
                  name: q,
                  acceptedAnswer: { '@type': 'Answer', text: a },
                })),
              },
            ],
          }),
        }}
      />

      {/* Isolla näytöllä yläosan kuva jatkuu tämän kääreen sisällä hakukortin ja ensimmäisen otsikon taakse ja loppuu ennen kortteja
          (st.css, .st-kaari). */}
      <div className="st-kaari st-kaari--haku">
        <Hero />
        <Saatavuus />
        {/* JÄRJESTYS (Vesa 18.9.2026, tällä sivulla 1.10.2026, sama linja kuin
            asumisetusivulla HomeHousing.tsx): heron alla heti sisältö kuvakortteina
            (aidot mökit, majoitustavat, paikkakunnat). Pääkumppanin paikka vasta näiden
            jälkeen, appimainos ja kumppanipaikat UKK:n jälkeen, tarkistusmerkintä
            sivun lopussa. Heron alla ei lukukaistaa ("16 kuratoitua majoitusta ·
            5 tukikohtaa · 4 tapaa · 8 kuukautta"): luvut ovat korteissa, joissa
            lukija niitä käyttää (majoitusmäärä tapakortissa). Johdantokappaleet, joissa opas kertoi itsestään, eivät
            ole etusivulla. */}
        {/* Varattavat mökit kuvineen ennen majoitustapoja (Vesa 17.8.2026). */}
        <CabinBand areas={['yllas', 'levi', 'saariselka']} />
      </div>

      {/* Four-bucket overview */}
      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={`${h.fourWays.h2A} ${h.fourWays.h2B}`} johdanto={h.fourWays.lead} />
          <div className="ev-ruudukko ev-rivit st-kortit st-kortit--isot st-rivit">
            {localizedCategories.map((cat) => (
              <SiteLink key={cat.slug} path={`/${cat.slug}`} className="ev-kortti">
                <div className="ev-kortti-kuva"><img {...korttikuva(cat.imageSrc)} alt={KORTTI_ALT[lang][cat.slug]} loading="lazy" decoding="async" /></div>
                <div className="ev-kortti-teksti">
                  <h3>{sido(cat.name)}</h3>
                  <p className="st-kausi">{cat.count} {cat.count === 1 ? h.propertyWord : h.propertiesWord}</p>
                  <p>{cat.description}</p>
                  <span className="ev-linkki">{h.explore}<Nuoli /></span>
                </div>
              </SiteLink>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={null}><Towns /></Suspense>

      {/* Pääkumppanin paikka sisällön jälkeen, ei heron alla. */}
      <div className="st-mainokset st-mainokset--jaa"><MainPartnerBanner config={AD_SLOTS} locale={lang} surface="light" /></div>

      {/* Trip-type recommender */}
      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h.tripH2} />
          <TripTypeRecommender />
        </div>
      </section>

      <WorkInLaplandPromo placement="home_below_trips" />

      {/* FAQ */}
      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h.faqH2}>
            <Link to={localePath('/booking-guide')} className="ev-linkki">{h.fullGuideCta}<Nuoli /></Link>
          </OsionOtsikko>
          <Kysymykset
            items={h.faqs.map((f, i) => ({
              q: f.q,
              a: (
                <>
                  <p>{f.a}</p>
                  <p className="st-ukk-linkit">
                    {(FAQ_LINKS[i] ?? []).map((l) => (
                      <SiteLink key={l.route} path={l.route}>{l.navKey ? t.nav[l.navKey] : l.literal}</SiteLink>
                    ))}
                  </p>
                </>
              ),
            }))}
          />
        </div>
      </section>

      {/* Appimainos ja kumppanipaikat sisällön jälkeen. */}
      <section className="ev-osio ev-sovellus" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus"><AppPromoHero /></div>
      </section>
      <div className="st-mainokset">
        <HomeAdSlots config={AD_SLOTS} locale={lang} surface="light" />
        {/* Oikea tuoterivi tyhjän house-ad-kortin tilalle (Vesa 4.9.). */}
        <div className="ev-sisus st-tuoterivi">
          <ProductRail partner={finlaysonRail} snapshot={finlaysonPicks} lang={lang as RailLang} sid="home_bed_linen" variant="light" />
        </div>
      </div>

      <Suspense fallback={null}><Sources /></Suspense>

      <Newsletter />
    </>
  );
}
