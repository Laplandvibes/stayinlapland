import type { TownArkiMap } from '../types';
import { LAPHA, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';

const L: readonly Lahde[] = [
  ['sodPerus', 'Sodankylän kunta: Peruskoulut (luettu 23.12.2026)', 'Municipality of Sodankylä: Comprehensive schools (read 23 Dec 2026)', 'https://www.sodankyla.fi/varhaiskasvatus-ja-koulutus/perusopetus-2/peruskoulut/'],
  ['sodVaka', 'Sodankylän kunta: Päiväkodit ja hakeminen (luettu 23.12.2026)', 'Municipality of Sodankylä: Daycare centres and applying (read 23 Dec 2026)', 'https://www.sodankyla.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/varhaiskasvatukseen-hakeminen/'],
  ['sodRedu', 'Sodankylän kunta: REDU Sodankylässä (luettu 23.12.2026)', 'Municipality of Sodankylä: REDU in Sodankylä (read 23 Dec 2026)', 'https://www.sodankyla.fi/varhaiskasvatus-ja-koulutus/redu-sodankylassa/'],
  ...LAPHA,
  ['sodLiikunta', 'Sodankylän kunta: Sisäliikuntapaikat ja vierailulupa sotilaskohteeseen (luettu 23.12.2026)', 'Municipality of Sodankylä: Indoor sports and visitor permits for the garrison (read 23 Dec 2026)', 'https://www.sodankyla.fi/vapaa-aika-ja-hyvinvointi/liikunta/sisaliikuntapaikat/'],
  ['sodLiikenne', 'Sodankylän kunta: Liikenne ja asiointiliikenne (päivitetty 26.10.2026)', 'Municipality of Sodankylä: Local transport (updated 26 Oct 2026)', 'https://www.sodankyla.fi/asuminen-ja-ymparisto/tiet-reitit-ja-liikenne/liikenne/'],
  ['luostoBus', 'Luosto: Bussiyhteydet (talvi 10.11.2026–2.5.2027)', 'Luosto: Bus connections (winter 10 Nov 2026–2 May 2027)', 'https://www.luosto.fi/en/bus'],
];

const arki: TownArkiMap = {
  fi: {
    ...arkiOtsikko('fi', 'Sodankylässä'),
    lead: 'Kaamos kestää täällä vain neljä päivää juuri ennen joulua (Ilmatieteen laitos).',
    korvaa: ['tyo', 'arki'],
    kortit: [
      kortti('fi', 'tyo', [
        ['Varuskunta', 'Jääkäriprikaatissa työskentelee noin 400 henkilöä. Lähes 700 varusmiehen kasarmi valmistuu vuoden 2028 alkuun mennessä (Yle 2.4.2026).'],
        ['Kaivokset', 'Kevitsan kaivos vähentää 77 työpaikkaa ja sulkeutuu vuonna 2034. Sakatin kaivos on yhä lupavaiheessa (Yle 26.5. ja 18.6.2026).'],
        ['Työtilanne', 'Työttömiä oli 6,0 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
        ['Muuta', 'Kunnassa ovat myös Tähtelän tiedeyhteisö ja Luoston tunturikeskus, jonne on kirkonkylästä 38 kilometriä.'],
      ], ['https://laplandwork.com/fi/', 'Avoimet työpaikat Lapissa', 'laplandwork_arki']),
      kortti('fi', 'koulut', [
        ['Päiväkodit', 'Kirkonkylässä ovat Paulaharju, Poikkijoki ja Touhula. Poikkijoella on vuorohoitoa.'],
        ['Milloin haet', 'Ympäri vuoden. Työn tai opiskelun takia viimeistään kaksi viikkoa ennen.'],
        ['Peruskoulut', 'Tähtikunta kirkonkylässä sekä koulut Syväjärvellä, Vuotsossa ja Torvisella. Tähtikunnassa on pohjoissaamen kielikylpyluokka.'],
        ['Lukio ja jatko', 'Sodankylän lukio ja REDU, jossa on noin 250 opiskelijaa ja oma asuntola.'],
      ], ['https://www.sodankyla.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/varhaiskasvatukseen-hakeminen/', 'Hae päiväkotipaikkaa', 'sodankyla_daycare']),
      kortti('fi', 'terveys', [
        ['Terveyskeskus', 'Hyvinvointikeskus Sopukka, Karistamontie 4. Puhelin on 016 860 4841, jos sukunimesi alkaa kirjaimilla A–L, muuten 016 860 4842.'],
        ['Päivystys', 'Lääkäri päivystää Sopukassa arkisin klo 8–18 ja viikonloppuisin klo 10–18. Muina aikoina soita numeroon 116117.'],
        ['Kaupat', 'Kirkonkylässä ovat S-market, K-Supermarket, K-Market ja Lidl. Luostolla on oma kauppa.'],
        ['Uimahalli', 'Siilashalli on varuskunnan alueella. Ulkomaan kansalainen tarvitsee sinne vierailuluvan.'],
      ], ['https://lapha.fi/sodankylan-yhteystiedot', 'Terveyspalvelut Sodankylässä', 'lapha_sodankyla']),
      kortti('fi', 'liikenne', [
        ['Lentoasema', 'Lähin on Kittilässä, 93 kilometrin päässä. Rovaniemen keskustaan on 130 kilometriä.'],
        ['Juna', 'Omaa asemaa ei ole.'],
        ['Bussit', 'Paikallisbussi kulkee arkisin kouluvuoden ajan. Asiointikyyti hakee kotiovelta, 6 euroa suunta, tilaus edellisenä päivänä.'],
        ['Luosto', 'Talvella Luostolta lähtee neljä bussia päivässä Rovaniemelle, lippu maksaa 34 euroa.'],
      ], ['https://www.sodankyla.fi/asuminen-ja-ymparisto/tiet-reitit-ja-liikenne/liikenne/', 'Kunnan liikenne', 'sodankyla_transport']),
    ],
    lahteet: lahteet(L, 'fi'),
  },
  en: {
    ...arkiOtsikko('en', 'Sodankylä'),
    lead: 'The polar night lasts only four days here, just before Christmas (Finnish Meteorological Institute).',
    korvaa: ['work', 'everyday'],
    kortit: [
      kortti('en', 'tyo', [
        ['The garrison', 'The Jaeger Brigade employs about 400 people. A barracks for nearly 700 conscripts will be ready by early 2028 (Yle, 2 Apr 2026).'],
        ['Mining', 'The Kevitsa mine is cutting 77 jobs and closes in 2034. The planned Sakatti mine is still in the permit stage (Yle, 26 May and 18 Jun 2026).'],
        ['Jobs market', 'Unemployment was 6.0 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
        ['Also here', 'The Tähtelä science community and the Luosto fell resort, 38 kilometres from the village.'],
      ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
      kortti('en', 'koulut', [
        ['Daycare', 'Paulaharju, Poikkijoki and Touhula are in the village. Poikkijoki offers shift care.'],
        ['When to apply', 'All year round. For a job or study place, at least two weeks before.'],
        ['Schools', 'Tähtikunta in the village and schools in Syväjärvi, Vuotso and Torvinen. Tähtikunta has a Northern Sámi immersion class.'],
        ['After that', 'Sodankylä upper secondary school and REDU, which has about 250 students and its own hall of residence.'],
      ], ['https://www.sodankyla.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/varhaiskasvatukseen-hakeminen/', 'Apply for daycare (in Finnish)', 'sodankyla_daycare']),
      kortti('en', 'terveys', [
        ['Health centre', 'The wellbeing centre Sopukka, Karistamontie 4. Phone 016 860 4841 if your surname starts with A–L, otherwise 016 860 4842.'],
        ['Emergencies', 'A doctor is on call at Sopukka from 8 to 18 on weekdays and from 10 to 18 on weekends. At other times call 116117.'],
        ['Shops', 'The village has an S-market, a K-Supermarket, a K-Market and a Lidl. Luosto has its own shop.'],
        ['Swimming hall', 'The Siilas hall is inside the garrison. Foreign nationals need a visitor permit.'],
      ], ['https://lapha.fi/sodankylan-yhteystiedot', 'Health services in Sodankylä', 'lapha_sodankyla']),
      kortti('en', 'liikenne', [
        ['Airport', 'The nearest is in Kittilä, 93 kilometres away. Central Rovaniemi is 130 kilometres away.'],
        ['Trains', 'There is no railway station.'],
        ['Buses', 'The local bus runs on weekdays during the school year. A door-to-door service costs €6 each way when you book the day before.'],
        ['Luosto', 'In winter four buses a day run from Luosto to Rovaniemi. A ticket costs €34.'],
      ], ['https://www.sodankyla.fi/asuminen-ja-ymparisto/tiet-reitit-ja-liikenne/liikenne/', 'Local transport (in Finnish)', 'sodankyla_transport']),
    ],
    lahteet: lahteet(L, 'en'),
  },
};
export default arki;
