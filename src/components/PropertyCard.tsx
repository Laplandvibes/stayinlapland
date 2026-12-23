import { MapPin, ArrowUpRight, Clock } from 'lucide-react';
import AffiliateCTA from './AffiliateCTA';
import { searchDest } from '../data/properties';
import type { Property } from '../data/properties';
import { useLang } from '../i18n/useLang';
import { getCopy } from '../locales/copy';

interface PropertyCardProps {
  property: Property;
  sidPrefix: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function PropertyCard({ property, sidPrefix, imageSrc, imageAlt }: PropertyCardProps) {
  const lang = useLang();
  const t = getCopy(lang).propertyCard;
  const stayLabel: Record<Property['bestFor'], string> = {
    short: t.short,
    medium: t.medium,
    long: t.long,
  };

  const finalSrc = imageSrc ?? property.imageSrc;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-muste/8 shadow-sm hover:shadow-md hover:border-muste/15 transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden bg-jaa">
        {finalSrc ? (
          <img
            src={finalSrc}
            alt={imageAlt ?? property.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, #F2EFE8 0%, #E8D9B7 60%, #C9A464 100%)',
            }}
          />
        )}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/85 backdrop-blur-sm rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-muste">
            <Clock className="w-3 h-3 text-vibe-pink" />
            {stayLabel[property.bestFor]}
          </span>
          {property.minStayNights !== undefined && (
            <span className="px-2.5 py-1 bg-night/70 backdrop-blur-sm rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-snow">
              {t.minPrefix} {t.nights(property.minStayNights)}
            </span>
          )}
        </div>
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <p className="text-[11px] tracking-[0.18em] uppercase text-vibe-pink font-semibold mb-2">
          {property.highlight}
        </p>
        <h3 className="font-heading text-2xl sm:text-[26px] text-muste leading-tight mb-3">
          {property.name}
        </h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-sivu mb-4">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-finland-blue" />
            {property.location}
          </span>
          <span className="text-muste font-semibold">
            {property.priceRange} <span className="text-sivu font-normal">{t.perNight}</span>
          </span>
        </div>

        <p className="text-muste text-[15px] leading-relaxed mb-6 flex-1">
          {property.description}
        </p>

        <AffiliateCTA
          partner="hotels"
          sid={`${sidPrefix}_property_card`}
          destination={searchDest(property.location, property.searchQuery)}
          className="inline-flex items-center justify-between gap-2 w-full px-5 py-3 bg-muste hover:bg-[#BE185D] text-white rounded-full font-semibold text-sm transition-all duration-200"
        >
          <span>{t.cta}</span>
          <ArrowUpRight className="w-4 h-4" />
        </AffiliateCTA>
      </div>
    </article>
  );
}
