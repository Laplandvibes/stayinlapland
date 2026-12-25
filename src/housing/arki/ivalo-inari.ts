import type { TownArkiMap } from '../types';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';

const L: readonly Lahde[] = [
  ['inariVaka', 'Inarin kunta: Päiväkodit ja varhaiskasvatuspalvelut (luettu 23.12.2026)', 'Municipality of Inari: Daycare centres (read 23 Dec 2026)', 'https://www.inari.fi/fi/palvelut/sivistyspalvelut/varhaiskasvatus/varhaiskasvatuspalvelut.html'],
  ['inariKoulut', 'Inarin kunta: Koulut (luettu 23.12.2026)', 'Municipality of Inari: Schools (read 23 Dec 2026)', 'https://www.inari.fi/fi/palvelut/sivistyspalvelut/koulut.html'],
  ['sogsakk', 'Saamelaisalueen koulutuskeskus: Yhteystiedot (luettu 23.12.2026)', 'Sámi Education Institute: Contacts (read 23 Dec 2026)', 'https://www.sogsakk.fi/fi/yhteystiedot'],
  ...LAPHA, LAPHA_KIIREETON,
  ['inariOpas', 'Inarin kunta: Make Inari your Home, palvelut ja liikkuminen (luettu 23.12.2026)', 'Municipality of Inari: Make Inari your Home, services and getting around (read 23 Dec 2026)', 'https://www.inari.fi/en/services/make-inari-your-home.html'],
  ['inariUimahalli', 'Inarin kunta: Uimahalli (luettu 23.12.2026)', 'Municipality of Inari: Swimming hall (read 23 Dec 2026)', 'https://www.inari.fi/fi/palvelut/sivistyspalvelut/liikuntapalvelut-ja-nuorisotyo/liikuntapalvelut/uimahalli.html'],
  ['inariLiikenne', 'Inarin kunta: Liikenneyhteydet (luettu 23.12.2026)', 'Municipality of Inari: Transport connections (read 23 Dec 2026)', 'https://www.inari.fi/fi/matkailu/liikenneyhteydet.html'],
  ['finaviaIvl', 'Finavia: Ivalon lentoasema (luettu 23.12.2026)', 'Finavia: Ivalo Airport (read 23 Dec 2026)', 'https://www.finavia.fi/fi/lentoasemat/ivalo/pysakointi-kulkuyhteydet'],
  ['eskelinenIvalo', 'Eskelisen Lapin Linjat: Rovaniemi–Ivalo (luettu 23.12.2026)', 'Eskelisen Lapin Linjat: Rovaniemi–Ivalo (read 23 Dec 2026)', 'https://www.eskelisen.fi/rovaniemi-ivalo-bussi/'],
  ['lainahyvitys', 'Utsjoen kunta: Opintolainahyvitys Utsjoella, Inarissa ja Sodankylässä (luettu 23.12.2026)', 'Municipality of Utsjoki: Student loan compensation in Utsjoki, Inari and Sodankylä (read 23 Dec 2026)', 'https://www.utsjoki.fi/opintolainahyvitys/'],
];

const arki: TownArkiMap = {
  fi: {
    ...arkiOtsikko('fi', 'Ivalossa ja Inarissa'),
    kortit: [
      kortti('fi', 'tyo', [
        ['Työtilanne', 'Työttömiä oli 7,6 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
        ['Työpaikat', 'Työpaikoista 86,8 prosenttia on palveluissa.'],
        ['Opintolaina', 'Vastavalmistunut voi saada opintolainastaan takaisin enintään 5 800 euroa, kun hän muuttaa kuntaan ja tekee siellä töitä.'],
        ['Neuvonta', 'Työnhakijaa neuvotaan Ivalossa Petsamontie 3:ssa ajanvarauksella, puhelin 0400 610 870.'],
      ], ['https://laplandwork.com/fi/', 'Avoimet työpaikat Lapissa', 'laplandwork_arki']),
      kortti('fi', 'koulut', [
        ['Päiväkodit', 'Ivalossa, Inarissa ja Saariselällä. Kaikissa kolmessa on ilta- ja viikonloppuhoitoa.'],
        ['Milloin haet', 'Neljä kuukautta ennen tarvetta, jos mahdollista.'],
        ['Peruskoulut', 'Ivalossa, Inarissa ja Sevettijärvellä, suomeksi ja saameksi. Saariselällä ei ole koulua, eikä kunta järjestä koululaisten iltapäivähoitoa.'],
        ['Lukio ja jatko', 'Ivalon lukio ja Inarissa Saamelaisalueen koulutuskeskus, jossa voi opiskella muun muassa matkailua ja hoitoalaa.'],
      ], ['https://www.inari.fi/fi/palvelut/sivistyspalvelut/varhaiskasvatus.html', 'Hae päiväkotipaikkaa', 'inari_daycare']),
      kortti('fi', 'terveys', [
        ['Päivystys', 'Ivalon terveyskeskus päivystää ympäri vuorokauden, Sairaalantie 15. Lähin sairaala on Rovaniemellä.'],
        ['Kylät', 'Inarissa on terveydenhoitajan vastaanotto Siela-koulun yhteydessä. Saariselällä ei ole terveysasemaa.'],
        ['Kaupat', 'Ivalossa S-market ja K-Supermarket, Inarissa Sale ja K-Market, Saariselällä K-Market. Apteekki on Ivalossa, Ivalontie 10.'],
        ['Uimahalli', 'Ivalon uimahalli on remontissa ja avataan kunnan arvion mukaan loppukesällä 2027.'],
      ], ['https://lapha.fi/inarin-yhteystiedot', 'Terveyspalvelut Inarissa', 'lapha_inari']),
      kortti('fi', 'liikenne', [
        ['Lentoasema', 'Kentälle on Ivalosta noin 11 ja Saariselältä 25 kilometriä. Finnair lentää Helsinkiin päivittäin ympäri vuoden.'],
        ['Juna', 'Omaa asemaa ei ole. Lähimmät ovat Rovaniemellä ja Kemijärvellä, ja niiltä jatketaan bussilla.'],
        ['Bussit', 'Rovaniemelle pääsee nopeimmin noin neljässä tunnissa. Ivalon ja Inarin välillä on arkisin yksi vuoro suuntaansa.'],
        ['Ilman autoa', 'Kunnan mukaan julkista liikennettä on vähän, ja omalla autolla liikkuminen on helpompaa.'],
      ], ['https://www.inari.fi/fi/matkailu/liikenneyhteydet.html', 'Kunnan liikenneyhteydet', 'inari_transport']),
    ],
    lahteet: lahteet(L, 'fi'),
  },
  en: {
    ...arkiOtsikko('en', 'Ivalo and Inari'),
    kortit: [
      kortti('en', 'tyo', [
        ['Jobs market', 'Unemployment was 7.6 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
        ['Jobs', '86.8 percent of jobs are in services.'],
        ['Student loan', 'A recent graduate who moves to the municipality to work can get back up to €5,800 of a Finnish student loan.'],
        ['Advice', 'Job seekers are helped in Ivalo at Petsamontie 3 by appointment, phone 0400 610 870.'],
      ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
      kortti('en', 'koulut', [
        ['Daycare', 'In Ivalo, Inari and Saariselkä. All three offer evening and weekend care.'],
        ['When to apply', 'Four months ahead, if possible.'],
        ['Schools', 'In Ivalo, Inari and Sevettijärvi, in Finnish and Sámi. Saariselkä has no school, and the municipality runs no after-school care.'],
        ['After that', 'Ivalo has a general upper secondary school. The Sámi Education Institute in Inari teaches tourism and care work, among others.'],
      ], ['https://www.inari.fi/en/services/education-and-culture/early-childhood-education.html', 'Apply for daycare', 'inari_daycare']),
      kortti('en', 'terveys', [
        ['Emergencies', 'Ivalo health centre is open around the clock for emergencies, Sairaalantie 15. The nearest hospital is in Rovaniemi.'],
        ['Villages', 'Inari has a public health nurse next to the Siela school. Saariselkä has no health centre.'],
        ['Shops', 'S-market and K-Supermarket in Ivalo, Sale and K-Market in Inari, K-Market in Saariselkä. The pharmacy is in Ivalo at Ivalontie 10.'],
        ['Swimming hall', 'The hall in Ivalo is being renovated and should reopen in late summer 2027, the municipality estimates.'],
      ], ['https://lapha.fi/inarin-yhteystiedot', 'Health services in Inari', 'lapha_inari']),
      kortti('en', 'liikenne', [
        ['Airport', 'It is about 11 kilometres from Ivalo and 25 from Saariselkä. Finnair flies to Helsinki daily all year round.'],
        ['Trains', 'There is no station. The nearest are in Rovaniemi and Kemijärvi, and buses continue from there.'],
        ['Buses', 'The fastest bus to Rovaniemi takes about four hours. Between Ivalo and Inari there is one bus each way on weekdays.'],
        ['Without a car', 'The municipality says public transport is limited and that it is easy to move around with your own car.'],
      ], ['https://www.inari.fi/en/services/make-inari-your-home/living-in-inari/traffic-and-transportation-in-inari.html', 'Getting around in Inari', 'inari_transport']),
    ],
    lahteet: lahteet(L, 'en'),
  },
};
export default arki;
