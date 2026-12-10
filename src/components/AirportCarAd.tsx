import { ArrowUpRight } from 'lucide-react';
import AffiliateCTA from './AffiliateCTA';
import AdUnit, { BrandBand } from '../shared/ads/AdUnit';
import carsAd, { DISCOVERCARS_BAND } from '../shared/ads/advertisers/cars';
import type { Lang } from '../i18n/useLang';

/**
 * Vuokra-automainos varausoppaan "Miten päästä perille" -osion perään.
 *
 * Korvaa sivun pohjalla olleen Omena Hotels -mainoksen (Vesa 23.9.2026: *"tämähän ei näy
 * ollenkaan kun on sivun pohjalla, muutenkin ei lapissa paljon ole omena hotelleja joten mainos
 * ei ole niin järkevä"*). Osio nimeää kolme kenttää ja kertoo mihin kukin vie, joten mainos
 * rakentuu siitä (CLAUDE.md "Mainos rakennetaan sivun aiheesta käsin"): otsikko kysyy lukijan
 * kenttää, jokainen kenttä on oma nouto-IATA Workerin linkissä ja oma mitattava sid.
 *
 * Suomeksi ja englanniksi tämä lohko; muilla kymmenellä kielellä verkoston valmis 12-kielinen
 * automainos (`shared/ads/advertisers/cars.ts`), ettei saksankieliselle sivulle jää englantia.
 * Ilme on DiscoverCarsin oma ja sama kuin verkoston yhteisessä automainoksessa (BrandBand + DISCOVERCARS_BAND,
 * Vesa 10.12.2026: "eikö tämä pitänyt olla yhtenäinen komponentti?"), ei meidän pinkki: mainos näyttää mainokselta.
 */
const AIRPORTS = [
  { iata: 'RVN', name: 'Rovaniemi', sid: 'bg_car_rvn', fi: 'kaupunki ja etelä', en: 'the town and the south' },
  { iata: 'KTT', name: 'Kittilä', sid: 'bg_car_ktt', fi: 'Levi ja Ylläs', en: 'Levi and Ylläs' },
  { iata: 'IVL', name: 'Ivalo', sid: 'bg_car_ivl', fi: 'Saariselkä ja Inari', en: 'Saariselkä and Inari' },
] as const;

const TEXT = {
  fi: {
    ad: 'Mainos',
    kicker: 'Kentältä perille',
    title: 'Mille kentälle laskeudut? Vertaa sieltä noudettavat vuokra-autot.',
    lead: 'Valitse kenttä, niin haku avautuu DiscoverCarsissa juuri sille lentoasemalle. Valitse matkasi päivät siellä. Omalla autolla retket ja kylien väliset siirtymät eivät odota aikataulua.',
    note: 'Kumppanilinkki: autovuokraus DiscoverCarsin kautta. Jos varaat, saamme pienen palkkion. Sinulle hinta on sama.',
  },
  en: {
    ad: 'Ad',
    kicker: 'From the airport',
    title: 'Which airport are you landing at? Compare the cars you can pick up there.',
    lead: 'Choose the airport and the search opens on DiscoverCars at that airport. Pick your dates there. With your own car, day trips and moves between villages do not wait for a timetable.',
    note: 'Affiliate link: car rental via DiscoverCars. If you book, we earn a small commission. Your price is the same.',
  },
} as const;

export default function AirportCarAd({ lang, className = '' }: { lang: Lang; className?: string }) {
  if (lang !== 'fi' && lang !== 'en') {
    return <AdUnit spec={carsAd} sid="bg_getting_there_car" lang={lang} variant="light" className={className} />;
  }
  const t = TEXT[lang];
  return (
    <aside
      className={`relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 ${className}`}
      aria-label={t.title}
    >
      <BrandBand band={DISCOVERCARS_BAND} brand="DiscoverCars" eyebrow={t.kicker} headline={t.title} adLabel={t.ad} />
      <div className="p-7 sm:p-9">
        <p className="max-w-2xl text-base leading-relaxed text-graphite">{t.lead}</p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {AIRPORTS.map((a) => (
            <AffiliateCTA
              key={a.iata}
              partner="discovercars"
              sid={a.sid}
              destination={a.iata}
              className="group flex min-h-11 items-center justify-between gap-3 rounded-xl bg-[#075985] px-4 py-3 text-left text-white transition-colors hover:bg-[#0A4F75]"
            >
              <span className="flex flex-col">
                <span className="text-[15px] font-semibold leading-snug">
                  {a.name} ({a.iata})
                </span>
                <span className="text-[13px] leading-snug text-white/85">{a[lang]}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FCD34D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </AffiliateCTA>
          ))}
        </div>
        <p className="mt-5 text-[13px] leading-relaxed text-graphite">{t.note}</p>
      </div>
    </aside>
  );
}
