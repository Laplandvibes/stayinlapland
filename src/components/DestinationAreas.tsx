import { stayingUi, type StayingNote } from '../data/destinationStaying';
import { useLang } from '../i18n/useLang';
import { OsionOtsikko } from './osat/osat';
import { sido, taustat } from './osat/apu';

/**
 * Areas, not properties. It sits above the property list on purpose: which part of a destination you sleep in is the
 * decision that comes first. Deliberately unmonetised — the note says so, and the paid CTAs are all further down.
 */
export default function DestinationAreas({ notes }: { notes: Record<string, StayingNote> }) {
  const lang = useLang();
  const t = (m: Record<string, string>) => m[lang] ?? m.en;
  const items = Object.values(notes);
  if (!items.length) return null;
  return (
    <section className="ev-osio" style={taustat('lumi', 'lumi')}>
      <div className="ev-sisus">
        <div className="st-otsake"><OsionOtsikko otsikko={t(stayingUi.h2)} johdanto={t(stayingUi.note)} /></div>
        <div className="st-ruudukko">
          {items.map((n) => (
            <div key={n.title.en}>
              <article className="ev-kortti ev-kortti--viiva">
                <div className="ev-kortti-teksti">
                  <h3>{sido(t(n.title))}</h3>
                  <p>{t(n.body)}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
