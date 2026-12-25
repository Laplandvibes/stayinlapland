import Breadcrumbs from '../shared/Breadcrumbs';
import { useLang, useLocalePath } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import { HOUSING_NAV, HOUSING_ROUTES, TOWN_SHORT } from '../housing/labels';
import { paikanNimi } from '../data/paikat';

/** Murupolku yläosan kortin ensimmäisenä rivinä (components/osat Ylaosa). Etusivulla ja tuntemattomilla reiteillä tyhjä. */
export default function PageBreadcrumb() {
  const lang = useLang();
  const to = useLocalePath();
  const c = getCopy(lang);
  const labelMap: Record<string, string> = {
    '/long-stays': c.nav.longStays,
    '/when-to-go': c.nav.whenToGo,
    '/booking-guide': c.nav.bookingGuide,
    // Asumissivut (rooli §23): otsikot 12 kielellä labels.ts:stä.
    [HOUSING_ROUTES.rentals]: HOUSING_NAV.rentals[lang],
    [HOUSING_ROUTES.seasonal]: HOUSING_NAV.seasonal[lang],
    [HOUSING_ROUTES.moving]: HOUSING_NAV.moving[lang],
    [HOUSING_ROUTES.cost]: HOUSING_NAV.cost[lang],
    [HOUSING_ROUTES.insurance]: HOUSING_NAV.insurance[lang],
    // Paikkakuntasivut: sama nimi kuin valikossa ja valintanapeissa.
    ...Object.fromEntries(Object.entries(TOWN_SHORT).map(([slug, nimi]) => [`${HOUSING_ROUTES.rentals}/${slug}`, paikanNimi(nimi, lang)])),
  };
  return (
    <Breadcrumbs
      lang={lang}
      to={to}
      labelMap={labelMap}
      className=""
      accentClassName="hover:underline"
      containerClassName=""
    />
  );
}
