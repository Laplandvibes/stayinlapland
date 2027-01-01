import type { Faq, FactTable, HousingLang, Source } from './types';

/**
 * Lapin vuosi kuukausittain (/when-to-go), fi/en natiivi.
 *
 * 🔴 Kirjoitettu uudelleen 23.9.2026. Vesa: *"tätä sivua varmasti tullaan katsomaan mutta se on aivan poor ja
 * onko faktat tarkistettu? ja miksi kesää ei ole ollenkaan mainittu?"* Vanha sivu kattoi 8 kuukautta
 * (syys–huhti), ja 59 väitteestä 4 oli lähteiden mukaan väärin (tammikuu "revontulet aktiivisimmillaan",
 * syyskuu "ei vielä lunta", marraskuu "talven kylmin alku", lumihotellit auki marraskuussa), loput pääosin
 * lähteettömiä ("viikot jotka paikalliset varaavat itselleen" on Tilastokeskuksen luvuilla päinvastoin).
 * Faktapohja: scratchpad whentogo_facts.md 23.9.2026 (Ilmatieteen laitos 1991–2020, Metsähallitus,
 * Tilastokeskus 11ix/11iz/11lm, Opetushallitus, timeanddate 2027 toissijaisena, järjestäjien sivut).
 *
 * Kysyntä (OpenSEO 23.9.2026): fi "milloin lappiin" 0, mutta ilmiöt: kaamos 3 600, räkkä 1 300, yötön yö
 * 1 300, ruska lapissa 390, lappi kesällä 210 /kk. en (UK): best time to visit lapland 590, lapland in
 * summer 390, lapland in december / february 390, november 320, january 260, march 210, october 170.
 *
 * Muut kymmenen kieltä: `l10n/<kieli>/whentogo.ts` (käännetty englannista 15.11.2026, natiivilukija).
 */

export interface WhenMonth {
  name: string;
  pitch: string;
  body: string;
  good: string[];
  note: string[];
}

export interface WhenToGoCopy {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  hero: { eyebrow: string; title: string; subtitle: string };
  intro: string[];
  tableKicker: string;
  tableH2: string;
  table: FactTable;
  months: WhenMonth[];
  goodLabel: string;
  noteLabel: string;
  monthsNav: string;
  living: { kicker: string; h2: string; items: string[] };
  links: { label: string; href: string }[];
  faqKicker: string;
  faqH2: string;
  faqs: Faq[];
  authorNote: string;
  sources: Source[];
}

const SRC = {
  fmi1991: { url: 'https://helda.helsinki.fi/handle/10138/336063' },
  fmiLumi: { url: 'https://www.ilmatieteenlaitos.fi/lumitilastot' },
  fmiVuodenajat: { url: 'https://www.ilmatieteenlaitos.fi/tahtitieteelliset-vuodenajat' },
  fmiRevontulet: { url: 'https://www.ilmatieteenlaitos.fi/revontulet-kysymyksia-ja-vastauksia' },
  fmiRevontuletMissa: { url: 'https://www.ilmatieteenlaitos.fi/missa-ja-milloin' },
  fmiJoulu: { url: 'https://www.ilmatieteenlaitos.fi/joulunaika' },
  fmiPilvi: { url: 'https://www.ilmatieteenlaitos.fi/ajankohtaista/35940895' },
  timeanddate: { url: 'https://www.timeanddate.com/sun/finland/rovaniemi' },
  utsjoki: { url: 'https://exploreutsjoki.fi/de/sehen-und-erleben/kaamos-de' },
  mhMaasto: { url: 'https://www.luontoon.fi/fi/artikkelit/pohjois-suomen-maasto-olosuhteiden-vuodenkierto' },
  mhMarjat: { url: 'https://www.luontoon.fi/fi/artikkelit/marjastusajat-ja-syotavat-marjat' },
  traficom: { url: 'https://traficom.fi/fi/liikenne/autoilijat/vinkkeja-liikenteeseen/auton-kesa-ja-talvirenkaat' },
  paliskunnat: { url: 'https://paliskunnat.fi/py/porovahingot/liikennevahingot/' },
  tkMajoitus: { url: 'https://pxdata.stat.fi/PxWeb/pxweb/fi/StatFin/StatFin__matk/11ix.px/' },
  oph: { url: 'https://www.oph.fi/fi/uutiset/2026/koulujen-tyo-ja-loma-ajat-lukuvuonna-2026-2027' },
  visitFinland: { url: 'https://www.visitfinland.com/en/articles/the-best-times-to-see-northern-lights/' },
  das: { url: 'https://das.fi/fi/hakeminen/usein-kysyttya' },
  yleAsunnot: { url: 'https://yle.fi/a/74-20238146' },
  yleKausi: { url: 'https://yle.fi/a/74-20155386' },
  yleRekry: { url: 'https://yle.fi/a/74-20094545' },
  levi: { url: 'https://www.levi.fi/laskettelu-ja-hiihto/hiihtokeskus-tanaan/' },
  arcticRally: { url: 'https://www.arcticrally.fi/' },
  msff: { url: 'https://msfilmfestival.fi/en/' },
  jutajaiset: { url: 'https://jutajaiset.fi/' },
  simerock: { url: 'https://simerock.com/' },
  arcticSnowHotel: { url: 'https://arcticsnowhotel.fi/' },
} as const;

export type WhenSrcId = keyof typeof SRC;
type SrcId = WhenSrcId;

const LABELS: Record<SrcId, Record<HousingLang, string>> = {
  fmi1991: { fi: 'Ilmatieteen laitos: Tilastoja Suomen ilmastosta ja merestä 1991–2020 (Raportteja 2021:8), Rovaniemen, Sodankylän ja Utsjoen Kevon asemat', en: 'Finnish Meteorological Institute: Climate statistics of Finland 1991–2020 (Reports 2021:8), Rovaniemi, Sodankylä and Utsjoki Kevo stations' },
  fmiLumi: { fi: 'Ilmatieteen laitos: Lumitilastot (pysyvän lumipeitteen alkaminen ja päättyminen 1991–2020)', en: 'Finnish Meteorological Institute: Snow statistics (start and end of permanent snow cover 1991–2020)' },
  fmiVuodenajat: { fi: 'Ilmatieteen laitos: Tähtitieteelliset vuodenajat (kaamos ja yötön yö)', en: 'Finnish Meteorological Institute: Astronomical seasons (polar night and midnight sun)' },
  fmiRevontulet: { fi: 'Ilmatieteen laitos: Revontulet, kysymyksiä ja vastauksia', en: 'Finnish Meteorological Institute: Auroras, questions and answers' },
  fmiRevontuletMissa: { fi: 'Ilmatieteen laitos: Missä ja milloin revontulia havaitaan?', en: 'Finnish Meteorological Institute: Where and when are auroras seen?' },
  fmiJoulu: { fi: 'Ilmatieteen laitos: Joulunaika (lumi jouluaattona, 1991–2020)', en: 'Finnish Meteorological Institute: Christmas time (snow on Christmas Eve, 1991–2020)' },
  fmiPilvi: { fi: 'Ilmatieteen laitos: Jälleen lähestymme vuoden synkintä pimeyttä (5.12.2014)', en: 'Finnish Meteorological Institute: The year’s darkest time approaches again (5 Dec 2014)' },
  timeanddate: { fi: 'timeanddate.com: auringon nousu ja lasku 2027 (Rovaniemi, Sodankylä, Kittilä, Ivalo, Utsjoki; toissijainen lähde)', en: 'timeanddate.com: sunrise and sunset 2027 (Rovaniemi, Sodankylä, Kittilä, Ivalo, Utsjoki; secondary source)' },
  utsjoki: { fi: 'Explore Utsjoki (Utsjoen kunta): kaamos', en: 'Explore Utsjoki (Municipality of Utsjoki): the polar night' },
  mhMaasto: { fi: 'Metsähallitus, luontoon.fi: Pohjois-Suomen maasto-olosuhteiden vuodenkierto (ruska, räkkä, hankikanto, kelirikko)', en: 'Metsähallitus, luontoon.fi: The year of terrain conditions in northern Finland (autumn colours, mosquitoes, crust snow, thaw)' },
  mhMarjat: { fi: 'Metsähallitus, luontoon.fi: Marjastusajat ja syötävät marjat', en: 'Metsähallitus, luontoon.fi: Berry-picking seasons and edible berries' },
  traficom: { fi: 'Traficom: Auton kesä- ja talvirenkaat', en: 'Traficom (Finnish Transport and Communications Agency): Summer and winter tyres' },
  paliskunnat: { fi: 'Paliskuntain yhdistys: Porojen liikennevahingot', en: 'Reindeer Herders’ Association: Reindeer traffic accidents' },
  tkMajoitus: { fi: 'Tilastokeskus: Majoitustilasto, Lapin majoitusliikkeet ja Rovaniemen hotellit kuukausittain 2023–2025 (taulukot 11ix, 11iz, 11lm; vähintään 20 vuodepaikan liikkeet)', en: 'Statistics Finland: Accommodation statistics, Lapland’s accommodation establishments and Rovaniemi hotels by month 2023–2025 (tables 11ix, 11iz, 11lm; establishments with at least 20 beds)' },
  oph: { fi: 'Opetushallitus: Koulujen työ- ja loma-ajat lukuvuonna 2026–2027 (10.4.2026)', en: 'Finnish National Agency for Education: School terms and holidays 2026–2027 (10 Apr 2026)' },
  visitFinland: { fi: 'Visit Finland: Best times to see the Northern Lights (päivitetty 4/2026)', en: 'Visit Finland: Best times to see the Northern Lights (updated April 2026)' },
  das: { fi: 'DAS (Rovaniemen opiskelija-asunnot): Usein kysyttyä', en: 'DAS (student housing in Rovaniemi): Frequently asked questions' },
  yleAsunnot: { fi: 'Yle 27.7.2026: Rovaniemen opiskelija-asunnot ja talveksi matkailijoille vuokrattavat asunnot', en: 'Yle 27 Jul 2026: Student housing in Rovaniemi and flats let to tourists for the winter' },
  yleKausi: { fi: 'Yle 16.4.2025: kausityöntekijöiden määrä ja kauden loppu', en: 'Yle 16 Apr 2025: seasonal worker numbers and the end of the season' },
  yleRekry: { fi: 'Yle 18.6.2024: talven kausityöntekijöiden rekrytointi on vilkkainta elokuussa', en: 'Yle 18 Jun 2024: winter seasonal recruitment peaks in August' },
  levi: { fi: 'Levi: hiihtokeskus tänään (alkukauden rinteet lokakuusta, alppihiihdon maailmancup 13.–15.11.2026)', en: 'Levi: ski resort today (early-season slopes from October, alpine World Cup 13–15 Nov 2026)' },
  arcticRally: { fi: 'Arctic Lapland Rally 28.–30.1.2027', en: 'Arctic Lapland Rally 28–30 Jan 2027' },
  msff: { fi: 'Midnight Sun Film Festival 16.–20.6.2027', en: 'Midnight Sun Film Festival 16–20 Jun 2027' },
  jutajaiset: { fi: 'Jutajaiset: pohjoisen kansanmusiikin ja kansantanssin festivaali Rovaniemellä lokakuussa', en: 'Jutajaiset: northern folk music and dance festival in Rovaniemi in October' },
  simerock: { fi: 'Simerock 13.–14.8.2027', en: 'Simerock 13–14 Aug 2027' },
  arcticSnowHotel: { fi: 'Arctic SnowHotel: avaus 15.12.2026', en: 'Arctic SnowHotel: opening 15 Dec 2026' },
};

const sources = (hl: HousingLang): Source[] =>
  (Object.keys(SRC) as SrcId[]).map((id) => ({ id, label: LABELS[id][hl], url: SRC[id].url }));

/** Käännöskielten lähdeluettelo (`l10n/<kieli>/whentogo.ts`): nimet kielen `common.ts`:stä, osoitteet täältä. */
export const whenToGoSources = (labels: Partial<Record<SrcId, string>>): Source[] =>
  (Object.keys(SRC) as SrcId[]).map((id) =>
    labels[id] ? { id, label: labels[id]!, url: SRC[id].url } : { id, label: LABELS[id].en, url: SRC[id].url, lang: 'en' },
  );

/** Englanninkieliset lähdenimet (käännöspohjien generointiin). */
export const WHEN_SOURCE_LABELS_EN = Object.fromEntries(
  (Object.keys(SRC) as SrcId[]).map((id) => [id, LABELS[id].en]),
) as Record<SrcId, string>;

export const WHEN_TO_GO: Record<HousingLang, WhenToGoCopy> = {
  fi: {
    metaTitle: 'Lapin vuosi kuukausittain. Kaamos, yötön yö ja ruska',
    metaDescription:
      'Lapin vuosi kuukausi kerrallaan. Lämpötilat, päivän pituus, lumi, revontulet, yötön yö, ruska ja räkkä Ilmatieteen laitoksen ja Tilastokeskuksen luvuilla.',
    breadcrumb: 'Lapin vuosi',
    hero: {
      eyebrow: 'Tammikuusta joulukuuhun',
      title: 'Lapin vuosi kuukausittain.',
      subtitle:
        'Millainen sää, valo ja lumi kussakin kuussa on, mitä silloin tehdään ja mitä se tarkoittaa asumiselle. Luvut ovat Ilmatieteen laitokselta ja Tilastokeskukselta.',
    },
    intro: [
      'Lapin vuosi on kaksi eri maailmaa. Marraskuusta huhtikuuhun on lunta, pakkasta ja lyhyitä päiviä. Toukokuusta syyskuuhun on valoa, eikä aurinko keskikesällä laske lainkaan. Välissä on kaksi lyhyttä vaihetta, kevään kelirikko ja syksyn ruska.',
      'Alla on ensin koko vuosi yhdessä taulukossa ja sitten kuukausi kerrallaan. Luvut ovat pitkän ajan keskiarvoja, joten yksittäinen vuosi voi poiketa niistä selvästi. Metsähallituksen mukaan pysyvä lumi tulee nykyään usein myöhemmin kuin tilastojen keskiarvo.',
    ],
    tableKicker: 'Koko vuosi',
    tableH2: 'Lapin vuosi lukuina.',
    table: {
      caption: 'Päivän pituus Rovaniemellä kuun 15. päivä, keskilämpötila Rovaniemellä ja Sodankylässä, lumensyvyys Rovaniemellä kuun 15. päivä',
      head: ['Kuukausi', 'Päivän pituus', 'Keskilämpötila (Rovaniemi / Sodankylä)', 'Lunta (Rovaniemi)', 'Ilmiö'],
      rows: [
        ['Tammikuu', '4 h 15 min', '−10,3 / −12,5 °C', '47 cm', 'Kylmin kuukausi'],
        ['Helmikuu', '8 h 10 min', '−10,3 / −12,1 °C', '66 cm', 'Talvilomat'],
        ['Maaliskuu', '11 h 37 min', '−5,6 / −7,1 °C', '77 cm', 'Revontulet, eniten lunta'],
        ['Huhtikuu', '15 h 25 min', '0,1 / −0,8 °C', '64 cm', 'Hankikanto'],
        ['Toukokuu', '19 h 24 min', '6,5 / 5,6 °C', '–', 'Lumet lähtevät, kelirikko'],
        ['Kesäkuu', '24 h (ei laske)', '12,5 / 11,9 °C', '–', 'Yötön yö'],
        ['Heinäkuu', '21 h 29 min', '15,6 / 15,0 °C', '–', 'Lämpimin kuukausi, räkkä'],
        ['Elokuu', '17 h 02 min', '13,1 / 12,4 °C', '–', 'Pimeät yöt palaavat'],
        ['Syyskuu', '13 h 13 min', '7,7 / 7,0 °C', '–', 'Ruska'],
        ['Lokakuu', '9 h 37 min', '0,8 / 0,0 °C', '–', 'Lumi tuntureille'],
        ['Marraskuu', '5 h 45 min', '−4,4 / −5,8 °C', '9 cm', 'Kaamos pohjoisessa'],
        ['Joulukuu', '2 h 27 min', '−7,7 / −9,6 °C', '28 cm', 'Lyhin päivä 2 h 14 min'],
      ],
      foot: 'Lämpötilat ja lumi ovat Ilmatieteen laitokselta vertailukaudelta 1991–2020, ja lumensyvyys on mediaani. Päivän pituus on timeanddate.comista vuodelle 2027 (toissijainen lähde, vuosien välillä noin päivän ero). Kesäkuussa aurinko ei laske Rovaniemellä 6.6.–7.7. Touko–lokakuussa lumilukua ei ole, koska Rovaniemellä ei tavallisesti ole silloin pysyvää lunta kuun 15. päivänä.',
    },
    months: [
      {
        name: 'Tammikuu',
        pitch: 'Kylmin kuukausi, valo palaa',
        body: 'Tammikuu on Sodankylässä ja Utsjoella vuoden kylmin kuukausi, keskimäärin −12,5 ja −13,3 astetta. Rovaniemellä keskilämpötila on −10,3 astetta. Päivä pitenee Rovaniemellä kuun aikana 2 tunnista 44 minuutista yli kuuteen tuntiin, ja Utsjoella aurinko nousee kaamoksen jälkeen 17.1. Lunta on keskimäärin noin puoli metriä.',
        good: ['Hiihto ja lumilajit vakaalla lumella', 'Arctic Lapland Rally Rovaniemellä 28.–30.1.2027'],
        note: ['Poroja liikkuu teillä, ja porokolareita sattuu eniten marraskuusta tammikuuhun', 'Rovaniemen hotellit olivat tammikuussa 2025 yhä 86 % täynnä'],
      },
      {
        name: 'Helmikuu',
        pitch: 'Lunta ja talvilomia',
        body: 'Helmikuu on joulukuun ohella vuoden täysin kuukausi. Helmikuussa 2025 Lapin majoitusliikkeiden käyttöaste oli 77,6 %, mutta huoneen keskihinta jäi joulukuun alle. Lunta on 15.2. Rovaniemellä keskimäärin 66 cm, ja päivä on jo kahdeksan tuntia pitkä.',
        good: ['Kevättalven revontulet, sillä kevättalvi ja alkusyksy ovat tilastollisesti parhaat ajat (Ilmatieteen laitos)', 'Hiihto ja pitkät retket'],
        note: ['Varaa majoitus ajoissa, helmikuu on vuoden täysimpiä kuukausia', 'Pääkaupunkiseudun ja Turun koulujen hiihtoloma on viikolla 8 (22.–26.2.2027)'],
      },
      {
        name: 'Maaliskuu',
        pitch: 'Revontulet ja eniten lunta',
        body: 'Ilmatieteen laitos suosittelee maaliskuuta revontulien odotteluun, koska kevät on keskimäärin vähäpilvistä aikaa. Lunta on vuoden eniten, Rovaniemellä keskimäärin 77 cm, ja päivä pitenee kuun aikana yli 13 tuntiin. Aurinkoa on Sodankylässä 141 tuntia, kun helmikuussa sitä oli 59.',
        good: ['Revontulet', 'Hiihto aurinkoisilla keleillä', 'Pääsiäinen 26.–29.3.2027'],
        note: ['Rovaniemen koulujen hiihtoloma on viikolla 10 (8.–12.3.2027), ja pääsiäinen tuo kotimaiset matkailijat', 'Talvirenkaat ovat pakolliset 31.3. asti, kun keli sitä vaatii'],
      },
      {
        name: 'Huhtikuu',
        pitch: 'Hankikanto ja pitkät illat',
        body: 'Lunta on yhä paljon, Rovaniemellä keskimäärin 64 cm 15.4., ja Metsähallituksen mukaan hankikantokeli kestää huhtikuun puolivälistä jopa toukokuun puoliväliin. Revontulia voi vielä nähdä kuun alkupuolella, sillä yöt pimenevät Rovaniemellä noin 21.4. asti ja Utsjoella noin 10.4. asti. Lapin majoitusliikkeiden huoneen keskihinta oli huhtikuussa 139–141 euroa, maaliskuussa 200–225 (2024–2025).',
        good: ['Hankihiihto ja tunturiretket', 'Kevätaurinko, sillä 20.4. päivä on Rovaniemellä yli 16 tuntia'],
        note: ['Ounasvaaran hiihtokausi päättyy jo 17.4.2027, Ylläksen arviolta vasta toukokuun alussa', 'Talven kausityöt loppuvat, Saariselällä huhtikuun puolivälissä (Yle)'],
      },
      {
        name: 'Toukokuu',
        pitch: 'Lumet lähtevät, hiljaisin kuukausi',
        body: 'Pysyvä lumi lähtee Rovaniemen seudulta tyypillisesti 30.4.–10.5. ja tunturi-Lapista 10.–20.5. Maasto on silloin kelirikossa eli liian märkä hiihtää ja liian luminen kävellä. Toukokuu on matkailun hiljaisin kuukausi. Yöpymisiä on noin 65 000, kun talvikuukausina niitä on 430 000–620 000, ja moni yritys pitää taukoa. Pohjoisessa alkaa jo yötön yö, Nuorgamissa 16.5.',
        good: ['Asunnon etsiminen Rovaniemeltä, koska keväällä ja alkukesällä asuntoja vapautuu hakijoihin nähden eniten (DAS)', 'Hiljaiset maisemat ja kevään valo'],
        note: ['Monet matkailupalvelut ovat kiinni tai auki rajoitetusti', 'Kevättulvan ajankohta vaihtelee toukokuun puolivälistä kesäkuun puoliväliin'],
      },
      {
        name: 'Kesäkuu',
        pitch: 'Yötön yö',
        body: 'Aurinko ei laske Rovaniemellä 6.6.–7.7., Sodankylässä 31.5.–13.7. ja Utsjoella 18.5.–27.7. Keskilämpötila on Rovaniemellä 12,5 astetta. Vaelluskausi alkaa, kun lumet lähtevät tuntureilta. Kilpisjärvellä lunta voi olla vielä kesäkuussa.',
        good: ['Midnight Sun Film Festival Sodankylässä 16.–20.6.2027', 'Juhannus 25.–26.6.2027'],
        note: ['Räkkä eli hyttysaika alkaa yleensä juhannuksen korvilla', 'Makuuhuoneeseen tarvitaan pimennysverhot, koska yö on valoisa'],
      },
      {
        name: 'Heinäkuu',
        pitch: 'Lämpimin kuukausi, suomalaisten suosikki',
        body: 'Heinäkuu on vuoden lämpimin kuukausi. Rovaniemellä on keskimäärin 15,6 astetta, ja päivän ylin lämpötila on noin 20. Heinäkuu on myös suomalaisten matkailijoiden suosituin kuukausi Lapissa. Kesä on vuoden edullisinta aikaa, ja huoneen keskihinta Lapin majoitusliikkeissä oli kesäkuusta elokuuhun noin 96–102 euroa (2024–2025). Hilla kypsyy heinäkuun puolivälistä elokuun alkuun.',
        good: ['Vaellus ja retkeily', 'Marjastus, hilla heinäkuun puolivälistä ja mustikka heinäkuun jälkipuoliskolta'],
        note: ['Räkkä on pahimmillaan, se kestää elokuun alkuun tai puoliväliin', 'Heinäkuu on myös vuoden sateisin kuukausi, Rovaniemellä 81 mm'],
      },
      {
        name: 'Elokuu',
        pitch: 'Pimeät yöt palaavat',
        body: 'Yöt pimenevät Rovaniemellä taas noin 24.8., ja Visit Finlandin mukaan revontulet näkyvät Lapissa elokuun lopusta huhtikuuhun. Ensimmäiset lumisateet osuvat tunturien huipuille tavallisesti elokuussa tai syyskuussa. Rovaniemellä koulut alkavat elokuun puolivälissä (12.8. vuonna 2026), ja opiskelijoiden asunnonhaku on huipussaan.',
        good: ['Mustikka- ja retkeilykausi jatkuu', 'Simerock Rovaniemellä 13.–14.8.2027'],
        note: ['Rovaniemellä DAS:n asuntoihin on eniten hakijoita elokuussa ja syyskuussa, ja vapautuvat asunnot vuokrataan nopeasti', 'Talven kausitöiden rekrytointi kiihtyy elokuusta (Yle)'],
      },
      {
        name: 'Syyskuu',
        pitch: 'Ruska ja syksyn revontulet',
        body: 'Ruska saapuu Pohjois-Suomeen syyskuun alkupuoliskolla. Kilpisjärvellä, Pallas-Ylläksellä ja Utsjoella se on viikoilla 36–38 ja Urho Kekkosen kansallispuistossa viikoilla 37–39. Syyspäiväntasauksen aikaan magneettisia myrskyjä on keskimäärin enemmän, ja Sodankylän korkeudella revontulia näkyy keskimäärin joka toinen kirkas ja pimeä yö. Syyskuu on suomalaisten toinen matkailuhuippu.',
        good: ['Ruskaretket', 'Revontulet ennen talvea', 'Puolukka syyskuun alusta'],
        note: ['Tuntureilla voi sataa lunta jo syyskuussa', 'Ruskaviikot täyttävät tunturikohteet kotimaisilla matkailijoilla'],
      },
      {
        name: 'Lokakuu',
        pitch: 'Lumi tulee tuntureille',
        body: 'Ilmatieteen laitoksen vertailukaudella 1991–2020 pysyvä lumi alkoi tunturi-Lapissa 17.–27.10. ja Sodankylässä 29.10. Metsähallituksen mukaan se muodostuu nykyään usein vasta marraskuun lopulla, joskus joulukuussa. Levin rinteet avautuivat syksyllä 2026 jo lokakuun alussa. Lokakuu on majoituksessa toiseksi hiljaisin kuukausi toukokuun jälkeen.',
        good: ['Syksyn revontulet ennen lumen tuloa', 'Jutajaiset Rovaniemellä lokakuussa'],
        note: ['Rovaniemellä moni määräaikainen vuokrasopimus päättyy lokakuun lopussa, koska asuntoja vuokrataan talveksi matkailijoille (Yle 27.7.2026)', 'Syysloma oli vuonna 2026 viikolla 42 (12.–16.10.), esimerkiksi Rovaniemellä ja Helsingissä'],
      },
      {
        name: 'Marraskuu',
        pitch: 'Kaamos alkaa pohjoisessa',
        body: 'Utsjoella kaamos alkaa 26.11. ja kestää keskimäärin 51 vuorokautta. Rovaniemellä aurinko nousee joka päivä, mutta 15.11. päivä on enää vajaa kuusi tuntia. Hiihtokeskukset avautuvat, kaudella 2026–2027 Ounasvaara 11.11., Ylläs 21.11. ja Luosto tavoitteen mukaan 28.11.',
        good: ['Levin maailmancupin pujottelut marraskuun puolivälissä', 'Talvi ennen joulun hintoja, sillä huone Lapin majoitusliikkeissä maksoi marraskuussa keskimäärin 192–209 euroa ja joulukuussa 285–313 (2024–2025)'],
        note: ['Rovaniemen hotellit olivat marraskuussa jo 72–82 % täynnä (2023–2025)', 'Talvirenkaat ovat pakolliset 1.11. alkaen, kun keli sitä vaatii', 'Arctic SnowHotel avautuu vasta joulukuussa'],
      },
      {
        name: 'Joulukuu',
        pitch: 'Joulu, vuoden vilkkain kuukausi',
        body: 'Joulukuu on Lapin matkailun vilkkain ja kallein kuukausi. Joulukuussa 2025 yöpymisiä oli 622 449 ja huoneen keskihinta oli 313 euroa. Rovaniemellä lyhin päivä on 2 tuntia 14 minuuttia, mutta aurinko nousee joka päivä. Kaamos kestää Sodankylässä vain neljä päivää ennen joulua ja Kittilässä 14.–29.12. Sodankylässä maassa on ollut lunta joka jouluaattona vuosina 1991–2020.',
        good: ['Joulu, sillä Joulupukin Pajakylä on auki joka päivä', 'Lumihotellit, joista Arctic SnowHotel avautuu joulukuun puolivälissä'],
        note: ['Varaa hyvissä ajoin, sillä Rovaniemen hotellit olivat joulukuussa 93,5–97 % täynnä (2023–2025)', 'Loppusyksy ja alkutalvi ovat Ilmatieteen laitoksen mukaan vuoden pilvisintä aikaa, mikä haittaa revontulien näkemistä'],
      },
    ],
    goodLabel: 'Hyvä aika',
    noteLabel: 'Huomioi',
    monthsNav: 'Kuukaudet',
    living: {
      kicker: 'Asujalle',
      h2: 'Mitä vuosi tarkoittaa asumiselle.',
      items: [
        '<strong>Vuokra-asunto Rovaniemeltä</strong> löytyy helpoimmin keväällä ja alkukesällä, jolloin asuntoja vapautuu hakijoihin nähden eniten (DAS). Elokuussa ja syyskuussa hakijoita on eniten. Lokakuun lopussa päättyy määräaikaisia sopimuksia, koska asuntoja vuokrataan talveksi matkailijoille (Yle 27.7.2026).',
        '<strong>Kausitöihin</strong> haetaan elokuusta alkaen (Yle). Hiihtokeskukset avautuvat lokakuussa tai marraskuussa ja sulkeutuvat huhtikuussa tai toukokuussa.',
        '<strong>Autossa</strong> on oltava talvirenkaat 1.11.–31.3., kun keli sitä vaatii, ja nastoja saa käyttää muulloinkin, jos olosuhteet vaativat (Traficom). Porokolareita sattuu eniten marraskuusta tammikuuhun (Paliskuntain yhdistys).',
        '<strong>Valo</strong> vaihtelee paljon. Kesällä tarvitset pimennysverhot ja hyttysverkon, talvella heijastimen ja ehkä kirkasvalolampun. Rovaniemellä aurinko nousee joka päivä myös keskitalvella.',
      ],
    },
    links: [
      { label: 'Vuokra-asunnot paikkakunnittain', href: '/rentals' },
      { label: 'Muutto Lappiin', href: '/moving-to-lapland' },
      { label: 'Kausityöntekijän asuminen', href: '/seasonal-worker-housing' },
      { label: 'Kuukaudeksi Lappiin', href: '/long-stays' },
    ],
    faqKicker: 'Kysytyimmät',
    faqH2: 'Lapin vuodesta kysytään.',
    faqs: [
      {
        q: 'Milloin Lapissa näkee revontulia?',
        a: 'Kun yöt ovat pimeät, eli elokuun lopusta huhtikuuhun. Ilmatieteen laitoksen mukaan magneettisia myrskyjä esiintyy syksyllä ja keväällä keskimäärin enemmän kuin kesällä ja talvella, ja se suosittelee maaliskuuta, koska kevät on keskimäärin vähäpilvistä aikaa. Sodankylän korkeudella revontulia näkyy keskimäärin joka toinen kirkas ja pimeä yö.',
      },
      {
        q: 'Onko Rovaniemellä kaamosta?',
        a: 'Ei. Rovaniemellä aurinko nousee joka päivä, ja lyhin päivä on 2 tuntia 14 minuuttia. Kaamos kestää Sodankylässä neljä päivää, Kittilässä 16 päivää, Ivalossa noin viisi viikkoa ja Utsjoella keskimäärin 51 vuorokautta.',
      },
      {
        q: 'Milloin Lapissa on lunta?',
        a: 'Vertailukaudella 1991–2020 pysyvä lumi alkoi tunturi-Lapissa lokakuun lopulla ja Rovaniemen seudulla marraskuun alkupuolella, mutta Metsähallituksen mukaan se muodostuu nykyään usein vasta marraskuun lopulla. Lunta on eniten maaliskuussa ja huhtikuun alussa, ja se lähtee Rovaniemen seudulta tyypillisesti 30.4.–10.5.',
      },
      {
        q: 'Milloin on räkkä-aika?',
        a: 'Metsähallituksen mukaan räkkä alkaa yleensä juhannuksen korvilla ja kestää elokuun alkuun tai puoliväliin.',
      },
    ],
    authorNote:
      'Lämpötilat, lumi ja revontulet ovat Ilmatieteen laitokselta, luonnon vuodenkierto Metsähallitukselta, matkailun kuukausiluvut Tilastokeskukselta, lomat Opetushallitukselta ja tapahtumat järjestäjiltä. Tarkistettu 15.11.2026.',
    sources: sources('fi'),
  },
  en: {
    metaTitle: 'Best Time to Visit Lapland. Month-by-Month Guide',
    metaDescription:
      'When to visit Finnish Lapland, month by month. Temperatures, daylight, snow, auroras, midnight sun, autumn colours and mosquitoes, with official figures.',
    breadcrumb: 'When to Go',
    hero: {
      eyebrow: 'January to December',
      title: 'Lapland, month by month.',
      subtitle:
        'What each month is like for weather, light and snow, what people do then and what it means if you live here. Figures from the Finnish Meteorological Institute and Statistics Finland.',
    },
    intro: [
      'Lapland’s year is two different worlds. From November to April there is snow, frost and short days. From May to September it is light, and in the far north the sun does not set at all in midsummer. In between come two short phases that locals know well, the spring thaw and the autumn colours, ruska.',
      'Below is the whole year in one table first, then month by month. The figures are long-term averages. A single year can differ considerably, and according to Metsähallitus, permanent snow now often arrives later than the statistical average.',
    ],
    tableKicker: 'The whole year',
    tableH2: 'Lapland’s year in numbers.',
    table: {
      caption: 'Day length in Rovaniemi on the 15th, mean temperature in Rovaniemi and Sodankylä, snow depth in Rovaniemi on the 15th',
      head: ['Month', 'Day length', 'Mean temperature (Rovaniemi / Sodankylä)', 'Snow (Rovaniemi)', 'What happens'],
      rows: [
        ['January', '4 h 15 min', '−10.3 / −12.5 °C', '47 cm', 'Coldest month'],
        ['February', '8 h 10 min', '−10.3 / −12.1 °C', '66 cm', 'Winter holidays'],
        ['March', '11 h 37 min', '−5.6 / −7.1 °C', '77 cm', 'Auroras, deepest snow'],
        ['April', '15 h 25 min', '0.1 / −0.8 °C', '64 cm', 'Hard snow crust'],
        ['May', '19 h 24 min', '6.5 / 5.6 °C', '–', 'Snow melts, the thaw'],
        ['June', '24 h (no sunset)', '12.5 / 11.9 °C', '–', 'Midnight sun'],
        ['July', '21 h 29 min', '15.6 / 15.0 °C', '–', 'Warmest month, mosquitoes'],
        ['August', '17 h 02 min', '13.1 / 12.4 °C', '–', 'Dark nights return'],
        ['September', '13 h 13 min', '7.7 / 7.0 °C', '–', 'Autumn colours'],
        ['October', '9 h 37 min', '0.8 / 0.0 °C', '–', 'Snow on the fells'],
        ['November', '5 h 45 min', '−4.4 / −5.8 °C', '9 cm', 'Polar night in the far north'],
        ['December', '2 h 27 min', '−7.7 / −9.6 °C', '28 cm', 'Shortest day 2 h 14 min'],
      ],
      foot: 'Temperatures and snow: Finnish Meteorological Institute, reference period 1991–2020; snow depth is the median. Day length: timeanddate.com for 2027 (secondary source; years differ by about a day). In Rovaniemi the sun does not set from 6 June to 7 July. From May to October there is no snow figure, because Rovaniemi does not usually have lasting snow on the 15th of those months.',
    },
    months: [
      {
        name: 'January',
        pitch: 'The coldest month, the light returns',
        body: 'January is the coldest month in Sodankylä and Utsjoki, averaging −12.5 and −13.3 °C; Rovaniemi averages −10.3. In Rovaniemi the day grows during the month from 2 h 44 min to over six hours, and in Utsjoki the sun rises again after the polar night on 17 January. Snow is on average about half a metre deep.',
        good: ['Skiing and snow sports on settled snow', 'Arctic Lapland Rally in Rovaniemi, 28–30 January 2027'],
        note: ['Watch for reindeer on the roads, because November to January is the peak time for collisions', 'Rovaniemi’s hotels were still 86% full in January 2025'],
      },
      {
        name: 'February',
        pitch: 'Snow and winter holidays',
        body: 'Along with December, February is the fullest month of the year. Lapland’s occupancy was 77.6% in February 2025, but the average room price stayed below December’s. Snow in Rovaniemi averages 66 cm on 15 February, and the day is already eight hours long.',
        good: ['Late-winter auroras. The Finnish Meteorological Institute calls late winter and early autumn the statistically best times', 'Skiing and long day trips'],
        note: ['Book early, because February is one of the fullest months', 'Schools in the Helsinki region and Turku have their ski holiday in week 8 (22–26 February 2027)'],
      },
      {
        name: 'March',
        pitch: 'Auroras and the deepest snow',
        body: 'The Finnish Meteorological Institute recommends March for aurora watching, because spring is on average less cloudy. Snow is at its deepest, 77 cm on average in Rovaniemi, and the day grows past 13 hours. Sodankylä gets 141 hours of sunshine in March against 59 in February.',
        good: ['Auroras', 'Skiing in sunny weather', 'Easter, 26–29 March 2027'],
        note: ['Schools in Rovaniemi have their ski holiday in week 10 (8–12 March 2027), and Easter brings domestic travellers', 'Winter tyres are compulsory until 31 March whenever conditions require them'],
      },
      {
        name: 'April',
        pitch: 'Hard snow crust and long evenings',
        body: 'There is still plenty of snow, 64 cm on average in Rovaniemi on 15 April, and according to Metsähallitus the snow crust is hard enough to ski on from mid-April to as late as mid-May. Auroras can still be seen early in the month, because nights get dark until about 21 April in Rovaniemi and in Utsjoki until about 10 April. Lapland’s average room price was €139–141 in April against €200–225 in March (2024–2025).',
        good: ['Skiing on the crust and fell trips', 'Spring sun, with a day of over 16 hours in Rovaniemi on 20 April'],
        note: ['Some ski resorts close in April. Ounasvaara’s season ends on 17 April 2027, while Ylläs expects to close in early May', 'Seasonal jobs end. In Saariselkä the last winter workdays are in mid-April (Yle)'],
      },
      {
        name: 'May',
        pitch: 'The snow melts, the quietest month',
        body: 'Permanent snow typically melts around Rovaniemi between 30 April and 10 May and in fell Lapland between 10 and 20 May. During the thaw the ground is too wet to ski and too snowy to walk. May is the quietest month for tourism, about 65,000 overnight stays against 430,000–620,000 in the winter months, and many businesses take a break. In the far north the midnight sun already begins, in Nuorgam on 16 May.',
        good: ['Looking for a flat in Rovaniemi, because DAS says spring and early summer have the most vacant flats relative to applicants', 'Quiet landscapes and spring light'],
        note: ['Many tourism services are closed or open on reduced hours', 'The spring flood comes some time between mid-May and mid-June'],
      },
      {
        name: 'June',
        pitch: 'The midnight sun',
        body: 'The sun does not set in Rovaniemi from 6 June to 7 July, in Sodankylä from 31 May to 13 July and in Utsjoki from 18 May to 27 July. The mean temperature in Rovaniemi is 12.5 °C. The hiking season starts as the snow leaves the fells; at Kilpisjärvi there can still be snow in June.',
        good: ['Midnight Sun Film Festival in Sodankylä, 16–20 June 2027', 'Midsummer, 25–26 June 2027'],
        note: ['The mosquito season, räkkä, usually starts around Midsummer', 'Get blackout curtains for the bedroom, because a bright night is beautiful but not for sleeping'],
      },
      {
        name: 'July',
        pitch: 'The warmest month, Finns’ favourite',
        body: 'July is the warmest month of the year, 15.6 °C on average in Rovaniemi with daily highs around 20. It is also the most popular month in Lapland for Finnish travellers. June to August are the cheapest months, when the average room in Lapland’s accommodation establishments cost about €96–102 (2024–2025). Cloudberries ripen from mid-July to early August.',
        good: ['Hiking and trips into nature', 'Berry picking, with cloudberries from mid-July and bilberries from late July'],
        note: ['Mosquitoes are at their worst, lasting until early or mid-August', 'July is also the wettest month, 81 mm in Rovaniemi'],
      },
      {
        name: 'August',
        pitch: 'Dark nights return',
        body: 'Nights get dark again in Rovaniemi around 24 August, and according to Visit Finland auroras are visible in Lapland from the end of August to April. The first snow usually falls on the fell tops in August or September. In Rovaniemi school starts in mid-August (on 12 August in 2026), and students’ search for housing peaks.',
        good: ['The bilberry and hiking season continues', 'Simerock in Rovaniemi, 13–14 August 2027'],
        note: ['In Rovaniemi, DAS has the most applicants in August and September, and vacated flats are let quickly', 'Recruitment for the winter season speeds up from August (Yle)'],
      },
      {
        name: 'September',
        pitch: 'Autumn colours and autumn auroras',
        body: 'Ruska, the autumn colours, reaches northern Finland in the first half of September. It falls in weeks 36–38 at Kilpisjärvi, Pallas-Ylläs and Utsjoki and in weeks 37–39 in Urho Kekkonen National Park. Around the autumn equinox magnetic storms are more frequent on average, and at Sodankylä’s latitude auroras appear on average on every second clear, dark night. September is Finnish travellers’ second peak.',
        good: ['Autumn-colour hikes', 'Auroras before winter', 'Lingonberries from early September'],
        note: ['It can already snow on the fells in September', 'The ruska weeks fill the fell resorts with domestic travellers'],
      },
      {
        name: 'October',
        pitch: 'Snow reaches the fells',
        body: 'In the Finnish Meteorological Institute’s 1991–2020 reference period, permanent snow began in fell Lapland between 17 and 27 October and in Sodankylä on 29 October. According to Metsähallitus it now often forms only in late November, sometimes in December. In autumn 2026 Levi’s slopes opened as early as the beginning of October. October is the second-quietest month for accommodation after May.',
        good: ['Autumn auroras before the snow', 'Jutajaiset folk festival in Rovaniemi in October'],
        note: ['In Rovaniemi many fixed-term leases end in late October because flats are let to tourists for the winter (Yle, 27 July 2026)', 'In 2026 the autumn school break was in week 42 (12–16 October), for example in Rovaniemi and Helsinki'],
      },
      {
        name: 'November',
        pitch: 'The polar night begins in the far north',
        body: 'In Utsjoki the polar night begins on 26 November and lasts 51 days on average. In Rovaniemi the sun rises every day, but on 15 November the day is just under six hours. The ski resorts open, in the 2026–2027 season Ounasvaara on 11 November and Ylläs on 21 November, while Luosto is aiming for 28 November.',
        good: ['The Levi World Cup slaloms in mid-November', 'Winter before Christmas prices. A room in Lapland’s accommodation establishments averaged €192–209 in November and €285–313 in December (2024–2025)'],
        note: ['Rovaniemi is not quiet in November, with hotel occupancy at 72–82% (2023–2025)', 'Winter tyres from 1 November whenever conditions require. Arctic SnowHotel opens only in December'],
      },
      {
        name: 'December',
        pitch: 'Christmas, the busiest month',
        body: 'December is Lapland’s busiest and most expensive tourism month, with 622,449 overnight stays and an average room price of €313 in December 2025. Rovaniemi’s shortest day is 2 h 14 min, but the sun does rise; the polar night lasts only four days in Sodankylä just before Christmas and from 14 to 29 December in Kittilä. Sodankylä has had snow on the ground every Christmas Eve on record.',
        good: ['Christmas, with Santa Claus Village open every day', 'Snow hotels, with Arctic SnowHotel opening on 15 December 2026'],
        note: ['Book well ahead, because Rovaniemi’s hotels were 93.5–97% full in December (2023–2025)', 'Late autumn and early winter are the cloudiest time of year according to the Finnish Meteorological Institute, which makes auroras harder to see'],
      },
    ],
    goodLabel: 'Good for',
    noteLabel: 'Keep in mind',
    monthsNav: 'Months',
    living: {
      kicker: 'If you live here',
      h2: 'What the year means for living.',
      items: [
        '<strong>A rental flat in Rovaniemi.</strong> According to DAS, spring and early summer have the most vacant flats relative to applicants, and August and September have the most applicants. Fixed-term leases end in late October because flats are let to tourists for the winter (Yle, 27 July 2026).',
        '<strong>Seasonal work.</strong> Winter recruitment speeds up from August (Yle), and the ski resorts open in October or November and close in April or May depending on the resort.',
        '<strong>Driving.</strong> Winter tyres are compulsory from 1 November to 31 March whenever conditions require, and studs may be used at other times if conditions demand (Traficom). Reindeer collisions peak from November to January (Reindeer Herders’ Association).',
        '<strong>Light.</strong> You need blackout curtains and a mosquito net in summer, and a light-therapy lamp and a reflector in winter. In Rovaniemi the polar night is only a name, because the sun rises every day.',
      ],
    },
    links: [
      { label: 'Rentals town by town', href: '/rentals' },
      { label: 'Moving to Lapland', href: '/moving-to-lapland' },
      { label: 'Seasonal worker housing', href: '/seasonal-worker-housing' },
      { label: 'A month in Lapland', href: '/long-stays' },
    ],
    faqKicker: 'Most asked',
    faqH2: 'Questions about Lapland’s year.',
    faqs: [
      {
        q: 'When can you see the northern lights in Lapland?',
        a: 'Whenever the nights are dark, from the end of August to April. According to the Finnish Meteorological Institute, magnetic storms are on average more frequent in autumn and spring than in summer and winter, and it recommends March because spring is on average less cloudy. At Sodankylä’s latitude auroras appear on average on every second clear, dark night.',
      },
      {
        q: 'Is there a polar night in Rovaniemi?',
        a: 'No. In Rovaniemi the sun rises every day, and the shortest day is 2 h 14 min. The polar night lasts four days in Sodankylä, 16 days in Kittilä, about five weeks in Ivalo and 51 days on average in Utsjoki.',
      },
      {
        q: 'When is there snow in Lapland?',
        a: 'In the 1991–2020 reference period, permanent snow began in late October in fell Lapland and in early November around Rovaniemi, but according to Metsähallitus it now often forms only in late November. Snow is deepest in March and early April and typically melts around Rovaniemi between 30 April and 10 May.',
      },
      {
        q: 'When is mosquito season in Lapland?',
        a: 'According to Metsähallitus, the mosquito season, räkkä, usually starts around Midsummer and lasts until early or mid-August.',
      },
    ],
    authorNote:
      'Temperatures, snow and auroras from the Finnish Meteorological Institute, nature’s calendar from Metsähallitus, monthly tourism figures from Statistics Finland, holidays from the Finnish National Agency for Education, events from their organisers. Checked 15 November 2026.',
    sources: sources('en'),
  },
};
