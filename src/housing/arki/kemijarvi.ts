import type { TownArkiMap } from '../types';
import { LAPHA, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';

const L: readonly Lahde[] = [
  ['kjVaka', 'Kemijärven kaupunki: Päiväkodit ja hakeminen (päivitetty 10.8.2026)', 'City of Kemijärvi: Daycare centres and applying (updated 10 Aug 2026)', 'https://kemijarvi.fi/kasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/paivakodit/varhaiskasvatukseen-hakeminen/'],
  ['kjPerus', 'Kemijärven kaupunki: Perusopetus (päivitetty 24.9.2026)', 'City of Kemijärvi: Basic education (updated 24 Sep 2026)', 'https://kemijarvi.fi/kasvatus-ja-koulutus/perusopetus/'],
  ['reduKj', 'REDU: Kemijärven toimintayksikkö (luettu 23.12.2026)', 'REDU: Kemijärvi campus (read 23 Dec 2026)', 'https://redu.fi/fi/redu/toimintayksikot/kemijarven-toimintayksikko'],
  ...LAPHA,
  ['kjPoukama', 'Kemijärven kaupunki: Kylpylä-uimahalli Poukama (päivitetty 22.12.2026)', 'City of Kemijärvi: Poukama spa and swimming hall (updated 22 Dec 2026)', 'https://kemijarvi.fi/vapaa-aika-ja-matkailu/kemijarven-liikuntapalvelut/kylpyla-uimahalli-poukama/'],
  ['fintrafficKj', 'Fintraffic: junat Kemijärvi–Helsinki 13.1.2027', 'Fintraffic: trains Kemijärvi–Helsinki on 13 Jan 2027', 'https://rata.digitraffic.fi/api/v1/live-trains/station/KJ%C3%84/HKI?departure_date=2027-01-13'],
  ['kjLiikenne', 'Kemijärven kaupunki: Liikennepalvelut (päivitetty 17.12.2026)', 'City of Kemijärvi: Transport services (updated 17 Dec 2026)', 'https://kemijarvi.fi/kaupunki-ja-hallinto/liikennepalvelut/'],
  ['kjOpas', 'Kemijärven kaupunki: Kemijärvelle muuttavan opas (päivitetty 23.10.2026)', 'City of Kemijärvi: Guide for people moving to Kemijärvi (updated 23 Oct 2026)', 'https://kemijarvi.fi/asuminen-ja-ymparisto/asuminen/kemijarvelle-muuttavan-opas/'],
];

const arki: TownArkiMap = {
  fi: {
    ...arkiOtsikko('fi', 'Kemijärvellä'),
    korvaa: ['tyo'],
    kortit: [
      kortti('fi', 'tyo', [
        ['Työnantajat', 'Kaupunki, Keitele Group, Festivo Porkka Group ja Kelan yhteyskeskus sekä kauppa, palvelut ja matkailu (kaupungin talousarvio 2026).'],
        ['Työtilanne', 'Työttömiä oli 15,6 prosenttia työvoimasta vuonna 2024, kun koko maassa osuus oli 11,7 prosenttia. Sovi työpaikasta ennen muuttoa.'],
        ['Tunturit', 'Suomutunturille on keskustasta 46 ja Pyhätunturille 50 kilometriä. Pyhä on naapurikunnan Pelkosenniemen puolella.'],
        ['Muuttajalle', 'Kaupungin muuttajan oppaassa on myös muistilista muuttopäivää varten.'],
      ], ['https://kemijarvi.fi/asuminen-ja-ymparisto/asuminen/kemijarvelle-muuttavan-opas/', 'Kaupungin muuttajan opas', 'kemijarvi_newcomer']),
      kortti('fi', 'koulut', [
        ['Päiväkodit', 'Jyvälänpuisto, Särkelä ja yksityinen Pilke Lounatuuli. Jyvälänpuistossa on vuorohoitoa.'],
        ['Milloin haet', 'Neljä kuukautta ennen tarvetta. Työn tai opiskelun takia viimeistään kaksi viikkoa ennen.'],
        ['Peruskoulu', 'Hillatien koulu keskustassa on kaupungin ainoa peruskoulu.'],
        ['Lukio ja jatko', 'Lukio on samassa rakennuksessa. REDUssa voi opiskella esimerkiksi metsäalaa, liiketoimintaa ja hoitoalaa.'],
      ], ['https://kemijarvi.fi/kasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/paivakodit/varhaiskasvatukseen-hakeminen/', 'Hae päiväkotipaikkaa', 'kemijarvi_daycare']),
      kortti('fi', 'terveys', [
        ['Terveysasema', 'Hyvinvointikeskus Lapponia, Sairaalakatu 9. Ajanvaraus numerosta 040 121 6501.'],
        ['Päivystys', 'Lapponiassa lääkäri päivystää myös viikonloppuisin klo 10–16, puhelin 020 690 870. Muina aikoina soita numeroon 116117.'],
        ['Kaupat', 'Keskustassa ovat S-market Uitto, K-Supermarket Kauppapaikka, Lidl ja apteekki.'],
        ['Uimahalli', 'Kylpylä-uimahalli Poukama avattiin remontin jälkeen joulukuussa 2026.'],
      ], ['https://lapha.fi/kemijarven-yhteystiedot', 'Terveyspalvelut Kemijärvellä', 'lapha_kemijarvi']),
      kortti('fi', 'liikenne', [
        ['Juna', 'Suora yöjuna lähtee Helsinkiin joka ilta klo 19.00 ja on perillä klo 9.15 (tammikuu 2027).'],
        ['Bussit', 'Suoria vuoroja on Rovaniemelle, Sodankylään, Kuusamoon ja Sallaan. Paikallisbussi kulkee koulupäivinä.'],
        ['Lentoasema', 'Lähin on Rovaniemellä, 80 kilometrin päässä.'],
        ['Kylistä', 'Kutsutaksi tuo kylistä keskustaan arkisin, kun soitat edellisenä päivänä klo 14 mennessä, puhelin 040 751 7484.'],
      ], ['https://kemijarvi.fi/kaupunki-ja-hallinto/liikennepalvelut/', 'Kaupungin liikennepalvelut', 'kemijarvi_transport']),
    ],
    lahteet: lahteet(L, 'fi'),
  },
  en: {
    ...arkiOtsikko('en', 'Kemijärvi'),
    korvaa: ['work'],
    kortit: [
      kortti('en', 'tyo', [
        ['Employers', 'The city, Keitele Group, Festivo Porkka Group and Kela’s contact centre, plus shops, services and tourism (city budget 2026).'],
        ['Jobs market', 'Unemployment was 15.6 percent of the workforce in 2024, against 11.7 percent in the whole country. Agree on a job before you move.'],
        ['The fells', 'Suomutunturi is 46 kilometres from the centre and Pyhätunturi 50. Pyhä is in the neighbouring municipality of Pelkosenniemi.'],
        ['Newcomers', 'The city’s guide for newcomers includes a checklist for moving day.'],
      ], ['https://kemijarvi.fi/asuminen-ja-ymparisto/asuminen/kemijarvelle-muuttavan-opas/', 'City guide for newcomers (in Finnish)', 'kemijarvi_newcomer']),
      kortti('en', 'koulut', [
        ['Daycare', 'Jyvälänpuisto, Särkelä and the private Pilke Lounatuuli. Jyvälänpuisto offers shift care.'],
        ['When to apply', 'Four months ahead. For a job or study place, at least two weeks before.'],
        ['School', 'Hillatie school in the centre is the city’s only comprehensive school.'],
        ['After that', 'The upper secondary school is in the same building. REDU teaches forestry, business and care work, among others.'],
      ], ['https://kemijarvi.fi/kasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/paivakodit/daycare-information-in-english-ukrainian/', 'Daycare information in English', 'kemijarvi_daycare']),
      kortti('en', 'terveys', [
        ['Health centre', 'The wellbeing centre Lapponia, Sairaalakatu 9. Appointments on 040 121 6501.'],
        ['Emergencies', 'A doctor is also on call at Lapponia on weekends from 10 to 16, phone 020 690 870. At other times call 116117.'],
        ['Shops', 'S-market Uitto, K-Supermarket Kauppapaikka, Lidl and the pharmacy are in the centre.'],
        ['Swimming hall', 'The Poukama spa and swimming hall reopened after renovation in December 2026.'],
      ], ['https://lapha.fi/kemijarven-yhteystiedot', 'Health services in Kemijärvi', 'lapha_kemijarvi']),
      kortti('en', 'liikenne', [
        ['Trains', 'A direct night train leaves for Helsinki every evening at 19.00 and arrives at 9.15 (January 2027).'],
        ['Buses', 'Direct buses run to Rovaniemi, Sodankylä, Kuusamo and Salla. The local bus runs on school days.'],
        ['Airport', 'The nearest airport is in Rovaniemi, 80 kilometres away.'],
        ['From the villages', 'A shared taxi brings people to the centre on weekdays. Book by 14.00 the day before on 040 751 7484.'],
      ], ['https://kemijarvi.fi/kaupunki-ja-hallinto/liikennepalvelut/', 'City transport services (in Finnish)', 'kemijarvi_transport']),
    ],
    lahteet: lahteet(L, 'en'),
  },
};
export default arki;
