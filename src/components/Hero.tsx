import { Link } from 'react-router-dom';
import { SiteLink } from '../lib/movedToStays';
import { useLang, useLocalePath } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import { Nuoli, Ylaosa } from './osat/osat';

const isSummerSeason = () => {
  const m = new Date().getMonth() + 1;
  return m >= 5 && m <= 9;
};

export default function Hero() {
  const lang = useLang();
  const localePath = useLocalePath();
  const t = getCopy(lang).hero;
  const summer = isSummerSeason();
  // 9.10.2026: aidot valokuvat tekoälykuvien tilalle (Pexels, kuitit src/data/photoCredits.ts STOCK_RECEIPTS).
  // Kolme kokoa (1200/1920/2560), koska ruudulle piirtyy koko leveys; polut kirjoitettu auki, jotta
  // version-images.mjs leimaa ne (mallipohjaiseen polkuun se ei yllä). Alt kuvaa kuvan, ei väitä paikkaa.
  const hero = summer
    ? {
        avif: '/images/hero-summer-1200.avif 1200w, /images/hero-summer-1920.avif 1920w, /images/hero-summer-2560.avif 2560w',
        webp: '/images/hero-summer-1200.webp 1200w, /images/hero-summer-1920.webp 1920w, /images/hero-summer-2560.webp 2560w',
        src: '/images/hero-summer-1920.webp',
        alt: 'A red wooden cottage and boathouse on a calm lake, pines and birches mirrored in the water',
      }
    : {
        avif: '/images/hero-winter-1200.avif 1200w, /images/hero-winter-1920.avif 1920w, /images/hero-winter-2560.avif 2560w',
        webp: '/images/hero-winter-1200.webp 1200w, /images/hero-winter-1920.webp 1920w, /images/hero-winter-2560.webp 2560w',
        src: '/images/hero-winter-1920.webp',
        alt: 'Green northern lights arching over a pine forest at night',
      };
  // Uusi ilme 23.12.2026: iso kuva, otsikko ja kaksi nappia. Kohteiden saatavuus on heti alla omassa kortissaan (Saatavuus.tsx).
  return (
    <Ylaosa
      iso
      kuva={hero.src}
      kuvasarja={{ avif: hero.avif, webp: hero.webp }}
      alt={hero.alt}
      sijainti="50% 42%"
      otsikko={<>{t.h1Line1}{" "}<small>{t.h1Line2}</small></>}
      johdanto={`${t.lead} ${t.leadPriceRange}.`}
    >
      <Link to={localePath('/long-stays')} className="ev-nappi ev-nappi--teko">{t.browseLongStays}<Nuoli /></Link>
      <SiteLink path="/hotels" className="ev-nappi st-nappi-reuna">{t.seeHotels}<Nuoli suunta="ulos" /></SiteLink>
    </Ylaosa>
  );
}
