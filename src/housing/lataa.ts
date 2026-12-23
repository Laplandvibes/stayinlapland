import type { HousingCopyMap, TownArkiMap } from './types';

/**
 * Paikkakuntasivut, jotka ovat vain suomeksi ja englanniksi (`towns-fi-en/<sivu>.ts`), ja vanhojen sivujen arjen tekstit
 * (`arki/<sivu>.ts`) ladataan vasta sillä sivulla, jolla niitä luetaan. Muuten jokainen asumissivu lataisi 21 kunnan tekstit.
 * Kutsutaan Reactin `use()`-kutsulla, kuten käännökset (l10n/index.ts): sivu odottaa reitin Suspense-rajalla.
 */
const SIVUT = import.meta.glob<{ default: unknown }>('./towns-fi-en/*.ts');
const ARKI = import.meta.glob<{ default: unknown }>('./arki/*.ts');
const muisti = new Map<string, Promise<unknown>>();

function lataa<T>(kartta: Record<string, () => Promise<{ default: unknown }>>, avain: string): Promise<T | null> {
  let p = muisti.get(avain);
  if (!p) {
    p = kartta[avain] ? kartta[avain]().then((m) => m.default) : Promise.resolve(null);
    muisti.set(avain, p);
  }
  return p as Promise<T | null>;
}

export const lataaSivu = (slug: string) => lataa<HousingCopyMap>(SIVUT, `./towns-fi-en/${slug}.ts`);
export const lataaArki = (slug: string) => lataa<TownArkiMap>(ARKI, `./arki/${slug}.ts`);
