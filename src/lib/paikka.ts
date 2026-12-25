/**
 * Lukijan paikka sivulla: vierityskohta ja valittu välilehti. Tieto kulkee selaimen historian mukana (history.state), joten se
 * kuuluu juuri siihen käyntiin, johon takaisin-nappi palaa. Osoite ei muutu, eikä hakukone näe uusia osoitteita.
 */
export type Paikka = { y?: number; alue?: string };

const AVAIN = 'lvPaikka';
let viimeisinAlue: string | undefined;

export function luePaikka(): Paikka {
  const paikka = (window.history.state?.[AVAIN] as Paikka | undefined) ?? {};
  if (paikka.alue) viimeisinAlue = paikka.alue;
  return paikka;
}

export function kirjaaPaikka(osa: Paikka): void {
  if (osa.alue) viimeisinAlue = osa.alue;
  try {
    window.history.replaceState({ ...window.history.state, [AVAIN]: { ...luePaikka(), ...osa } }, '');
  } catch {
    // Safari hylkää yli 100 kirjausta puolessa minuutissa. Paikka tallentuu seuraavalla kerralla.
  }
}

/** Linkki saman sivun osioon tekee historiaan tyhjän rivin. Valittu välilehti kopioidaan sille. */
export function jatkaAluetta(): void {
  if (viimeisinAlue) kirjaaPaikka({ alue: viimeisinAlue });
}
