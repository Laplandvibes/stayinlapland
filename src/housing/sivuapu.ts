import type { HousingLang, Section, Source } from './types';

/** Kelan enimmäisasumismenot 2026 kuntaryhmässä "muut kunnat", johon kuuluvat kaikki Lapin kunnat paitsi Rovaniemi. */
export const kelaMuut = (lang: HousingLang, h2: string): Section => (lang === 'fi'
  ? {
    id: 'asumistuki', kicker: 'Kelan asumistuki', h2,
    lead: 'Yleinen asumistuki on enintään 70 % hyväksyttävistä asumismenoista, ja menoille on katto. Omat tulot pienentävät tukea.',
    table: {
      caption: 'Enimmäisasumismenot 2026, €/kk, Kelan ryhmä ”muut kunnat”', head: ['Ruokakunnan koko', 'Enimmäisasumismenot'],
      rows: [['1 henkilö', '394'], ['2 henkilöä', '574'], ['3 henkilöä', '734'], ['4 henkilöä', '875'], ['Jokainen lisähenkilö', '+129']],
      foot: 'Kela, yleinen asumistuki 2026. Alle 15 euron tukea ei makseta.',
    },
  }
  : {
    id: 'housing-allowance', kicker: 'Kela housing allowance', h2,
    lead: 'General housing allowance is at most 70 % of accepted housing costs, and the costs have a ceiling. Your income reduces the allowance.',
    table: {
      caption: 'Maximum housing costs 2026, €/month, Kela’s group “other municipalities”', head: ['Household size', 'Maximum housing costs'],
      rows: [['1 person', '394'], ['2 persons', '574'], ['3 persons', '734'], ['4 persons', '875'], ['Each additional person', '+129']],
      foot: 'Kela, general housing allowance 2026. An allowance below €15 is not paid.',
    },
  });

/** Vuokraportaalit: samat kaksi kaikilla, haku kunnan nimellä. */
export const PORTAALIT = (kunta: string) => `https://asunnot.oikotie.fi/vuokra-asunnot/${encodeURIComponent(kunta.toLowerCase())}`;

export type LisaLahde = readonly [id: string, fi: string, en: string, url: string];
export const omat = (l: readonly LisaLahde[], lang: HousingLang): Source[] => l.map(([id, fi, en, url]) => ({ id, label: lang === 'fi' ? fi : en, url }));
