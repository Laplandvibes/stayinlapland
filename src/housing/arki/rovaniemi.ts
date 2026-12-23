import type { TownArkiMap } from '../types';
import { LAPHA, lahteet, type Lahde } from '../arkiapu';

const L: readonly Lahde[] = [
  ['rovPerus', 'Rovaniemen kaupunki: Perusopetus (luettu 23.12.2026)', 'City of Rovaniemi: Basic education (read 23 Dec 2026)', 'https://www.rovaniemi.fi/Koulutus-ja-varhaiskasvatus/Perusopetus'],
  ['rovVaka', 'Rovaniemen kaupunki: Varhaiskasvatus ja esiopetus (luettu 23.12.2026)', 'City of Rovaniemi: Early childhood education (read 23 Dec 2026)', 'https://www.rovaniemi.fi/Koulutus-ja-varhaiskasvatus/Varhaiskasvatus-ja-esiopetus'],
  ['rovLukio', 'Rovaniemen kaupunki: Lukio ja ammatillinen koulutus (luettu 23.12.2026)', 'City of Rovaniemi: Upper secondary and vocational education (read 23 Dec 2026)', 'https://www.rovaniemi.fi/Koulutus-ja-varhaiskasvatus/Lukio-ja-ammatillinen-koulutus'],
  ...LAPHA,
  ['linkkari', 'Linkkari: Rovaniemen paikallisliikenteen reitit ja uutiset (luettu 23.12.2026)', 'Linkkari: Rovaniemi local bus routes and news (read 23 Dec 2026)', 'https://linkkari.fi/'],
  ['fintrafficRov', 'Fintraffic: junat Rovaniemi–Helsinki 13.1.2027', 'Fintraffic: trains Rovaniemi–Helsinki on 13 Jan 2027', 'https://rata.digitraffic.fi/api/v1/live-trains/station/ROI/HKI?departure_date=2027-01-13'],
  ['finaviaRov', 'Finavia: Rovaniemen lentoasema (luettu 23.12.2026)', 'Finavia: Rovaniemi Airport (read 23 Dec 2026)', 'https://www.finavia.fi/fi/lentoasemat/rovaniemi/pysakointi-kulkuyhteydet'],
  ['ihRov', 'Rovaniemen kaupunki: International House Rovaniemi (luettu 23.12.2026)', 'City of Rovaniemi: International House Rovaniemi (read 23 Dec 2026)', 'https://www.rovaniemi.fi/Palvelut/International-House-Rovaniemi--neuvonta/d5477ee8-5a25-4cc9-9c7a-e4b6a362153c'],
];

const arki: TownArkiMap = {
  fi: {
    id: 'elama',
    kicker: 'Arki Rovaniemellä',
    h2: 'Työ, koulut, terveys ja liikenne.',
    kortit: [
      {
        id: 'tyo', otsikko: 'Työ',
        rivit: [
          { n: 'Työtilanne', t: 'Työttömiä oli 9,2 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.' },
          { n: 'Työpaikat', t: 'Työpaikoista 84,9 prosenttia on palveluissa, ja niitä on lähes yhtä paljon kuin työssä käyviä asukkaita.' },
          { n: 'Neuvonta', t: 'International House neuvoo työluvista ja työnhausta Valtakatu 16:ssa tiistaisin ja keskiviikkoisin klo 12–15, suomeksi ja englanniksi.' },
          { n: 'Asunto', t: 'Kausityöhön tuleva sopii asunnosta työnantajan kanssa ennen muuttoa. Yksiöt ovat talvella vähissä.' },
        ],
        linkki: { href: 'https://laplandwork.com/fi/', label: 'Avoimet työpaikat Lapissa', event: 'laplandwork_arki' },
      },
      {
        id: 'koulut', otsikko: 'Koulut ja päiväkodit',
        rivit: [
          { n: 'Päiväkodit', t: 'Kaupungin listalla on 28 päiväkotia ja kielipesää sekä 21 palvelusetelipäiväkotia. Käpymetsä on auki ympäri vuorokauden.' },
          { n: 'Milloin haet', t: 'Neljä kuukautta ennen tarvetta. Äkillisen työn tai opiskelun takia riittää kaksi viikkoa.' },
          { n: 'Peruskoulut', t: 'Kouluja on 23. Muualta muuttava täyttää koulupaikkahakemuksen kaupungin sivuilla.' },
          { n: 'Lukio ja jatko', t: 'Lyseonpuiston ja Ounasvaaran lukio, IB-lukio englanniksi, REDU, Lapin AMK ja Lapin yliopisto.' },
        ],
        linkki: { href: 'https://www.rovaniemi.fi/Palvelut/Varhaiskasvatus-kunnallisessa-paivakodissa/Hae-varhaiskasvatukseen/048e94ea-f712-4335-8a26-013be5172085', label: 'Hae päiväkotipaikkaa', event: 'rovaniemi_daycare' },
      },
      {
        id: 'terveys', otsikko: 'Palvelut ja terveys',
        rivit: [
          { n: 'Terveysasemat', t: 'Rinteenkulma Koskikadulla, Pulkamontie Saarenkylässä ja Pohjolankatu. Yhteinen numero on 016 860 2020.' },
          { n: 'Päivystys', t: 'Lapin keskussairaala päivystää kaupungissa ympäri vuorokauden, Ounasrinteentie 22. Soita ensin numeroon 116117.' },
          { n: 'Apteekit', t: 'Apteekkeja on kuusi. Keskustan Sampo-apteekki on auki myös sunnuntaisin.' },
          { n: 'Vapaa-aika', t: 'Pääkirjasto on osoitteessa Jorma Eton tie 6 ja uimahalli Vesihiisi osoitteessa Nuortenkatu 11.' },
        ],
        linkki: { href: 'https://lapha.fi/rovaniemen-yhteystiedot', label: 'Terveyspalvelut Rovaniemellä', event: 'lapha_rovaniemi' },
      },
      {
        id: 'liikenne', otsikko: 'Liikenne',
        rivit: [
          { n: 'Bussit', t: 'Paikallisbussi Linkkarilla on kymmenen linjaa. Linjat 9 ja 10 käyvät keskussairaalalla ja linja 6 yliopistolla.' },
          { n: 'Juna', t: 'Suoria junia Helsinkiin lähtee kuusi päivässä, ja kaksi niistä on yöjunia (tammikuu 2027).' },
          { n: 'Lentoasema', t: 'Kentälle on keskustasta 10 kilometriä.' },
          { n: 'Ilman autoa', t: 'Kaupungin mukaan bussi on varteenotettava vaihtoehto. Asukkaat toivovat lisää ilta- ja viikonloppuvuoroja.' },
        ],
        linkki: { href: 'https://linkkari.fi/', label: 'Linkkarin reitit ja aikataulut', event: 'linkkari' },
      },
    ],
    lahteet: lahteet(L, 'fi'),
  },
  en: {
    id: 'daily-life',
    kicker: 'Daily life in Rovaniemi',
    h2: 'Work, schools, health and transport.',
    kortit: [
      {
        id: 'tyo', otsikko: 'Work',
        rivit: [
          { n: 'Jobs market', t: 'Unemployment was 9.2 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.' },
          { n: 'Jobs', t: '84.9 percent of jobs are in services, and there are almost as many jobs as working residents.' },
          { n: 'Advice', t: 'International House advises on permits and job hunting at Valtakatu 16 on Tuesdays and Wednesdays from 12 to 15, in Finnish and English.' },
          { n: 'Housing', t: 'If you come for seasonal work, agree on housing with the employer before you move. Studios run short in winter.' },
        ],
        linkki: { href: 'https://laplandwork.com/', label: 'Open jobs in Lapland', event: 'laplandwork_arki' },
      },
      {
        id: 'koulut', otsikko: 'Schools and daycare',
        rivit: [
          { n: 'Daycare', t: 'The city lists 28 daycare centres and language nests and 21 private centres that take service vouchers. Käpymetsä is open around the clock.' },
          { n: 'When to apply', t: 'Four months before you need the place. For a sudden job or study place, two weeks is enough.' },
          { n: 'Schools', t: 'There are 23 comprehensive schools. Families moving in fill in a school place application on the city’s site.' },
          { n: 'After that', t: 'Two general upper secondary schools, an IB school in English, REDU for vocational studies, Lapland UAS and the University of Lapland.' },
        ],
        linkki: { href: 'https://international.rovaniemi.fi/Arctic-Hometown/Education-and-Learning/Early-Childhood-Education-and-Care-', label: 'Apply for daycare', event: 'rovaniemi_daycare' },
      },
      {
        id: 'terveys', otsikko: 'Services and health',
        rivit: [
          { n: 'Health centres', t: 'Rinteenkulma on Koskikatu, Pulkamontie in Saarenkylä and Pohjolankatu. They share the number 016 860 2020.' },
          { n: 'Emergencies', t: 'Lapland Central Hospital is in the city and open around the clock, Ounasrinteentie 22. Call 116117 first.' },
          { n: 'Pharmacies', t: 'There are six. Sampo-apteekki in the centre is also open on Sundays.' },
          { n: 'Free time', t: 'The main library is at Jorma Eton tie 6 and the Vesihiisi swimming hall at Nuortenkatu 11.' },
        ],
        linkki: { href: 'https://lapha.fi/rovaniemen-yhteystiedot', label: 'Health services in Rovaniemi', event: 'lapha_rovaniemi' },
      },
      {
        id: 'liikenne', otsikko: 'Transport',
        rivit: [
          { n: 'Buses', t: 'The local bus Linkkari runs ten lines. Lines 9 and 10 serve the hospital and line 6 the university.' },
          { n: 'Trains', t: 'Six direct trains a day leave for Helsinki, two of them night trains (January 2027).' },
          { n: 'Airport', t: 'The airport is 10 kilometres from the centre.' },
          { n: 'Without a car', t: 'The city calls the bus a serious alternative. Residents ask for more evening and weekend services.' },
        ],
        linkki: { href: 'https://linkkari.fi/', label: 'Linkkari routes and timetables', event: 'linkkari' },
      },
    ],
    lahteet: lahteet(L, 'en'),
  },
};
export default arki;
