import type { Lang } from '../i18n/useLang';

/** Paikannimet japaniksi, koreaksi ja kiinaksi samassa muodossa kuin sivuston teksteissä. Muilla kielillä nimi on suomeksi. */
const NIMET: Partial<Record<Lang, Record<string, string>>> = {
  ja: { Rovaniemi: 'ロヴァニエミ', Levi: 'レヴィ', 'Ylläs': 'ユッラス', 'Saariselkä': 'サーリセルカ', Inari: 'イナリ', Lapland: 'ラップランド', 'Kemi, Tornio': 'ケミ、トルニオ', 'Kemijärvi': 'ケミヤルヴィ', 'Sodankylä': 'ソダンキュラ', 'Kittilä, Levi': 'キッティラ、レヴィ', 'Ivalo, Inari': 'イヴァロ、イナリ' },
  ko: { Rovaniemi: '로바니에미', Levi: '레비', 'Ylläs': '윌래스', 'Saariselkä': '사리셀카', Inari: '이나리', Lapland: '라플란드', 'Kemi, Tornio': '케미, 토르니오', 'Kemijärvi': '케미야르비', 'Sodankylä': '소단퀼래', 'Kittilä, Levi': '키틸래, 레비', 'Ivalo, Inari': '이발로, 이나리' },
  'zh-CN': { Rovaniemi: '罗瓦涅米', Levi: '莱维', 'Ylläs': '于拉斯', 'Saariselkä': '萨利色尔卡', Inari: '伊纳里', Lapland: '拉普兰', 'Kemi, Tornio': '凯米、托尔尼奥', 'Kemijärvi': '凯米耶尔维', 'Sodankylä': '索丹屈莱', 'Kittilä, Levi': '基蒂莱、莱维', 'Ivalo, Inari': '伊瓦洛、伊纳里' },
};
export const paikanNimi = (nimi: string, lang: Lang): string => NIMET[lang]?.[nimi] ?? nimi;
