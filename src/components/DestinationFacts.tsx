import { factsUi, type DestinationFacts as Facts, type PlaceKind } from '../data/destinationFacts';
import { useLang } from '../i18n/useLang';
import { Nuoli, OsionOtsikko } from './osat/osat';
import { ruudut, sido, taustat } from './osat/apu';

/**
 * The "this is a real place" section: verified figures, three things that are
 * actually here, and the independent local businesses worth walking to.
 *
 * The place links are deliberately plain (no affiliate wrapper, no sponsored
 * rel) because we earn nothing on them — saying so in the note is the point.
 * Only the accommodation CTAs on this page are monetised.
 */
export default function DestinationFacts({ facts }: { facts: Facts }) {
  const lang = useLang();
  const t = (m: Record<string, string>) => m[lang] ?? m.en;

  const byKind = (kind: PlaceKind) => facts.places.filter((p) => p.kind === kind);
  const groups: { kind: PlaceKind; label: string }[] = [
    { kind: 'food', label: t(factsUi.foodLabel) },
    { kind: 'wellness', label: t(factsUi.wellnessLabel) },
  ];

  return (
    <>
      <section className="ev-osio" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <div className="st-otsake"><OsionOtsikko otsikko={t(factsUi.highlightsH2)} /></div>
          <div className="st-ruudukko">
            {facts.highlights.map((h) => (
              <div key={h.title.en}>
                <article className="ev-kortti ev-kortti--viiva">
                  <div className="ev-kortti-teksti">
                    <h3>{sido(t(h.title))}</h3>
                    <p>{t(h.body)}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus">
          <div className="st-paneeli">
            <div className="st-paneeli-otsake"><h2>{sido(t(factsUi.placesH2))}</h2><p className="st-teksti">{t(factsUi.placesNote)}</p></div>
            <div className="st-paikat">
              {groups.map(({ kind, label }) => {
                const items = byKind(kind);
                if (items.length === 0) return null;
                return (
                  <div key={kind}>
                    <h3>{label}</h3>
                    <ul>
                      {items.map((p) => (
                        <li key={p.name}>
                          <a href={p.href} target="_blank" rel="noopener">
                            <span>{p.name}{p.note && <small>{t(p.note)}</small>}</span>
                            <Nuoli suunta="ulos" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <p className="st-pieni mt-4">{t(factsUi.sourceNote)}</p>
            {facts.networkLinks.length > 0 && (
              <>
                <h3 className="st-valiotsikko">{t(factsUi.networkH3)}</h3>
                <div className={`${ruudut(facts.networkLinks.map((l) => t(l.label)))} st-ruudut--rivi`}>
                  {facts.networkLinks.map((l) => (
                    <a key={l.href} href={l.href}><span>{t(l.label)}</span><Nuoli /></a>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
