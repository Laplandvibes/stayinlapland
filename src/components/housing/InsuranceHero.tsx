import { Nuoli } from '../osat/osat';
import type { InsuranceAnswer } from '../../housing/insurance';

/**
 * Vakuutussivun yläosan toiminto (Vesa 17.12.2026: yläosassa pitää heti voida tehdä jotain): mitä laki vaatii, mitä
 * vuokranantaja ja mistä lukija päättää itse. Yksi kortti ja rivit samalla mallilla kuin laplandtransportin hintakortissa,
 * jonka Vesa hyväksyi 23.12.2026 (SAANNOT 111). Rivit vievät sivun omiin osioihin.
 */
const VARI = ['pinkki', 'sini', 'vihrea'] as const;

export default function InsuranceHero({ label, answers, muut }: { label: string; answers: readonly InsuranceAnswer[]; muut: readonly { href: string; label: string }[] }) {
  return (
    <nav aria-label={label} className="st-rivikortti">
      {answers.map((a, i) => (
        <a key={a.href} href={a.href} className="st-rivi">
          <span><b>{a.text}</b><em className={`st-merkki st-merkki--${VARI[i]}`}>{a.label}</em></span>
          <Nuoli suunta="alas" />
        </a>
      ))}
      <div className="st-rivi-pari">
        {muut.map((m) => <a key={m.href} href={m.href}>{m.label}<Nuoli suunta="alas" /></a>)}
      </div>
    </nav>
  );
}
