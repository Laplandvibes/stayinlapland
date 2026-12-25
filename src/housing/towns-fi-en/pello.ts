import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä: OpenSEO 23.12.2026, fi/2246 (Shared/Transfers/…/asumishaut-21-kuntaa.md). */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['pelKodia', 'Kiinteistö Oy Pellon Vuokra-asunnot: Vapaat asunnot ja hakemus (luettu 23.12.2026)', 'Kiinteistö Oy Pellon Vuokra-asunnot: Available flats and application (read 23 Dec 2026)', 'https://app.kodia.fi/public/kiinteist%C3%B6-oy-pellon-vuokra-asunnot/apply'],
  ['pelVuokra', 'Pellon kunta: Vuokra-asunnot (päivitetty 24.9.2025)', 'Municipality of Pello: Rental flats (updated 24 Sep 2025)', 'https://www.pello.fi/asuminen-ja-rakentaminen/vuokra-asunnot.html'],
  ['pelElinkaari', 'Yle 24.3.2026: Pellon elinkaariraha', 'Yle, 24 Mar 2026: Pello’s child bonus', 'https://yle.fi/a/74-20216856'],
];
const ARKI: readonly Lahde[] = [
  ['pelTa', 'Pellon kunnan talousarvio 2027', 'Municipality of Pello: Budget 2027', 'https://www.pello.fi/media/toimintaohjelmat/talousarvio_2027_ja_taloussuunnitelma_2028-2029-kv-14122026.pdf'],
  ['pelVaka', 'Pellon kunta: Päiväkoti ja perhepäivähoito (päivitetty 4.8.2026)', 'Municipality of Pello: Daycare (updated 4 Aug 2026)', 'https://www.pello.fi/kasvatus-ja-opetus/varhaiskasvatus/pellon-paivakoti-ja-perhepaivahoito.html'],
  ['pelKoulu', 'Pellon kunta: Perusopetus ja lukio (päivitetty 12.8.2026)', 'Municipality of Pello: Schools (updated 12 Aug 2026)', 'https://www.pello.fi/kasvatus-ja-opetus/perusopetus.html'],
  ...LAPHA, LAPHA_KIIREETON,
  ['pelApteekki', 'Pellon apteekki (luettu 23.12.2026)', 'Pello pharmacy (read 23 Dec 2026)', 'https://pellonapteekki.fi/'],
  ['vrTalvi', 'VR: Aikataulut 13.12.2026–25.4.2027, sivut 11 ja 12', 'VR: Timetables 13 Dec 2026–25 Apr 2027, pages 11 and 12', 'https://assets.ctfassets.net/gshi3wijcp49/47eLnpyyMYNFNliIJ3zfGf/97b671e126b2571e0560146fb7cf7813/VR_Aikataulutaulukot_13-12-2026_25-04-2027_v261021.pdf'],
  ['pelMatka', 'Travel Pello: How to get to Pello (luettu 23.12.2026)', 'Travel Pello: How to get to Pello (read 23 Dec 2026)', 'https://travelpello.fi/en/how-to-get-to-pello-in-lapland/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Pello, vapaat asunnot ja vuokrat',
    metaDescription: 'Pellossa on kunnan vuokra-asuntoja heti vapaana ja yöjuna Helsingistä pysähtyy keskustassa. Katso vuokrat, hakuohje, koulut, terveys ja palvelut.',
    breadcrumb: 'Pello',
    hero: { eyebrow: 'Pello, 3 146 asukasta', title: 'Vuokra-asunnot Pellossa.', subtitle: 'Tornionjoen varressa Ruotsin rajalla. Joulukuussa kunnan yhtiön haussa oli 20 asuntoa, ja suurin osa niistä oli heti vapaana.' },
    authorNote: 'Vapaat asunnot ja vuokrat Kiinteistö Oy Pellon Vuokra-asuntojen hakupalvelusta 23.12.2026, muut luvut Pellon kunnalta, Varkesta ja Tilastokeskukselta.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Pellossa asuu 3 146 ihmistä (Tilastokeskus 31.12.2025). Yöjuna Helsingistä pysähtyy kylän keskustassa, ja Rovaniemelle on noin sata kilometriä.',
      'Kunnan ja sen yhtiön vuokra-asunnoista löytyy yleensä vapaita. Huhtikuussa 2026 valtion tukemissa asunnoissa oli 12 tyhjää asuntoa ja 15 hakijaa (Varke).',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Yhtiön hakupalvelu näyttää vapaat asunnot.',
        cards: [
          { title: 'Kiinteistö Oy Pellon Vuokra-asunnot', body: 'Yhtiö vuokraa omat ja kunnan asunnot keskustassa ja Nivanpäässä. Hakupalvelussa näet vapaat asunnot, vuokrat ja vapautumispäivät ja lähetät hakemuksen.', href: 'https://app.kodia.fi/public/kiinteist%C3%B6-oy-pellon-vuokra-asunnot/apply', linkLabel: 'Katso vapaat asunnot', event: 'pello_company' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset. Hae kunnan nimellä Pello.', href: PORTAALIT('Pello'), linkLabel: 'Oikotie, Pello', event: 'oikotie' },
          { title: 'Naapurikunnat', body: 'Ylitornio on 55 kilometrin päässä. Myös pohjoisen naapurissa Kolarissa on kunnan omia vuokra-asuntoja.', href: '/rentals', linkLabel: 'Kaikki Lapin kunnat', event: 'rentals_page' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Kaksio 575–735 euroa kuukaudessa.',
        table: {
          caption: 'Vapaita asuntoja 23.12.2026, €/kk', head: ['Asunto', 'Koko', 'Vuokra'],
          rows: [['1h, Kotitie', '28 m²', '402'], ['2h+kk, Kyröntie', '53 m²', '574–600'], ['2h+k+s, Nivanpää', '62–63 m²', '669–734'], ['3h+k, Kyröntie', '75–78 m²', '810–831']],
          foot: 'Kiinteistö Oy Pellon Vuokra-asunnot, hakupalvelu, luettu 23.12.2026. Vapaat asunnot ja vuokrat vaihtuvat.',
        },
        paras: [
          'Valtion tukemien asuntojen keskivuokra on Pellossa 11,0 euroa neliöltä (Varke 2026). Yksityisillä keskivuokra oli 8,52 euroa neliöltä niissä asunnoissa, joiden asukas saa asumistukea (marraskuu 2026).',
        ],
      },
      kelaMuut('fi', 'Pello kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'edut', kicker: 'Hyvä tietää', h2: 'Edut lapsiperheelle ja lukiolaiselle.',
        bullets: [
          '<strong>Elinkaariraha</strong> maksetaan lapselle kolmessa erässä, 500 euroa syntymävuonna, ensimmäisellä luokalla ja seitsemännellä luokalla (Yle 24.3.2026).',
          '<strong>Kotihoidontuen kuntalisä</strong> on 200 euroa.',
          '<strong>Ajokortti</strong> on Pellon lukion opiskelijalle maksuton, koska se kuuluu opintoihin.',
          '<strong>Vakuus</strong> saa lain mukaan olla enintään kolmen kuukauden vuokra, ja se palautetaan 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Pellossa'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 11,2 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Työpaikat', 'Työpaikkoja on 1 041. Palveluissa niistä on 71,8, jalostuksessa 17,0 ja alkutuotannossa 8,5 prosenttia.'],
          ['Kunta', 'Kunnan palveluksessa on 79 ihmistä. Avoimet paikat ovat Kuntarekryssä.'],
        ], ['https://kuntarekry.fi/fi/tyonantajat/pellon-kunta/', 'Kunnan avoimet työpaikat', 'pello_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkoti', 'Pellon päiväkoti Koulutiellä ja ryhmäperhepäivähoito Turtolassa. Paikka haetaan neljä kuukautta ennen, työllistyessä kaksi viikkoa ennen.'],
          ['Peruskoulu', 'Kaikki luokat ovat samassa koulutalossa kuin päiväkoti ja lukio.'],
          ['Lukio', 'Pellon lukiossa on 36 opiskelijaa.'],
        ], ['https://www.pello.fi/kasvatus-ja-opetus/varhaiskasvatus/pellon-paivakoti-ja-perhepaivahoito.html', 'Hae päiväkotipaikkaa', 'pello_daycare']),
        kortti('fi', 'terveys', [
          ['Terveyskeskus', 'Ahjotie 4–6, hoidon tarpeen arvio 040 713 2771. Auki maanantaista torstaihin klo 8–16 ja perjantaisin klo 8–15.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Sairaalat ovat Rovaniemellä ja Kemissä.'],
          ['Kaupat', 'S-market, kaksi K-Marketia ja apteekki. Kirjastoon pääsee omatoimisesti joka päivä klo 6–21.'],
        ], ['https://lapha.fi/pellon-yhteystiedot', 'Terveyspalvelut Pellossa', 'lapha_pello']),
        kortti('fi', 'liikenne', [
          ['Yöjuna', 'Juna lähtee Helsingistä klo 20.24 ja on Pellossa klo 10.01. Paluujuna lähtee klo 20.32. Aikataulu on voimassa 25.4.2027 asti.'],
          ['Etäisyydet', 'Rovaniemelle noin 100, Tornioon 120 ja Kittilän lentoasemalle 135 kilometriä.'],
          ['Bussit', 'Aikataulut ovat Matkahuollossa. Kunnan asiointikyyti ajaa sivukyliltä tiistaisin.'],
        ], ['https://travelpello.fi/en/how-to-get-to-pello-in-lapland/', 'Matkustaminen Pelloon', 'pello_transport']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Pellossa on asukkaita?', a: 'Pellossa asui 3 146 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Onko Pellossa vapaita vuokra-asuntoja?', a: 'On. Kun haku tarkistettiin 23.12.2026, Kiinteistö Oy Pellon Vuokra-asunnoilla oli 20 asuntoa vapaana tai vapautumassa, enimmäkseen kaksioita.' },
      { q: 'Pysähtyykö yöjuna Pellossa?', a: 'Pysähtyy. Helsingistä klo 20.24 lähtevä yöjuna on Pellossa klo 10.01, ja asema on kylän keskustassa (VR, aikataulu 25.4.2027 asti).' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Majoitus näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Pello', destination: 'Pello', sid: 'rentals_pello_first_weeks' }, { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_pello_rovaniemi' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Pello. Free Flats and What They Cost',
    metaDescription: 'Pello has municipal rental flats you can move into at once, and the night train from Helsinki stops in the centre. See rents, how to apply and services.',
    breadcrumb: 'Pello',
    hero: { eyebrow: 'Pello, 3,146 residents', title: 'Rentals in Pello.', subtitle: 'On the river Tornionjoki at the Swedish border. In December the municipal company listed 20 flats, and most were available at once.' },
    authorNote: 'Available flats and rents from the search service of Kiinteistö Oy Pellon Vuokra-asunnot on 23 December 2026, other figures from the Municipality of Pello, Varke and Statistics Finland.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Pello has 3,146 residents (Statistics Finland, 31 Dec 2025). The night train from Helsinki stops in the centre, and Rovaniemi is about a hundred kilometres away.',
      'The municipality and its company usually have flats free. In April 2026 there were 12 empty state-subsidised flats and 15 applicants (Varke).',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The company’s search service shows available flats.',
        cards: [
          { title: 'Kiinteistö Oy Pellon Vuokra-asunnot', body: 'The company lets its own and the municipality’s flats in the centre and in Nivanpää. The search service shows available flats, rents and move-in dates, and you send the application there.', href: 'https://app.kodia.fi/public/kiinteist%C3%B6-oy-pellon-vuokra-asunnot/apply', linkLabel: 'See available flats', event: 'pello_company' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies in the municipality of Pello.', href: PORTAALIT('Pello'), linkLabel: 'Oikotie, Pello', event: 'oikotie' },
          { title: 'The neighbours', body: 'Ylitornio is 55 kilometres away. Kolari, the neighbour to the north, has municipal rental flats too.', href: '/rentals', linkLabel: 'All municipalities in Lapland', event: 'rentals_page' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'Two rooms for €575–735 a month.',
        table: {
          caption: 'Available flats on 23 December 2026, €/month', head: ['Flat', 'Size', 'Rent'],
          rows: [['Studio, Kotitie', '28 m²', '402'], ['Two rooms, Kyröntie', '53 m²', '574–600'], ['Two rooms, sauna, Nivanpää', '62–63 m²', '669–734'], ['Three rooms, Kyröntie', '75–78 m²', '810–831']],
          foot: 'Kiinteistö Oy Pellon Vuokra-asunnot, search service, read 23 December 2026. The available flats and rents change.',
        },
        paras: [
          'The average rent in state-subsidised flats in Pello is €11.0 per m² (Varke 2026). With private landlords the average was €8.52 per m² where the tenant gets housing allowance (November 2026).',
        ],
      },
      kelaMuut('en', 'Pello is in the group “other municipalities”.'),
      {
        id: 'benefits', kicker: 'Good to know', h2: 'Benefits for families and students.',
        bullets: [
          '<strong>The child bonus</strong> is paid in three parts of €500, in the year of birth, in first grade and in seventh grade (Yle, 24 Mar 2026).',
          '<strong>The home care supplement</strong> is €200.',
          '<strong>A driving licence</strong> is free for students of Pello upper secondary school, because it is part of their studies.',
          '<strong>The deposit</strong> may by law be at most three months’ rent, and it is returned within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Pello'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 11.2 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Jobs', 'There are 1,041 jobs. Services account for 71.8 percent, secondary production for 17.0 and primary production for 8.5.'],
          ['Municipality', 'The municipality employs 79 people. Its vacancies are on Kuntarekry.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'Pello daycare centre on Koulutie and a family daycare group in Turtola. Apply four months ahead, or two weeks ahead when you get a job.'],
          ['School', 'All grades are in the same building as the daycare centre and the upper secondary school.'],
          ['After that', 'Pello upper secondary school has 36 students.'],
        ], ['https://www.pello.fi/kasvatus-ja-opetus/varhaiskasvatus/pellon-paivakoti-ja-perhepaivahoito.html', 'Apply for daycare (in Finnish)', 'pello_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Ahjotie 4–6, phone 040 713 2771. Open Mon–Thu from 8 to 16 and Fri from 8 to 15.'],
          ['Emergencies', 'At other times call 116117. The hospitals are in Rovaniemi and Kemi.'],
          ['Shops', 'An S-market, two K-Markets and a pharmacy. The self-service library is open daily from 6 to 21.'],
        ], ['https://lapha.fi/pellon-yhteystiedot', 'Health services in Pello (in Finnish)', 'lapha_pello']),
        kortti('en', 'liikenne', [
          ['Night train', 'It leaves Helsinki at 20.24 and reaches Pello at 10.01. The return train leaves at 20.32. The timetable is valid until 25 April 2027.'],
          ['Distances', 'About 100 kilometres to Rovaniemi, 120 to Tornio and 135 to Kittilä Airport.'],
          ['Buses', 'Timetables are on Matkahuolto. The municipal service brings people in from the villages on Tuesdays.'],
        ], ['https://travelpello.fi/en/how-to-get-to-pello-in-lapland/', 'How to get to Pello', 'pello_transport']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Pello?', a: 'Pello had 3,146 residents at the end of 2025 (Statistics Finland).' },
      { q: 'Are there vacant rental flats in Pello?', a: 'Yes. When we checked on 23 December 2026, Kiinteistö Oy Pellon Vuokra-asunnot had 20 flats free or coming free, mostly with two rooms.' },
      { q: 'Does the night train stop in Pello?', a: 'Yes. The night train that leaves Helsinki at 20.24 reaches Pello at 10.01, and the station is in the centre (VR, timetable until 25 April 2027).' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A place to stay while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Pello', destination: 'Pello', sid: 'rentals_pello_first_weeks' }, { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_pello_rovaniemi' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
