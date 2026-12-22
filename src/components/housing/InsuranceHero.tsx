import { ArrowDown } from 'lucide-react';
import PageBreadcrumb from '../PageBreadcrumb';
import type { InsuranceAnswer } from '../../housing/insurance';

/**
 * Vakuutussivun vaalea, jaettu yläosa (Vesa 17.12.2026: uusia sivuja ei tehdä tummalla teemalla, ja yläosassa pitää
 * heti voida tehdä jotain). Vastaus näkyy ensimmäisellä ruudulla: mitä laki vaatii, mitä vuokranantaja ja mistä
 * lukija päättää itse. Rivit vievät sivun omiin osioihin. Kuva on omassa kehyksessään, joten teksti ei mene porojen
 * päälle. Puhelimella vastaukset tulevat ennen kuvaa.
 */
const BAR = ['bg-[#DB2777]', 'bg-finland-blue', 'bg-gold'];

export default function InsuranceHero({
  title,
  subtitle,
  answersLabel,
  answers,
  imageSrc,
  imageAlt,
}: {
  title: string;
  subtitle: string;
  answersLabel: string;
  answers: readonly InsuranceAnswer[];
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <>
      <section className="bg-cream px-5 sm:px-6 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-16">
        <div className="max-w-6xl mx-auto grid gap-7 lg:gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:items-center">
          <div className="min-w-0">
            <h1 className="font-heading text-[2.6rem] sm:text-6xl lg:text-7xl leading-[1.02] tracking-wide text-charcoal [text-wrap:balance]">{title}</h1>
            <p className="mt-3 sm:mt-4 text-[17px] sm:text-xl leading-snug text-charcoal max-w-xl [text-wrap:pretty]">{subtitle}</p>
            <nav aria-label={answersLabel} className="mt-6 sm:mt-7 grid gap-2.5 sm:gap-3">
              {answers.map((a, i) => (
                <a
                  key={a.href}
                  href={a.href}
                  className="group flex items-stretch overflow-hidden rounded-2xl bg-white border border-charcoal/15 shadow-sm hover:border-[#DB2777] hover:shadow-md transition-all"
                >
                  <span className={`w-1.5 shrink-0 ${BAR[i]}`} aria-hidden="true" />
                  <span className="flex-1 min-w-0 px-4 py-3 sm:py-3.5">
                    <span className="block text-[14px] sm:text-[15px] font-semibold text-[#BE185D]">{a.label}</span>
                    <span className="block text-[17px] sm:text-lg font-semibold leading-snug text-charcoal">{a.text}</span>
                  </span>
                  <span className="flex items-center pr-4 text-charcoal group-hover:text-[#BE185D]" aria-hidden="true">
                    <ArrowDown className="w-5 h-5" />
                  </span>
                </a>
              ))}
            </nav>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lg aspect-[4/3]">
            <img src={imageSrc} alt={imageAlt} width={1400} height={1050} className="w-full h-full object-cover" fetchPriority="high" decoding="async" />
          </div>
        </div>
      </section>
      <PageBreadcrumb />
    </>
  );
}
