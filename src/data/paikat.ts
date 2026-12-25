import type { Lang } from '../i18n/useLang';

/** Paikannimet japaniksi, koreaksi ja kiinaksi samassa muodossa kuin sivuston teksteissä. Muilla kielillä nimi on suomeksi. */
const NIMET: Partial<Record<Lang, Record<string, string>>> = {
  ja: { Rovaniemi: 'ロヴァニエミ', Levi: 'レヴィ', 'Ylläs': 'ユッラス', 'Saariselkä': 'サーリセルカ', Inari: 'イナリ', Lapland: 'ラップランド' },
  ko: { Rovaniemi: '로바니에미', Levi: '레비', 'Ylläs': '윌래스', 'Saariselkä': '사리셀카', Inari: '이나리', Lapland: '라플란드' },
  'zh-CN': { Rovaniemi: '罗瓦涅米', Levi: '莱维', 'Ylläs': '于拉斯', 'Saariselkä': '萨利色尔卡', Inari: '伊纳里', Lapland: '拉普兰' },
};
export const paikanNimi = (nimi: string, lang: Lang): string => NIMET[lang]?.[nimi] ?? nimi;
