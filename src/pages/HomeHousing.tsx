import { use } from 'react';
import { Link } from 'react-router-dom';
import Newsletter from '../components/Newsletter';
import SourcesDisclosure from '../components/SourcesDisclosure';
import HomeAdSlots, { MainPartnerBanner } from '../shared/HomeAdSlots';
import { AD_SLOTS } from '../data/adSlots';
import { pageUrl } from '../lib/meta';
import { langFromPath, useLang, useLocalePath, useLocalPageUrl, type Lang } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import { AppPromoHero } from '../components/AppPromo';
import { uniqueCredits } from '../components/PhotoCredit';
import { creditFor, SOVELLUSKUVAT } from '../data/photoCredits';
import HousingWorkPromo from '../components/housing/HousingWorkPromo';
import { KuvaLinkki, Kysymykset, Nuoli, OsionOtsikko, Pari, Ylaosa } from '../components/osat/osat';
import { korttikuva, sido, taustat } from '../components/osat/apu';
import { HOME, HOUSING_ROUTES, HOUSING_UI, isHomeLang, l10nCommon, l10nHome, type HousingRouteKey } from '../housing';
import { HOME_HERO } from '../housing/home';
import { KORTTI_ALT } from '../data/korttiAlt';

const STAYS = { target: '_blank', rel: 'noopener', 'data-umami-event': 'housing_out', 'data-umami-event-page': 'home', 'data-umami-event-target': 'laplandstays' } as const;

/** Kielen molemmat tekstit haetaan yhtä aikaa ja heti sivun koodin kanssa. Pelkkä use() hakisi ne piirron aikana peräkkäin. */
function haeTekstit(lang: Lang) {
  if (!isHomeLang(lang)) Promise.all([l10nHome(lang), l10nCommon(lang)]).catch(() => {});
}
haeTekstit(langFromPath(window.location.pathname));

/**
 * Etusivu asumisen roolissa (lv_permanent_rules §23, Vesa 16.9.2026) kaikilla 12 kielellä (SEO-asiantuntijan päätös 25.12.2026).
 *
 * Uusi ilme 23.12.2026: yläosassa on vain iso kuva, otsikko ja kaksi nappia (Vesa: valintoja täynnä ollut yläosa oli sottainen).
 * Paikkakunta valitaan heti alla kuvakorteista, joissa ovat myös asukasluku ja vuokra. Sitten polut ja arki, vasta niiden jälkeen
 * talon mainospaikka (Vesa 18.9.2026). Lähteet ovat sivun lopussa.
 */
export default function HomeHousing() {
  const lang = useLang();
  haeTekstit(lang);
  // Suomi, englanti, ranska ja hollanti ovat valmiina, muut kielet ladataan omasta palastaan (use() odottaa reitin Suspense-rajalla).
  const h = isHomeLang(lang) ? HOME[lang] : (use(l10nHome(lang)) ?? HOME.en);
  const ui = isHomeLang(lang) ? HOUSING_UI[lang] : (use(l10nCommon(lang))?.ui ?? HOUSING_UI.en);
  const t = getCopy(lang);
  const localePath = useLocalePath();
  const localUrl = useLocalPageUrl();

  const pathHref = (key: HousingRouteKey | 'longStays') => (key === 'longStays' ? '/long-stays' : HOUSING_ROUTES[key]);
  const photoCredits = uniqueCredits(
    [...h.towns.items.map((t) => t.image), ...h.paths.cards.map((c) => c.image), ...h.life.cards.map((c) => c.image), h.work.image, ...h.holiday.cards.map((c) => c.image), ...SOVELLUSKUVAT],
    creditFor,
  );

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
                itemListElement: [{ '@type': 'ListItem', position: 1, name: t.home.breadcrumbHome, item: localUrl('/') }],
              },
              {
                '@type': 'FAQPage',
                mainEntity: h.faq.items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
              },
            ],
          }),
        }}
      />

      {/* Isolla näytöllä yläosan kuva jatkuu tämän kääreen sisällä ensimmäisen otsikon taakse ja loppuu ennen kortteja (st.css, .st-kaari). */}
      <div className="st-kaari">
        <Ylaosa
          iso
          kuva={HOME_HERO.kuva}
          pieni={HOME_HERO.pieni}
          suuri={HOME_HERO.suuri}
          puhelin={HOME_HERO.puhelin}
          leve={HOME_HERO.leve}
          leveSuuri={HOME_HERO.leveSuuri}
          alt={KORTTI_ALT[lang].talo}
          otsikko={<>{h.hero.h1a}{" "}<small>{h.hero.h1b}</small></>}
          johdanto={h.hero.lead}
        >
          <Link to={localePath(HOUSING_ROUTES.rentals)} className="ev-nappi ev-nappi--teko">{h.hero.ctaPrimary}<Nuoli /></Link>
          <Link to={localePath(HOUSING_ROUTES.seasonal)} className="ev-nappi st-nappi-reuna">{h.hero.ctaSecondary}</Link>
        </Ylaosa>

        {/* 1. Paikkakunnat kuvakortteina: se, mitä haetaan eniten. */}
        <section className="ev-osio" style={taustat('jaa', 'lumi')}>
          <div className="ev-sisus">
            <OsionOtsikko otsikko={<Pari aihe={h.towns.kicker} lause={h.towns.h2} />} johdanto={h.towns.lead}>
              <Link to={localePath(HOUSING_ROUTES.rentals)} className="ev-linkki">{h.towns.more}<Nuoli /></Link>
            </OsionOtsikko>
            <div className="ev-ruudukko ev-rivit st-kortit st-kortit--isot st-rivit">
              {h.towns.items.map((town) => (
                <KuvaLinkki key={town.slug} to={localePath(`${HOUSING_ROUTES.rentals}/${town.slug}`)} kuva={town.image} alt={town.alt} sijainti={town.pos} nimi={town.name} teksti={town.body} luvut={town.stats} linkki={h.hero.ctaPrimary} linkkiPitka={town.cta} />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 2. Polut leveinä kortteina */}
      <section className="ev-osio" style={taustat('lumi', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h.paths.h2} johdanto={h.paths.lead} />
          <div className="st-polut ev-rivit st-kortit st-rivit">
            {h.paths.cards.map((c) => (
              <KuvaLinkki key={c.key} to={localePath(pathHref(c.key))} kuva={c.image} alt={c.alt} sijainti={c.pos} nimi={c.title} teksti={c.body} linkki={ui.readMore} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Arki Lapissa: neljä vuodenaikaa ja mitä täällä silloin tehdään (Vesa 23.9.2026). */}
      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={<Pari aihe={h.life.kicker} lause={h.life.h2} />} johdanto={h.life.lead}>
            <Link to={localePath(h.life.more.href)} className="ev-linkki">{h.life.more.label}<Nuoli /></Link>
          </OsionOtsikko>
          <div className="ev-ruudukko st-kortit st-kortit--isot st-vuodenajat">
            {h.life.cards.map((card) => (
              <KuvaLinkki key={card.title} to={localePath(card.href)} kuva={card.image} alt={card.alt} nimi={card.title} kausi={card.season} teksti={card.body} linkki={card.linkLabel} />
            ))}
          </div>
        </div>
      </section>

      {/* Talon mainospaikka vasta sisällön jälkeen (Vesa 18.9.2026). */}
      <div className="st-mainokset"><MainPartnerBanner config={AD_SLOTS} locale={lang} surface="light" /></div>

      {/* 4. Työ: laplandworkin sinivalkoinen paneeli. */}
      <HousingWorkPromo copy={h.work} placement="housing_home" yla="lumi" ala="jaa" />

      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={<Pari aihe={h.faq.kicker} lause={h.faq.h2} />} />
          <Kysymykset items={h.faq.items} />
        </div>
      </section>

      {/* Appimainos ja kumppanipaikat sisällön jälkeen. Sama mainos kuin laplandvibes.comin etusivulla (SAANNOT 103). */}
      <section className="ev-osio ev-sovellus" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus"><AppPromoHero /></div>
      </section>
      <div className="st-mainokset"><HomeAdSlots config={AD_SLOTS} locale={lang} surface="light" /></div>

      {/* Lomalle Lappiin: majoitustavat kuvakortteina laplandstaysin omille sivuille. Nappi on puhelimella korttien alla, tietokoneella otsikon rivillä. */}
      <section className="ev-osio" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus st-loma">
          <OsionOtsikko otsikko={h.holiday.h2} johdanto={h.holiday.lead} />
          <div className="st-ruudukko st-kortit">
            {h.holiday.cards.map((k) => (
              <a key={k.href} href={k.href} {...STAYS} className="ev-kortti">
                <div className="ev-kortti-kuva"><img {...korttikuva(k.image)} alt={k.alt} loading="lazy" decoding="async" /></div>
                <div className="ev-kortti-teksti">
                  <h3>{sido(k.title)}</h3>
                  <span className="ev-linkki">{k.link}<Nuoli suunta="ulos" /></span>
                </div>
              </a>
            ))}
          </div>
          <a href={h.holiday.cta.href} {...STAYS} className="ev-nappi ev-nappi--teko st-loma-nappi">{h.holiday.cta.label}<Nuoli suunta="ulos" /></a>
        </div>
      </section>

      {/* Lähteet, tarkistusmerkintä ja kuvien tekijät: yksi suljettu rivi (Vesa 23.9.2026). */}
      <SourcesDisclosure
        summary={ui.sourcesSummary}
        updated={ui.updated}
        note={h.authorNote}
        sources={h.sources}
        photoCredits={photoCredits}
        photosHeading={ui.photosHeading}
        photosLead={ui.photosLead}
        page="home"
      />

      <Newsletter />
    </>
  );
}
