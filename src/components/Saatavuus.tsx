import AffiliateCTA from './AffiliateCTA';
import { useLang } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import { paikanNimi } from '../data/paikat';
import { erotinOsat } from '../shared/Erotin';
import { Nuoli } from './osat/osat';

const KOHTEET = [
  { nimi: 'Rovaniemi', sid: 'hero_dest_rovaniemi' },
  { nimi: 'Levi', sid: 'hero_dest_levi' },
  { nimi: 'Saariselkä', sid: 'hero_dest_saariselka' },
  { nimi: 'Inari', sid: 'hero_dest_inari' },
  { nimi: 'Ylläs', sid: 'hero_dest_yllas' },
];

/** Viiden kohteen vapaat majoitukset yhtenä rauhallisena korttina heti etusivun yläosan alla (kahdeksan kielen etusivu). */
export default function Saatavuus() {
  const lang = useLang();
  const t = getCopy(lang).hero;
  return (
    <section className="st-saatavuus"><div className="ev-sisus">
      <div className="st-rivikortti">
        <p className="st-rivikortti-nauha">{erotinOsat(t.liveLabel).join(', ')}</p>
        <div className="st-valinnat st-valinnat--viisi">
          {KOHTEET.map((k) => (
            <AffiliateCTA key={k.nimi} partner="hotels" sid={k.sid} destination={`${k.nimi === 'Ylläs' ? 'Äkäslompolo' : k.nimi}, Finland`}>
              {paikanNimi(k.nimi, lang)}<Nuoli suunta="ulos" />
            </AffiliateCTA>
          ))}
        </div>
      </div>
    </div></section>
  );
}
