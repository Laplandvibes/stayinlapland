import type { TownArkiMap } from '../types';
import { LAPHA, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';

const L: readonly Lahde[] = [
  ['kittilaVaka', 'Kittilän kunta: Päiväkodit, vuorohoito ja hakeminen (luettu 23.12.2026)', 'Municipality of Kittilä: Daycare centres, shift care and applying (read 23 Dec 2026)', 'https://kittila.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus/paivakodit-ja-vuorohoito'],
  ['kittilaKoulut', 'Kittilän kunta: Koulujen yhteystiedot ja sijainnit (luettu 23.12.2026)', 'Municipality of Kittilä: Schools (read 23 Dec 2026)', 'https://kittila.fi/varhaiskasvatus-ja-koulutus/perusopetus-ja-koulut/koulujen-yhteystiedot-ja-sijainnit'],
  ['kittilaLukio', 'Kittilän kunta: Lukio-opetus (luettu 23.12.2026)', 'Municipality of Kittilä: Upper secondary school (read 23 Dec 2026)', 'https://kittila.fi/varhaiskasvatus-ja-koulutus/lukio-opetus'],
  ['reduKittila', 'REDU: Kittilän toimintayksikkö (luettu 23.12.2026)', 'REDU: Kittilä campus (read 23 Dec 2026)', 'https://redu.fi/fi/redu/toimintayksikot/kittilan-toimintayksikko'],
  ...LAPHA,
  ['kittilaApteekki', 'Kittilän apteekki ja Levin apteekki (luettu 23.12.2026)', 'Kittilä and Levi pharmacies (read 23 Dec 2026)', 'https://www.kittilanapteekki.fi/'],
  ['kittilaLiikenne', 'Kittilän kunta: Linja-auto- ja junaliikenne (luettu 23.12.2026)', 'Municipality of Kittilä: Buses and trains (read 23 Dec 2026)', 'https://kittila.fi/asuminen-ja-ymparisto/liikenne/linja-auto-ja-junaliikenne'],
  ['finaviaKit', 'Finavia: Kittilän lentoasema (luettu 23.12.2026)', 'Finavia: Kittilä Airport (read 23 Dec 2026)', 'https://www.finavia.fi/fi/lentoasemat/kittila/pysakointi-kulkuyhteydet'],
  ['leviArrival', 'Visit Levi: Saapuminen Leville (luettu 23.12.2026)', 'Visit Levi: Arrival at Levi (read 23 Dec 2026)', 'https://www.levi.fi/en/info/general/arrival-at-levi/'],
  ['leviEtatyo', 'Visit Levi: Levin keskustassa pärjää ilman autoa (22.3.2023)', 'Visit Levi: You can manage without a car in central Levi (22 Mar 2023)', 'https://www.levi.fi/uutiset-ja-tarinat/5-syyta-tulla-etatoihin-leville/'],
];

const arki: TownArkiMap = {
  fi: {
    ...arkiOtsikko('fi', 'Kittilässä ja Levillä'),
    kortit: [
      kortti('fi', 'tyo', [
        ['Työtilanne', 'Työttömiä oli 5,9 prosenttia työvoimasta vuonna 2024, vähiten kaikista Lapin kunnista.'],
        ['Työpaikat', 'Työpaikoista 73,8 prosenttia on palveluissa. Kunnassa on enemmän työpaikkoja kuin työssä käyviä asukkaita.'],
        ['Talvikausi', 'Levi palkkaa talveksi reilut 2 000 kausityöntekijää (Levin Matkailun arvio vuodelta 2017).'],
        ['Muuttajalle', 'Kunnan muuttajasivulla kerrotaan työpaikoista, asunnoista ja palveluista.'],
      ], ['https://kittila.fi/tyo-ja-yrittaminen/muuttajalle', 'Kunnan muuttajasivu', 'kittila_newcomer']),
      kortti('fi', 'koulut', [
        ['Päiväkodit', 'Kirkonkylässä ovat Muksula ja Pikkumettä, Levin seudulla Oravanpesä, Mäntymaja ja Metsähiisi. Oravanpesä on auki ympäri vuorokauden.'],
        ['Milloin haet', 'Neljä kuukautta ennen tarvetta, yllättävässä tilanteessa kaksi viikkoa. Kunta neuvoo hakemaan heti, kun muutto on tiedossa.'],
        ['Peruskoulut', 'Alakoulut ovat kirkonkylässä, Levillä Sirkassa, Alakylässä ja Kaukosessa. Yläkoulu on kirkonkylässä.'],
        ['Lukio ja jatko', 'Kittilän lukiossa on yli 130 opiskelijaa. REDUssa voi opiskella esimerkiksi matkailua, rakennusalaa ja hoitoalaa.'],
      ], ['https://kittila.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus/varhaiskasvatukseen-hakeminen', 'Hae päiväkotipaikkaa', 'kittila_daycare']),
      kortti('fi', 'terveys', [
        ['Terveyskeskus', 'Kirkonkylässä osoitteessa Sairaalantie 2, puhelin 040 035 6498. Levillä ei ole julkista terveysasemaa.'],
        ['Päivystys', 'Kun terveyskeskus on kiinni, soita numeroon 116117. Lähin sairaala on Rovaniemellä, noin 150 kilometrin päässä.'],
        ['Apteekit', 'Kirkonkylässä Valtatie 31 ja Levillä Leviraitti 1. Levin apteekki on auki myös sunnuntaisin.'],
        ['Kaupat', 'S-market ja K-Supermarket ovat sekä kirkonkylässä että Levillä.'],
      ], ['https://lapha.fi/kittilan-yhteystiedot', 'Terveyspalvelut Kittilässä', 'lapha_kittila']),
      kortti('fi', 'liikenne', [
        ['Lentoasema', 'Kentälle on Kittilän keskustasta 5 ja Leviltä 15 kilometriä. Finnair lentää Helsinkiin päivittäin ympäri vuoden.'],
        ['Juna', 'Lähin asema on Kolarissa, noin 80 kilometrin päässä. Jokaiselta saapuvalta junalta lähtee bussi Leville.'],
        ['Bussit', 'Kittilän ja Levin välillä ajetaan useita vuoroja päivässä, matka kestää noin 20 minuuttia. Rovaniemelle menee noin 2,5 tuntia.'],
        ['Ilman autoa', 'Visit Levin mukaan Levin keskustassa pärjää ilman autoa. Kylistä pääsee kirkolle asiointilinja Meän Pirssillä.'],
      ], ['https://kittila.fi/asuminen-ja-ymparisto/liikenne/linja-auto-ja-junaliikenne', 'Bussit ja junat', 'kittila_transport']),
    ],
    lahteet: lahteet(L, 'fi'),
  },
  en: {
    ...arkiOtsikko('en', 'Kittilä and Levi'),
    kortit: [
      kortti('en', 'tyo', [
        ['Jobs market', 'Unemployment was 5.9 percent of the workforce in 2024, the lowest of all municipalities in Lapland.'],
        ['Jobs', '73.8 percent of jobs are in services. There are more jobs in the municipality than working residents.'],
        ['Winter season', 'Levi hires a good 2,000 seasonal workers for the winter (estimate by Levin Matkailu, 2017).'],
        ['Newcomers', 'The municipality’s page for newcomers covers jobs, housing and services.'],
      ], ['https://kittila.fi/tyo-ja-yrittaminen/muuttajalle', 'Page for newcomers (in Finnish)', 'kittila_newcomer']),
      kortti('en', 'koulut', [
        ['Daycare', 'Muksula and Pikkumettä are in Kittilä village, Oravanpesä, Mäntymaja and Metsähiisi near Levi. Oravanpesä is open around the clock.'],
        ['When to apply', 'Four months ahead, or two weeks in a sudden situation. The municipality advises applying as soon as you know you are moving.'],
        ['Schools', 'Primary schools are in Kittilä village, in Sirkka at Levi, in Alakylä and in Kaukonen. The lower secondary school is in Kittilä village.'],
        ['After that', 'The upper secondary school has over 130 students. REDU teaches tourism, construction and care work, among others.'],
      ], ['https://kittila.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus/varhaiskasvatukseen-hakeminen', 'Apply for daycare', 'kittila_daycare']),
      kortti('en', 'terveys', [
        ['Health centre', 'In Kittilä village at Sairaalantie 2, phone 040 035 6498. Levi has no public health centre.'],
        ['Emergencies', 'When the health centre is closed, call 116117. The nearest hospital is in Rovaniemi, about 150 kilometres away.'],
        ['Pharmacies', 'In Kittilä village at Valtatie 31 and in Levi at Leviraitti 1. The Levi pharmacy is also open on Sundays.'],
        ['Shops', 'Both Kittilä village and Levi have an S-market and a K-Supermarket.'],
      ], ['https://lapha.fi/kittilan-yhteystiedot', 'Health services in Kittilä', 'lapha_kittila']),
      kortti('en', 'liikenne', [
        ['Airport', 'It is 5 kilometres from Kittilä village and 15 from Levi. Finnair flies to Helsinki daily all year round.'],
        ['Trains', 'The nearest station is in Kolari, about 80 kilometres away. A bus to Levi meets every arriving train.'],
        ['Buses', 'Several buses a day run between Kittilä and Levi, about 20 minutes each way. Rovaniemi takes about 2.5 hours.'],
        ['Without a car', 'Visit Levi says you can manage without a car in central Levi. The on-demand Meän Pirssi brings people in from the villages.'],
      ], ['https://kittila.fi/asuminen-ja-ymparisto/liikenne/linja-auto-ja-junaliikenne', 'Buses and trains (in Finnish)', 'kittila_transport']),
    ],
    lahteet: lahteet(L, 'en'),
  },
};
export default arki;
