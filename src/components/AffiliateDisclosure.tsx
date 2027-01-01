import { Info } from 'lucide-react';
import { useLang, type Lang } from '../i18n/useLang';
import { MAINOSMERKINTA } from '../shared/mainosmerkinta';

/** Lyhyt mainosmerkintä napin vieressä (KSL 2:4). Palkkio selitetään käyttöehdoissa, tekstit: shared/mainosmerkinta.ts. */

interface AffiliateDisclosureProps {
  /** Override the auto-detected language. */
  lang?: Lang;
  className?: string;
  /** `compact` for inline-near-CTA placement, `full` for footer/page-top blocks. */
  variant?: 'compact' | 'full';
}

export default function AffiliateDisclosure({
  lang,
  className = '',
  variant = 'full',
}: AffiliateDisclosureProps) {
  const auto = useLang();
  const resolved: Lang = lang ?? auto;
  const text = MAINOSMERKINTA[resolved][variant === 'compact' ? 'linkki' : 'sivulla'];

  // 🔴 charcoal/60 kermalla (#FAFAF8) = 3,98:1, ja 12 px vaatii 4,5:1.
  // /70 = 5,39:1. Lakisääteinen merkintä ei saa jäädä taustakohinaksi.
  return (
    <p className={`flex items-start gap-2 text-xs text-muste/70 ${className}`} role="note">
      <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
      <span className="text-balance">{text}</span>
    </p>
  );
}
