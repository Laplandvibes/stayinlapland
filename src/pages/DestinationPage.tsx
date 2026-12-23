import { useParams, Link } from 'react-router-dom';
import PageBreadcrumb from '../components/PageBreadcrumb';
import { Nuoli, OsionOtsikko, Ylaosa } from '../components/osat/osat';
import { sido } from '../components/osat/apu';
import Newsletter from '../components/Newsletter';
import SourcesDisclosure from '../components/SourcesDisclosure';
import AffiliateCTA from '../components/AffiliateCTA';
import SemboUkCodeStrip from '../components/SemboUkCodeStrip';
import {
  destinations,
  longStays,
  hotels,
  glassIgloos,
  wilderness,
  stayCardImages,
} from '../data/properties';
import { uniqueCredits } from '../components/PhotoCredit';
import { creditFor, PHOTO_LIST_TEXT } from '../data/photoCredits';
import { SiteLink } from '../lib/movedToStays';
import type { Property } from '../data/properties';
import { useLang, useLocalePath, useLocalPageUrl } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import DestinationFacts from '../components/DestinationFacts';
import CabinBand from '../components/CabinBand';
import { getDestinationFacts } from '../data/destinationFacts';
import DestinationAreas from '../components/DestinationAreas';
import { getDestinationStaying } from '../data/destinationStaying';
import { isCabinArea } from '../lib/lomarengas';
import { destTitle, destDescription } from '../data/destMeta.mjs';
import { erotinOsat } from '../shared/Erotin';

/** Euromerkki luvun perään kielissä, joissa se kirjoitetaan niin (€480–950 → 480–950 €). */
const EURO_LOPUSSA = new Set(['fi', 'sv', 'de', 'fr', 'es', 'it']);
const hinta = (h: string, lang: string) => (EURO_LOPUSSA.has(lang) ? h.replace(/^€\s?([\d\s.,–-]+)$/, '$1\u00a0€') : h);

type Bucket = 'long-stays' | 'hotels' | 'glass-igloos' | 'wilderness';

function findProperty(name: string): { p: Property; bucket: Bucket; index: number } | null {
  const sources: { items: Property[]; bucket: Bucket }[] = [
    { items: longStays, bucket: 'long-stays' },
    { items: hotels, bucket: 'hotels' },
    { items: glassIgloos, bucket: 'glass-igloos' },
    { items: wilderness, bucket: 'wilderness' },
  ];
  for (const s of sources) {
    const index = s.items.findIndex((x) => x.name === name);
    if (index !== -1) return { p: s.items[index], bucket: s.bucket, index };
  }
  return null;
}

/**
 * Kuvavaihto 9.10.2026 (Vesa 4.10.: tekoälykuvat aidoiksi). Kohteiden herot, bandit ja kortit ovat nyt valokuvia.
 * Inarin ja Levin kuvat ovat paikattomia Pexels-kuvia (kuvaajan paikkatieto ei todista paikkaa), joten niiden alt
 * ei nimeä paikkaa. Muilla kuva on varmistettu kohteesta ja merkintä "Kuvassa: …" tulee src/data/photoCredits.ts:stä.
 */
const PLACELESS_PHOTO = new Set(['inari', 'levi']);
/** Bandin näyttörajaus: ravintolalaivan kuva on neliö ja laiva on sen alaosassa (BY-SA-tiedostoa ei rajata). */
const BAND_POSITION: Record<string, string | undefined> = { rovaniemi: '50% 62%' };

export default function DestinationPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const lang = useLang();
  const localUrl = useLocalPageUrl();
  const localePath = useLocalePath();
  const t = getCopy(lang);
  const d = t.destinationPage;
  const dest = destinations.find((x) => x.slug === slug);

  if (!dest) {
    return (
      <section className="ev-osio">
        <div className="ev-sisus">
          <div className="st-paneeli st-kehotus">
            <div>
              <h1 className="ev-h2">{d.notFoundTitle}</h1>
              <p>{d.notFoundBody}</p>
            </div>
            <Link to={localePath('/')} className="ev-nappi">{d.backHome}<Nuoli /></Link>
          </div>
        </div>
      </section>
    );
  }

  // Build localized dest pitch/longStayAngle from copy.
  const destCopy = t.destinationsData.find((x) => x.slug === dest.slug);
  const destName = destCopy?.name ?? dest.name;
  const pitch = destCopy?.pitch ?? dest.pitch;
  const longStayAngle = destCopy?.longStayAngle ?? dest.longStayAngle;
  // Otsikko ja kuvaus src/data/destMeta.mjs:stä, samasta koostajasta jolla
  // scripts/generate-prerender-meta.mjs kirjoittaa esirenderöidyn HTML:n: palvelin ja
  // selain näyttävät saman tekstin (ennen 6.10.2026 tämä leikkasi 160 merkkiin kesken
  // sanan ja generaattori 165 merkkiin, ks. destMeta.mjs).
  const metaTitle = destTitle(destName, d.metaTitleSuffix);
  const metaDescription = destDescription({ pitch, longStayAngle, metaDescription: destCopy?.metaDescription, lang });

  const facts = getDestinationFacts(dest.slug);
  const landscapeAlt = PLACELESS_PHOTO.has(dest.slug) ? d.landscapeAltGeneric : d.landscapeAlt(destName);
  const areas = getDestinationStaying(dest.slug);

  const dataForBucket: Record<Bucket, typeof t.hotelsData> = {
    'long-stays': t.longStaysData,
    hotels: t.hotelsData,
    'glass-igloos': t.glassIgloosData,
    wilderness: t.wildernessData,
  };

  const matched = (dest.propertyNames
    .map(findProperty)
    .filter(Boolean) as { p: Property; bucket: Bucket; index: number }[])
    .map(({ p, bucket, index }) => {
      const loc = dataForBucket[bucket][index];
      return {
        bucket,
        // Keep the canonical (English) name: it is the key into stayCardImages,
        // and the localized name would miss on every non-EN locale.
        imageBase: stayCardImages[p.name],
        p: {
          ...p,
          name: loc?.name ?? p.name,
          location: loc?.location ?? p.location,
          highlight: loc?.highlight ?? p.highlight,
          description: loc?.description ?? p.description,
        } as Property,
      };
    });

  // Avoimen lisenssin kuvien tekijät yhtenä luettelona sivun lopussa (SAANNOT 15 ja 83).
  const photoCredits = uniqueCredits(
    [`/images/dest-${dest.slug}-hero.webp`, `/images/dest-${dest.slug}-band.webp`, ...matched.map((m) => (m.imageBase ? `/images/${m.imageBase}.webp` : undefined))],
    creditFor,
  );

  return (
    <>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={localUrl(`/destinations/${dest.slug}`)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'TouristDestination',
                name: destName,
                description: pitch,
                containedInPlace: { '@type': 'Place', name: 'Finnish Lapland' },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: t.home.breadcrumbHome, item: localUrl('/') },
                  { '@type': 'ListItem', position: 2, name: destName, item: localUrl(`/destinations/${dest.slug}`) },
                ],
              },
            ],
          }),
        }}
      />

      {/* One winter photograph per destination (hero, home card and band). Since 9.10.2026 these are real photographs
          (Commons with a verified place, or placeless Pexels for Inari and Levi). */}
      <div className="st-sivu">
        <Ylaosa kuva={`/images/dest-${dest.slug}-hero.webp`} alt={landscapeAlt} murut={<PageBreadcrumb />} ylarivi={d.pageHeroEyebrow} otsikko={destName} johdanto={pitch}>
          <AffiliateCTA partner="hotels" sid={`dest_${dest.slug}_hero`} destination={dest.searchQuery ?? dest.name} className="ev-nappi ev-nappi--teko">
            {d.checkRates}
            <Nuoli suunta="ulos" />
          </AffiliateCTA>
          {facts && (
            <dl className="st-luvut">
              {facts.stats.map((s) => {
                /* A figure with a thousands separator is written differently in every language, so `value` may be an
                   L12 map — never render it as one shared string. */
                const value = typeof s.value === 'string' ? s.value : (s.value[lang] ?? s.value.en);
                return <div key={value + (s.label.en ?? '')}><dt>{s.label[lang] ?? s.label.en}</dt><dd>{sido(value)}</dd></div>;
              })}
            </dl>
          )}
        </Ylaosa>

        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-paneeli st-paneeli--jako st-paneeli--tarina">
              <p className="st-tarina">{longStayAngle}</p>
              <div className="st-osakuva">
                <img src={`/images/dest-${dest.slug}-band.webp`} alt={landscapeAlt} style={BAND_POSITION[dest.slug] ? { objectPosition: BAND_POSITION[dest.slug] } : undefined} loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>

        {areas && <DestinationAreas notes={areas} />}

        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-otsake"><OsionOtsikko otsikko={d.whereToStay} /></div>
            <div className="st-majoitukset">
              {matched.map(({ p, bucket, imageBase }) => {
                const label = d.bucketLabels[bucket] ?? bucket.replace('-', ' ');
                return (
                  <article key={p.slug} className="ev-kortti">
                    <div className="ev-kortti-kuva">
                      {imageBase && <img src={`/images/${imageBase}.webp`} alt={`${label}, ${destName}`} loading="lazy" decoding="async" />}
                    </div>
                    <div className="ev-kortti-teksti">
                      <h3>{sido(p.name)}</h3>
                      <p className="st-kausi">{erotinOsat(p.highlight).join(', ')}</p>
                      <p>{p.description}</p>
                      <div className="st-majoitus-ala">
                        <p>
                          <span><b>{hinta(p.priceRange, lang)}</b> {d.perNight}</span>
                          {p.minStayNights !== undefined && <small>{d.minStayLabel} {t.propertyCard.nights(p.minStayNights)}</small>}
                        </p>
                        {/* 🔴 Kohteen aluelista, ei hotellin nimeä: kumppanihaku ei tunnista nimiä, ja nimi putosi Sembon
                            etusivulle tai Trip.comin yleiseen hakuun (mitattu 23.9.2026). Alue avaa aina oikean listan. */}
                        <AffiliateCTA partner="hotels" sid={`dest_${dest.slug}_card`} destination={dest.searchQuery ?? dest.name} className="ev-nappi">
                          {d.checkRates}
                          <Nuoli suunta="ulos" />
                        </AffiliateCTA>
                      </div>
                      <SiteLink path={`/${bucket}`} className="ev-linkki">{d.seeAll} {label}<Nuoli /></SiteLink>
                    </div>
                  </article>
                );
              })}
            </div>
            {/* Names the imagery for what it is: the pictures show the stay type and the local landscape. */}
            <p className="st-pieni mt-4">{d.imageNote}</p>
            {/* English "check rates" buttons above open sembo.co.uk: Sembo UK's code for November bookings. */}
            <SemboUkCodeStrip lang={lang} surface={`dest_${dest.slug}`} className="mt-5" />
          </div>
        </section>

        {isCabinArea(dest.slug) && <CabinBand area={dest.slug} destName={destName} />}

        {facts && <DestinationFacts facts={facts} />}

        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-paneeli st-kehotus">
              <div>
                <h2>{sido(d.liveAvailabilityIn(destName))}</h2>
                <p>{d.networkLeadA}{destName}{d.networkLeadB}</p>
              </div>
              <AffiliateCTA partner="hotels" sid={`dest_${dest.slug}_browse_all`} destination={dest.searchQuery ?? dest.name} className="ev-nappi ev-nappi--teko">
                {d.browseInDest(destName)}
                <Nuoli suunta="ulos" />
              </AffiliateCTA>
            </div>
          </div>
        </section>

        <SourcesDisclosure
          summary={t.authorByline.reviewed}
          note={d.authorNoteFor(destName)}
          photoCredits={photoCredits}
          photosHeading={PHOTO_LIST_TEXT[lang].heading}
          photosLead={PHOTO_LIST_TEXT[lang].lead}
          page="destination"
        />

        <Newsletter />
      </div>
    </>
  );
}
