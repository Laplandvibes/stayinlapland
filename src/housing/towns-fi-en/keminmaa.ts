import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä (OpenSEO 23.12.2026, fi/2246): "vuokra-asunnot keminmaa" 1 000/kk, "keminmaa vuokra-asunnot" 320, "asunnot keminmaa" 210. */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['kemVuokra', 'Keminmaan Vuokra-asunnot Oy: Asunnonhaku ja kohteet (luettu 23.12.2026)', 'Keminmaan Vuokra-asunnot Oy: Applying and buildings (read 23 Dec 2026)', 'https://www.keminmaanvuokra-asunnot.fi/asunnonhaku.html'],
  ['kemTp', 'Keminmaan kunnan tilinpäätös 2025', 'Municipality of Keminmaa: Financial statements 2025', 'https://www.keminmaa.fi/wp-content/uploads/2026/06/tilinpaatos-2025.pdf'],
  ['kemEsittely', 'Keminmaan kunta: Elämälle erinomainen, yrityksille ylivertainen (luettu 23.12.2026)', 'Municipality of Keminmaa: Introduction (read 23 Dec 2026)', 'https://www.keminmaa.fi/kunta-ja-hallinto/elamalle-erinomainen-yrityksille-ylivertainen/'],
  ['kemTontit', 'Keminmaan kunta: Tonttien myynti- ja vuokrahinnat 2026', 'Municipality of Keminmaa: Plot prices 2026', 'https://www.keminmaa.fi/wp-content/uploads/2026/01/Tonttien-myynti-ja-vuokrahinnat-vuodelle-2026.pdf'],
];
const ARKI: readonly Lahde[] = [
  ['kemVaka', 'Keminmaan kunta: Varhaiskasvatus ja esiopetus (luettu 23.12.2026)', 'Municipality of Keminmaa: Daycare and preschool (read 23 Dec 2026)', 'https://www.keminmaa.fi/varhaiskasvatus-ja-opetus/varhaiskasvatus-ja-esiopetus/'],
  ['kemKoulu', 'Keminmaan kunta: Perusopetus ja lukio (luettu 23.12.2026)', 'Municipality of Keminmaa: Schools (read 23 Dec 2026)', 'https://www.keminmaa.fi/varhaiskasvatus-ja-opetus/perusopetus/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['kemApteekki', 'Keminmaan apteekki (luettu 23.12.2026)', 'Keminmaa pharmacy (read 23 Dec 2026)', 'https://www.keminmaanapteekki.fi/'],
  ['kemBussi', 'Keminmaan kunta: Joukkoliikenne (luettu 23.12.2026)', 'Municipality of Keminmaa: Public transport (read 23 Dec 2026)', 'https://www.keminmaa.fi/asuminen-ja-ymparisto/kadut-ja-liikenne/joukkoliikenne/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Keminmaa, vuokrat ja hakuohje',
    metaDescription: 'Keminmaan kunnan yhtiöllä on 300 vuokra-asuntoa. Katso, mitä yksiö, kaksio ja kolmio maksavat, miten haet ja millaista arki on Kemin naapurissa.',
    breadcrumb: 'Keminmaa',
    hero: { eyebrow: 'Keminmaa, 7 576 asukasta', title: 'Vuokra-asunnot Keminmaassa.', subtitle: 'Kemi on seitsemän kilometrin ja Tornio 19 kilometrin päässä, ja kunnan omalla yhtiöllä on 300 vuokra-asuntoa.' },
    authorNote: 'Asuntojen määrä, vuokrat ja hakuohje Keminmaan Vuokra-asunnot Oy:ltä, muut luvut Varkesta ja Tilastokeskukselta. Tarkistettu 23.12.2026.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Keminmaassa asuu 7 576 ihmistä (Tilastokeskus 31.12.2025), ja moni käy töissä Kemissä tai Torniossa. Vuokra-asunnon saa täältä helpommin kuin Lapin tunturikunnista, koska kunnan yhtiöllä on yleensä asuntoja vapaana.',
      'Huhtikuussa 2026 valtion tukemissa asunnoissa oli 21 tyhjää asuntoa ja 30 hakijaa (Varke). Yhtiön vuokriin sisältyy vesi, mikä kannattaa muistaa, kun vertaat hintoja naapurikuntiin.',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunnan yhtiö ensin, sitten portaalit.',
        cards: [
          { title: 'Keminmaan Vuokra-asunnot Oy', body: 'Kunnan yhtiöllä on 162 asuntoa kerrostaloissa ja 138 rivitaloissa. Hakemus tehdään verkossa tai paperilla ja on voimassa kolme kuukautta. Vapaat asunnot eivät näy sivuilla, joten jätä hakemus ja kysy tilannetta. Vakuus on yhden kuukauden vuokra.', href: 'https://www.keminmaanvuokra-asunnot.fi/asunnonhaku.html', linkLabel: 'Tee asuntohakemus', event: 'keminmaa_company' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset. Laajenna haku Kemiin ja Tornioon, niin valinnanvaraa on enemmän.', href: PORTAALIT('Keminmaa'), linkLabel: 'Oikotie, Keminmaa', event: 'oikotie' },
          { title: 'Kemin ja Tornion vuokranantajat', body: 'Kemissä kaupungin asunnoista vastaa Itätuuli ja Torniossa Tornion Krunni. Molempiin on matkaa alle puoli tuntia.', href: '/rentals/kemi-tornio', linkLabel: 'Vuokra-asunnot Kemi ja Tornio', event: 'kemi_tornio_page' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Yksiö noin 400 euroa, vesi mukana.',
        table: {
          caption: 'Esimerkkejä yhtiön vuokrista, €/kk', head: ['Asunto', 'Koko', 'Vuokra'],
          rows: [['1h+kk, Suntionpuisto', '39 m²', '398–407'], ['2h+k, Kallijärvenranta', '63 m²', '586–599'], ['3h+k+s, Satokanerva', '77,5 m²', '800']],
          foot: 'Keminmaan Vuokra-asunnot Oy, luettu 23.12.2026. Vesi sisältyy vuokraan. Sivulla ei ole vuokrien päiväystä.',
        },
        paras: [
          'Valtion tukemien asuntojen keskivuokra on Keminmaassa 10,1 euroa neliöltä, Kemissä 11,1 ja Torniossa 9,8 (Varke 2026). Yksityisillä keskivuokra oli 9,69 euroa neliöltä niissä asunnoissa, joiden asukas saa asumistukea (marraskuu 2026).',
          'Kunta myös vuokraa ja myy omakotitontteja. Hinta on 0,72–7,20 euroa neliöltä alueen mukaan, ja vuosivuokra on kuusi prosenttia myyntihinnasta.',
        ],
      },
      kelaMuut('fi', 'Keminmaa kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'sopimus', kicker: 'Ennen muuttoa', h2: 'Neljä asiaa, jotka kannattaa hoitaa ajoissa.',
        bullets: [
          '<strong>Hakemus</strong> vanhenee kolmessa kuukaudessa, joten uusi se, jos asuntoa ei ole löytynyt.',
          '<strong>Vakuus</strong> on yhtiössä yhden kuukauden vuokra. Lain mukaan se saa olla enintään kolmen kuukauden vuokra ja se palautetaan 14 päivässä (Rakli).',
          '<strong>Päiväkotipaikka</strong> haetaan neljä kuukautta ennen tarvetta.',
          '<strong>Auto</strong> helpottaa arkea, koska bussit kulkevat pääosin arkisin ja koulupäivinä.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Keminmaassa'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 8,6 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Työnantajat', 'Yksi suurimmista on Outokummun kaivos. Kunnassa on töissä 255 ihmistä.'],
          ['Kauppa', 'Kaupan alueella on yli sata yritystä ja lähes tuhat työpaikkaa.'],
        ], ['https://kuntarekry.fi/fi/tyonantajat/keminmaan-kunta/', 'Kunnan avoimet työpaikat', 'keminmaa_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkodit', 'Kellomäki, Kirkonmäki, Lassila, Lautiosaari, Pirpala ja Pölhö sekä yksityinen Pilke Virta.'],
          ['Peruskoulut', 'Alakoulut ovat Kirkonmäki, Lassila ja Pölhö. Keskuskoulu on yläkoulu.'],
          ['Lukio', 'Keminmaan lukiossa on noin 130 opiskelijaa. Ammattiin opiskellaan Kemissä ja Torniossa.'],
        ], ['https://www.keminmaa.fi/varhaiskasvatus-ja-opetus/varhaiskasvatus-ja-esiopetus/asiointi/', 'Hae päiväkotipaikkaa', 'keminmaa_daycare']),
        kortti('fi', 'terveys', [
          ['Terveysasema', 'Väylätie 2, arkisin klo 8–16. Ajanvaraus numerosta 040 027 0008.'],
          ['Päivystys', 'Länsi-Pohjan sairaala Kemissä on auki ympäri vuorokauden. Soita ensin numeroon 116117.'],
          ['Kaupat', 'K-Citymarket, Sale ja kaksi K-Marketia. Apteekki on Citymarketin yhteydessä, Jauholantie 1–3.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveysaseman tiedot', 'lapha_keminmaa']),
        kortti('fi', 'liikenne', [
          ['Etäisyydet', 'Kemiin 7, Tornioon 19, Ruotsiin 21 ja Ouluun 120 kilometriä.'],
          ['Juna ja lento', 'Lähin juna-asema on Kemissä. Kemi-Tornion lentoasema on naapurissa, Lentokentäntie 75.'],
          ['Bussit', 'Vuoroja on pääosin arkisin ja koulupäivinä, myös Tervolan suuntaan.'],
        ], ['https://meri-lapinjoukkoliikenne.fi/aikataulut-ja-reitit/', 'Bussien aikataulut', 'merilappi_bus']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Keminmaassa on asukkaita?', a: 'Keminmaassa asui 7 576 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Miten Keminmaan kunnan vuokra-asuntoa haetaan?', a: 'Keminmaan Vuokra-asunnot Oy:n hakemuksella verkossa tai paperilla. Hakemus on voimassa kolme kuukautta, ja vakuus on yhden kuukauden vuokra.' },
      { q: 'Mitä yksiö maksaa Keminmaassa?', a: 'Kunnan yhtiön 39 neliön yksiö maksoi 398–407 euroa kuukaudessa, kun hinta tarkistettiin 23.12.2026. Vesi sisältyy vuokraan.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Hotelli näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Kemi', destination: 'Kemi', sid: 'rentals_keminmaa_kemi' }, { label: 'Tornio', destination: 'Tornio', sid: 'rentals_keminmaa_tornio' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Keminmaa: Rents and How to Apply',
    metaDescription: 'Keminmaa’s municipal company has 300 rental flats next to Kemi. See what a studio, a two-room and a three-room flat cost and how to apply for one.',
    breadcrumb: 'Keminmaa',
    hero: { eyebrow: 'Keminmaa, 7,576 residents', title: 'Rentals in Keminmaa.', subtitle: 'Kemi is seven kilometres and Tornio 19 kilometres away, and the municipal company has 300 rental flats.' },
    authorNote: 'Flat numbers, rents and application rules from Keminmaan Vuokra-asunnot Oy, other figures from Varke and Statistics Finland. Checked 23 December 2026.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Keminmaa has 7,576 residents (Statistics Finland, 31 Dec 2025), and many of them work in Kemi or Tornio. A flat is easier to find here than in the fell municipalities, because the municipal company usually has some free.',
      'In April 2026 there were 21 empty state-subsidised flats and 30 applicants (Varke). The company’s rents include water, which is worth remembering when you compare prices with the neighbours.',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The municipal company first, then the portals.',
        cards: [
          { title: 'Keminmaan Vuokra-asunnot Oy', body: 'The municipal company has 162 flats in apartment blocks and 138 in terraced houses. You apply online or on paper, and the application is valid for three months. Available flats are not shown on the site, so apply and ask. The deposit is one month’s rent.', href: 'https://www.keminmaanvuokra-asunnot.fi/asunnonhaku.html', linkLabel: 'Apply for a flat', event: 'keminmaa_company' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies. Widen the search to Kemi and Tornio for more choice.', href: PORTAALIT('Keminmaa'), linkLabel: 'Oikotie, Keminmaa', event: 'oikotie' },
          { title: 'Landlords in Kemi and Tornio', body: 'Itätuuli handles the city’s flats in Kemi and Tornion Krunni in Tornio. Both are less than half an hour away.', href: '/rentals/kemi-tornio', linkLabel: 'Rentals in Kemi and Tornio', event: 'kemi_tornio_page' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'A studio for about €400, water included.',
        table: {
          caption: 'Examples of the company’s rents, €/month', head: ['Flat', 'Size', 'Rent'],
          rows: [['Studio, Suntionpuisto', '39 m²', '398–407'], ['Two rooms, Kallijärvenranta', '63 m²', '586–599'], ['Three rooms and sauna, Satokanerva', '77.5 m²', '800']],
          foot: 'Keminmaan Vuokra-asunnot Oy, read 23 December 2026. Water is included. The site does not date its rents.',
        },
        paras: [
          'The average rent in state-subsidised flats is €10.1 per m² in Keminmaa, €11.1 in Kemi and €9.8 in Tornio (Varke 2026). With private landlords the average was €9.69 per m² where the tenant gets housing allowance (November 2026).',
          'The municipality also lets and sells plots for detached houses. The price is €0.72–7.20 per m² depending on the area, and the yearly rent is six percent of the sale price.',
        ],
      },
      kelaMuut('en', 'Keminmaa is in the group “other municipalities”.'),
      {
        id: 'contract', kicker: 'Before you move', h2: 'Four things to sort out in good time.',
        bullets: [
          '<strong>The application</strong> expires after three months, so renew it if you have not found a flat.',
          '<strong>The deposit</strong> is one month’s rent. By law it may be at most three months’ rent, and it is returned within 14 days (Rakli).',
          '<strong>Daycare.</strong> Apply for a place four months ahead.',
          '<strong>A car</strong> makes daily life easier, because buses run mainly on weekdays and school days.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Keminmaa'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 8.6 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Employers', 'Outokumpu’s mine is one of the largest. The municipality employs 255 people.'],
          ['Retail', 'The shopping area has over a hundred companies and nearly a thousand jobs.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'Kellomäki, Kirkonmäki, Lassila, Lautiosaari, Pirpala and Pölhö, plus the private Pilke Virta.'],
          ['Schools', 'Kirkonmäki, Lassila and Pölhö are primary schools. Keskuskoulu is the lower secondary school.'],
          ['After that', 'Keminmaa upper secondary school has about 130 students. Vocational studies are in Kemi and Tornio.'],
        ], ['https://www.keminmaa.fi/varhaiskasvatus-ja-opetus/varhaiskasvatus-ja-esiopetus/asiointi/', 'Apply for daycare (in Finnish)', 'keminmaa_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Väylätie 2, weekdays from 8 to 16. Appointments on 040 027 0008.'],
          ['Emergencies', 'Länsi-Pohja hospital in Kemi is open around the clock. Call 116117 first.'],
          ['Shops', 'A K-Citymarket, a Sale and two K-Markets. The pharmacy is next to the Citymarket, Jauholantie 1–3.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_keminmaa']),
        kortti('en', 'liikenne', [
          ['Distances', '7 kilometres to Kemi, 19 to Tornio, 21 to Sweden and 120 to Oulu.'],
          ['Train and plane', 'The nearest railway station is in Kemi. Kemi-Tornio Airport is next door, at Lentokentäntie 75.'],
          ['Buses', 'Services run mainly on weekdays and school days, also towards Tervola.'],
        ], ['https://meri-lapinjoukkoliikenne.fi/aikataulut-ja-reitit/', 'Bus timetables', 'merilappi_bus']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Keminmaa?', a: 'Keminmaa had 7,576 residents at the end of 2025 (Statistics Finland).' },
      { q: 'How do I apply for a municipal flat in Keminmaa?', a: 'With the application of Keminmaan Vuokra-asunnot Oy, online or on paper. It is valid for three months, and the deposit is one month’s rent.' },
      { q: 'What does a studio cost in Keminmaa?', a: 'A 39 m² studio from the municipal company cost €398–407 a month when we checked on 23 December 2026. Water is included.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A hotel while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Kemi', destination: 'Kemi', sid: 'rentals_keminmaa_kemi' }, { label: 'Tornio', destination: 'Tornio', sid: 'rentals_keminmaa_tornio' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
