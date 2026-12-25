import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä: OpenSEO 23.12.2026, fi/2246: "vuokra-asunnot simo" 140/kk. */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['simoVuokra', 'Simon kunta: Vuokra-asunnot, vapaat asunnot ja neliövuokrat (luettu 23.12.2026)', 'Municipality of Simo: Rental flats, available flats and rents per m² (read 23 Dec 2026)', 'https://www.simo.fi/tekniset-palvelut/asuminen/vuokra-asunnot/'],
  ['simoTp', 'Simon kunnan tilinpäätös 2025', 'Municipality of Simo: Financial statements 2025', 'https://simo.oncloudos.com/kokous/2026368-5-14238.PDF'],
  ['simoVauva', 'Simon kunta: Vauvaraha (luettu 23.12.2026)', 'Municipality of Simo: Baby bonus (read 23 Dec 2026)', 'https://www.simo.fi/kunta-ja-hallinto/vauvaraha/'],
  ['simoLeua', 'Simon kunta: Leuannokan tontit (tilanne 21.12.2026)', 'Municipality of Simo: Plots in Leuannokka (as of 21 Dec 2026)', 'https://www.simo.fi/tekniset-palvelut/leuannokka/'],
];
const ARKI: readonly Lahde[] = [
  ['simoVaka', 'Simon kunta: Varhaiskasvatus ja kotihoidontuen kuntalisä (luettu 23.12.2026)', 'Municipality of Simo: Daycare and home care supplement (read 23 Dec 2026)', 'https://www.simo.fi/sivistyspalvelut/varhaiskasvatus/'],
  ['simoKoulu', 'Simon kunta: Simon koulu (luettu 23.12.2026)', 'Municipality of Simo: Simo school (read 23 Dec 2026)', 'https://www.simo.fi/sivistyspalvelut/perusopetus/simon-koulu/'],
  ['simoLukio', 'Simon kunta: Simon lukio (luettu 23.12.2026)', 'Municipality of Simo: Upper secondary school (read 23 Dec 2026)', 'https://www.simo.fi/sivistyspalvelut/lukio/'],
  ['simoKaava', 'Simon kunta: Kaavaselostus, työnantajat ja lähin asema (23.2.2026)', 'Municipality of Simo: Plan report, employers and nearest station (23 Feb 2026)', 'https://www.simo.fi/wp-content/uploads/2026/03/kaavaselostus.pdf'],
  ['simoTyo', 'Simon kunta: Avoimet työpaikat ja etäisyydet (luettu 23.12.2026)', 'Municipality of Simo: Open jobs and distances (read 23 Dec 2026)', 'https://www.simo.fi/avoimet-tyopaikat/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['simoBussi', 'Meri-Lapin joukkoliikenne: Asiointivuorot Simon ja Kemin välillä (luettu 23.12.2026)', 'Meri-Lappi public transport: Shopping buses between Simo and Kemi (read 23 Dec 2026)', 'https://meri-lapinjoukkoliikenne.fi/aikataulut-ja-reitit/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Simo, vapaat asunnot ja vuokrat',
    metaDescription: 'Simossa on 20 vapaata kunnan vuokra-asuntoa, ja kaksion saa 401 eurolla kuussa. Katso vuokrat, hakuohje, merenrannan tontit, vauvaraha ja palvelut.',
    breadcrumb: 'Simo',
    hero: { eyebrow: 'Simo, 2 701 asukasta', title: 'Vuokra-asunnot Simossa.', subtitle: 'Perämeren rannalla Kemin naapurissa. Kunnan listalla on 20 vapaata asuntoa, ja kaksion saa noin 400 eurolla kuukaudessa.' },
    authorNote: 'Vapaat asunnot, vuokrat ja hakuohje Simon kunnan sivuilta 23.12.2026, asuntojen määrä kunnan tilinpäätöksestä 2025, muut luvut Varkesta ja Tilastokeskukselta.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Simossa asuu 2 701 ihmistä (Tilastokeskus 31.12.2025). Kunta on valtatie 4:n varressa meren rannalla. Kemiin on runsaat 25 ja Ouluun runsaat 85 kilometriä.',
      'Vapaita asuntoja on paljon. Kunnan yhtiön 103 asunnosta 36 oli tyhjillään vuoden 2025 lopussa, joten valinnanvaraa on.',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunta, portaalit ja tontti meren rannalta.',
        cards: [
          { title: 'Simon kunta ja Simon Vuokratalot Oy', body: 'Asuntoja on Asemakylällä, Simoniemessä, Maksniemessä, Simonkylässä, Alaniemellä ja Ylikärpässä. Hakemus viedään paperilla kunnan tekniseen toimistoon. Luottotiedot tarkistetaan, ja vakuus on yhden kuukauden vuokra.', href: 'https://www.simo.fi/tekniset-palvelut/asuminen/vuokra-asunnot/', linkLabel: 'Vapaat asunnot ja lomake', event: 'simo_muni' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset. Hae myös Kemistä ja Keminmaasta, jos työpaikka on siellä.', href: PORTAALIT('Simo'), linkLabel: 'Oikotie, Simo', event: 'oikotie' },
          { title: 'Tontti Leuannokasta', body: 'Maksniemen uudella asuinalueella on 33 tonttia, ja jokaiselta näkyy meri. Rantatontti maksaa 45 000 ja muu tontti 30 000 euroa.', href: 'https://www.simo.fi/tekniset-palvelut/leuannokka/', linkLabel: 'Leuannokan tontit', event: 'simo_plots' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Kaksio alkaen 401 euroa kuukaudessa.',
        table: {
          caption: 'Vapaita asuntoja 23.12.2026, €/kk', head: ['Asunto', 'Koko', 'Vuokra'],
          rows: [['1h+kk, Varkkermontie', '36 m²', '383'], ['2h+kk+s, Elotie', '47,5 m²', '401'], ['2h+kk, Varkkermontie', '58 m²', '569'], ['2h+k+s, Alaniemi', '63 m²', '571'], ['3h+k+s, Ilvestie', '73 m²', '581']],
          foot: 'Simon kunta, vapaat vuokra-asunnot, luettu 23.12.2026. Vesi maksaa 20 €/henkilö/kk ja autopaikka 10 €/kk.',
        },
        paras: [
          'Hinta riippuu talosta. Ylikärpässä neliö maksaa 4,38 ja Maksniemen Vaajatiellä 10,38 euroa.',
          'Yksityisillä keskivuokra oli 8,01 euroa neliöltä niissä asunnoissa, joiden asukas saa asumistukea (Varke, marraskuu 2026).',
          'Osa taloista lämpiää sähköllä. Kysy ennen allekirjoitusta, kuka maksaa lämmityksen.',
        ],
      },
      kelaMuut('fi', 'Simo kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'edut', kicker: 'Lapsiperheen edut', h2: 'Vauvarahaa 5 000 euroa.',
        bullets: [
          '<strong>Vauvarahaa</strong> maksetaan 1 000 euroa vuodessa viiden vuoden ajan. Lapsen ja huoltajan pitää asua Simossa koko sen ajan.',
          '<strong>Kotihoidon kuntalisä</strong> on 300 euroa kuukaudessa alle kolmivuotiaasta lapsesta, jota hoidetaan kotona.',
          '<strong>Tonttialennus</strong> Leuannokassa on lapsiperheelle 5 000 euroa.',
          '<strong>Tontin voi myös vuokrata</strong> Leuannokasta, jos se ei ole rannassa. Vuosivuokra on 4 prosenttia myyntihinnasta.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Simossa'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 10,0 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Työnantajat', 'Suurimpia yrityksiä ovat JiiPee Talotekniikka, K. Hekkanen ja Virtatiimi. Kunnassa oli töissä 122 ihmistä vuoden 2025 lopussa.'],
          ['Kemiin töihin', 'Kemiin ajaa valtatietä 4, matkaa on runsaat 25 kilometriä.'],
        ], ['https://www.simo.fi/avoimet-tyopaikat/', 'Kunnan avoimet työpaikat', 'simo_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkodit', 'Simossa ja Maksniemessä, ja Maksniemessä on myös vuorohoitoa. Paikka haetaan neljä kuukautta ennen tarvetta.'],
          ['Peruskoulut', 'Simon uudessa koulussa ovat luokat 1–9. Maksniemessä opetetaan kuudenteen luokkaan asti.'],
          ['Lukio ja jatko', 'Simossa on oma lukio. Ammattiopisto Lappia ja Lapin AMK ovat Kemissä.'],
        ], ['https://www.simo.fi/sivistyspalvelut/varhaiskasvatus/', 'Hae päiväkotipaikkaa', 'simo_daycare']),
        kortti('fi', 'terveys', [
          ['Terveysasema', 'Varkkermontie 1, puhelin 016 860 4150. Auki maanantaista torstaihin klo 8–16 ja perjantaisin klo 8–15.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Länsi-Pohjan sairaala Kemissä päivystää ympäri vuorokauden.'],
          ['Kaupat', 'Sale, K-Market Simontori ja apteekki ovat vierekkäin Ratatiellä.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveysaseman tiedot', 'lapha_simo']),
        kortti('fi', 'liikenne', [
          ['Auto', 'Valtatie 4 kulkee kunnan läpi. Ruotsin rajalle on runsaat 50 kilometriä.'],
          ['Juna', 'Lähin asema on Kemissä. Sieltä pääsee suoraan Helsinkiin ja Rovaniemelle.'],
          ['Bussit', 'Asiointivuoro Simon ja Kemin välillä ajetaan tiistaisin ja torstaisin ympäri vuoden.'],
        ], ['https://meri-lapinjoukkoliikenne.fi/aikataulut-ja-reitit/', 'Bussien aikataulut', 'merilappi_bus']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Simossa on asukkaita?', a: 'Simossa asui 2 701 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Onko Simossa vapaita vuokra-asuntoja?', a: 'On. Kunnan listalla oli 20 vapaata asuntoa 23.12.2026. Yksiö maksoi 383 euroa ja halvin kaksio 401 euroa kuukaudessa.' },
      { q: 'Miten Simon kunnan vuokra-asuntoa haetaan?', a: 'Hakulomakkeella, joka toimitetaan kunnan tekniseen toimistoon. Luottotiedot tarkistetaan, ja vakuus on yhden kuukauden vuokra.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Hotelli näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Kemi', destination: 'Kemi', sid: 'rentals_simo_kemi' }, { label: 'Tornio', destination: 'Tornio', sid: 'rentals_simo_tornio' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Simo: Free Flats and What They Cost',
    metaDescription: 'Simo has 20 free municipal rental flats, and two rooms start at €401 a month. See rents, how to apply, seaside plots, the baby bonus and local services.',
    breadcrumb: 'Simo',
    hero: { eyebrow: 'Simo, 2,701 residents', title: 'Rentals in Simo.', subtitle: 'On the Bothnian Bay, next to Kemi. The municipality lists 20 available flats, and two rooms cost about €400 a month.' },
    authorNote: 'Available flats, rents and application advice from the Municipality of Simo on 23 December 2026, the number of flats from its financial statements 2025, other figures from Varke and Statistics Finland.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Simo has 2,701 residents (Statistics Finland, 31 Dec 2025). It lies by the sea on highway 4. Kemi is just over 25 kilometres away and Oulu just over 85.',
      'There are plenty of flats available. Of the municipal company’s 103 flats, 36 were empty at the end of 2025, so you have a choice.',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The municipality, the portals and a plot by the sea.',
        cards: [
          { title: 'Municipality of Simo and Simon Vuokratalot Oy', body: 'There are flats in Asemakylä, Simoniemi, Maksniemi, Simonkylä, Alaniemi and Ylikärppä. You take a paper application to the municipal technical office. Credit records are checked, and the deposit is one month’s rent.', href: 'https://www.simo.fi/tekniset-palvelut/asuminen/vuokra-asunnot/', linkLabel: 'Available flats and form (in Finnish)', event: 'simo_muni' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies. Search in Kemi and Keminmaa too if you work there.', href: PORTAALIT('Simo'), linkLabel: 'Oikotie, Simo', event: 'oikotie' },
          { title: 'A plot in Leuannokka', body: 'The new housing area in Maksniemi has 33 plots, all with a view of the sea. A shore plot costs €45,000 and the others €30,000.', href: 'https://www.simo.fi/tekniset-palvelut/leuannokka/', linkLabel: 'Plots in Leuannokka (in Finnish)', event: 'simo_plots' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'Two rooms from €401 a month.',
        table: {
          caption: 'Available flats on 23 December 2026, €/month', head: ['Flat', 'Size', 'Rent'],
          rows: [['Studio, Varkkermontie', '36 m²', '383'], ['Two rooms, Elotie', '47.5 m²', '401'], ['Two rooms, Varkkermontie', '58 m²', '569'], ['Two rooms, Alaniemi', '63 m²', '571'], ['Three rooms, Ilvestie', '73 m²', '581']],
          foot: 'Municipality of Simo, available rental flats, read 23 December 2026. Water costs €20 per person a month and a parking space €10.',
        },
        paras: [
          'The price depends on the building. A square metre costs €4.38 in Ylikärppä and €10.38 on Vaajatie in Maksniemi.',
          'With private landlords the average was €8.01 per m² where the tenant gets housing allowance (Varke, November 2026).',
          'Some of the buildings have electric heating. Ask who pays for it before you sign.',
        ],
      },
      kelaMuut('en', 'Simo is in the group “other municipalities”.'),
      {
        id: 'benefits', kicker: 'For families', h2: 'A baby bonus of €5,000.',
        bullets: [
          '<strong>The baby bonus</strong> is €1,000 a year for five years. The child and a parent must live in Simo the whole time.',
          '<strong>The home care supplement</strong> is €300 a month for a child under three who is cared for at home.',
          '<strong>Families get €5,000 off</strong> a plot in Leuannokka.',
          '<strong>You can also rent a plot</strong> in Leuannokka if it is not on the shore. The yearly rent is 4 percent of the sale price.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Simo'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 10.0 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Employers', 'JiiPee Talotekniikka, K. Hekkanen and Virtatiimi are among the largest companies. The municipality employed 122 people at the end of 2025.'],
          ['Working in Kemi', 'Kemi is just over 25 kilometres away on highway 4.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'In Simo and Maksniemi, and Maksniemi also has care for shift workers. Apply four months ahead.'],
          ['Schools', 'The new school in Simo has grades 1–9. Maksniemi teaches up to grade six.'],
          ['After that', 'Simo has its own upper secondary school. Vocational college Lappia and Lapland UAS are in Kemi.'],
        ], ['https://www.simo.fi/sivistyspalvelut/varhaiskasvatus/', 'Apply for daycare (in Finnish)', 'simo_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Varkkermontie 1, phone 016 860 4150. Open Mon–Thu from 8 to 16 and Fri from 8 to 15.'],
          ['Emergencies', 'At other times call 116117. Länsi-Pohja hospital in Kemi is open around the clock.'],
          ['Shops', 'A Sale, K-Market Simontori and the pharmacy are next to each other on Ratatie.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_simo']),
        kortti('en', 'liikenne', [
          ['By car', 'Highway 4 runs through the municipality. The Swedish border is just over 50 kilometres away.'],
          ['Trains', 'The nearest station is in Kemi, with direct trains to Helsinki and Rovaniemi.'],
          ['Buses', 'A shopping bus runs between Simo and Kemi on Tuesdays and Thursdays all year.'],
        ], ['https://meri-lapinjoukkoliikenne.fi/aikataulut-ja-reitit/', 'Bus timetables', 'merilappi_bus']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Simo?', a: 'Simo had 2,701 residents at the end of 2025 (Statistics Finland).' },
      { q: 'Are there vacant rental flats in Simo?', a: 'Yes. The municipality listed 20 available flats on 23 December 2026. A studio cost €383 and the cheapest two-room flat €401 a month.' },
      { q: 'How do I apply for a municipal flat in Simo?', a: 'With a form that you take to the municipal technical office. Credit records are checked, and the deposit is one month’s rent.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A hotel while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Kemi', destination: 'Kemi', sid: 'rentals_simo_kemi' }, { label: 'Tornio', destination: 'Tornio', sid: 'rentals_simo_tornio' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
