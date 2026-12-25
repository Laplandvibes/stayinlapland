import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä: OpenSEO 23.12.2026, fi/2246 (Shared/Transfers/…/asumishaut-21-kuntaa.md). */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['ytVuokra', 'Ylitornion kunta: Vuokra-asuminen (päivitetty 16.12.2026)', 'Municipality of Ylitornio: Rental housing (updated 16 Dec 2026)', 'https://ylitornio.fi/asuminen-ja-ymparisto/vuokra-asuminen/'],
  ['ytTontit', 'Ylitornion kunta: Kiinteistö- ja tonttipörssi (päivitetty 16.12.2026)', 'Municipality of Ylitornio: Homes and plots (updated 16 Dec 2026)', 'https://ylitornio.fi/asuminen-ja-ymparisto/tonttiporssi/'],
  ['ytVauva', 'Ylitornion kunta: Vauvaraha (päivitetty 2.3.2026)', 'Municipality of Ylitornio: Baby bonus (updated 2 Mar 2026)', 'https://ylitornio.fi/asuminen-ja-ymparisto/asuminen-ja-yhteisollisyys/vauvaraha/'],
  ['ytTp', 'Ylitornion kunnan tilinpäätös 2025', 'Municipality of Ylitornio: Financial statements 2025', 'https://ylitornio.fi/wp-content/uploads/2026/06/Tilinpaatos-2025-valtuustoon-8.6.pdf'],
];
const ARKI: readonly Lahde[] = [
  ['ytTyo', 'Ylitornion kunta: Työ ja yrittäjyys (päivitetty 11.6.2025)', 'Municipality of Ylitornio: Work and business (updated 11 Jun 2025)', 'https://ylitornio.fi/tyo-ja-yrittajyys/'],
  ['ytVaka', 'Ylitornion kunta: Varhaiskasvatus (päivitetty 1.7.2025)', 'Municipality of Ylitornio: Daycare (updated 1 Jul 2025)', 'https://ylitornio.fi/kasvatus-ja-opetus/varhaiskasvatus/'],
  ['ytKoulu', 'Ylitornion kunta: Perusopetus (päivitetty 3.11.2026)', 'Municipality of Ylitornio: Basic education (updated 3 Nov 2026)', 'https://ylitornio.fi/kasvatus-ja-opetus/perusopetus/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['ytApteekki', 'Ylitornion apteekki (luettu 23.12.2026)', 'Ylitornio pharmacy (read 23 Dec 2026)', 'https://ylitornionapteekki.fi/fi'],
  ['ytKuntotalo', 'Ylitornion kunta: Kuntotalo (päivitetty 13.11.2026)', 'Municipality of Ylitornio: Sports centre (updated 13 Nov 2026)', 'https://ylitornio.fi/vapaa-aika/liikunta/kuntotalo/'],
  ['vrTalvi', 'VR: Aikataulut 13.12.2026–25.4.2027, sivut 11 ja 12', 'VR: Timetables 13 Dec 2026–25 Apr 2027, pages 11 and 12', 'https://assets.ctfassets.net/gshi3wijcp49/47eLnpyyMYNFNliIJ3zfGf/97b671e126b2571e0560146fb7cf7813/VR_Aikataulutaulukot_13-12-2026_25-04-2027_v261021.pdf'],
  ['ytLiikenne', 'Ylitornion kunta: Liikenneyhteydet (päivitetty 19.6.2025)', 'Municipality of Ylitornio: Transport (updated 19 Jun 2025)', 'https://ylitornio.fi/asuminen-ja-ymparisto/asuminen-ja-yhteisollisyys/liikenneyhteydet/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Ylitornio, vuokrat ja hakuohje',
    metaDescription: 'Ylitorniolla on Lapin halvimpia tuettuja vuokria, kunnan 207 asuntoa ja tontteja eurolla. Katso hakuohje, vuokrataso, koulut, terveys ja yöjuna.',
    breadcrumb: 'Ylitornio',
    hero: { eyebrow: 'Ylitornio, 3 673 asukasta', title: 'Vuokra-asunnot Ylitorniolla.', subtitle: 'Kunnan yhtiöllä on 207 asuntoa keskustassa ja kylissä, ja neliövuokra on Lapin halvin. Omakotitontin saa Raanujärveltä eurolla.' },
    authorNote: 'Asuntojen määrä, hakuohje ja edut Ylitornion kunnalta, vuokrat Varkesta ja Tilastokeskukselta. Tarkistettu 23.12.2026.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Ylitorniolla asuu 3 673 ihmistä (Tilastokeskus 31.12.2025). Kunta on Tornionjoen varressa, ja yöjuna Helsingistä pysähtyy täällä.',
      'Valtion tukemien asuntojen keskivuokra on 8,1 euroa neliöltä, halvin niistä Lapin kunnista, joista luku on saatavilla (Varke 2026). Vuoden 2025 lopussa kunnan yhtiöllä oli 26 tyhjää asuntoa, ja osa niistä odotti remonttia.',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunnan yhtiö ja kunnan ilmoitustaulu.',
        cards: [
          { title: 'Ainiovaaran Kiinteistöt Oy', body: 'Kunnan yhtiöllä on 207 asuntoa, enimmäkseen rivitaloissa, keskustassa ja muun muassa Aavasaksalla, Lohijärvellä, Mellakoskella ja Raanujärvellä. Hakemus tehdään verkossa ja on voimassa kuusi kuukautta. Asuntosihteeri vastaa numerossa 040 521 4925.', href: 'https://ylitornio.fi/asuminen-ja-ymparisto/vuokra-asuminen/', linkLabel: 'Vapaat asunnot ja hakemus', event: 'ylitornio_company' },
          { title: 'Kunnan kiinteistö- ja tonttipörssi', body: 'Yksityiset ilmoittavat täällä vuokrattavista ja myytävistä asunnoista ja tonteista.', href: 'https://ylitornio.fi/asuminen-ja-ymparisto/tonttiporssi/', linkLabel: 'Avaa pörssi', event: 'ylitornio_board' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset. Hae kunnan nimellä Ylitornio.', href: PORTAALIT('Ylitornio'), linkLabel: 'Oikotie, Ylitornio', event: 'oikotie' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Tuetussa asunnossa 8,1 euroa neliöltä.',
        table: {
          caption: 'Keskivuokra €/m²/kk, Ylitornio ja vertailu', head: ['', 'Ylitornio', 'Vertailu'],
          rows: [['Valtion tukemat asunnot 2026', '8,1', '11,2 Lappi'], ['Yksityiset, asukas saa asumistukea', '7,05', '14,04 koko maa'], ['Tavalliset vuokra-asunnot', 'ei tilastoa', '13,14 Lappi']],
          foot: 'Varke, asuntomarkkinakatsaus 1/2026 ja keskivuokrat marraskuussa 2026. Tavallisten vuokra-asuntojen luku on Tilastokeskukselta, heinä-, elo- ja syyskuu 2026.',
        },
        paras: [
          '<strong>Esimerkki.</strong> 55 neliön kaksio maksaa tuetussa asunnossa keskimäärin noin 446 euroa kuukaudessa (8,1 × 55).',
          'Yhtiö ei julkaise asuntojen vuokria sivuillaan, joten kysy hinta asuntosihteeriltä. Asunnoissa on yleensä valokuitu, ja nettiliittymän maksat itse.',
        ],
      },
      kelaMuut('fi', 'Ylitornio kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'edut', kicker: 'Muuttajan edut', h2: 'Tontti eurolla ja vauvarahaa 2 500 euroa.',
        bullets: [
          '<strong>Euron tontti.</strong> Raanujärvellä omakotitontin saa eurolla, ja vesi, sähkö ja kadut ovat valmiina. Aluksi tehdään aiesopimus.',
          '<strong>Vauvarahaa</strong> maksetaan 500 euroa vuodessa lapsen viitenä ensimmäisenä vuonna, kun perhe asuu kunnassa.',
          '<strong>Vakuus</strong> saa lain mukaan olla enintään kolmen kuukauden vuokra, ja se palautetaan 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Ylitorniolla'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 12,9 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Työpaikat', 'Työpaikoista 66,1 prosenttia on palveluissa.'],
          ['Työporukalle', 'Joulukuussa 2026 kunta tarjosi rivitalosta isoa asuntoa, joka sopii myös työporukalle.'],
        ], ['https://ylitornio.fi/hallinto-ja-paatoksenteko/avoimet-tyopaikat/', 'Kunnan avoimet työpaikat', 'ylitornio_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkodit', 'Aavapeikko ja Lukion päiväkoti keskustassa sekä ryhmäperhepäiväkodit Raanujärvellä ja Mellakoskella. Paikka haetaan neljä kuukautta ennen.'],
          ['Peruskoulut', 'Ainiovaarassa ovat luokat 1–9 ja Mellakoskella luokat 1–6.'],
          ['Lukio', 'Ylitornion yhteiskoulun lukio on yksityinen lukio osoitteessa Parkkitie 1.'],
        ], ['https://ylitornio.fi/kasvatus-ja-opetus/varhaiskasvatus/', 'Hae päiväkotipaikkaa', 'ylitornio_daycare']),
        kortti('fi', 'terveys', [
          ['Terveyskeskus', 'Mellantie 5, auki maanantaista torstaihin klo 8–16 ja perjantaisin klo 8–15. Puhelinnumero määräytyy asuinalueen mukaan.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Sairaalat ovat Kemissä ja Rovaniemellä.'],
          ['Kaupat', 'K-Supermarketin talossa ovat myös apteekki, Posti ja Alko. Lisäksi on S-market. Uimahalli on remontissa elokuuhun 2027.'],
        ], ['https://lapha.fi/ylitornion-yhteystiedot', 'Terveyspalvelut Ylitorniolla', 'lapha_ylitornio']),
        kortti('fi', 'liikenne', [
          ['Yöjuna', 'Juna lähtee Helsingistä klo 20.24 ja on Ylitorniolla klo 9.12. Paluujuna lähtee klo 21.23. Aikataulu on voimassa 25.4.2027 asti.'],
          ['Etäisyydet', 'Tornioon 67, Kemiin 87 ja Rovaniemelle 110 kilometriä. Kemin lentoasemalle on 83 kilometriä.'],
          ['Bussit', 'Bussilla pääsee Tornioon, Rovaniemelle ja Pelloon. Kunnan asiointikyyti hakee kotiovelta.'],
        ], ['https://ylitornio.fi/asuminen-ja-ymparisto/asuminen-ja-yhteisollisyys/liikenneyhteydet/', 'Kunnan liikenneyhteydet', 'ylitornio_transport']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Ylitorniolla on asukkaita?', a: 'Ylitorniolla asui 3 673 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Miten Ylitornion kunnan vuokra-asuntoa haetaan?', a: 'Ainiovaaran Kiinteistöt Oy:n verkkohakemuksella, joka löytyy kunnan vuokra-asumisen sivulta. Hakemus on voimassa kuusi kuukautta.' },
      { q: 'Saako Ylitorniolta tontin eurolla?', a: 'Saa. Kunta myy Raanujärveltä omakotitontteja eurolla, ja alueella on jo vesi, sähkö ja kadut. Kunnan kanssa tehdään ensin aiesopimus.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Majoitus näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Ylitornio', destination: 'Ylitornio', sid: 'rentals_ylitornio_first_weeks' }, { label: 'Tornio', destination: 'Tornio', sid: 'rentals_ylitornio_tornio' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Ylitornio. Rents and How to Apply',
    metaDescription: 'Ylitornio has some of Lapland’s lowest subsidised rents, 207 municipal flats and building plots for one euro. See how to apply, schools and trains.',
    breadcrumb: 'Ylitornio',
    hero: { eyebrow: 'Ylitornio, 3,673 residents', title: 'Rentals in Ylitornio.', subtitle: 'The municipal company has 207 flats in the centre and the villages, at Lapland’s lowest rent per m². A building plot in Raanujärvi costs one euro.' },
    authorNote: 'Flat numbers, application rules and benefits from the Municipality of Ylitornio, rents from Varke and Statistics Finland. Checked 23 December 2026.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Ylitornio has 3,673 residents (Statistics Finland, 31 Dec 2025). It lies on the river Tornionjoki, and the night train from Helsinki stops here.',
      'The average rent in state-subsidised flats is €8.1 per m², the lowest of the Lapland municipalities with a published figure (Varke 2026). At the end of 2025 the municipal company had 26 empty flats, some of them waiting for repairs.',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The municipal company and the municipal notice board.',
        cards: [
          { title: 'Ainiovaaran Kiinteistöt Oy', body: 'The municipal company has 207 flats, mostly in terraced houses, in the centre and in villages such as Aavasaksa, Lohijärvi, Mellakoski and Raanujärvi. You apply online, and the application is valid for six months. The housing secretary answers on 040 521 4925.', href: 'https://ylitornio.fi/asuminen-ja-ymparisto/vuokra-asuminen/', linkLabel: 'Available flats and application', event: 'ylitornio_company' },
          { title: 'Municipal listings', body: 'Private owners advertise homes and plots for rent and for sale here.', href: 'https://ylitornio.fi/asuminen-ja-ymparisto/tonttiporssi/', linkLabel: 'Open the listings', event: 'ylitornio_board' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies in the municipality of Ylitornio.', href: PORTAALIT('Ylitornio'), linkLabel: 'Oikotie, Ylitornio', event: 'oikotie' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: '€8.1 per m² in a subsidised flat.',
        table: {
          caption: 'Average rent €/m²/month, Ylitornio and comparison', head: ['', 'Ylitornio', 'Comparison'],
          rows: [['State-subsidised flats 2026', '8.1', '11.2 Lapland'], ['Private, tenant gets housing allowance', '7.05', '14.04 Finland'], ['Free market, all flats', 'no figure', '13.14 Lapland']],
          foot: 'Varke, housing market review 1/2026 and average rents in November 2026. The free-market figure is from Statistics Finland, 2026Q3.',
        },
        paras: [
          '<strong>Example.</strong> A 55 m² two-room flat costs on average about €446 a month in a subsidised flat (8.1 × 55).',
          'The company does not publish its rents, so ask the housing secretary. Most flats have fibre, and you pay for the internet connection yourself.',
        ],
      },
      kelaMuut('en', 'Ylitornio is in the group “other municipalities”.'),
      {
        id: 'benefits', kicker: 'For newcomers', h2: 'A plot for one euro and a €2,500 baby bonus.',
        bullets: [
          '<strong>The one-euro plot.</strong> In Raanujärvi a plot for a detached house costs one euro, with water, electricity and streets in place. You start with a letter of intent.',
          '<strong>The baby bonus</strong> is €500 a year for the child’s first five years, as long as the family lives in the municipality.',
          '<strong>The deposit</strong> may by law be at most three months’ rent, and it is returned within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Ylitornio'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 12.9 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Jobs', '66.1 percent of jobs are in services.'],
          ['For a work crew', 'In December 2026 the municipality offered a large terraced flat that also suits a work crew.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'Aavapeikko and Lukion päiväkoti in the centre, and family daycare groups in Raanujärvi and Mellakoski. Apply four months ahead.'],
          ['Schools', 'Ainiovaara has grades 1–9 and Mellakoski grades 1–6.'],
          ['After that', 'The upper secondary school is private and is at Parkkitie 1.'],
        ], ['https://ylitornio.fi/kasvatus-ja-opetus/varhaiskasvatus/', 'Apply for daycare (in Finnish)', 'ylitornio_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Mellantie 5, open Mon–Thu from 8 to 16 and Fri from 8 to 15. The phone number depends on where you live.'],
          ['Emergencies', 'At other times call 116117. The hospitals are in Kemi and Rovaniemi.'],
          ['Shops', 'The K-Supermarket building also has the pharmacy, the post office and Alko. There is an S-market too. The swimming hall is being renovated until August 2027.'],
        ], ['https://lapha.fi/ylitornion-yhteystiedot', 'Health services in Ylitornio (in Finnish)', 'lapha_ylitornio']),
        kortti('en', 'liikenne', [
          ['Night train', 'It leaves Helsinki at 20.24 and reaches Ylitornio at 9.12. The return train leaves at 21.23. The timetable is valid until 25 April 2027.'],
          ['Distances', '67 kilometres to Tornio, 87 to Kemi and 110 to Rovaniemi. Kemi airport is 83 kilometres away.'],
          ['Buses', 'Buses run to Tornio, Rovaniemi and Pello. The municipal service picks people up at the door.'],
        ], ['https://ylitornio.fi/asuminen-ja-ymparisto/asuminen-ja-yhteisollisyys/liikenneyhteydet/', 'Transport links (in Finnish)', 'ylitornio_transport']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Ylitornio?', a: 'Ylitornio had 3,673 residents at the end of 2025 (Statistics Finland).' },
      { q: 'How do I apply for a municipal flat in Ylitornio?', a: 'With the online application of Ainiovaaran Kiinteistöt Oy, linked from the municipality’s rental page. It is valid for six months.' },
      { q: 'Can you get a plot in Ylitornio for one euro?', a: 'Yes. The municipality sells plots for detached houses in Raanujärvi for one euro, and water, electricity and streets are in place. You first sign a letter of intent.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A place to stay while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Ylitornio', destination: 'Ylitornio', sid: 'rentals_ylitornio_first_weeks' }, { label: 'Tornio', destination: 'Tornio', sid: 'rentals_ylitornio_tornio' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
