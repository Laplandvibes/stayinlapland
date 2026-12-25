import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä: OpenSEO 23.12.2026, fi/2246 (Shared/Transfers/…/asumishaut-21-kuntaa.md). */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['enoAsunnot', 'Enontekiön kunta: Asunnot (päivitetty 19.8.2026)', 'Municipality of Enontekiö: Housing (updated 19 Aug 2026)', 'https://enontekio.fi/fi/asuminen-ja-ymparisto/asunnot'],
  ['enoTa', 'Enontekiön kunnan talousarvio 2027', 'Municipality of Enontekiö: Budget 2027', 'https://enontekio.fi/media/elokuvat/enontekion-kunnan-talousarvio-2027-ja-taloussuunnitelma-2028-2029.pdf'],
  ['enoTontit', 'Enontekiön kunta: Tontit ja rakentaminen (päivitetty 15.10.2026)', 'Municipality of Enontekiö: Plots and building (updated 15 Oct 2026)', 'https://enontekio.fi/fi/asuminen-ja-ymparisto/tontit-ja-rakentaminen'],
];
const ARKI: readonly Lahde[] = [
  ['enoTutustu', 'Enontekiön kunta: Tutustu Enontekiöön (päivitetty 25.2.2026)', 'Municipality of Enontekiö: About Enontekiö (updated 25 Feb 2026)', 'https://enontekio.fi/fi/kunta-ja-paatoksenteko/tutustu-enontekioon'],
  ['enoKoulut', 'Enontekiön kunta: Opetus ja koulutus (päivitetty 10.4.2026)', 'Municipality of Enontekiö: Education (updated 10 Apr 2026)', 'https://enontekio.fi/fi/varhaiskasvatus-ja-koulutus/opetus-ja-koulutus'],
  ['enoVaka', 'Enontekiön kunta: Varhaiskasvatus (luettu 23.12.2026)', 'Municipality of Enontekiö: Daycare (read 23 Dec 2026)', 'https://enontekio.fi/fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus'],
  ...LAPHA, LAPHA_KIIREETON,
  ['muoApteekki', 'Muonion apteekki: Enontekiön sivuapteekki (luettu 23.12.2026)', 'Muonio pharmacy: Enontekiö branch (read 23 Dec 2026)', 'https://muonionapteekki.com/'],
  ['enoSaapuminen', 'Enontekiö Lapland: Saapuminen (luettu 23.12.2026)', 'Enontekiö Lapland: Getting here (read 23 Dec 2026)', 'https://enontekiolapland.com/saapuminen/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Enontekiö, Hetta ja Kilpisjärvi',
    metaDescription: 'Kunnan yhtiöllä on yli sata vuokra-asuntoa Enontekiöllä. Katso hakuohje, vuokrataso, koulut suomeksi ja saameksi, terveys, kaupat ja liikenne.',
    breadcrumb: 'Enontekiö',
    hero: { eyebrow: 'Enontekiö, 1 769 asukasta', title: 'Vuokra-asunnot Enontekiöllä.', subtitle: 'Hetasta Kilpisjärvelle on 174 kilometriä, joten valitse ensin kylä. Kunnan yhtiöllä on yli sata vuokra-asuntoa.' },
    authorNote: 'Asuntojen määrä ja hakuohje Enontekiön kunnalta, vuokrat Varkesta ja Tilastokeskukselta. Tarkistettu 23.12.2026.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Enontekiöllä asuu 1 769 ihmistä (Tilastokeskus 31.12.2025). Palvelut ovat Hetassa, ja omat koulut on myös Kaaresuvannossa ja Kilpisjärvellä.',
      'Kunta pitää asuntopulan ratkaisemista keskeisenä asiana (talousarvio 2027). Asuntoja kuitenkin vapautuu, sillä huhtikuussa 2026 valtion tukemissa asunnoissa oli viisi tyhjää ja kymmenen hakijaa (Varke).',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunnan yhtiö ja Vuokraovi.',
        cards: [
          { title: 'Enontekiön kunnan asunnot', body: 'Kunnan kiinteistöyhtiöllä on yli sata vuokra-asuntoa. Hakea voi jokainen kuntalainen ja kuntaan muuttava. Hakemus tehdään verkossa, ja siihen tarvitaan myös tulotiedot.', href: 'https://enontekio.fi/fi/asuminen-ja-ymparisto/asunnot', linkLabel: 'Asunnot ja hakemus', event: 'enontekio_company' },
          { title: 'Vuokraovi ja Oikotie', body: 'Kunta ilmoittaa vapaista asunnoistaan myös Vuokraovessa. Samoista palveluista löytyvät yksityisten asunnot.', href: PORTAALIT('Enontekiö'), linkLabel: 'Oikotie, Enontekiö', event: 'oikotie' },
          { title: 'Omakotitontti', body: 'Hetan keskustassa tontti maksaa 2 473–3 080 euroa, tai sen voi vuokrata 148–185 eurolla vuodessa. Tontteja on myös Kilpisjärvellä, Palojoensuussa ja Peltovuomassa.', href: 'https://enontekio.fi/fi/asuminen-ja-ymparisto/tontit-ja-rakentaminen', linkLabel: 'Vapaat tontit', event: 'enontekio_plots' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Yksityisillä keskimäärin 8,38 euroa neliöltä.',
        table: {
          caption: 'Keskivuokra €/m²/kk, Enontekiö ja vertailu', head: ['', 'Enontekiö', 'Vertailu'],
          rows: [['Yksityiset, asukas saa asumistukea', '8,38', '14,04 koko maa'], ['Tavalliset vuokra-asunnot', 'ei tilastoa', '13,14 Lappi']],
          foot: 'Varke, keskivuokrat marraskuussa 2026 (10 ruokakuntaa). Tavallisten vuokra-asuntojen luku on Tilastokeskukselta, heinä-, elo- ja syyskuu 2026.',
        },
        paras: [
          'Kunta ei julkaise asuntojensa vuokria. Kysy hinta ennen hakemusta ja tarkista, sisältyykö lämmitys vuokraan, koska talvi on pitkä.',
          'Talveksi töihin tulevan kannattaa sopia asunnosta työnantajan kanssa ennen tuloa.',
        ],
      },
      kelaMuut('fi', 'Enontekiö kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'kylat', kicker: 'Missä kylässä asua', h2: 'Hetta, Kaaresuvanto vai Kilpisjärvi.',
        cards: [
          { title: 'Hetta', body: 'Kunnan keskus. Täällä ovat koulu, lukio, terveysasema, apteekki, kirjasto ja K-Market. Muonioon on 78 kilometriä.' },
          { title: 'Kaaresuvanto', body: 'Ruotsin rajalla. Koulussa opetetaan suomeksi ja pohjoissaameksi kuudenteen luokkaan asti, ja lääkäri käy terveysasemalla viikoittain.' },
          { title: 'Kilpisjärvi', body: 'Kolmen valtakunnan rajan kupeessa. Kylässä ovat koulu luokille 1–9 ja K-Market. Terveydenhoitaja on paikalla tiistaisin.' },
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Enontekiöllä'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 10,2 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Alat', 'Matkailu on kärkitoimiala. Sen rinnalla ovat porotalous, luontaiselinkeinot ja palvelut.'],
          ['Kausityö', 'Kunnan lentoasema palkkaa talveksi noin 25 kausityöntekijää.'],
        ], ['https://enontekio.fi/fi/tyo-ja-yrittaminen/toihin-ja-asumaan-enontekiolle', 'Töihin ja asumaan Enontekiölle', 'enontekio_newcomer']),
        kortti('fi', 'koulut', [
          ['Päivähoito', 'Päiväkoti Riekko Hetassa sekä ryhmäperhepäiväkodit Kaaresuvannossa ja Kilpisjärvellä. Paikka haetaan neljä kuukautta ennen tarvetta.'],
          ['Peruskoulut', 'Hetassa opetetaan suomeksi ja pohjoissaameksi kaikilla luokilla.'],
          ['Lukio', 'Enontekiön Erälukio on Hetassa, eikä sinne ole keskiarvorajaa.'],
        ], ['https://enontekio.fi/fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus', 'Hae päiväkotipaikkaa', 'enontekio_daycare']),
        kortti('fi', 'terveys', [
          ['Terveysasema', 'Hetassa osoitteessa Kuntokatu 4, ajanvaraus 040 714 2851. Auki maanantaista torstaihin klo 8–15.45 ja perjantaisin klo 8–13.45.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Sairaalat ovat Rovaniemellä ja Kemissä.'],
          ['Kaupat', 'K-Market on Hetassa ja Kilpisjärvellä, sivuapteekki Hetassa. Kirjastoon pääsee omatoimisesti joka päivä klo 7–21.'],
        ], ['https://lapha.fi/enontekion-yhteystiedot', 'Terveyspalvelut Enontekiöllä', 'lapha_enontekio']),
        kortti('fi', 'liikenne', [
          ['Yöjunalle', 'Bussi ajaa joka päivä Kolarin juna-asemalta Muonion kautta Hettaan.'],
          ['Lentoasema', 'Oma kenttä on kahdeksan kilometrin päässä Hetasta, ja sinne lennetään talvisin tilauslentoja. Reittilentoja on Kittilän ja Rovaniemen kentiltä.'],
          ['Välimatkat', 'Hetasta on Muonioon 78 ja Kilpisjärvelle 174 kilometriä, joten auto on arjessa tarpeen.'],
        ], ['https://enontekiolapland.com/saapuminen/', 'Matkustaminen Enontekiölle', 'enontekio_transport']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Enontekiöllä on asukkaita?', a: 'Enontekiöllä asui 1 769 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Kuka voi hakea Enontekiön kunnan vuokra-asuntoa?', a: 'Jokainen kuntalainen ja kuntaan muuttava, joka tarvitsee vuokra-asunnon. Hakemus tehdään verkossa, ja siihen liitetään tulotiedot.' },
      { q: 'Voiko Enontekiöllä käydä koulua saameksi?', a: 'Voi. Hetan koulukeskuksessa opetetaan pohjoissaameksi esikoulusta yhdeksänteen luokkaan ja Kaaresuvannossa kuudenteen luokkaan asti.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Majoitus näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Hetta', destination: 'Hetta', sid: 'rentals_enontekio_hetta' }, { label: 'Kilpisjärvi', destination: 'Kilpisjärvi', sid: 'rentals_enontekio_kilpisjarvi' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Enontekiö, Hetta and Kilpisjärvi',
    metaDescription: 'The municipal company has over a hundred rental flats in Enontekiö. See how to apply, rent levels, schools in Finnish and Sámi, health and transport.',
    breadcrumb: 'Enontekiö',
    hero: { eyebrow: 'Enontekiö, 1,769 residents', title: 'Rentals in Enontekiö.', subtitle: 'It is 174 kilometres from Hetta to Kilpisjärvi, so choose the village first. The municipal company has over a hundred rental flats.' },
    authorNote: 'Flat numbers and application rules from the Municipality of Enontekiö, rents from Varke and Statistics Finland. Checked 23 December 2026.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Enontekiö has 1,769 residents (Statistics Finland, 31 Dec 2025). Most services are in Hetta, and Kaaresuvanto and Kilpisjärvi have schools of their own.',
      'The municipality calls solving the housing shortage a key task (budget 2027). Flats do come free, though. In April 2026 five state-subsidised flats were empty and there were ten applicants (Varke).',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The municipal company and Vuokraovi.',
        cards: [
          { title: 'Enontekiö municipal flats', body: 'The municipal property company has over a hundred rental flats. Every resident and anyone moving in can apply. You apply online and attach details of your income.', href: 'https://enontekio.fi/fi/asuminen-ja-ymparisto/asunnot', linkLabel: 'Flats and application', event: 'enontekio_company' },
          { title: 'Vuokraovi and Oikotie', body: 'The municipality also lists its available flats on Vuokraovi. Private landlords use the same services.', href: PORTAALIT('Enontekiö'), linkLabel: 'Oikotie, Enontekiö', event: 'oikotie' },
          { title: 'A plot for a house', body: 'In central Hetta a plot costs €2,473–3,080, or you can rent it for €148–185 a year. There are plots in Kilpisjärvi, Palojoensuu and Peltovuoma too.', href: 'https://enontekio.fi/fi/asuminen-ja-ymparisto/tontit-ja-rakentaminen', linkLabel: 'Available plots (in Finnish)', event: 'enontekio_plots' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'An average of €8.38 per m² with private landlords.',
        table: {
          caption: 'Average rent €/m²/month, Enontekiö and comparison', head: ['', 'Enontekiö', 'Comparison'],
          rows: [['Private, tenant gets housing allowance', '8.38', '14.04 Finland'], ['Free market, all flats', 'no figure', '13.14 Lapland']],
          foot: 'Varke, average rents in November 2026 (10 households). The free-market figure is from Statistics Finland, 2026Q3.',
        },
        paras: [
          'The municipality does not publish its rents. Ask for the price before you apply and check whether heating is included, because the winter is long.',
          'If you come to work for the winter, agree on housing with your employer before you arrive.',
        ],
      },
      kelaMuut('en', 'Enontekiö is in the group “other municipalities”.'),
      {
        id: 'villages', kicker: 'Which village', h2: 'Hetta, Kaaresuvanto or Kilpisjärvi.',
        cards: [
          { title: 'Hetta', body: 'The main village. It has the school, the upper secondary school, the health centre, a pharmacy, the library and a K-Market. Muonio is 78 kilometres away.' },
          { title: 'Kaaresuvanto', body: 'On the Swedish border. The school teaches in Finnish and Northern Sámi up to grade six, and a doctor visits the health centre every week.' },
          { title: 'Kilpisjärvi', body: 'Near the point where three countries meet. The village has a school for grades 1–9 and a K-Market. A nurse is there on Tuesdays.' },
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Enontekiö'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 10.2 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Industries', 'Tourism comes first, alongside reindeer herding, other nature-based livelihoods and services.'],
          ['Seasonal work', 'The municipal airport hires about 25 seasonal workers for the winter.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'Riekko daycare centre in Hetta and family daycare groups in Kaaresuvanto and Kilpisjärvi. Apply four months ahead.'],
          ['Schools', 'Hetta teaches all grades in Finnish and Northern Sámi.'],
          ['After that', 'The Enontekiö upper secondary school in Hetta has no minimum grade average.'],
        ], ['https://enontekio.fi/fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus', 'Apply for daycare (in Finnish)', 'enontekio_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'In Hetta at Kuntokatu 4, appointments on 040 714 2851. Open Mon–Thu from 8 to 15.45 and Fri from 8 to 13.45.'],
          ['Emergencies', 'At other times call 116117. The hospitals are in Rovaniemi and Kemi.'],
          ['Shops', 'There is a K-Market in both Hetta and Kilpisjärvi and a branch pharmacy in Hetta. The self-service library is open daily from 7 to 21.'],
        ], ['https://lapha.fi/enontekion-yhteystiedot', 'Health services in Enontekiö (in Finnish)', 'lapha_enontekio']),
        kortti('en', 'liikenne', [
          ['Night train', 'A daily bus runs from Kolari railway station through Muonio to Hetta.'],
          ['Airport', 'The local airport is eight kilometres from Hetta and has charter flights in winter. Scheduled flights leave from Kittilä and Rovaniemi.'],
          ['Distances', 'Hetta is 78 kilometres from Muonio and 174 from Kilpisjärvi, so you need a car in daily life.'],
        ], ['https://enontekiolapland.com/saapuminen/', 'Getting to Enontekiö (in Finnish)', 'enontekio_transport']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Enontekiö?', a: 'Enontekiö had 1,769 residents at the end of 2025 (Statistics Finland).' },
      { q: 'Who can apply for a municipal flat in Enontekiö?', a: 'Every resident and anyone moving in who needs a rental home. You apply online and attach details of your income.' },
      { q: 'Can children go to school in Sámi in Enontekiö?', a: 'Yes. Hetta teaches in Northern Sámi from preschool to grade nine and Kaaresuvanto up to grade six.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A place to stay while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Hetta', destination: 'Hetta', sid: 'rentals_enontekio_hetta' }, { label: 'Kilpisjärvi', destination: 'Kilpisjärvi', sid: 'rentals_enontekio_kilpisjarvi' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
