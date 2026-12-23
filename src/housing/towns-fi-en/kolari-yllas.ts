import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA_KIIREETON, LAPHA, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä (OpenSEO 23.12.2026, fi/2246): "vuokra-asunnot kolari", "asunnot kolari", "vuokra-asunto äkäslompolo". Muuttajan sivu, ei loma-asuntoja. */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['kolariAsuminen', 'Kolarin kunta: Asuminen (päivitetty 26.11.2026)', 'Municipality of Kolari: Housing (updated 26 Nov 2026)', 'https://kolari.fi/fi/asuminen-ja-ymparisto/asuminen'],
  ['kolariVuokra', 'Kolarin Vuokra-asunnot Oy: Asuntohakemus (päivitetty 20.10.2026)', 'Kolarin Vuokra-asunnot Oy: Housing application (updated 20 Oct 2026)', 'https://kolarinvuokraasunnot.fi/asuntohakemus/'],
  ['kolariOhjelma', 'Kolarin kunnan asunto-ohjelma 2025–2030 (hyväksytty 13.2.2025)', 'Kolari housing programme 2025–2030 (approved 13 Feb 2025)', 'https://kolari.fi/media/asuminen-ja-ymparisto/asuminen/kolarin-kunnan-asuntohjelma-2025-2030.pdf'],
  ['kolariMatkailu', 'Kolarin kunta: Matkailutulo vahvassa kasvussa (4.6.2026)', 'Municipality of Kolari: Tourism income (4 Jun 2026)', 'https://kolari.fi/fi/ilmoitustaulu/uutiset/kolarin-matkailutulo-vahvassa-kasvussa'],
  ['yleKolariJouni', 'Yle 16.6.2026: Jounin kauppa, kausityöntekijät ja uudet rivitalot', 'Yle, 16 Jun 2026: Jounin kauppa, seasonal workers and new terraced houses', 'https://yle.fi/a/74-20231905'],
  ['yleKolariModuuli', 'Yle 21.10.2025: Moduulitalot Äkäslompolossa', 'Yle, 21 Oct 2025: Modular housing in Äkäslompolo', 'https://yle.fi/a/74-20189012'],
];
const ARKI: readonly Lahde[] = [
  ['kolariKoulut', 'Kolarin kunta: Varhaiskasvatus ja koulutus (päivitetty 2.10.2026)', 'Municipality of Kolari: Daycare and education (updated 2 Oct 2026)', 'https://kolari.fi/fi/varhaiskasvatus-ja-koulutus'],
  ...LAPHA, LAPHA_KIIREETON,
  ['kolariApteekki', 'Kolarin apteekki ja Ylläksen sivuapteekki (luettu 23.12.2026)', 'Kolari pharmacy and Ylläs branch (read 23 Dec 2026)', 'https://www.kolarinapteekki.fi/'],
  ['kolariKirjasto', 'Kolarin kunta: Kirjasto (päivitetty 18.12.2026)', 'Municipality of Kolari: Library (updated 18 Dec 2026)', 'https://kolari.fi/fi/kirjasto-ja-kulttuuri/kirjasto'],
  ['vrTalvi', 'VR: Aikataulut 13.12.2026–25.4.2027, sivut 11 ja 12', 'VR: Timetables 13 Dec 2026–25 Apr 2027, pages 11 and 12', 'https://assets.ctfassets.net/gshi3wijcp49/47eLnpyyMYNFNliIJ3zfGf/97b671e126b2571e0560146fb7cf7813/VR_Aikataulutaulukot_13-12-2026_25-04-2027_v261021.pdf'],
  ['yllasSaapuminen', 'Visit Ylläs: Saapuminen ja liikkuminen alueella (luettu 23.12.2026)', 'Visit Ylläs: Getting here and around (read 23 Dec 2026)', 'https://yllas.fi/info/saapuminen/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Kolari, Äkäslompolo ja Ylläs',
    metaDescription: 'Mistä vuokra-asunto löytyy Kolarista, Äkäslompolosta tai Ylläsjärveltä. Kunnan noin 200 asuntoa, vuokrataso, hakuohje, koulut, terveys ja yöjuna.',
    breadcrumb: 'Kolari ja Ylläs',
    hero: {
      eyebrow: 'Kolari, 4 001 asukasta',
      title: 'Vuokra-asunnot Kolarissa ja Ylläksen kylissä.',
      subtitle: 'Kunnalla on noin 200 vuokra-asuntoa, ja ne ovat käytännössä aina varattuja. Näin haet, ja näistä paikoista asuntoa kannattaa etsiä muuten.',
    },
    authorNote: 'Asuntojen määrät ja hakuohjeet Kolarin kunnalta ja Kolarin Vuokra-asunnot Oy:ltä, vuokrat Varkesta ja Tilastokeskukselta. Tarkistettu 23.12.2026.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Kolarissa asuu 4 001 ihmistä (Tilastokeskus 31.12.2025), ja asunnoista on pula varsinkin Ylläksen kylissä. Kunnan asunto-ohjelman mukaan pulaa on kaikenlaisista ja kaikentyyppisistä asunnoista.',
      'Yli puolet kunnan yritysten liikevaihdosta tulee matkailusta. Suurin sesonki kestää joulukuun alusta vappuun, ja silloin samoista asunnoista kilpailevat kausityöntekijät, lomalaiset ja vakituiset asukkaat.',
      'Asunto löytyy helpoimmin, kun jätät kunnan hakemuksen keväällä ja sovit työnantajan kanssa asumisesta ennen muuttoa.',
    ],
    sections: [
      {
        id: 'kanavat',
        kicker: 'Keneltä asuntoa haetaan',
        h2: 'Kunnan yhtiö, kaksi yhdistystä ja työnantaja.',
        cards: [
          {
            title: 'Kolarin Vuokra-asunnot Oy',
            body: 'Kunnan oma yhtiö vuokraa asuntoja kirkonkylällä, Äkäslompolossa ja Ylläsjärvellä. Hakemus tehdään verkossa ja on voimassa kolme kuukautta. Luottotiedot tarkistetaan, mutta maksuhäiriö ei aina estä asunnon saamista. Vakuus on yhden kuukauden vuokra.',
            href: 'https://kolarinvuokraasunnot.fi/asuntohakemus/', linkLabel: 'Tee asuntohakemus', event: 'kolari_company',
          },
          {
            title: 'Kolarin Vanhustenyhdistys',
            body: 'Pappilantie 2:ssa kirkonkylällä on 43 asuntoa, kooltaan 28–35 m². Niitä voi hakea kuka tahansa asuntoa tarvitseva. Kaksi kalustettua asuntoa vuokrataan lyhyeksi ajaksi, vähintään viikoksi.',
            href: 'https://kolari.fi/fi/asuminen-ja-ymparisto/asuminen', linkLabel: 'Kunnan asumissivu', event: 'kolari_housing',
          },
          {
            title: 'Kolarin Palvelutaloyhdistys',
            body: 'Ruuttikatu 3:ssa kirkonkylällä on 22 vuokra-asuntoa. Vapaista voi kysyä suoraan yhdistykseltä, jonka yhteystiedot ovat kunnan asumissivulla.',
          },
          {
            title: 'Työnantajan asunto',
            body: 'Äkäslompolon moduulitaloissa on lähes 150 huonetta kausityöntekijöille, ja yritykset vuokraavat ne kokonaisina taloina. Kysy asunnosta jo työhaastattelussa.',
            href: '/seasonal-worker-housing', linkLabel: 'Kausityöntekijän asuminen', event: 'seasonal_page',
          },
          {
            title: 'Oikotie ja Vuokraovi',
            body: 'Yksityisten ja välittäjien ilmoitukset. Hae kunnalla Kolari, niin näet myös Äkäslompolon ja Ylläsjärven asunnot.',
            href: PORTAALIT('Kolari'), linkLabel: 'Oikotie, Kolari', event: 'oikotie',
          },
        ],
      },
      {
        id: 'hinnat',
        kicker: 'Mitä vuokra maksaa',
        h2: 'Kunnan asunnossa noin 10,50 euroa neliöltä.',
        table: {
          caption: 'Keskivuokra €/m²/kk, Kolari ja vertailu',
          head: ['', 'Kolari', 'Vertailu'],
          rows: [
            ['Valtion tukemat asunnot 2026', '10,5', '11,2 Lappi'],
            ['Yksityiset, asukas saa asumistukea', '9,08', '14,04 koko maa'],
            ['Vapaat markkinat, kaikki asunnot', 'ei tilastoa', '13,14 Lappi'],
          ],
          foot: 'Varke, asuntomarkkinakatsaus 1/2026 ja keskivuokrat marraskuussa 2026. Vapaiden markkinoiden luku on Tilastokeskuksen vuokratilastosta 2026Q3.',
        },
        paras: [
          '<strong>Esimerkki.</strong> 50 neliön kaksio maksaa kunnan asunnossa keskimäärin noin 525 euroa kuukaudessa (10,5 × 50). Sähkösopimus tehdään itse, ja sen pitää olla voimassa ennen kuin saat avaimet.',
          'Ylläksen kylien talvivuokria ei tilastoida missään. Loma-asunnoista pyydetään talvella usein viikkohintaa, joten kysy hinta koko vuokra-ajalta ennen kuin vertaat.',
        ],
      },
      {
        id: 'kylat',
        kicker: 'Missä kylässä asua',
        h2: 'Kirkonkylä, Äkäslompolo vai Ylläsjärvi.',
        cards: [
          { title: 'Kolarin kirkonkylä', body: 'Kunnan yhtiön asunnoista 113 on täällä. Samassa kylässä ovat yläkoulu, lukio, terveyskeskus, apteekki, kirjasto ja juna-asema.' },
          { title: 'Äkäslompolo', body: 'Kunnan yhtiöllä on 24 asuntoa. Kylässä ovat alakoulu, päiväkoti, K-Market ja sivuapteekki. Kolariin on 40 ja Kittilään 50 kilometriä.' },
          { title: 'Ylläsjärvi', body: 'Kunnan yhtiöllä on 20 asuntoa. Kylässä ovat alakoulu, päiväkoti ja joka päivä auki oleva K-Market. Äkäslompoloon on 15 kilometriä.' },
        ],
      },
      kelaMuut('fi', 'Kolari kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'milloin',
        kicker: 'Milloin hakea',
        h2: 'Keväällä asuntoja vapautuu eniten.',
        bullets: [
          '<strong>Loppukevät ja alkukesä</strong> on paras aika hakea, koska silloin vapaita asuntoja on yleensä eniten (kunnan asunto-ohjelma).',
          '<strong>Talvella</strong> kysyntään ei pystytä kunnan mukaan täysin vastaamaan varsinkaan tunturialueella.',
          '<strong>Hakemus vanhenee</strong> kolmessa kuukaudessa. Uusi se itse puhelimella tai sähköpostilla.',
          '<strong>Vakuus</strong> saa lain mukaan olla enintään kolmen kuukauden vuokra, ja se palautetaan viimeistään 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Kolarissa ja Ylläksellä'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 7,7 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Matkailu', 'Matkailu tuo 53,9 prosenttia yritysten liikevaihdosta ja lähes puolet henkilötyövuosista (2025).'],
          ['Sesongit', 'Suurin sesonki kestää joulukuun alusta vappuun, toinen juhannuksesta syyskuun loppuun (Yle 16.6.2026).'],
          ['Kunta', 'Kunnassa on töissä 206 ihmistä. Avoimet paikat ovat Kuntarekryssä.'],
        ], ['https://www.kuntarekry.fi/fi/tyonantajat/kolarin-kunta/', 'Kunnan avoimet työpaikat', 'kolari_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkodit', 'Kirkonkylällä, Äkäslompolossa ja Ylläsjärvellä. Vuorohoitoa on tarjolla.'],
          ['Milloin haet', 'Neljä kuukautta ennen aloitusta. Äkillisessä työssä tai muutossa käsittely voi kestää kaksi viikkoa.'],
          ['Peruskoulut', 'Kolarin koulussa on 263 oppilasta ja kaikki luokat. Alakoulut ovat Äkäslompolossa, Ylläsjärvellä ja Sieppijärvellä.'],
          ['Lukio', 'Kolarin lukio on kirkonkylällä samassa talossa peruskoulun kanssa.'],
        ], ['https://kolari.fi/fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus', 'Hae päiväkotipaikkaa', 'kolari_daycare']),
        kortti('fi', 'terveys', [
          ['Terveyskeskus', 'Kirkonkylällä osoitteessa Sairaalantie 4 B, hoitajan puhelin 040 708 9179. Samassa talossa ovat hammashoitola, neuvola, laboratorio ja röntgen.'],
          ['Päivystys', 'Kun terveyskeskus on kiinni, soita numeroon 116117. Sairaalat ovat Rovaniemellä ja Kemissä.'],
          ['Apteekit', 'Kirkonkylällä ja Äkäslompolossa. Äkäslompolon sivuapteekki on auki myös sunnuntaisin.'],
          ['Kaupat', 'Kirkonkylällä S-market ja K-Market, Äkäslompolossa ja Ylläsjärvellä K-Market. Kirjastoon pääsee omatoimisesti joka päivä klo 6–21.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveyskeskuksen tiedot', 'lapha_kolari']),
        kortti('fi', 'liikenne', [
          ['Yöjuna', 'Kolarissa on Suomen pohjoisin juna-asema. Talvella yöjuna lähtee Helsingistä klo 20.24 ja on perillä klo 10.55, muuten yleensä neljä kertaa viikossa.'],
          ['Lentoasema', 'Lähin on Kittilässä, noin 35 kilometriä Ylläkseltä.'],
          ['Bussit', 'Junabussi vie asemalta Ylläkselle, 35 kilometriä. Muonioon ja Hettaan pääsee Kolarista joka päivä.'],
          ['Kylien välillä', 'Ski Bus ajaa Ylläksen kylien ja rinteiden väliä marraskuusta toukokuun alkuun, kertalippu 8,50 €.'],
        ], ['https://yllas.fi/info/saapuminen/', 'Ylläksen liikenneyhteydet', 'yllas_transport']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Kolarissa on asukkaita?', a: 'Kolarissa asui 4 001 ihmistä vuoden 2025 lopussa, ja määrä kasvoi vuodessa 14 hengellä (Tilastokeskus).' },
      { q: 'Mistä Kolarin kunnan vuokra-asuntoa haetaan?', a: 'Kolarin Vuokra-asunnot Oy:n sähköisellä hakemuksella. Hakemus on voimassa kolme kuukautta, ja sen uusiminen on hakijan vastuulla. Asiakaspalvelu vastaa numerossa 040 489 5009.' },
      { q: 'Mistä löytyy asunto Ylläkseltä koko talveksi?', a: 'Kysy ensin työnantajalta. Kunnan yhtiöllä on Äkäslompolossa 24 ja Ylläsjärvellä 20 asuntoa, eikä kysyntään kunnan mukaan pystytä talvella täysin vastaamaan. Varmimmin asunnon saa, kun hakee jo loppukeväällä tai alkukesällä.' },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'Ensimmäiset yöt',
      h2: 'Hotelli tai huoneisto näyttöjen ajaksi.',
      lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanihaku näyttää vapaat huoneet päivän hinnoin.',
      chips: [
        { label: 'Äkäslompolo', destination: 'Äkäslompolo', sid: 'rentals_akaslompolo_first_weeks' },
        { label: 'Kolari', destination: 'Kolari', sid: 'rentals_kolari_first_weeks' },
      ],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Kolari, Äkäslompolo and Ylläs',
    metaDescription: 'Where to find a rental flat in Kolari, Äkäslompolo or Ylläsjärvi. About 200 municipal flats, rent levels, how to apply, schools, health and the night train.',
    breadcrumb: 'Kolari and Ylläs',
    hero: {
      eyebrow: 'Kolari, 4,001 residents',
      title: 'Rentals in Kolari and the Ylläs villages.',
      subtitle: 'The municipality has about 200 rental flats, and they are practically always taken. Here is how to apply and where else to look.',
    },
    authorNote: 'Flat numbers and application rules from the Municipality of Kolari and Kolarin Vuokra-asunnot Oy, rents from Varke and Statistics Finland. Checked 23 December 2026.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Kolari has 4,001 residents (Statistics Finland, 31 Dec 2025), and flats are short, above all in the villages around Ylläs. The municipal housing programme says there is a shortage of every kind and type of home.',
      'More than half of local business turnover comes from tourism. The main season runs from early December to May Day, and seasonal workers, holidaymakers and permanent residents then compete for the same flats.',
      'You have the best chance when you apply to the municipality in spring and agree on housing with your employer before you move.',
    ],
    sections: [
      {
        id: 'channels',
        kicker: 'Who to apply to',
        h2: 'The municipal company, two associations and employers.',
        cards: [
          {
            title: 'Kolarin Vuokra-asunnot Oy',
            body: 'The municipality’s own company lets flats in Kolari village, Äkäslompolo and Ylläsjärvi. You apply online, and the application is valid for three months. Credit records are checked, but a payment default does not always rule you out. The deposit is one month’s rent.',
            href: 'https://kolarinvuokraasunnot.fi/asuntohakemus/', linkLabel: 'Apply for a flat', event: 'kolari_company',
          },
          {
            title: 'Kolarin Vanhustenyhdistys',
            body: 'The association has 43 flats of 28–35 m² at Pappilantie 2 in Kolari village. Anyone who needs a home can apply. Two furnished flats are let for short stays of at least a week.',
            href: 'https://kolari.fi/fi/asuminen-ja-ymparisto/asuminen', linkLabel: 'Municipal housing page', event: 'kolari_housing',
          },
          {
            title: 'Kolarin Palvelutaloyhdistys',
            body: 'The association has 22 rental flats at Ruuttikatu 3 in Kolari village. Ask it directly about free flats. The contact details are on the municipal housing page.',
          },
          {
            title: 'Staff housing',
            body: 'The modular houses in Äkäslompolo have nearly 150 rooms for seasonal workers, and companies rent whole buildings. Ask about housing already in the job interview.',
            href: '/seasonal-worker-housing', linkLabel: 'Housing for seasonal workers', event: 'seasonal_page',
          },
          {
            title: 'Oikotie and Vuokraovi',
            body: 'Listings by private landlords and agencies. Search by the municipality Kolari to see Äkäslompolo and Ylläsjärvi as well.',
            href: PORTAALIT('Kolari'), linkLabel: 'Oikotie, Kolari', event: 'oikotie',
          },
        ],
      },
      {
        id: 'prices',
        kicker: 'What rent costs',
        h2: 'About €10.50 per m² in a municipal flat.',
        table: {
          caption: 'Average rent €/m²/month, Kolari and comparison',
          head: ['', 'Kolari', 'Comparison'],
          rows: [
            ['State-subsidised flats 2026', '10.5', '11.2 Lapland'],
            ['Private, tenant gets housing allowance', '9.08', '14.04 Finland'],
            ['Free market, all flats', 'no figure', '13.14 Lapland'],
          ],
          foot: 'Varke, housing market review 1/2026 and average rents in November 2026. The free-market figure is from Statistics Finland, 2026Q3.',
        },
        paras: [
          '<strong>Example.</strong> A 50 m² two-room flat costs on average about €525 a month in a municipal flat (10.5 × 50). You sign the electricity contract yourself, and it must be in force before you get the keys.',
          'Nobody keeps statistics on winter rents in the Ylläs villages. Holiday flats are often priced by the week in winter, so ask for the price of the whole period before you compare.',
        ],
      },
      {
        id: 'villages',
        kicker: 'Which village',
        h2: 'Kolari village, Äkäslompolo or Ylläsjärvi.',
        cards: [
          { title: 'Kolari village', body: 'The municipal company has 113 of its flats here. The village also has the lower secondary school, the upper secondary school, the health centre, a pharmacy, the library and the railway station.' },
          { title: 'Äkäslompolo', body: 'The municipal company has 24 flats. The village has a primary school, daycare, a K-Market and a branch pharmacy. Kolari is 40 kilometres away and Kittilä 50.' },
          { title: 'Ylläsjärvi', body: 'The municipal company has 20 flats. The village has a primary school, daycare and a K-Market that is open every day. Äkäslompolo is 15 kilometres away.' },
        ],
      },
      kelaMuut('en', 'Kolari is in the group “other municipalities”.'),
      {
        id: 'when',
        kicker: 'When to apply',
        h2: 'Most flats come free in spring.',
        bullets: [
          '<strong>Late spring and early summer</strong> are the best time to apply, because that is when most flats are usually free (municipal housing programme).',
          '<strong>In winter</strong> demand cannot be fully met, the municipality says, least of all near the fells.',
          '<strong>The application expires</strong> after three months. Renew it yourself by phone or e-mail.',
          '<strong>The deposit</strong> may by law be at most three months’ rent, and it must be returned within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Kolari and Ylläs'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 7.7 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Tourism', 'Tourism brings in 53.9 percent of business turnover and almost half of all person-years worked (2025).'],
          ['Seasons', 'The main season runs from early December to May Day, the second from midsummer to the end of September (Yle, 16 Jun 2026).'],
          ['Municipality', 'The municipality employs 206 people. Its vacancies are on Kuntarekry.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'In Kolari village, Äkäslompolo and Ylläsjärvi. Shift care is available.'],
          ['When to apply', 'Four months before you start. For a sudden job or move, processing can take two weeks.'],
          ['Schools', 'Kolari school has 263 pupils and all grades. Äkäslompolo, Ylläsjärvi and Sieppijärvi have primary schools.'],
          ['Upper secondary', 'Kolari upper secondary school shares a building with the comprehensive school.'],
        ], ['https://kolari.fi/fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus', 'Apply for daycare (in Finnish)', 'kolari_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'In Kolari village at Sairaalantie 4 B, nurse’s phone 040 708 9179. The building also has a dentist, a maternity clinic, a laboratory and X-ray.'],
          ['Emergencies', 'When the health centre is closed, call 116117. The hospitals are in Rovaniemi and Kemi.'],
          ['Pharmacies', 'In Kolari village and Äkäslompolo. The Äkäslompolo branch is also open on Sundays.'],
          ['Shops', 'An S-market and a K-Market in Kolari village, a K-Market in both Äkäslompolo and Ylläsjärvi. The self-service library is open daily from 6 to 21.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_kolari']),
        kortti('en', 'liikenne', [
          ['Night train', 'Kolari has Finland’s northernmost railway station. In winter the night train leaves Helsinki at 20.24 and arrives at 10.55, at other times usually four times a week.'],
          ['Airport', 'The nearest is in Kittilä, about 35 kilometres from Ylläs.'],
          ['Buses', 'A bus meets the train and covers the 35 kilometres to Ylläs. Muonio and Hetta can be reached from Kolari every day.'],
          ['Between villages', 'The Ski Bus runs between the Ylläs villages and the slopes from November to early May. A single ticket costs €8.50.'],
        ], ['https://yllas.fi/info/saapuminen/', 'Getting to Ylläs (in Finnish)', 'yllas_transport']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Kolari?', a: 'Kolari had 4,001 residents at the end of 2025, 14 more than a year earlier (Statistics Finland).' },
      { q: 'How do I apply for a municipal flat in Kolari?', a: 'With the online application of Kolarin Vuokra-asunnot Oy. It is valid for three months, and renewing it is up to you. Customer service answers on 040 489 5009.' },
      { q: 'Where can I find a flat at Ylläs for the whole winter?', a: 'Ask your employer first. The municipal company has 24 flats in Äkäslompolo and 20 in Ylläsjärvi, and the municipality says winter demand cannot be fully met. You have the best chance if you apply in late spring or early summer.' },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'The first nights',
      h2: 'A hotel or holiday flat while you view homes.',
      lead: 'See the flat in person before you sign. The partner search shows free rooms at today’s prices.',
      chips: [
        { label: 'Äkäslompolo', destination: 'Äkäslompolo', sid: 'rentals_akaslompolo_first_weeks' },
        { label: 'Kolari', destination: 'Kolari', sid: 'rentals_kolari_first_weeks' },
      ],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
