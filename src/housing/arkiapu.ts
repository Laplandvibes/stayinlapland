import type { ArkiKortti, HousingLang, Source } from './types';

/** Arjen tekstien lähde: nimi suomeksi ja englanniksi, sama osoite. */
export type Lahde = readonly [id: string, fi: string, en: string, url: string];
export const lahteet = (l: readonly Lahde[], lang: HousingLang): Source[] => l.map(([id, fi, en, url]) => ({ id, label: lang === 'fi' ? fi : en, url }));

/** Hyvinvointialueen sivut, joilta terveysasemien osoitteet, numerot ja päivystysajat ovat. */
export const LAPHA: readonly Lahde[] = [
  ['laphaAsemat', 'Lapin hyvinvointialue: Kiireellinen hoito terveysasemalla (luettu 23.12.2026)', 'Wellbeing services county of Lapland: Urgent care at health centres (read 23 Dec 2026)', 'https://lapha.fi/kiireellinen-hoito-terveysasemalla'],
  ['laphaPaivystys', 'Lapin hyvinvointialue: Päivystys (luettu 23.12.2026)', 'Wellbeing services county of Lapland: Emergency care (read 23 Dec 2026)', 'https://lapha.fi/paivystys'],
];
export const LAPHA_KIIREETON: Lahde = ['laphaKiireeton', 'Lapin hyvinvointialue: Hoitajan ja lääkärin kiireetön vastaanotto (luettu 23.12.2026)', 'Wellbeing services county of Lapland: Non-urgent appointments (read 23 Dec 2026)', 'https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto'];

const OTSIKOT: Record<HousingLang, Record<ArkiKortti['id'], string>> = {
  fi: { tyo: 'Työ', koulut: 'Koulut ja päiväkodit', terveys: 'Palvelut ja terveys', liikenne: 'Liikenne' },
  en: { tyo: 'Work', koulut: 'Schools and daycare', terveys: 'Services and health', liikenne: 'Transport' },
};
/** Yksi arjen kortti lyhyessä muodossa: rivit pareina [nimi, teksti], linkki [osoite, teksti, mittaustunnus]. */
export const kortti = (lang: HousingLang, id: ArkiKortti['id'], rivit: readonly (readonly [string, string])[], linkki?: readonly [string, string, string]): ArkiKortti => ({
  id, otsikko: OTSIKOT[lang][id], rivit: rivit.map(([n, t]) => ({ n, t })), linkki: linkki && { href: linkki[0], label: linkki[1], event: linkki[2] },
});
/** Osion otsikko: paikka taivutettuna suomeksi ("Kolarissa"), englanniksi nimi ("Kolari"). */
export const arkiOtsikko = (lang: HousingLang, paikka: string) => (lang === 'fi'
  ? { id: 'elama', kicker: `Arki ${paikka}`, h2: 'Työ, koulut, terveys ja liikenne.' }
  : { id: 'daily-life', kicker: `Daily life in ${paikka}`, h2: 'Work, schools, health and transport.' });
