import type { TownArkiMap } from '../types';
import { LAPHA, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';

const L: readonly Lahde[] = [
  ['kemiVaka', 'Kemin kaupunki: Päiväkodit ja varhaiskasvatuksen asiointi (luettu 23.12.2026)', 'City of Kemi: Daycare centres and applications (read 23 Dec 2026)', 'https://www.kemi.fi/varhaiskasvatus-ja-opetus/varhaiskasvatus-ja-esiopetus/paivakodit/'],
  ['kemiKoulut', 'Kemin kaupunki: Koulut (luettu 23.12.2026)', 'City of Kemi: Schools (read 23 Dec 2026)', 'https://www.kemi.fi/varhaiskasvatus-ja-opetus/perusopetus/koulut/'],
  ['tornioVaka', 'Tornion kaupunki: Varhaiskasvatuspalvelut (päivitetty 16.11.2026)', 'City of Tornio: Early childhood education (updated 16 Nov 2026)', 'https://www.tornio.fi/kasvatus-ja-opetus/varhaiskasvatuspalvelut/'],
  ['tornioKoulut', 'Tornion kaupunki: Peruskoulut ja Haaparannan Kielikoulu (päivitetty 27.5.2026)', 'City of Tornio: Schools and the Haparanda language school (updated 27 May 2026)', 'https://www.tornio.fi/kasvatus-ja-opetus/opetuspalvelut/peruskoulut/'],
  ['lappia', 'Ammattiopisto Lappia: Toimipisteet (päivitetty 22.9.2026)', 'Vocational college Lappia: Campuses (updated 22 Sep 2026)', 'https://www.lappia.fi/toimipisteet/'],
  ['amkKampus', 'Lapin AMK: Kampukset (päivitetty 16.2.2026)', 'Lapland UAS: Campuses (updated 16 Feb 2026)', 'https://lapinamk.fi/en/lapland-uas/campuses/'],
  ...LAPHA,
  ['laphaLps', 'Lapin hyvinvointialue: Länsi-Pohjan sairaala jatkaa monipuolista palvelutuotantoa (23.12.2026)', 'Wellbeing services county of Lapland: Services at Länsi-Pohja hospital from 1 Feb 2027 (23 Dec 2026)', 'https://lapha.fi/w/lansi-pohjan-sairaala-jatkaa-monipuolista-palvelutuotantoa'],
  ['fintrafficKem', 'Fintraffic: junat Kemi–Helsinki 13.1.2027', 'Fintraffic: trains Kemi–Helsinki on 13 Jan 2027', 'https://rata.digitraffic.fi/api/v1/live-trains/station/KEM/HKI?departure_date=2027-01-13'],
  ['vrHaaparanta', 'VR: Junalla Haaparannalle (luettu 23.12.2026)', 'VR: By train to Haparanda (read 23 Dec 2026)', 'https://www.vr.fi/junalla-haaparannalle'],
  ['merilappi', 'Meri-Lapin joukkoliikenne: Aikataulut ja reitit (luettu 23.12.2026)', 'Meri-Lappi public transport: Timetables and routes (read 23 Dec 2026)', 'https://meri-lapinjoukkoliikenne.fi/aikataulut-ja-reitit/'],
  ['finaviaKem', 'Finavia: Kemi-Tornion lentoasema (luettu 23.12.2026)', 'Finavia: Kemi-Tornio Airport (read 23 Dec 2026)', 'https://www.finavia.fi/fi/lentoasemat/kemi-tornio/pysakointi-kulkuyhteydet'],
  ['kemiUudet', 'Kemin kaupunki: Uudet asukkaat ja maksuton kaupunkiliikenne (luettu 23.12.2026)', 'City of Kemi: New residents and free city buses (read 23 Dec 2026)', 'https://www.kemi.fi/asuminen-ja-ymparisto/kadut-ja-liikenne/joukkoliikenne/'],
];

const arki: TownArkiMap = {
  fi: {
    ...arkiOtsikko('fi', 'Kemissä ja Torniossa'),
    kortit: [
      kortti('fi', 'tyo', [
        ['Työtilanne', 'Vuonna 2024 työttömiä oli Kemissä 15,9 ja Torniossa 9,5 prosenttia työvoimasta. Koko maassa osuus oli 11,7 prosenttia.'],
        ['Työpaikat', 'Kemissä 78,8 ja Torniossa 54,8 prosenttia työpaikoista on palveluissa. Kemissä käydään töissä myös naapurikunnista.'],
        ['Neuvonta', 'Kemin Pointissa saa työnhakuneuvontaa ilman ajanvarausta tiistaisin ja keskiviikkoisin klo 12–14. Tornion maahanmuuttopalvelut auttaa ajanvarauksella.'],
        ['Uudelle asukkaalle', 'Vuonna 2026 Kemiin muuttaneet saivat ilmaisen bussikortin muuttovuodeksi. Kysy kaupungilta, jatkuuko etu.'],
      ], ['https://laplandwork.com/fi/', 'Avoimet työpaikat Lapissa', 'laplandwork_arki']),
      kortti('fi', 'koulut', [
        ['Päiväkodit', 'Kemissä päiväkoteja on seitsemän, ja Pajarinrannassa on vuorohoitoa. Torniossa vuorohoito on Kivirannassa.'],
        ['Milloin haet', 'Kemissä neljä kuukautta ennen tarvetta, yllättävässä tilanteessa kaksi viikkoa. Tornio vastaa hakemukseen kahdessa viikossa.'],
        ['Peruskoulut', 'Kemissä viisi ja Torniossa kymmenen. Haaparannan Kielikoulussa opetetaan suomeksi ja ruotsiksi.'],
        ['Lukio ja jatko', 'Molemmissa kaupungeissa on lukio, Ammattiopisto Lappia ja Lapin AMK:n kampus. Sairaanhoitajaksi voi opiskella Kemissä englanniksi.'],
      ], ['https://www.kemi.fi/varhaiskasvatus-ja-opetus/varhaiskasvatus-ja-esiopetus/asiointi/', 'Hae päiväkotipaikkaa Kemistä', 'kemi_daycare']),
      kortti('fi', 'terveys', [
        ['Terveysasemat', 'Kemissä Valtakatu 6, puhelin 016 860 4100. Torniossa Sairaalakatu 1, puhelin 016 860 4220.'],
        ['Päivystys', 'Länsi-Pohjan sairaala Kemissä päivystää ympäri vuorokauden, Kauppakatu 25. Tehohoito ja raskaat leikkaukset siirtyvät 1.2.2027 Rovaniemelle tai Ouluun.'],
        ['Apteekit', 'Kummassakin kaupungissa on kaksi. Tornion 1. apteekki on auki myös sunnuntaisin.'],
        ['Uimahallit', 'Kemin hallissa on viisi allasta. Tornion halli on osoitteessa Viidankatu 22 A.'],
      ], ['https://lapha.fi/kemin-yhteystiedot', 'Terveyspalvelut Kemissä', 'lapha_kemi']),
      kortti('fi', 'liikenne', [
        ['Juna', 'Kemistä lähtee seitsemän suoraa junaa päivässä Helsinkiin ja kuusi Rovaniemelle. Tornio-Itäiseltä pääsee yöjunalla Helsinkiin (tammikuu 2027).'],
        ['Ruotsiin', 'Junat kulkevat taas Tornion kautta Haaparannalle, kaksi vuoroa päivässä kumpaankin suuntaan.'],
        ['Bussit', 'Kertalippu maksaa Kemissä 3,60 € ja Torniossa 3,10 €. Tornion kaupunkilinja kulkee vain arkisin.'],
        ['Lentoasema', 'Kentälle on Kemistä noin 6 ja Torniosta 18 kilometriä. Säännöllistä bussia sinne ei ole.'],
      ], ['https://meri-lapinjoukkoliikenne.fi/aikataulut-ja-reitit/', 'Bussien aikataulut', 'merilappi_bus']),
    ],
    lahteet: lahteet(L, 'fi'),
  },
  en: {
    ...arkiOtsikko('en', 'Kemi and Tornio'),
    kortit: [
      kortti('en', 'tyo', [
        ['Jobs market', 'In 2024 unemployment was 15.9 percent of the workforce in Kemi and 9.5 percent in Tornio. The figure for the whole country was 11.7 percent.'],
        ['Jobs', 'Services account for 78.8 percent of jobs in Kemi and 54.8 percent in Tornio. People also commute to Kemi from the neighbouring municipalities.'],
        ['Advice', 'Pointti in Kemi helps job seekers without an appointment on Tuesdays and Wednesdays from 12 to 14. Tornio’s immigration services help by appointment.'],
        ['New residents', 'People who moved to Kemi in 2026 got a free bus card for that year. Ask the city whether the offer continues.'],
      ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
      kortti('en', 'koulut', [
        ['Daycare', 'Kemi has seven daycare centres, and Pajarinranta offers round-the-clock care. In Tornio, Kiviranta does.'],
        ['When to apply', 'In Kemi four months ahead, or two weeks in a sudden situation. Tornio answers applications within two weeks.'],
        ['Schools', 'Five in Kemi and ten in Tornio. The language school in Haparanda teaches in Finnish and Swedish.'],
        ['After that', 'Both cities have a general upper secondary school, vocational college Lappia and a Lapland UAS campus. The nursing degree in Kemi is taught in English.'],
      ], ['https://www.kemi.fi/varhaiskasvatus-ja-opetus/varhaiskasvatus-ja-esiopetus/asiointi/', 'Apply for daycare in Kemi', 'kemi_daycare']),
      kortti('en', 'terveys', [
        ['Health centres', 'In Kemi at Valtakatu 6, phone 016 860 4100. In Tornio at Sairaalakatu 1, phone 016 860 4220.'],
        ['Emergencies', 'Länsi-Pohja hospital in Kemi is open around the clock, Kauppakatu 25. Intensive care and major surgery move to Rovaniemi or Oulu on 1 February 2027.'],
        ['Pharmacies', 'Two in each city. Tornion 1. apteekki is also open on Sundays.'],
        ['Swimming halls', 'The hall in Kemi has five pools. The hall in Tornio is at Viidankatu 22 A.'],
      ], ['https://lapha.fi/kemin-yhteystiedot', 'Health services in Kemi', 'lapha_kemi']),
      kortti('en', 'liikenne', [
        ['Trains', 'Seven direct trains a day leave Kemi for Helsinki and six for Rovaniemi. From Tornio-Itäinen a night train runs to Helsinki (January 2027).'],
        ['To Sweden', 'Trains run again through Tornio to Haparanda, twice a day in each direction.'],
        ['Buses', 'A single ticket costs €3.60 in Kemi and €3.10 in Tornio. Tornio’s city line runs on weekdays only.'],
        ['Airport', 'The airport is about 6 kilometres from Kemi and 18 from Tornio. There is no regular bus.'],
      ], ['https://meri-lapinjoukkoliikenne.fi/aikataulut-ja-reitit/', 'Bus timetables', 'merilappi_bus']),
    ],
    lahteet: lahteet(L, 'en'),
  },
};
export default arki;
