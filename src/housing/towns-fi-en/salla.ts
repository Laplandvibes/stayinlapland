import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä: OpenSEO 23.12.2026, fi/2246 (Shared/Transfers/…/asumishaut-21-kuntaa.md). */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['salVuokra', 'Sallan kunta: Sallan Vuokratalot Oy (luettu 23.12.2026)', 'Municipality of Salla: Sallan Vuokratalot Oy (read 23 Dec 2026)', 'https://www.salla.fi/palvelut/asuminen-rakentaminen-ja-ymparisto/sallan-vuokratalot-oy/'],
  ['salTa', 'Sallan kunnan talousarvio 2026', 'Municipality of Salla: Budget 2026', 'https://www.salla.fi/wp-content/uploads/2026/01/Talousarviokirja-2026-kv-09122025-lopullinen-hyvaksymismerkinnoin.pdf'],
  ['salMuutto', 'Sallan kunta: Mitä jos muuttaisit Sallaan (luettu 23.12.2026)', 'Municipality of Salla: What if you moved to Salla (read 23 Dec 2026)', 'https://www.salla.fi/info/mita-jos-muuttaisit-sallaan/'],
  ['salTontit', 'Sallan kunta: Myytävät tontit kirkonkylässä 2026', 'Municipality of Salla: Plots for sale 2026', 'https://www.salla.fi/wp-content/uploads/2025/12/Myytavat_tontit_kk_2026.pdf'],
];
const ARKI: readonly Lahde[] = [
  ['salYrit', 'Sallan kunta: Suurimmat työnantajat (luettu 23.12.2026)', 'Municipality of Salla: Largest employers (read 23 Dec 2026)', 'https://www.salla.fi/elinvoima/yrityspalvelut/yrittajaksi-sallaan/'],
  ['salKoulu', 'Sallan kunta: Perusopetus ja lukio (luettu 23.12.2026)', 'Municipality of Salla: Schools (read 23 Dec 2026)', 'https://www.salla.fi/palvelut/sivistys-ja-koulutuspalvelut/perusopetus/'],
  ['salVaka', 'Sallan kunta: Varhaiskasvatus (luettu 23.12.2026)', 'Municipality of Salla: Daycare (read 23 Dec 2026)', 'https://www.salla.fi/palvelut/sivistys-ja-koulutuspalvelut/varhaiskasvatus/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['salKulku', 'Sallan kunta: Kulkuyhteydet (luettu 23.12.2026)', 'Municipality of Salla: Transport (read 23 Dec 2026)', 'https://www.salla.fi/palvelut/asuminen-rakentaminen-ja-ymparisto/kulkuyhteydet/'],
  ['salVisit', 'Visit Salla: Sijainti ja yhteydet (luettu 23.12.2026)', 'Visit Salla: Location and connections (read 23 Dec 2026)', 'https://www.visitsalla.fi/saavu-sallaan/sijainti-ja-yhteydet/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Salla, vuokrat ja hakuohje',
    metaDescription: 'Sallassa on kunnan yhtiön 243 vuokra-asuntoa, ja vapaita löytyy yleensä heti. Katso hakuohje, vuokrataso, asukkaan edut, koulut ja terveys.',
    breadcrumb: 'Salla',
    hero: { eyebrow: 'Salla, 3 231 asukasta', title: 'Vuokra-asunnot Sallassa.', subtitle: 'Kunnan yhtiöllä on 243 asuntoa ja kunnalla lisäksi omia. Keväällä tyhjiä oli yli kaksikymmentä ja hakijoita yksi.' },
    authorNote: 'Asuntojen määrä ja hakuohje Sallan kunnalta, vuokrat Varkesta ja Tilastokeskukselta. Tarkistettu 23.12.2026.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Sallassa asuu 3 231 ihmistä (Tilastokeskus 31.12.2025). Kaupat, koulut ja terveyskeskus ovat kirkonkylällä, ja matkailun työpaikat ovat Sallatunturilla.',
      'Asunnon saa täältä nopeasti. Huhtikuussa 2026 valtion tukemissa vuokra-asunnoissa oli 22 tyhjää asuntoa ja yksi hakija (Varke).',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Sallan Vuokratalot hoitaa myös kunnan asunnot.',
        cards: [
          { title: 'Sallan Vuokratalot Oy', body: 'Kunnan yhtiöllä on 243 vuokrahuoneistoa 17 kiinteistössä. Se vuokraa myös kunnan omat asunnot, jotka ovat pääosin kirkonkylällä. Hakemuksen voi tehdä verkossa tai paperilla. Vakuus on yhtiössä 300 euroa ja kunnan asunnoissa 200 euroa.', href: 'https://www.salla.fi/palvelut/asuminen-rakentaminen-ja-ymparisto/sallan-vuokratalot-oy/', linkLabel: 'Kohteet ja hakemus', event: 'salla_company' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset. Hae kunnan nimellä Salla.', href: PORTAALIT('Salla'), linkLabel: 'Oikotie, Salla', event: 'oikotie' },
          { title: 'Omakotitontti', body: 'Kirkonkylän Luomukylässä 900 neliön tontti maksaa 3 320 euroa, tai sen voi vuokrata 132,80 eurolla vuodessa. Liittymät maksetaan erikseen.', href: 'https://www.salla.fi/info/mita-jos-muuttaisit-sallaan/', linkLabel: 'Muuttajan sivu', event: 'salla_newcomer' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Tuetussa asunnossa 10 euroa neliöltä.',
        table: {
          caption: 'Keskivuokra €/m²/kk, Salla ja vertailu', head: ['', 'Salla', 'Vertailu'],
          rows: [['Valtion tukemat asunnot 2026', '10,0', '11,2 Lappi'], ['Yksityiset, asukas saa asumistukea', '10,59', '14,04 koko maa'], ['Tavalliset vuokra-asunnot', 'ei tilastoa', '13,14 Lappi']],
          foot: 'Varke, asuntomarkkinakatsaus 1/2026 ja keskivuokrat marraskuussa 2026. Tavallisten vuokra-asuntojen luku on Tilastokeskukselta, heinä-, elo- ja syyskuu 2026.',
        },
        paras: [
          '<strong>Esimerkki.</strong> 50 neliön kaksio maksaa tuetussa asunnossa keskimäärin noin 500 euroa kuukaudessa (10,0 × 50).',
          'Yhtiö ei julkaise asuntojen vuokria sivuillaan, joten kysy hinta ennen hakemusta. Vesi ja sähkö tulevat yleensä päälle.',
        ],
      },
      kelaMuut('fi', 'Salla kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'edut', kicker: 'Asukkaan edut', h2: 'Kylpylä puoleen hintaan.',
        bullets: [
          '<strong>Kylpylään</strong> kuntalainen pääsee puoleen hintaan.',
          '<strong>Rinteen kausikortti</strong> maksaa koululaiselle ja opiskelijalle 20 euroa.',
          '<strong>Vauvaraha</strong> on 500 euroa lapselta. Sitä haetaan syntymää seuraavan vuoden tammikuussa.',
          '<strong>Vakuus</strong> saa lain mukaan olla enintään kolmen kuukauden vuokra, ja se palautetaan 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Sallassa'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 14,1 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Työnantajat', 'Suurimpia ovat Sallan kunta, Sallatunturin matkailuyritykset sekä rajavartio- ja tullilaitos.'],
          ['Työpaikat', 'Työpaikoista 82,8 prosenttia on palveluissa.'],
        ], ['https://www.salla.fi/elinvoima/tyollisyys-ja-maahanmuuttopalvelut/avoimet-tyopaikat/', 'Avoimet työpaikat Sallassa', 'salla_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkoti', 'Kinttalanharjun varhaiskasvatuskeskus kirkonkylällä. Siellä on myös vuorohoitoa.'],
          ['Peruskoulut', 'Kirkonkylän koulussa ovat luokat 1–6 ja Sallatunturin koulussa luokat 7–9, molemmat samassa koulukeskuksessa. Oppilaita on noin 200.'],
          ['Lukio', 'Sallan lukiolla on oma asuntola.'],
        ], ['https://www.salla.fi/palvelut/sivistys-ja-koulutuspalvelut/varhaiskasvatus/', 'Hae päiväkotipaikkaa', 'salla_daycare']),
        kortti('fi', 'terveys', [
          ['Terveyskeskus', 'Jungintie 3, ajanvaraus 040 521 0028. Auki maanantaista torstaihin klo 8–16 ja perjantaisin klo 8–15.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Lapin keskussairaala on Rovaniemellä.'],
          ['Kaupat', 'S-market Erätuli, K-Market Salla ja apteekki. Kirjastoon pääsee omatoimisesti joka päivä klo 7–20.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveyskeskuksen tiedot', 'lapha_salla']),
        kortti('fi', 'liikenne', [
          ['Juna', 'Lähin asema on Kemijärvellä, 65 kilometrin päässä.'],
          ['Lentoasema', 'Kuusamoon on 110 ja Rovaniemelle 150 kilometriä.'],
          ['Bussit', 'Sallaan ja Sallasta kulkee bussi joka päivä, arkipyhiä lukuun ottamatta. Kylistä pääsee kirkolle kunnan palveluliikenteellä.'],
        ], ['https://www.salla.fi/palvelut/asuminen-rakentaminen-ja-ymparisto/kulkuyhteydet/', 'Kunnan kulkuyhteydet', 'salla_transport']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Sallassa on asukkaita?', a: 'Sallassa asui 3 231 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Miten Sallan kunnan vuokra-asuntoa haetaan?', a: 'Sallan Vuokratalot Oy:n hakemuksella verkossa tai paperilla. Sama yhtiö vuokraa myös kunnan omat asunnot.' },
      { q: 'Onko Sallassa vapaita vuokra-asuntoja?', a: 'Yleensä on. Huhtikuussa 2026 valtion tukemissa vuokra-asunnoissa oli 22 tyhjää asuntoa ja yksi hakija (Varke).' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Majoitus näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Sallatunturi', destination: 'Salla', sid: 'rentals_salla_first_weeks' }, { label: 'Kemijärvi', destination: 'Kemijärvi', sid: 'rentals_salla_kemijarvi' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Salla: Rents and How to Apply',
    metaDescription: 'Salla’s municipal company has 243 rental flats, and some are usually free at once. See how to apply, rent levels, local benefits, schools and health.',
    breadcrumb: 'Salla',
    hero: { eyebrow: 'Salla, 3,231 residents', title: 'Rentals in Salla.', subtitle: 'The municipal company has 243 flats and the municipality some of its own. In spring over twenty stood empty, with one applicant.' },
    authorNote: 'Flat numbers and application rules from the Municipality of Salla, rents from Varke and Statistics Finland. Checked 23 December 2026.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Salla has 3,231 residents (Statistics Finland, 31 Dec 2025). The shops, schools and health centre are in Salla village, and the tourism jobs are at the Sallatunturi fell.',
      'You can find a flat here quickly. In April 2026 there were 22 empty state-subsidised flats and one applicant (Varke).',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'Sallan Vuokratalot also lets the municipality’s flats.',
        cards: [
          { title: 'Sallan Vuokratalot Oy', body: 'The municipal company has 243 rental flats in 17 properties. It also lets the municipality’s own flats, most of them in Salla village. You can apply online or on paper. The deposit is €300 with the company and €200 in the municipality’s flats.', href: 'https://www.salla.fi/palvelut/asuminen-rakentaminen-ja-ymparisto/sallan-vuokratalot-oy/', linkLabel: 'Flats and application', event: 'salla_company' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies in the municipality of Salla.', href: PORTAALIT('Salla'), linkLabel: 'Oikotie, Salla', event: 'oikotie' },
          { title: 'A plot for a house', body: 'In Luomukylä in Salla village a 900 m² plot costs €3,320, or you can rent it for €132.80 a year. Utility connections are paid for separately.', href: 'https://www.salla.fi/info/mita-jos-muuttaisit-sallaan/', linkLabel: 'Page for newcomers', event: 'salla_newcomer' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: '€10 per m² in a subsidised flat.',
        table: {
          caption: 'Average rent €/m²/month, Salla and comparison', head: ['', 'Salla', 'Comparison'],
          rows: [['State-subsidised flats 2026', '10.0', '11.2 Lapland'], ['Private, tenant gets housing allowance', '10.59', '14.04 Finland'], ['Free market, all flats', 'no figure', '13.14 Lapland']],
          foot: 'Varke, housing market review 1/2026 and average rents in November 2026. The free-market figure is from Statistics Finland, 2026Q3.',
        },
        paras: [
          '<strong>Example.</strong> A 50 m² two-room flat costs on average about €500 a month in a subsidised flat (10.0 × 50).',
          'The company does not publish its rents, so ask for the price before you apply. Water and electricity usually come on top.',
        ],
      },
      kelaMuut('en', 'Salla is in the group “other municipalities”.'),
      {
        id: 'benefits', kicker: 'For residents', h2: 'The spa at half price.',
        bullets: [
          '<strong>The spa</strong> is half price for residents.',
          '<strong>A season pass</strong> for the slopes costs pupils and students €20.',
          '<strong>The baby bonus</strong> is €500 per child. You apply in January of the year after the birth.',
          '<strong>The deposit</strong> may by law be at most three months’ rent, and it is returned within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Salla'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 14.1 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Employers', 'The largest are the municipality, the tourism companies at Sallatunturi, and the border guard and customs.'],
          ['Jobs', '82.8 percent of jobs are in services.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'The Kinttalanharju daycare centre in Salla village. It also offers shift care.'],
          ['Schools', 'Kirkonkylä school has grades 1–6 and Sallatunturi school grades 7–9, both in the same school centre. There are about 200 pupils.'],
          ['After that', 'Salla upper secondary school has its own residence.'],
        ], ['https://www.salla.fi/palvelut/sivistys-ja-koulutuspalvelut/varhaiskasvatus/', 'Apply for daycare (in Finnish)', 'salla_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Jungintie 3, appointments on 040 521 0028. Open Mon–Thu from 8 to 16 and Fri from 8 to 15.'],
          ['Emergencies', 'At other times call 116117. Lapland Central Hospital is in Rovaniemi.'],
          ['Shops', 'S-market Erätuli, K-Market Salla and a pharmacy. The self-service library is open daily from 7 to 20.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_salla']),
        kortti('en', 'liikenne', [
          ['Trains', 'The nearest station is in Kemijärvi, 65 kilometres away.'],
          ['Airport', 'Kuusamo is 110 kilometres away and Rovaniemi 150.'],
          ['Buses', 'A bus runs to and from Salla every day except public holidays. The municipal service brings people in from the villages.'],
        ], ['https://www.salla.fi/palvelut/asuminen-rakentaminen-ja-ymparisto/kulkuyhteydet/', 'Transport links (in Finnish)', 'salla_transport']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Salla?', a: 'Salla had 3,231 residents at the end of 2025 (Statistics Finland).' },
      { q: 'How do I apply for a municipal flat in Salla?', a: 'With the application of Sallan Vuokratalot Oy, online or on paper. The same company lets the municipality’s own flats.' },
      { q: 'Are there vacant rental flats in Salla?', a: 'Usually yes. In April 2026 there were 22 empty state-subsidised flats and one applicant (Varke).' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A place to stay while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Sallatunturi', destination: 'Salla', sid: 'rentals_salla_first_weeks' }, { label: 'Kemijärvi', destination: 'Kemijärvi', sid: 'rentals_salla_kemijarvi' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
