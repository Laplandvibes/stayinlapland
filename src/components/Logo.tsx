import type { CSSProperties } from 'react';

/**
 * Yläpalkin sanamerkki (uusi logo, Vesa 20.12.2026 "logo kyllä"). Tiedosto on virallinen kopio kansiosta Shared/brandi/sivustot:
 * public/lv-stay-tummalle.svg siniselle pohjalle ja lv-stay-vaalealle.svg valkoiselle. Ei piirretä eikä kirjoiteta fontilla.
 * Leveys em-yksikköinä, koko puhelimella ja tabletilla vapaan tilan mukaan (shared/uusiIlme/ylapalkki.css, .lv-wm).
 */
const SUHDE = 4.95;

export default function Logo() {
  return (
    <span translate="no" className="notranslate lv-wm text-3xl leading-none inline-block" data-lv-sanamerkki="" style={{ '--lv-wm-k': SUHDE } as CSSProperties}>
      <img src="/lv-stay-tummalle.svg" alt="" width={1260} height={142} style={{ width: `${SUHDE}em`, maxWidth: 'none', height: 'auto', display: 'inline-block', verticalAlign: 'middle' }} />
      <span className="sr-only">#STAYINLAPLAND</span>
    </span>
  );
}
