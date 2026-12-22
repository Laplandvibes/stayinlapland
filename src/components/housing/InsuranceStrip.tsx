import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOUSING_ROUTES } from '../../housing/labels';
import { useLang, useLocalePath } from '../../i18n/useLang';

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
    <section className="px-5 sm:px-6 py-8 sm:py-10">
      <Link
        to={to(HOUSING_ROUTES.insurance)}
        className="group max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl bg-white border border-charcoal/15 shadow-sm hover:border-[#DB2777] hover:shadow-md transition-all"
      >
        <span className="hidden sm:inline-flex w-12 h-12 shrink-0 items-center justify-center rounded-xl bg-finland-blue text-white" aria-hidden="true">
          <ShieldCheck className="w-6 h-6" />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block font-heading text-2xl sm:text-[28px] leading-tight tracking-wide text-balance text-charcoal">{t.title}</span>
          <span className="block mt-1 text-base leading-snug text-charcoal">{t.body}</span>
        </span>
        <span className="inline-flex items-center justify-center gap-2 shrink-0 px-5 min-h-11 rounded-full bg-finland-blue text-white text-[15px] font-semibold group-hover:bg-[#00408F] transition-colors">
          {t.cta}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </Link>
    </section>
  );
}
