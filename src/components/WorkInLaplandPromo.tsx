import { useLang } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import { erotinOsat } from '../shared/Erotin';
import { Nuoli } from './osat/osat';
import { sido, taustat } from './osat/apu';

/** laplandwork-ristilinkki muiden kielten etusivulla. Sama sinivalkoinen paneeli kuin HousingWorkPromossa. */
export default function WorkInLaplandPromo({ placement }: { placement: string }) {
  const href = `https://laplandwork.com/?utm_source=stayinlapland&utm_medium=crosslink&utm_campaign=${encodeURIComponent(placement)}`;
  const lang = useLang();
  const t = getCopy(lang).workInLaplandPromo;
  return (
    <section className="ev-osio" style={taustat('lumi', 'jaa')}>
      <div className="ev-sisus">
        <div className="ev-paneeli st-tyo">
          <div className="st-tyo-otsake">
            <img src="/lv-work-tummalle.svg" alt="#LAPLANDWORK" width={1163} height={142} loading="lazy" decoding="async" />
          </div>
          <div className="st-tyo-sisus">
            <div className="st-tyo-teksti">
              <h2 className="ev-h2">{sido(`${t.fullH2A} ${t.fullH2B}`)}</h2>
              <p>{t.fullP1}</p>
              <p><b>{t.fullP2A}</b>{t.fullP2B}</p>
              <a href={href} target="_blank" rel="noopener" className="ev-nappi">{t.fullCta}<Nuoli suunta="ulos" /></a>
            </div>
            <ul className="st-tyo-alat">
              {t.blocks.map((b) => (
                <li key={b.label}><b>{b.label}</b>{erotinOsat(b.tag).join(', ')}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
