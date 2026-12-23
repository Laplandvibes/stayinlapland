import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import '../shared/uusiIlme/ylapalkki.css';
import AffiliateCTA from './AffiliateCTA';
import { useLang, useLocalePath, type Lang } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import EcosystemMenu from '../shared/EcosystemMenu';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import { HOUSING_NAV, HOUSING_NAV_SHORT, HOUSING_ROUTES, TOWN_SHORT, routeHasLang } from '../housing/labels';
import { staysHome } from '../lib/movedToStays';

/** Sama sivu loppukauttaviivasta riippumatta: sisääntulo on `/x/`, linkki voi olla `/x` (18.9.2026). */
const samePath = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

// Paikkakunnat = vuokrasivut paikkakunnittain (/rentals/<paikka>). Ennen 23.12.2026 valikossa olivat lomailijan
// kohdesivut (/destinations/), jotka ohjataan nyt näille sivuille (public/_redirects). Sana on sama kuin vuokrasivun
// omassa otsikossa ("Ort für Ort", "Localidad por localidad"). Uusi paikkakunta tulee valikkoon TOWN_SHORTista.
const TOWNS_LABEL: Record<Lang, string> = {
  en: 'Towns', fi: 'Paikkakunnat', sv: 'Orter', de: 'Orte',
  fr: 'Villes', es: 'Localidades', it: 'Città', nl: 'Plaatsen',
  'pt-BR': 'Cidades', ja: 'エリア', ko: '지역', 'zh-CN': '城镇',
};
const TOWNS = Object.entries(TOWN_SHORT).map(([slug, name]) => ({ to: `${HOUSING_ROUTES.rentals}/${slug}`, name }));

// 🔴 MITATTU 2026-08-17 (live, 1280 px, `header > div` slack CTA:n oikeaan reunaan):
// fi/de/nl/es = +24 px eli TASAN container-paddingin verran — rivi on rajalla.
// it = −21 px, fr = −186 px ("Parcourir les hébergements" + pisimmät navilabelit).
// Ranskan rivi ei siis mahdu 1280:een millään gap-viilauksella. Nama kaksi lokaalia
// saavat desktop-navin vasta 2xl:ssa (1536) ja siihen asti saman toimivan
// laatikkovalikon kuin mobiili — rikkinaisen, palkin ulkopuolelle vuotavan rivin
// sijaan. Lista on mittaustulos, ei arvaus: jos labelit lyhenevat, mittaa uudelleen.
//
// 2026-09-18 (rooli §23): ylätaso = neljä asumissivua (lyhyet nimikkeet,
// HOUSING_NAV_SHORT) + "Majoitus"-valikko, johon entiset kuusi lomasivua
// siirtyivät. Mitattu buildista 1280 px:ssä (logo↔rivi-rako, piilotetut pakotettu
// näkyviin): en 248, fi 181, sv 210, es 228, br 211, ja 359, kr 380, cn 431 px;
// de 26, nl 24, it 75 px ja fr vuotaa yli. fr/de/nl/it laatikkoon 2xl:ään asti:
// alle 100 px:n rako ei kestä fonttien varafontteja.
const WIDE_NAV_LOCALES: ReadonlySet<Lang> = new Set(['fr', 'it', 'nl', 'de']);

/** Suljettava pudotusvalikko (Majoitus, Paikkakunnat). Sama toteutus molemmille. */
function useDismissable(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);
  return ref;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [townsOpen, setTownsOpen] = useState(false);
  const [staysOpen, setStaysOpen] = useState(false);
  const townsRef = useDismissable(townsOpen, () => setTownsOpen(false));
  const staysRef = useDismissable(staysOpen, () => setStaysOpen(false));

  const { pathname } = useLocation();
  const lang = useLang();
  const localePath = useLocalePath();
  const t = getCopy(lang);
  const wideNav = WIDE_NAV_LOCALES.has(lang);

  // Ylätaso: asuminen (rooli §23). Lomamajoitus on "Majoitus"-valikossa.
  const links = [
    { to: HOUSING_ROUTES.rentals, label: HOUSING_NAV.rentals[lang], short: HOUSING_NAV_SHORT.rentals[lang] },
    { to: HOUSING_ROUTES.seasonal, label: HOUSING_NAV.seasonal[lang], short: HOUSING_NAV_SHORT.seasonal[lang] },
    { to: HOUSING_ROUTES.moving, label: HOUSING_NAV.moving[lang], short: HOUSING_NAV_SHORT.moving[lang] },
    { to: HOUSING_ROUTES.cost, label: HOUSING_NAV.cost[lang], short: HOUSING_NAV_SHORT.cost[lang] },
  ];
  // Laatikkovalikossa on tilaa myös vakuutussivulle (fi, en); työpöydän ylärivi on täynnä (WIDE_NAV_LOCALES-mittaus).
  const menuLinks = routeHasLang('insurance', lang)
    ? [...links, { to: HOUSING_ROUTES.insurance, label: HOUSING_NAV.insurance[lang], short: HOUSING_NAV.insurance[lang] }]
    : links;
  // Vaihe 2 (18.9.2026): hotellit, iglut ja erämaalodget siirtyivät laplandstays.comiin
  // (public/_redirects 301). Valikossa yksi ulkoinen linkki niiden tilalla.
  const stayLinks: { to?: string; href?: string; label: string }[] = [
    { to: '/long-stays', label: t.nav.longStays },
    { href: staysHome(lang), label: HOUSING_NAV.staysSite[lang] },
    { to: '/when-to-go', label: t.nav.whenToGo },
    { to: '/booking-guide', label: t.nav.bookingGuide },
  ];
  const staysActive = stayLinks.some(({ to }) => !!to && samePath(pathname, localePath(to)));

  const osuu = (to: string) => samePath(pathname, localePath(to)) || pathname.startsWith(`${localePath(to)}/`);
  // Paikkakunnan sivulla korostuu Paikkakunnat eikä sen yläsivu Vuokra-asunnot: yksi korostus kerrallaan.
  const townsActive = TOWNS.some(({ to }) => osuu(to));
  const nyt = (to: string) => osuu(to) && !(townsActive && to === HOUSING_ROUTES.rentals);
  const linkki = (active: boolean) => `st-navlinkki text-sm${active ? ' lv-nav-nyt' : ''}`;
  // Klikkaus logoon etusivulla vie sivun alkuun (ScrollToTop kuuntelee vain osoitteen vaihtumista).
  const alkuun = () => { if (samePath(pathname, localePath('/'))) window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const ulos = { target: '_blank', rel: 'noopener', 'data-umami-event': 'housing_out', 'data-umami-event-page': 'nav', 'data-umami-event-target': 'laplandstays' } as const;

  return (
    <header className="yp fixed top-0 left-0 right-0 z-40">
      <div className={`lv-navrivi${wideNav ? ' lv-nav-myoh' : ''} max-w-screen-2xl mx-auto px-4 xl:px-8 h-16 flex items-center justify-between gap-3`}>
        <div className="lv-navvasen flex items-center gap-3 sm:gap-5 shrink-0">
          <EcosystemMenu lang={lang} currentDomain="stayinlapland.com" variant="light" />
          <div className="lv-wm-paikka">
            <Link to={localePath('/')} onClick={alkuun} className="shrink-0 inline-flex items-center min-h-11" aria-label={t.nav.homeAria}>
              <Logo />
            </Link>
          </div>
        </div>

        <nav className={`hidden ${wideNav ? '2xl:flex' : 'xl:flex'} items-center gap-3 min-[90rem]:gap-5`}>
          {/* Vakuutussivu ei mahdu riville, joten sillä näkyy korostettuna Muutto, johon se kuuluu (SAANNOT 60). */}
          {links.map(({ to, short }) => (
            <Link key={to} to={localePath(to)} aria-current={nyt(to) ? 'page' : undefined} className={linkki(nyt(to) || (to === HOUSING_ROUTES.moving && nyt(HOUSING_ROUTES.insurance)))}>{short}</Link>
          ))}

          {/* Majoitus-valikko: pitkät jaksot, ajoitus, varausopas + linkki staysille (vaihe 2, 18.9.2026) */}
          <div ref={staysRef} className="relative">
            <button type="button" onClick={() => setStaysOpen((o) => !o)} aria-haspopup="true" aria-expanded={staysOpen} className={linkki(staysActive)}>
              {HOUSING_NAV.stays[lang]}
              <ChevronDown size={13} className={`transition-transform${staysOpen ? ' rotate-180' : ''}`} />
            </button>
            {staysOpen && (
              <ul className="st-alavalikko">
                {stayLinks.map(({ to, href, label }) => (
                  <li key={to ?? href}>
                    {href
                      ? <a href={href} {...ulos} onClick={() => setStaysOpen(false)}>{label}<ArrowUpRight size={14} className="shrink-0" /></a>
                      : <Link to={localePath(to!)} aria-current={nyt(to!) ? 'page' : undefined} onClick={() => setStaysOpen(false)}>{label}</Link>}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Paikkakunnat-valikko: vuokrasivut paikkakunnittain */}
          <div ref={townsRef} className="relative">
            <button type="button" onClick={() => setTownsOpen((o) => !o)} aria-haspopup="true" aria-expanded={townsOpen} className={linkki(townsActive)}>
              {TOWNS_LABEL[lang]}
              <ChevronDown size={13} className={`transition-transform${townsOpen ? ' rotate-180' : ''}`} />
            </button>
            {townsOpen && (
              <ul className="st-alavalikko">
                {TOWNS.map(({ to, name }) => (
                  <li key={to}>
                    <Link to={localePath(to)} aria-current={nyt(to) ? 'page' : undefined} onClick={() => setTownsOpen(false)}>{name}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </nav>

        <div className={`hidden ${wideNav ? '2xl:flex' : 'xl:flex'} items-center gap-3 ml-2`}>
          <LanguageSwitcher tone="light" />
          {/* 🔴 whitespace-nowrap + shrink-0: ahtaalla rivillä nappi rivittyi kahteen riviin (9.8.2026). */}
          <AffiliateCTA
            partner="hotels"
            sid="nav_browse_stays"
            destination="Lapland Finland"
            className="shrink-0 whitespace-nowrap inline-flex items-center min-h-10 px-4 py-2 bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold rounded-full transition-colors"
          >
            {t.nav.browseStays}
          </AffiliateCTA>
        </div>

        <div className={`${wideNav ? '2xl:hidden' : 'xl:hidden'} flex items-center gap-2`}>
          <LanguageSwitcher tone="light" />
          <button
            onClick={() => setOpen(!open)}
            className="yp-nappi rounded-full p-2 inline-flex items-center justify-center min-h-11 min-w-11"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className={`${wideNav ? '2xl:hidden' : 'xl:hidden'} st-valikko px-4 sm:px-8 pt-4 pb-6 max-h-[calc(100svh-67px)] overflow-y-auto overscroll-contain`}>
          {/* Kielivalitsin on yläpalkissa, joten sitä ei toisteta täällä (SAANNOT 19). */}
          <div className="st-valikko-ruudut">
            {menuLinks.map(({ to, label }) => (
              <Link key={to} to={localePath(to)} aria-current={nyt(to) ? 'page' : undefined} onClick={() => setOpen(false)}><span>{label}</span></Link>
            ))}
          </div>
          <p className="st-valikko-otsake">{HOUSING_NAV.stays[lang]}</p>
          <div className="st-valikko-ruudut">
            {stayLinks.map(({ to, href, label }) => (href
              ? <a key={href} href={href} {...ulos} onClick={() => setOpen(false)}><span>{label}</span><ArrowUpRight size={16} className="shrink-0" /></a>
              : <Link key={to} to={localePath(to!)} aria-current={nyt(to!) ? 'page' : undefined} onClick={() => setOpen(false)}><span>{label}</span></Link>))}
          </div>
          <p className="st-valikko-otsake">{TOWNS_LABEL[lang]}</p>
          <div className="st-valikko-ruudut">
            {TOWNS.map(({ to, name }) => (
              <Link key={to} to={localePath(to)} aria-current={nyt(to) ? 'page' : undefined} onClick={() => setOpen(false)}><span>{name}</span></Link>
            ))}
          </div>
          <AffiliateCTA
            partner="hotels"
            sid="nav_browse_stays_mobile"
            destination="Lapland Finland"
            onClick={() => setOpen(false)}
            className="ev-nappi ev-nappi--teko mt-5 w-full"
          >
            {t.nav.browseStays}
          </AffiliateCTA>
        </nav>
      )}
    </header>
  );
}
