import { Link } from 'react-router-dom';
import { HOUSING_ROUTES } from '../../housing/labels';
import { useLang, useLocalePath } from '../../i18n/useLang';
import { Nuoli } from '../osat/osat';
import { taustat } from '../osat/apu';

/**
 * Sisäinen nosto vakuutussivulle muutto- ja vuokrasivuilta (fi, en). Ei mainos eikä kumppanilinkki, joten se ei kuluta
 * sivun kahta mainospaikkaa (Fortum pysyy ennallaan). Muilla kielillä sivua ei ole, joten nosto on tyhjä.
 */
const TEXT = {
  fi: { title: 'Mitkä vakuutukset muuttaja tarvitsee?', body: 'Yhden vaatii laki, toisen yleensä vuokranantaja. Katso, mistä päätät itse.', cta: 'Katso vakuutukset' },
  en: { title: 'Which insurance do you need when you move?', body: 'The law requires one policy and landlords usually ask for another. See what is up to you.', cta: 'See insurance' },
} as const;

export default function InsuranceStrip() {
  const lang = useLang();
  const to = useLocalePath();
  if (lang !== 'fi' && lang !== 'en') return null;
  const t = TEXT[lang];
  return (
    <section className="ev-osio" style={taustat('lumi', 'lumi')}>
      <div className="ev-sisus">
        <Link to={to(HOUSING_ROUTES.insurance)} className="ev-paneeli st-nosto">
          <span>
            <b>{t.title}</b>
            {t.body}
          </span>
          <span className="ev-nappi">{t.cta}<Nuoli /></span>
        </Link>
      </div>
    </section>
  );
}
