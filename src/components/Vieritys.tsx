import { useEffect, useMemo, useRef } from 'react';
import { useLocation, useNavigationType, type Location, type NavigationType } from 'react-router-dom';
import OsioonVieritys from '../shared/OsioonVieritys';
import { jatkaAluetta, kirjaaPaikka, luePaikka } from '../lib/paikka';

const SYOTTEET = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
const TALLENNUS_MS = 300;
/** Näin kauan odotetaan, että sivu on taas tarpeeksi pitkä (alasivun koodi, kortit ja kuvat latautuvat). */
const ODOTUS_MS = 10_000;
/** Näin kauan kohtaa korjataan vielä perille tultua, kun sen yläpuolelle latautuu sisältöä. */
const KORJAUS_MS = 2_000;

/** Kohta, johon lukija palaa selaimen takaisin- tai eteenpäin-napilla. Uudella sivulla ei mitään. */
const tallennettuKohta = (sijainti: Location, tapa: NavigationType): number | undefined =>
  tapa === 'POP' && (window.history.state?.key ?? 'default') === sijainti.key ? luePaikka().y : undefined;

/**
 * Sivun vieritys siirtymissä. Uusi sivu alkaa alusta, linkki osioon vie osioon (OsioonVieritys), ja takaisin-nappi palauttaa
 * kohdan, josta lukija lähti. Selaimen oma palautus ei riitä: sivut piirtyvät vasta latauksen jälkeen.
 */
export default function Vieritys() {
  const sijainti = useLocation();
  const tapa = useNavigationType();
  const kohta = useMemo(() => tallennettuKohta(sijainti, tapa), [sijainti, tapa]);
  /** Tosi, kun sivu on vaihtumassa tai kohtaa palautetaan: silloin keskeneräistä kohtaa ei tallenneta. */
  const lukossa = useRef(false);
  const edellinenSivu = useRef<string | null>(null);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    let ajastin = 0;
    const talleta = () => {
      window.clearTimeout(ajastin);
      const y = Math.round(window.scrollY);
      if (!lukossa.current && luePaikka().y !== y) kirjaaPaikka({ y });
    };
    const vieritys = () => {
      window.clearTimeout(ajastin);
      ajastin = window.setTimeout(talleta, TALLENNUS_MS);
    };
    const siirtyma = (e: PopStateEvent) => {
      window.clearTimeout(ajastin);
      lukossa.current = true;
      if (e.state === null) jatkaAluetta();
    };
    window.addEventListener('scroll', vieritys, { passive: true });
    window.addEventListener('click', talleta, { capture: true });
    window.addEventListener('pagehide', talleta);
    window.addEventListener('popstate', siirtyma);
    return () => {
      window.clearTimeout(ajastin);
      window.removeEventListener('scroll', vieritys);
      window.removeEventListener('click', talleta, { capture: true });
      window.removeEventListener('pagehide', talleta);
      window.removeEventListener('popstate', siirtyma);
    };
  }, []);

  useEffect(() => {
    const uusiSivu = edellinenSivu.current !== sijainti.pathname;
    edellinenSivu.current = sijainti.pathname;
    if (kohta === undefined) {
      lukossa.current = false;
      if (uusiSivu) window.scrollTo(0, 0);
      return;
    }
    lukossa.current = true;
    let perilla = false;
    let ajastin = 0;
    const lopeta = () => {
      korkeus.disconnect();
      window.clearTimeout(ajastin);
      SYOTTEET.forEach((s) => window.removeEventListener(s, lopeta));
      lukossa.current = false;
    };
    const vie = () => {
      window.scrollTo(0, kohta);
      if (perilla || Math.abs(window.scrollY - kohta) > 2) return;
      perilla = true;
      window.clearTimeout(ajastin);
      ajastin = window.setTimeout(lopeta, KORJAUS_MS);
    };
    const korkeus = new ResizeObserver(vie);
    ajastin = window.setTimeout(lopeta, ODOTUS_MS);
    SYOTTEET.forEach((s) => window.addEventListener(s, lopeta, { passive: true }));
    // Tarkkailija kutsuu vie-funktion heti kerran, joten ensimmäistä kutsua ei tarvita erikseen.
    korkeus.observe(document.body);
    return lopeta;
  }, [sijainti, kohta]);

  return kohta === undefined ? <OsioonVieritys /> : null;
}
