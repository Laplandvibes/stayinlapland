import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { kelaMuut } from '../sivuapu';

const SOURCES = [
  'tkVaesto', 'kemijarvi', 'kemijarviHaku', 'kemijarviVuostimo', 'kemijarviTalousarvio', 'kemijarviTietoa',
  'kemijarviToihin', 'tkVuokrat', 'tkVuokratPostinumero', 'kela', 'tkAvainluvut', 'osrm', 'redu', 'ahvl', 'rakli',
] as const;

/**
 * Mitattu kysyntä (OpenSEO 23.9.2026, fi/2246): "vuokra-asunnot kemijärvi" 1 600/kk.
 * Kaikki luvut luettu lähteestä 23.9.2026; talousarvion luvut (käyttöaste, korotukset,
 * työnantajat) kaupungin talousarviosta 2026, jonka valtuusto hyväksyi 16.12.2025.
 */
export const TOWN_KEMIJARVI: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Kemijärvi, kaupungin 560 asuntoa',
    metaDescription:
      'Kemijärven kaupungilla on 560 vuokra-asuntoa, ja osa niistä on tyhjillään. Katso hakemus, vuokrankorotukset, Vuostimon rivitalot ja Kelan asumistuki.',
    breadcrumb: 'Kemijärvi',
    hero: {
      eyebrow: 'Kemijärvi, 6 919 asukasta',
      title: 'Vuokra-asunnot Kemijärvellä.',
      subtitle:
        'Suomen pohjoisin kaupunki, jossa kaupungilla on 560 vuokra-asuntoa ja osa niistä on tyhjillään. Mistä asunto haetaan ja mitä kannattaa tietää ennen muuttoa.',
    },
    authorNote:
      'Väkiluku Tilastokeskukselta, asuntomäärä ja hakuohje Kemijärven kaupungin sivuilta, vuokrankorotukset ja käyttöastetavoitteet kaupungin talousarviosta 2026. Tarkistettu 24.12.2026.',
    checked: 'Tarkistettu 24.12.2026',
    intro: [
      'Kemijärvellä asuu 6 919 ihmistä (Tilastokeskus 31.12.2025). Kaupunki kutsuu itseään Suomen pohjoisimmaksi kaupungiksi, ja keskustan palveluihin pääsee kävellen (kemijarvi.fi).',
      'Kaupungin kahdella yhtiöllä, Vuokrataloilla ja Tövelillä, on 560 vuokra-asuntoa. Vapaita on hyvin. Huhtikuussa 2026 valtion tukemissa asunnoissa oli 77 tyhjää asuntoa eikä yhtään jonottajaa (Varke).',
      'Vuokria on korotettu. Vuokratalojen korotus oli 4,5 prosenttia helmikuussa ja Tövelin 5 prosenttia heinäkuussa 2026. Samat korotukset on suunniteltu myös vuosille 2027 ja 2028 (talousarvio 2026).',
    ],
    sections: [
      {
        id: 'kanavat',
        kicker: 'Keneltä asuntoa haetaan',
        h2: 'Kaupungin yhtiöt ensin, sitten portaalit.',
        band: true,
        cards: [
          {
            title: 'Kaupungin vuokratalot',
            body: 'Kaupungin 560 asuntoa ovat keskustassa, Särkikankaalla, Sipovaarassa, Isokylässä, Halosenrannassa ja Vuostimossa. Hakemus tehdään verkossa tai paperilla, jonka saa Sortteerista (Vapaudenkatu 8). Se on voimassa neljä kuukautta, ja sen voi uusia.',
            href: 'https://kemijarvi.fi/asuminen-ja-ymparisto/asuminen/kemijarven-kaupungin-vuokratalot/asunnon-hakeminen/',
            linkLabel: 'Hae kaupungin asuntoa',
            event: 'kemijarvi_city',
          },
          {
            title: 'Vuostimo, 14 kilometriä Pyhälle',
            body: 'Kaupungin rivitalot ovat Vuostimossa, noin 35 kilometriä keskustasta pohjoiseen. Ne ovat kaupungin asunnoista lähimpänä Pyhätunturia ja sen hiihtokeskusta.',
            href: 'https://kemijarvi.fi/asuminen-ja-ymparisto/asuminen/kemijarven-kaupungin-vuokratalot/vuokratalokohteet/vuostimo/',
            linkLabel: 'Katso Vuostimon rivitalot',
            event: 'kemijarvi_vuostimo',
          },
          {
            title: 'Oikotie ja Vuokraovi',
            body: 'Yksityisten vuokranantajien ja välittäjien asunnot löydät portaaleista, kun haet kunnan nimellä Kemijärvi.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/kemij%C3%A4rvi',
            linkLabel: 'Oikotie, Kemijärvi',
            event: 'oikotie',
          },
        ],
      },
      {
        id: 'hinnat',
        kicker: 'Mitä vuokra maksaa',
        h2: '50 neliön kaksio noin 485 euroa kuukaudessa.',
        table: {
          caption: 'Keskivuokra €/m²/kk vuonna 2026',
          head: ['', 'Keskivuokra'],
          rows: [
            ['Kemijärvi, valtion tukemat asunnot', '9,7'],
            ['Kemijärvi, yksityiset vuokranantajat', '8,46'],
            ['Lappi, tavalliset vuokra-asunnot', '13,14'],
            ['Koko maa, tavalliset vuokra-asunnot', '15,99'],
          ],
          foot: 'Kunnan luvut Varkesta. Yksityisten luku on marraskuulta 2026 ja koskee asuntoja, joiden asukas saa asumistukea. Lapin ja koko maan luvut ovat Tilastokeskukselta, heinä-, elo- ja syyskuu 2026.',
        },
        paras: [
          '<strong>Näin laskettiin.</strong> Valtion tukemissa asunnoissa neliö maksaa Kemijärvellä keskimäärin 9,7 euroa, joten 50 neliön kaksio on noin 485 euroa kuukaudessa.',
          'Kaupungin yhtiöt eivät julkaise vuokriaan verkossa. Kysy vuokra asuntosihteeriltä ennen kuin hyväksyt tarjouksen.',
        ],
      },
      kelaMuut('fi', 'Kemijärvi kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'tyo',
        kicker: 'Työ ja yhteydet',
        h2: 'Työpaikasta kannattaa sopia ennen muuttoa.',
        bullets: [
          'Kaupungin mukaan merkittäviä työnantajia ovat kaupungin itsensä lisäksi Keitele Group, Festivo Porkka Group ja Kelan yhteyskeskus sekä kauppa-, palvelu- ja matkailuyritykset (talousarvio 2026).',
          'Työttömiä oli 15,6 prosenttia työvoimasta vuonna 2024, kun koko maassa osuus oli 11,7 prosenttia (Tilastokeskus).',
          'Suomutunturille on keskustasta 46 km ja Pyhätunturille 50 km (OpenStreetMap). Suomu on Kemijärven omaa aluetta, Pyhä naapurikunnan Pelkosenniemen.',
          'Rovaniemen lentoasemalle on 80 km (OpenStreetMap), ja kaupungin mukaan suora junayhteys vie Helsinkiin asti (kemijarvi.fi).',
        ],
      },
      {
        id: 'sopimus',
        kicker: 'Sopimus',
        h2: 'Kaksi lakipykälää, jotka kannattaa tietää.',
        bullets: [
          'Vakuus on enintään kolmen kuukauden vuokra (laki asuinhuoneiston vuokrauksesta 8 §).',
          'Vakuus palautetaan 14 päivässä vuokrasuhteen päättymisestä. Jos vuokranantaja pidättää sen, siitä pitää kertoa kirjallisesti samassa ajassa (laki 1.10.2026 alkaen, Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Miten Kemijärven kaupungin vuokra-asuntoa haetaan?',
        a: 'Hakemuksella kaupungin sivulla tai paperilla, jonka saa Sortteerista (Vapaudenkatu 8). Hakemus on voimassa neljä kuukautta, ja sen voi uusia. Luottotiedot tarkistetaan, ja hakemus käsitellään vasta, kun liitteet on toimitettu. Asukkaat valitaan yleensä joka toinen keskiviikko (kemijarvi.fi).',
      },
      {
        q: 'Onko Kemijärvellä vapaita vuokra-asuntoja?',
        a: 'On. Huhtikuussa 2026 valtion tukemissa asunnoissa oli 77 tyhjää asuntoa eikä yhtään jonottajaa (Varke). Kysy vapaita asuntoja kaupungin asuntosihteeriltä.',
      },
      {
        q: 'Mitä vuokra-asunto maksaa Kemijärvellä?',
        a: 'Valtion tukemissa asunnoissa neliö maksaa keskimäärin 9,7 euroa, joten 50 neliön kaksio on noin 485 euroa kuukaudessa (Varke 2026). Yksityisillä keskivuokra oli 8,46 euroa neliöltä niissä asunnoissa, joiden asukas saa asumistukea (marraskuu 2026).',
      },
      {
        q: 'Onko Kemijärvellä opiskelija-asuntoja?',
        a: 'Lapin koulutuskeskus REDUlla on opiskelija-asuntola Kemijärvellä. Oppivelvolliselle opiskelijalle asuminen on maksutonta, ja muille opiskelijoille vapaita paikkoja vuokrataan hinnaston mukaan (redu.fi).',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'Ensimmäiset yöt',
      h2: 'Näytöt paikan päällä.',
      lead: 'Kumppanimme haku näyttää Kemijärven ja Pyhän vapaat huoneet ja huoneistot päivän hinnoin.',
      chips: [
        { label: 'Kemijärvi', destination: 'Kemijärvi', sid: 'rentals_kemijarvi_first_weeks' },
        { label: 'Pyhä', destination: 'Pyhä', sid: 'rentals_pyha_first_weeks' },
      ],
    },
    sources: pickSources('fi', SOURCES),
  },
  en: {
    metaTitle: 'Rentals in Kemijärvi: the City’s 560 Flats and How to Apply',
    metaDescription:
      'The City of Kemijärvi has 560 rental flats, and some stand empty. See the online application, rent increases, row houses near Pyhä and Kela’s allowance.',
    breadcrumb: 'Kemijärvi',
    hero: {
      eyebrow: 'Kemijärvi, 6,919 residents',
      title: 'Rentals in Kemijärvi.',
      subtitle:
        'Finland’s northernmost town, where the city owns 560 rental flats and some of them stand empty. Where to apply and what to know before you move.',
    },
    authorNote:
      'Population from Statistics Finland, flat numbers and how to apply from the City of Kemijärvi’s pages, rent increases and occupancy targets from the city’s 2026 budget. Checked 24 December 2026.',
    checked: 'Checked 24 December 2026',
    intro: [
      'Kemijärvi had 6,919 residents at the end of 2025, 35 fewer than a year earlier (Statistics Finland). The city calls itself Finland’s northernmost town and says the services in the centre are within walking distance (kemijarvi.fi).',
      'The city’s two property companies, Kemijärven Vuokratalot and Kemijärven Töveli, own 560 rental flats (kemijarvi.fi). The city budget treats having 80–85 percent of those flats let as a realistic target, so empty flats do exist.',
      'Rents are rising. Kemijärven Vuokratalot raised its rents by 4.5 percent on 1 February 2026 and Töveli by 5 percent on 1 July 2026. The same increases are written into the plan for 2027 and 2028 (budget 2026).',
    ],
    sections: [
      {
        id: 'channels',
        kicker: 'Who to apply to',
        h2: 'The city companies first, then the portals.',
        band: true,
        cards: [
          {
            title: 'The city’s rental housing',
            body: 'The city’s 560 flats are in the centre, Särkikangas, Sipovaara, Isokylä, Halosenranta and Vuostimo. Apply online or on a paper form from Sortteeri (Vapaudenkatu 8). An application is valid for four months and can be renewed.',
            href: 'https://kemijarvi.fi/asuminen-ja-ymparisto/asuminen/kemijarven-kaupungin-vuokratalot/asunnon-hakeminen/',
            linkLabel: 'kemijarvi.fi: Applying for a flat',
            event: 'kemijarvi_city',
          },
          {
            title: 'Vuostimo, 14 km from Pyhä',
            body: 'City-owned row houses from 1987 in Vuostimo, about 35 kilometres north of the centre. The Pyhätunturi ski resort is 14 kilometres away, which makes these the city’s rental flats closest to Pyhä.',
            href: 'https://kemijarvi.fi/asuminen-ja-ymparisto/asuminen/kemijarven-kaupungin-vuokratalot/vuokratalokohteet/vuostimo/',
            linkLabel: 'kemijarvi.fi: Vuostimo',
            event: 'kemijarvi_vuostimo',
          },
          {
            title: 'Oikotie and Vuokraovi',
            body: 'Private and agency listings under the municipality Kemijärvi. The city’s housing pages list no private landlords, so their flats are found on the portals.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/kemij%C3%A4rvi',
            linkLabel: 'Rentals in Kemijärvi on Oikotie',
            event: 'oikotie',
          },
        ],
      },
      {
        id: 'prices',
        kicker: 'What rent costs',
        h2: 'The city companies do not publish their rents.',
        table: {
          caption: 'Average rent €/m²/month, free-market rental flats, 2026Q3',
          head: ['', 'Lapland (region)', 'Whole country'],
          rows: [
            ['Studios', '17.25', '20.49'],
            ['Two-room flats', '12.87', '15.07'],
            ['Three rooms or more', '11.08', '13.98'],
            ['All flats', '13.14', '15.99'],
          ],
          foot: 'Statistics Finland, rents 2026Q3, table 15fa. No separate figure is published for Kemijärvi, and the regional figure includes the dearer Rovaniemi.',
        },
        paras: [
          '<strong>Kemijärvi’s own figure dates from 2022.</strong> In the town-centre postal area 98100, free-market studios averaged €12.15 per m² and two-room flats €9.10 per m² in January–March 2022. Every quarter since has been left out, because Statistics Finland does not publish a postal area’s figure when there are too few observations (table 13eb).',
          'The city companies’ rents are not online. Ask the housing secretary for the rent before you accept an offer, and remember that rents went up in 2026, by 4.5 percent at Vuokratalot and by 5 percent at Töveli.',
        ],
      },
      {
        id: 'housing-allowance',
        kicker: 'Kela housing allowance',
        h2: 'Kemijärvi falls under Kela’s “other municipalities”.',
        table: {
          caption: 'Maximum housing costs 2026, €/month, Kela group “other municipalities”',
          head: ['Household size', 'Maximum housing costs'],
          rows: [
            ['1 person', '394'],
            ['2 persons', '574'],
            ['3 persons', '734'],
            ['4 persons', '875'],
            ['Each additional person', '+129'],
          ],
          foot: 'Kela, general housing allowance 2026. The allowance is at most 70% of accepted housing costs; an allowance below €15 is not paid.',
        },
      },
      {
        id: 'work',
        kicker: 'Work and connections',
        h2: 'Agree on the job before you move.',
        bullets: [
          'According to the city, its major employers besides the city itself are Keitele Group, Festivo Porkka Group and Kela’s contact centre, along with retail, service and tourism businesses (budget 2026).',
          'The unemployed made up 15.6 percent of the labour force in 2024, against 11.7 percent in Finland as a whole (Statistics Finland).',
          'Suomutunturi is 46 km from the centre and Pyhätunturi 50 km (OpenStreetMap). Suomu lies within Kemijärvi; Pyhä belongs to the neighbouring municipality of Pelkosenniemi.',
          'Rovaniemi airport is 80 km away (OpenStreetMap), and the city says a direct rail connection runs all the way to Helsinki (kemijarvi.fi).',
        ],
      },
      {
        id: 'contract',
        kicker: 'The contract',
        h2: 'Two sections of the law worth knowing.',
        bullets: [
          'The deposit is at most three months’ rent (Act on Residential Leases, section 8).',
          'From 1 October 2026 the deposit must be returned, or its retention explained in writing, within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I apply for a city-owned flat in Kemijärvi?',
        a: 'With the online application on the city’s site, or on a paper form from Sortteeri (Vapaudenkatu 8). The application is valid for four months and can be renewed for another four. Credit records are checked, and the application is not processed until its attachments have arrived. Tenant selection meetings are usually held every other Wednesday (kemijarvi.fi).',
      },
      {
        q: 'Are there vacant rental flats in Kemijärvi?',
        a: 'Most likely. The city budget treats having 80–85 percent of the companies’ flats let as a realistic target (budget 2026). Ask the housing secretary which flats are free.',
      },
      {
        q: 'What does a rental flat cost in Kemijärvi?',
        a: 'No current average is published. The latest figures for the town-centre postal area are from early 2022, when studios cost €12.15 per m² and two-room flats €9.10 per m². The Lapland average was €13.14 per m² in July–September 2026, and it includes the dearer Rovaniemi (Statistics Finland).',
      },
      {
        q: 'Is there student housing in Kemijärvi?',
        a: 'The Lapland Education Centre REDU has a student dormitory in Kemijärvi. Housing is free for students still in compulsory education, and spare places are let to other students at the listed price (redu.fi).',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'The first nights',
      h2: 'Viewings in person.',
      lead: 'The partner search shows available rooms and apartments in Kemijärvi and at Pyhä at today’s prices.',
      chips: [
        { label: 'Kemijärvi', destination: 'Kemijärvi', sid: 'rentals_kemijarvi_first_weeks' },
        { label: 'Pyhä', destination: 'Pyhä', sid: 'rentals_pyha_first_weeks' },
      ],
    },
    sources: pickSources('en', SOURCES),
  },
};
