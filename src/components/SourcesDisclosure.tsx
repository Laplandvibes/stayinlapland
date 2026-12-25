import { ChevronDown } from 'lucide-react';
import { PhotoCreditList } from './PhotoCredit';
import type { PhotoCredit as Credit } from '../data/photoCredits';
import { taustat } from './osat/apu';
import { useLocalePath } from '../i18n/useLang';

/**
 * Lähteet, tarkistusmerkintä ja kuvien tekijätiedot YHDEN suljetun rivin takana
 * sivun lopussa.
 *
 * Vesa 23.9.2026 etusivun lähdeluettelosta: *"mitä nämä lähteet on? ei kait
 * ainakaan näin selkeästi tulisi olla nämä?"* Luettelo oli 8–17 alleviivattua
 * riviä omana osionaan ja tarkistusmerkintä sen yläpuolella, eli sivun loppu
 * näytti lähdeluettelolta eikä asumisoppaalta.
 *
 * 🔴 Kaksi sääntöä, jotka tämä pitää yhtä aikaa:
 *   1. Näkyvyys: suljettuna rivi on yksi matala palkki, jossa on otsikko ja tarkistuspäivä.
 *   2. lv_permanent_rules §33 (Vesa 20.9.2026): lähdeviite ei saa olla sivun vaikein
 *      rivi lukea ⇒ AVATTUNA lähteet ovat 16 px ja täydellä musteella. Pienentäminen
 *      ei ollut ratkaisu; piilottaminen avattavan rivin taakse on.
 * Sisältö on DOMissa myös suljettuna (details), joten hakukone ja ryömittävä runko
 * näkevät lähteet.
 */
export interface SourceLink {
  id: string;
  label: string;
  url: string;
  /** Label language when it differs from the page (English fallback). */
  lang?: string;
}

export default function SourcesDisclosure({
  summary,
  updated,
  note,
  sourcesLead,
  sources = [],
  photoCredits = [],
  photosHeading,
  photosLead,
  page,
}: {
  /** Rivin otsikko, esim. "Lähteet ja kuvat". */
  summary: string;
  /** "Tarkistettu 17.9.2026" — näkyy rivillä oikealla. */
  updated?: string;
  /** Tarkistusmerkinnän teksti (entinen AuthorByline). */
  note?: string;
  sourcesLead?: string;
  sources?: SourceLink[];
  photoCredits?: Credit[];
  photosHeading?: string;
  photosLead?: string;
  /** Umami-sivutunniste ulos vieville linkeille. */
  page: string;
}) {
  const localePath = useLocalePath();
  // Verkoston oma lähdesivu avautuu lukijan kielellä, muut lähteet sellaisenaan.
  const osoite = (url: string) => url.replace(/^(https:\/\/laplandvibes\.com|https:\/\/laplandwork\.com)(\/.*)$/, (_, oma: string, polku: string) => oma + localePath(polku));
  return (
    <section className="ev-osio" style={taustat('lumi', 'jaa')}>
      <div className="ev-sisus">
        <details className="st-lahteet">
          <summary>
            {summary}
            {updated && <small>{updated}</small>}
            <ChevronDown aria-hidden="true" />
          </summary>
          <div className="st-lahteet-sisus">
            {note && <p>{note}</p>}
            {sources.length > 0 && (
              <>
                {sourcesLead && <p className="mt-4">{sourcesLead}</p>}
                <ol className="mt-4">
                  {sources.map((s) => (
                    <li key={s.id}>
                      <a
                        href={osoite(s.url)}
                        lang={s.lang}
                        target="_blank"
                        rel="noopener"
                        data-umami-event="housing_out"
                        data-umami-event-page={page}
                        data-umami-event-target={`source_${s.id}`}
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </>
            )}
            {updated && <p className="mt-4 sm:hidden">{updated}</p>}
            {photoCredits.length > 0 && photosHeading && (
              <PhotoCreditList credits={photoCredits} heading={photosHeading} lead={photosLead ?? ''} />
            )}
          </div>
        </details>
      </div>
    </section>
  );
}
