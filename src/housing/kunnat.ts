import type { Lang } from '../i18n/useLang';

/**
 * Lapin 21 kunnan luvut yhdessä paikassa: vuokrasivun kuntalista ja paikkakuntasivujen lukukortti lukevat ne tästä, joten sama
 * luku ei voi olla kahdella sivulla eri. Päivitys kerran vuodessa, kun lähteet julkaisevat uudet taulukot.
 *
 * vaki     Tilastokeskus 11ra, väestö 31.12.2025
 * tyot     Tilastokeskus, kuntien avainluvut: työttömien osuus työvoimasta, %, 2024
 * palvelut Tilastokeskus, kuntien avainluvut: palvelujen osuus työpaikoista, %, 2024
 * vuokra   Varke, asuntomarkkinakatsaus 1/2026 (julkaisuja 2026:6, s. 44 ja 45): valtion tukemien vuokra-asuntojen keskivuokra 2026, €/m²
 * hakijat, tyhjat  sama taulukko, huhtikuu 2026. Puuttuva arvo (Utsjoki, Savukoski) on null.
 * vapaa    Varke, keskivuokrat kunnittain, marraskuu 2026: vapaarahoitteiset vuokra-asunnot, joiden asukas saa asumistukea, €/m²
 *
 * Muonion ja Enontekiön `vuokra` jää pois: Varken luku (15,7 ja 13,4) poikkeaa kunnan omasta tilinpäätöksestä tai edellisvuodesta
 * yli kolmanneksen, joten sitä ei näytetä ennen kuin syy tiedetään.
 */
export interface Kunta {
  nimi: string;
  /** Vuokrasivu, jolla kunnasta kerrotaan. */
  sivu?: string;
  vaki: number;
  tyot: number;
  palvelut: number;
  vuokra: number | null;
  vapaa: number | null;
  hakijat: number | null;
  tyhjat: number | null;
}

export const KUNNAT: readonly Kunta[] = [
  { nimi: 'Rovaniemi', sivu: 'rovaniemi', vaki: 66191, tyot: 9.2, palvelut: 84.9, vuokra: 12.2, vapaa: 13.42, hakijat: 752, tyhjat: 51 },
  { nimi: 'Tornio', sivu: 'kemi-tornio', vaki: 20823, tyot: 9.5, palvelut: 54.8, vuokra: 9.8, vapaa: 10.62, hakijat: 185, tyhjat: 124 },
  { nimi: 'Kemi', sivu: 'kemi-tornio', vaki: 19339, tyot: 15.9, palvelut: 78.8, vuokra: 11.1, vapaa: 9.84, hakijat: 90, tyhjat: 230 },
  { nimi: 'Sodankylä', sivu: 'sodankyla', vaki: 8095, tyot: 6.0, palvelut: 66.4, vuokra: 11.7, vapaa: 10.57, hakijat: 65, tyhjat: 2 },
  { nimi: 'Keminmaa', sivu: 'keminmaa', vaki: 7576, tyot: 8.6, palvelut: 59.4, vuokra: 10.1, vapaa: 9.69, hakijat: 30, tyhjat: 21 },
  { nimi: 'Inari', sivu: 'ivalo-inari', vaki: 7244, tyot: 7.6, palvelut: 86.8, vuokra: 12.2, vapaa: 12.46, hakijat: 190, tyhjat: 0 },
  { nimi: 'Kittilä', sivu: 'kittila-levi', vaki: 6973, tyot: 5.9, palvelut: 73.8, vuokra: 13.0, vapaa: 12.0, hakijat: 267, tyhjat: 38 },
  { nimi: 'Kemijärvi', sivu: 'kemijarvi', vaki: 6919, tyot: 15.6, palvelut: 79.9, vuokra: 9.7, vapaa: 8.46, hakijat: 0, tyhjat: 77 },
  { nimi: 'Kolari', sivu: 'kolari-yllas', vaki: 4001, tyot: 7.7, palvelut: 83.9, vuokra: 10.5, vapaa: 9.08, hakijat: 30, tyhjat: 0 },
  { nimi: 'Ylitornio', sivu: 'ylitornio', vaki: 3673, tyot: 12.9, palvelut: 66.1, vuokra: 8.1, vapaa: 7.05, hakijat: 14, tyhjat: 18 },
  { nimi: 'Ranua', sivu: 'ranua', vaki: 3530, tyot: 11.2, palvelut: 74.2, vuokra: 10.6, vapaa: 9.36, hakijat: 3, tyhjat: 15 },
  { nimi: 'Salla', sivu: 'salla', vaki: 3231, tyot: 14.1, palvelut: 82.8, vuokra: 10.0, vapaa: 10.59, hakijat: 1, tyhjat: 22 },
  { nimi: 'Pello', sivu: 'pello', vaki: 3146, tyot: 11.2, palvelut: 71.8, vuokra: 11.0, vapaa: 8.52, hakijat: 15, tyhjat: 12 },
  { nimi: 'Tervola', sivu: 'tervola', vaki: 2837, tyot: 10.4, palvelut: 58.7, vuokra: 10.2, vapaa: 7.77, hakijat: 45, tyhjat: 29 },
  { nimi: 'Posio', sivu: 'posio', vaki: 2826, tyot: 13.3, palvelut: 71.2, vuokra: 10.0, vapaa: 8.85, hakijat: 2, tyhjat: 4 },
  { nimi: 'Simo', sivu: 'simo', vaki: 2701, tyot: 10.0, palvelut: 74.7, vuokra: 8.9, vapaa: 8.01, hakijat: 0, tyhjat: 25 },
  { nimi: 'Muonio', sivu: 'muonio', vaki: 2323, tyot: 6.5, palvelut: 89.8, vuokra: null, vapaa: 9.84, hakijat: 25, tyhjat: 0 },
  { nimi: 'Enontekiö', sivu: 'enontekio', vaki: 1769, tyot: 10.2, palvelut: 77.7, vuokra: null, vapaa: 8.38, hakijat: 10, tyhjat: 5 },
  { nimi: 'Utsjoki', sivu: 'utsjoki', vaki: 1112, tyot: 7.4, palvelut: 78.3, vuokra: null, vapaa: 8.8, hakijat: null, tyhjat: null },
  { nimi: 'Savukoski', sivu: 'savukoski', vaki: 974, tyot: 14.1, palvelut: 57.3, vuokra: null, vapaa: 6.74, hakijat: null, tyhjat: null },
  { nimi: 'Pelkosenniemi', sivu: 'pelkosenniemi-pyha', vaki: 932, tyot: 6.6, palvelut: 87.0, vuokra: 11.5, vapaa: null, hakijat: 0, tyhjat: 3 },
];

const BCP: Record<Lang, string> = {
  en: 'en-GB', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};
/** Kokonaisluku ja desimaali kielen omassa muodossa. Väliaika on sitova, joten luku ei katkea kahdelle riville. */
export const luku = (n: number, lang: Lang, des = 0): string =>
  new Intl.NumberFormat(BCP[lang], { minimumFractionDigits: des, maximumFractionDigits: des, useGrouping: n >= 1000 }).format(n).replace(/[\s\u202f]/g, '\u00a0');

export interface KuntaTekstit {
  asukasta: string;
  vuokra: string;
  vuokraVapaa: string;
  tyhjat: (hakijat: string) => string;
  tyottomat: string;
  /** Rivi lukujen alla: mihin aikaan luvut kuuluvat. */
  ajat: string;
  /** Sama ilman tyhjiä asuntoja ja hakijoita, kun kunnasta ei ole niitä tilastossa (Utsjoki ja Savukoski, sivut suomeksi ja englanniksi). */
  ajatSuppea?: string;
  /** Rivi kuntalistan alla. */
  listaAjat: string;
  /** Kuntalistan toinen rivi. */
  rivi: (hakijat: string, tyhjat: string) => string;
  eiTietoa: string;
  tuki1: string;
  tuki2: string;
}

export const KUNTA_TEKSTIT: Record<Lang, KuntaTekstit> = {
  fi: {
    asukasta: 'asukasta', vuokra: '€/m² keskivuokra valtion tukemissa asunnoissa', vuokraVapaa: '€/m² keskivuokra yksityisillä',
    tyhjat: (h) => `tyhjää vuokra-\u2060asuntoa, hakijoita ${h}`, tyottomat: 'työttömiä työvoimasta',
    ajat: 'Väkiluku 31.12.2025, vuokra 2026, tyhjät asunnot ja hakijat huhtikuu 2026, työttömyys 2024.',
    ajatSuppea: 'Väkiluku 31.12.2025, vuokra marraskuu 2026, työttömyys 2024.',
    listaAjat: 'Väkiluku 31.12.2025. Hakijat ja tyhjät asunnot koskevat valtion tukemia vuokra-asuntoja huhtikuussa 2026 (Varke).',
    rivi: (h, t) => `${h} hakijaa, ${t} tyhjää asuntoa`, eiTietoa: 'hakijoista ei ole tilastoa',
    tuki1: 'suurin tuki yhdelle', tuki2: 'suurin tuki kahdelle',
  },
  en: {
    asukasta: 'residents', vuokra: '€/m² average rent in state-subsidised flats', vuokraVapaa: '€/m² average rent with private landlords',
    tyhjat: (h) => `empty rental flats, ${h} applicants`, tyottomat: 'of the workforce unemployed',
    ajat: 'Population 31 Dec 2025, rent 2026, empty flats and applicants April 2026, unemployment 2024.',
    ajatSuppea: 'Population 31 Dec 2025, rent November 2026, unemployment 2024.',
    listaAjat: 'Population 31 Dec 2025. Applicants and empty flats are for state-subsidised rental housing in April 2026 (Varke).',
    rivi: (h, t) => `${h} applicants, ${t} empty flats`, eiTietoa: 'no statistics on applicants',
    tuki1: 'highest allowance for one', tuki2: 'highest allowance for two',
  },
  sv: {
    asukasta: 'invånare', vuokra: '€/m² medelhyra i statligt stödda bostäder', vuokraVapaa: '€/m² medelhyra hos privata hyresvärdar',
    tyhjat: (h) => `tomma hyresbostäder, ${h} sökande`, tyottomat: 'av arbetskraften är arbetslös',
    ajat: 'Folkmängd 31.12.2025, hyra 2026, tomma bostäder och sökande april 2026, arbetslöshet 2024.',
    listaAjat: 'Folkmängd 31.12.2025. Sökande och tomma bostäder gäller statligt stödda hyresbostäder i april 2026 (Varke).',
    rivi: (h, t) => `${h} sökande, ${t} tomma bostäder`, eiTietoa: 'ingen statistik över sökande',
    tuki1: 'högsta bidrag för en person', tuki2: 'högsta bidrag för två',
  },
  de: {
    asukasta: 'Einwohner', vuokra: '€/m² Durchschnittsmiete in staatlich geförderten Wohnungen', vuokraVapaa: '€/m² Durchschnittsmiete bei privaten Vermietern',
    tyhjat: (h) => `leere Mietwohnungen, ${h} Bewerber`, tyottomat: 'der Erwerbspersonen arbeitslos',
    ajat: 'Einwohner 31.12.2025, Miete 2026, leere Wohnungen und Bewerber April 2026, Arbeitslosigkeit 2024.',
    listaAjat: 'Einwohner 31.12.2025. Bewerber und leere Wohnungen betreffen staatlich geförderte Mietwohnungen im April 2026 (Varke).',
    rivi: (h, t) => `${h} Bewerber, ${t} leere Wohnungen`, eiTietoa: 'keine Statistik zu Bewerbern',
    tuki1: 'höchster Zuschuss für eine Person', tuki2: 'höchster Zuschuss für zwei',
  },
  fr: {
    asukasta: 'habitants', vuokra: '€/m² de loyer moyen dans les logements subventionnés', vuokraVapaa: '€/m² de loyer moyen dans le privé',
    tyhjat: (h) => `logements vacants, ${h} demandeurs`, tyottomat: 'de chômeurs dans la population active',
    ajat: 'Population au 31.12.2025, loyer 2026, logements vacants et demandeurs avril 2026, chômage 2024.',
    listaAjat: 'Population au 31.12.2025. Les demandeurs et les logements vacants concernent les logements locatifs subventionnés en avril 2026 (Varke).',
    rivi: (h, t) => `${h} demandeurs, ${t} logements vacants`, eiTietoa: 'pas de statistiques sur les demandeurs',
    tuki1: 'aide maximale pour une personne', tuki2: 'aide maximale pour deux',
  },
  es: {
    asukasta: 'habitantes', vuokra: '€/m² de alquiler medio en viviendas subvencionadas', vuokraVapaa: '€/m² de alquiler medio con particulares',
    tyhjat: (h) => `viviendas vacías, ${h} solicitantes`, tyottomat: 'de la población activa en paro',
    ajat: 'Población a 31.12.2025, alquiler 2026, viviendas vacías y solicitantes en abril de 2026, paro 2024.',
    listaAjat: 'Población a 31.12.2025. Solicitantes y viviendas vacías se refieren a las viviendas de alquiler subvencionadas en abril de 2026 (Varke).',
    rivi: (h, t) => `${h} solicitantes, ${t} viviendas vacías`, eiTietoa: 'sin estadísticas de solicitantes',
    tuki1: 'ayuda máxima para una persona', tuki2: 'ayuda máxima para dos',
  },
  it: {
    asukasta: 'abitanti', vuokra: '€/m² di affitto medio negli alloggi sovvenzionati', vuokraVapaa: '€/m² di affitto medio dai privati',
    tyhjat: (h) => `alloggi vuoti, ${h} richiedenti`, tyottomat: 'della forza lavoro è disoccupata',
    ajat: 'Popolazione al 31.12.2025, affitto 2026, alloggi vuoti e richiedenti aprile 2026, disoccupazione 2024.',
    listaAjat: 'Popolazione al 31.12.2025. Richiedenti e alloggi vuoti riguardano gli alloggi in affitto sovvenzionati ad aprile 2026 (Varke).',
    rivi: (h, t) => `${h} richiedenti, ${t} alloggi vuoti`, eiTietoa: 'nessun dato sui richiedenti',
    tuki1: 'contributo massimo per una persona', tuki2: 'contributo massimo per due',
  },
  nl: {
    asukasta: 'inwoners', vuokra: '€/m² gemiddelde huur in gesubsidieerde woningen', vuokraVapaa: '€/m² gemiddelde huur bij particulieren',
    tyhjat: (h) => `lege huurwoningen, ${h} aanvragers`, tyottomat: 'van de beroepsbevolking werkloos',
    ajat: 'Inwoners 31-12-2025, huur 2026, lege woningen en aanvragers april 2026, werkloosheid 2024.',
    listaAjat: 'Inwoners 31-12-2025. Aanvragers en lege woningen gaan over gesubsidieerde huurwoningen in april 2026 (Varke).',
    rivi: (h, t) => `${h} aanvragers, ${t} lege woningen`, eiTietoa: 'geen cijfers over aanvragers',
    tuki1: 'hoogste toeslag voor één persoon', tuki2: 'hoogste toeslag voor twee',
  },
  'pt-BR': {
    asukasta: 'habitantes', vuokra: '€/m² de aluguel médio em moradias subsidiadas', vuokraVapaa: '€/m² de aluguel médio com particulares',
    tyhjat: (h) => `moradias vazias, ${h} candidatos`, tyottomat: 'da força de trabalho desempregada',
    ajat: 'População em 31.12.2025, aluguel 2026, moradias vazias e candidatos em abril de 2026, desemprego 2024.',
    listaAjat: 'População em 31.12.2025. Candidatos e moradias vazias se referem às moradias de aluguel subsidiadas em abril de 2026 (Varke).',
    rivi: (h, t) => `${h} candidatos, ${t} moradias vazias`, eiTietoa: 'sem estatísticas de candidatos',
    tuki1: 'auxílio máximo para uma pessoa', tuki2: 'auxílio máximo para duas',
  },
  ja: {
    asukasta: '人が暮らす町', vuokra: '€/m² 公的補助住宅の平均家賃', vuokraVapaa: '€/m² 民間賃貸の平均家賃',
    tyhjat: (h) => `戸の空き住宅（申込者 ${h} 人）`, tyottomat: '失業率',
    ajat: '人口は2025年12月31日、家賃は2026年、空き住宅と申込者は2026年4月、失業率は2024年。',
    listaAjat: '人口は2025年12月31日。申込者と空き住宅は、公的補助のある賃貸住宅の2026年4月の数字（Varke）。',
    rivi: (h, t) => `申込者 ${h} 人、空き ${t} 戸`, eiTietoa: '申込者の統計なし',
    tuki1: '1人世帯の住宅手当の上限', tuki2: '2人世帯の住宅手当の上限',
  },
  ko: {
    asukasta: '명 거주', vuokra: '€/m² 공적 지원 주택 평균 임대료', vuokraVapaa: '€/m² 민간 임대 평균 임대료',
    tyhjat: (h) => `채의 빈 임대 주택, 신청자 ${h}명`, tyottomat: '실업률',
    ajat: '인구 2025년 12월 31일, 임대료 2026년, 빈 주택과 신청자 2026년 4월, 실업률 2024년.',
    listaAjat: '인구는 2025년 12월 31일 기준. 신청자와 빈 주택은 2026년 4월 공적 지원 임대 주택 기준(Varke).',
    rivi: (h, t) => `신청자 ${h}명, 빈 주택 ${t}채`, eiTietoa: '신청자 통계 없음',
    tuki1: '1인 가구 최대 보조금', tuki2: '2인 가구 최대 보조금',
  },
  'zh-CN': {
    asukasta: '名居民', vuokra: '€/m² 政府补贴住房平均租金', vuokraVapaa: '€/m² 私人出租平均租金',
    tyhjat: (h) => `套空置出租房，${h} 名申请者`, tyottomat: '失业率',
    ajat: '人口截至2025年12月31日，租金为2026年，空置住房和申请者为2026年4月，失业率为2024年。',
    listaAjat: '人口截至2025年12月31日。申请者和空置住房为2026年4月政府补贴出租房的数据（Varke）。',
    rivi: (h, t) => `${h} 名申请者，${t} 套空置`, eiTietoa: '没有申请者统计',
    tuki1: '单人最高补贴', tuki2: '两人最高补贴',
  },
};

/** Lukujen lähteet sivun lopun luetteloon. Nimi suomeksi ja englanniksi, muilla kielillä englanninkielinen nimi merkitään englanniksi. */
export const kuntaLahteet = (lang: Lang) => [
  {
    id: 'varke2026', url: 'https://urn.fi/URN:ISBN:978-952-361-085-9',
    label: lang === 'fi' ? 'Varke: Asuntomarkkinakatsaus 1/2026 (julkaisuja 2026:6), kuntataulukko, keskivuokra, hakijat ja tyhjät asunnot' : 'Varke, Centre for State-Subsidised Housing Construction: Housing market review 1/2026, table by municipality (average rent, applicants, empty flats)',
  },
  {
    id: 'varkeMarras2026', url: 'https://www.varke.fi/fi/document/keskivuokrat-kunnittain-ja-postinumeroalueittain-marraskuu-2026',
    label: lang === 'fi' ? 'Varke: Keskivuokrat kunnittain marraskuussa 2026, asumistukea saavat ruokakunnat' : 'Varke: Average rents by municipality in November 2026, households receiving housing allowance',
  },
  {
    id: 'tkAvainluvut', url: 'https://pxdata.stat.fi/PxWeb/pxweb/fi/Kuntien_avainluvut/',
    label: lang === 'fi' ? 'Tilastokeskus: Kuntien avainluvut, työttömien osuus työvoimasta 2024' : 'Statistics Finland: Municipal key figures, unemployed share of the labour force 2024',
  },
].map((x) => (lang === 'fi' || lang === 'en' ? x : { ...x, lang: 'en' }));

export const kunnatSivulla = (slug: string): Kunta[] => KUNNAT.filter((k) => k.sivu === slug);
