import PageBreadcrumb from '../components/PageBreadcrumb';
import Newsletter from '../components/Newsletter';
import AffiliateCTA from '../components/AffiliateCTA';
import SourcesDisclosure from '../components/SourcesDisclosure';
import AirportCarAd from '../components/AirportCarAd';
import { Nuoli, Ylaosa } from '../components/osat/osat';
import { sido, sidoLuvut, valinnat } from '../components/osat/apu';
import { pageUrl } from '../lib/meta';
import { useLang, useLocalPageUrl } from '../i18n/useLang';
import { getCopy } from '../locales/copy';

/** Hintarivi "majoitus: hinta, lisätieto" osiin. Null, jos rivi on tavallinen lause. */
function hintarivi(rivi: string) {
  const m = /^([^:：]+?)\s?[:：]\s*(.*\d.*?)[.。]?$/.exec(rivi);
  if (!m) return null;
  // Lisätieto alkaa pilkun jälkeen tai heti yksikön jälkeen (400–1500 €/yö kahdelle).
  const [, hinta = m[2], lisa] = /^(.*?)(?:[、，]|,\s)(.*)$/.exec(m[2]) ?? /^(.*?\/\S+)\s+(.*)$/.exec(m[2]) ?? [];
  return { nimi: m[1], hinta, lisa };
}

/** Kuva niiden osioiden viereen, joissa on vain tekstiä. Kaikki ovat omia tai Pexelsin kuvia, joten tekijää ei tarvitse näyttää. */
const OSAKUVA: Record<number, string> = { 0: 'housing-arki-revontulet', 1: 'housing-kittila-airport', 5: 'dest-inari-band' };

export default function BookingGuide() {
  const lang = useLang();
  const localUrl = useLocalPageUrl();
  const t = getCopy(lang);
  const b = t.bookingGuide;
  return (
    <>
      <title>{b.metaTitle}</title>
      <meta name="description" content={b.metaDescription} />
      <link rel="canonical" href={localUrl('/booking-guide')} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Article',
                headline: b.metaTitle,
                publisher: { '@id': `${pageUrl('/')}#organization` },
                mainEntityOfPage: localUrl('/booking-guide'),
                inLanguage: lang,
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: t.home.breadcrumbHome, item: localUrl('/') },
                  { '@type': 'ListItem', position: 2, name: b.breadcrumb, item: localUrl('/booking-guide') },
                ],
              },
            ],
          }),
        }}
      />

      <div className="st-sivu">
        <Ylaosa kuva="/images/bookingguide-hero-tunturi.webp" murut={<PageBreadcrumb />} ylarivi={b.pageHero.eyebrow} otsikko={sido(b.pageHero.title)} johdanto={b.pageHero.subtitle}>
          <nav className={valinnat(b.sections.map((s) => s.title))} aria-label={b.breadcrumb}>
            {b.sections.map((s, i) => <a key={s.title} href={`#osa-${i + 1}`}>{s.title}<Nuoli suunta="alas" /></a>)}
          </nav>
        </Ylaosa>

        {/* 🔴 Sivu alkaa asiasta (Vesa 23.9.2026: "apua miten paska alku, jollain varoituksella alkaa?").
            Tarkistusmerkintä ja komissioilmoitus ovat sivun lopussa suljettuna rivinä. */}
        {b.sections.map((section, i) => {
          const kuva = OSAKUVA[i];
          // Osio 4 on budjetti: neljä majoitushintaa rivikortissa (SAANNOT 111), viimeinen rivi tekstinä.
          const hinnat = i === 3 ? section.body.slice(0, 4).map(hintarivi) : [];
          const ruutuina = hinnat.length === 4 && hinnat.every(Boolean);
          const kappaleet = ruutuina ? section.body.slice(4) : section.body;
          return (
            <section key={section.title} id={`osa-${i + 1}`} className="ev-osio st-osa">
              <div className="ev-sisus">
                <div className={kuva ? 'st-paneeli st-paneeli--jako st-paneeli--kuva' : ruutuina ? 'st-paneeli st-paneeli--jako st-paneeli--hinnat' : 'st-paneeli'}>
                  <div>
                    <div className="st-paneeli-otsake"><h2>{sido(section.title)}</h2></div>
                    <div className={`st-teksti${kuva || ruutuina ? '' : ' st-palstat'}`}>
                      {kappaleet.map((p, j) => <p key={j} dangerouslySetInnerHTML={{ __html: sidoLuvut(p) }} />)}
                    </div>
                  </div>
                  {ruutuina && (
                    <dl className="st-hinnat">
                      {hinnat.map((h) => h && <div key={h.nimi}><dt>{h.nimi}</dt><dd><b>{sidoLuvut(h.hinta)}</b>{h.lisa && <span>{sidoLuvut(h.lisa)}</span>}</dd></div>)}
                    </dl>
                  )}
                  {kuva && (
                    <div className="st-osakehys">
                      <div className="st-osakuva">
                        <img src={`/images/${kuva}.webp`} alt={i === 1 ? (lang === 'fi' ? 'Kittilän lentoasema' : 'Kittilä Airport') : t.destinationPage.landscapeAltGeneric} loading="lazy" decoding="async" />
                      </div>
                    </div>
                  )}
                </div>
                {/* Osio 2 = "Miten päästä perille": kolme kenttää ⇒ automainos kenttävalinnoin (Vesa 23.9.2026). */}
                {i === 1 && <AirportCarAd lang={lang} className="mt-5" />}
              </div>
            </section>
          );
        })}

        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-paneeli st-kehotus">
              <div>
                <h2>{sido(b.readyTitle)}</h2>
                <p>{b.readyLead}</p>
              </div>
              <AffiliateCTA partner="hotels" sid="bg_browse_all_cta" destination="Lapland Finland" className="ev-nappi ev-nappi--teko">
                {b.browseAll}
                <Nuoli suunta="ulos" />
              </AffiliateCTA>
            </div>
          </div>
        </section>

        <SourcesDisclosure summary={t.authorByline.reviewed} note={t.authorByline.defaultNote.replace(/\s*(Lähteet ovat näkyvillä|Sources are visible|Sources are shown)\.?$/, '')} page="booking_guide" />

        <Newsletter />
      </div>
    </>
  );
}
