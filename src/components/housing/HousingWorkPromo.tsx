import type { HousingHomeCopy } from '../../housing/home';
import { Nuoli } from '../osat/osat';
import { sido, taustat, type Vari } from '../osat/apu';
import { useLang, type Lang } from '../../i18n/useLang';

interface HousingWorkPromoProps {
  copy: HousingHomeCopy['work'];
  /** utm_campaign + Umami-sivu, esim. "housing_home" tai "housing_seasonal". */
  placement: string;
  variant?: 'banner' | 'strip';
  yla?: Vari;
  ala?: Vari;
}

/** Suomen lipun risti taustakuviona: lipun mittasuhteet 18 × 11, pystypalkki kohdassa 5–8 ja vaakapalkki 4–7. */
function NordicCross() {
  return (
    <svg aria-hidden="true" className="st-tyo-risti" viewBox="0 0 18 11" preserveAspectRatio="xMidYMid slice">
      <rect x="5" y="0" width="3" height="11" fill="#E4EDF8" />
      <rect x="0" y="4" width="18" height="3" fill="#E4EDF8" />
    </svg>
  );
}

/** laplandworkin kielipolut ovat samat kuin tällä sivustolla (verkoston 12 kieltä, mitattu 25.9.2026: 308/308 kielietusivua). */
const WORK_PREFIX: Record<Lang, string> = {
  en: '', fi: 'fi/', de: 'de/', ja: 'ja/', es: 'es/', 'pt-BR': 'br/', 'zh-CN': 'cn/', ko: 'kr/', fr: 'fr/', it: 'it/', nl: 'nl/', sv: 'sv/',
};

/**
 * laplandwork-ristilinkki asumissivuille, sinivalkoinen Suomi (Vesa 23.9.2026: "tämä on loistava osio … vähän sinivalkoista
 * Suomea tähän?"). Uudessa ilmeessä sininen on otsakkeessa virallisen sanamerkin alla ja risti vaaleana paneelissa, koska iso
 * tumma osio ei toimi puhelimella (SAANNOT 50). Banneri etusivulla ja kausityösivulla, matala versio muilla asumissivuilla
 * sisällön JÄLKEEN.
 */
export default function HousingWorkPromo({ copy, placement, variant = 'banner', yla = 'lumi', ala = 'lumi' }: HousingWorkPromoProps) {
  const lang = useLang();
  const href = `https://laplandwork.com/${WORK_PREFIX[lang]}?utm_source=stayinlapland&utm_medium=crosslink&utm_campaign=${encodeURIComponent(placement)}`;
  const nappi = (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      data-umami-event="housing_out"
      data-umami-event-page={placement}
      data-umami-event-target="laplandwork"
      className="ev-nappi"
    >
      {copy.cta}
      <Nuoli suunta="ulos" />
    </a>
  );
  const matala = variant === 'strip';
  // Sivuston nimi on otsakkeen logossa, joten "LaplandWork.com:" jää lauseen alusta pois.
  const lause = copy.stripText.replace(/^[^:：]{3,22}[:：]\s*/, '');
  return (
    <section className="ev-osio" style={taustat(yla, ala)}>
      <div className="ev-sisus">
        <div className={`ev-paneeli st-tyo${matala ? ' st-tyo--matala' : ''}`}>
          <div className="st-tyo-otsake">
            <img src="/lv-work-tummalle.svg" alt="#LAPLANDWORK" width={1163} height={142} loading="lazy" decoding="async" />
          </div>
          <div className="st-tyo-sisus">
            <NordicCross />
            {!matala && (
              <div className="st-tyo-kuva">
                <img src={copy.image} alt={copy.alt} loading="lazy" decoding="async" />
              </div>
            )}
            <div className="st-tyo-teksti">
              {matala ? (
                <div className="grid gap-2">
                  <h2>{copy.h2a} {copy.h2b}</h2>
                  <p>{lause.charAt(0).toLocaleUpperCase() + lause.slice(1)}</p>
                </div>
              ) : (
                <>
                  <h2 className="ev-h2">{sido(`${copy.h2a} ${copy.h2b}`)}</h2>
                  <p>{copy.body}</p>
                </>
              )}
              {nappi}
            </div>
          </div>
          {!matala && <p className="sr-only">{copy.caption}</p>}
        </div>
      </div>
    </section>
  );
}
