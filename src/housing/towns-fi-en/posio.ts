import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä (OpenSEO 23.12.2026, fi/2246): "vuokra-asunnot posio" 320/kk, "posio vuokra-asunnot" 140, "avoimet työpaikat posio" 260. */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['posKodia', 'Posion Taika-Asunnot Oy: Vapaat asunnot ja hakemus (luettu 23.12.2026)', 'Posion Taika-Asunnot Oy: Available flats and application (read 23 Dec 2026)', 'https://app.kodia.fi/public/Posion-Taika-Asunnot-Oy/apply'],
  ['posAsuminen', 'Posion kunta: Asuminen (luettu 23.12.2026)', 'Municipality of Posio: Housing (read 23 Dec 2026)', 'https://www.posio.fi/asuminen/'],
  ['posMuuttajat', 'Posion kunta: Muuttajat ja muuttajapaketti (luettu 23.12.2026)', 'Municipality of Posio: Newcomers and the welcome package (read 23 Dec 2026)', 'https://www.posio.fi/muuttajat/'],
  ['posOpas', 'Posion kunta: Uusi Posiolla, muuttajan opas (2025)', 'Municipality of Posio: Guide for newcomers (2025)', 'https://www.posio.fi/wp-content/uploads/2025/09/Uusi_posiolla.pdf'],
];
const ARKI: readonly Lahde[] = [
  ['posTyo', 'Posion kunta työnantajana (luettu 23.12.2026)', 'Municipality of Posio as an employer (read 23 Dec 2026)', 'https://laura.fi/en/vacancies/posion-kunta'],
  ['posVaka', 'Posion kunta: Varhaiskasvatus (luettu 23.12.2026)', 'Municipality of Posio: Daycare (read 23 Dec 2026)', 'https://www.posio.fi/koulutus/varhaiskasvatus/'],
  ['posLukio', 'Posion lukio (luettu 23.12.2026)', 'Posio upper secondary school (read 23 Dec 2026)', 'https://www.posio.fi/koulutus/posion-lukio/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['posKirjasto', 'Posion kirjasto (luettu 23.12.2026)', 'Posio library (read 23 Dec 2026)', 'https://www.posio.fi/vapaa-aika/kirjasto/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Posio, vapaat asunnot ja vuokrat',
    metaDescription: 'Posiolla yksiön saa reilulla kolmella sadalla ja kolmion noin 630 eurolla. Katso vapaat asunnot, hakuohje, muuttajan edut ja arjen palvelut.',
    breadcrumb: 'Posio',
    hero: { eyebrow: 'Posio, 2 826 asukasta', title: 'Vuokra-asunnot Posiolla.', subtitle: 'Kunnan Taika-Asunnoissa on tilaa, ja uusi asukas saa muuttajapaketin. Lapsiperheelle varhaiskasvatus on maksutonta.' },
    authorNote: 'Vapaat asunnot ja vuokrat Posion Taika-Asunnot Oy:n hakupalvelusta 23.12.2026, muuttajan edut Posion kunnalta, muut luvut Varkesta ja Tilastokeskukselta.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Posiolla asuu 2 826 ihmistä (Tilastokeskus 31.12.2025). Kunta on Rovaniemen ja Kuusamon välissä, ja molempiin pääsee bussilla.',
      'Kunnan tytäryhtiöllä Taika-Asunnoilla on 118 vuokra-asuntoa, ja noin kymmenesosa niistä on yleensä vapaana. Kaikki asunnot ovat jatkuvassa haussa, joten hakemuksen voi jättää milloin vain (posio.fi).',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Taika-Asunnot, koulun asuntola ja portaalit.',
        cards: [
          { title: 'Posion Taika-Asunnot Oy', body: 'Kunnan yhtiön hakupalvelussa näet vapaat asunnot ja vuokrat ja lähetät hakemuksen. Vakuus on yhden kuukauden vuokra. Paperisen hakemuksen voi tulostaa kunnan sivulta.', href: 'https://app.kodia.fi/public/Posion-Taika-Asunnot-Oy/apply', linkLabel: 'Katso vapaat asunnot', event: 'posio_company' },
          { title: 'Koulun asuntola kesällä', body: 'Huoneita vuokrataan kesällä myös kesätyöntekijöille. Yhden hengen huone maksaa 198 ja kahden hengen huone 308 euroa kuukaudessa. Lukiolaiset ovat etusijalla.', href: 'https://www.posio.fi/asuminen/', linkLabel: 'Kunnan asumissivu', event: 'posio_housing' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset. Hae kunnan nimellä Posio.', href: PORTAALIT('Posio'), linkLabel: 'Oikotie, Posio', event: 'oikotie' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Kolmio noin 630 euroa kuukaudessa.',
        table: {
          caption: 'Asuntoja haussa 23.12.2026, €/kk', head: ['Asunto', 'Koko', 'Vuokra'],
          rows: [['1h+kk, Sairaalantie', '33 m²', '340'], ['3h+k+s, Kotitie', '65 m²', '588'], ['3h+k, Koulutie', '80 m²', '624–636'], ['3h+k+s, Miilutie', '77,5 m²', '650']],
          foot: 'Posion Taika-Asunnot Oy, hakupalvelu, luettu 23.12.2026. Vapaat asunnot ja vuokrat vaihtuvat.',
        },
        paras: [
          'Valtion tukemien asuntojen keskivuokra on Posiolla 10,0 euroa neliöltä (Varke 2026). Yksityisillä keskivuokra oli 8,85 euroa neliöltä niissä asunnoissa, joiden asukas saa asumistukea (marraskuu 2026).',
          'Sairaalantie 3:n yksiöt on varattu yli 65-vuotiaille. Kysy muista kalustetuista asunnoista suoraan yhtiöltä.',
        ],
      },
      kelaMuut('fi', 'Posio kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'edut', kicker: 'Muuttajan edut', h2: 'Tervetuliaispaketti ja vauvaraha.',
        bullets: [
          '<strong>Muuttajapaketin</strong> voi hakea kuuden kuukauden kuluessa vakituisesta muutosta. Siinä on esimerkiksi kuukauden kuntosalikortti ja 40 euron lahjakortti kansalaisopistoon.',
          '<strong>Vauvarahaa</strong> kunta maksaa 2 000 euroa lapsen kolmen ensimmäisen vuoden aikana.',
          '<strong>Varhaiskasvatus</strong> on perheille maksutonta.',
          '<strong>Tontteja</strong> on myynnissä Kirintövaarassa ja Jakkarasaaressa.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Posiolla'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 13,3 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Työnantajat', 'Suurimpia ovat Posion kunta, terveyspalveluja tarjoava Coronaria ja keramiikkayritys Pentik.'],
          ['Työpaikat', 'Työpaikoista 71,2 prosenttia on palveluissa.'],
        ], ['https://www.posio.fi/tyopaikat/', 'Kunnan avoimet työpaikat', 'posio_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkoti', 'Posion päiväkoti on osoitteessa Aholantie 6. Paikka haetaan neljä kuukautta ennen aloitusta.'],
          ['Peruskoulu', 'Luokat 1–9 ovat yhdessä koulussa Koulutiellä, ja oppilaita on 143.'],
          ['Lukio', 'Lukio on samassa osoitteessa. Sen painotukset ovat keramiikka ja liikunta, ja koululla on oma asuntola.'],
        ], ['https://www.posio.fi/koulutus/varhaiskasvatus/paivahoito/', 'Hae päiväkotipaikkaa', 'posio_daycare']),
        kortti('fi', 'terveys', [
          ['Terveyskeskus', 'Sairaalantie 2 A, arkisin klo 8–16. Ajanvaraus numerosta 016 439 300 arkisin klo 8–11.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Lapin keskussairaala on Rovaniemellä.'],
          ['Kaupat', 'K-Market Muikku, S-market Ahola ja apteekki. Kirjastoon pääsee omatoimisesti joka päivä klo 20 asti.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveyskeskuksen tiedot', 'lapha_posio']),
        kortti('fi', 'liikenne', [
          ['Lentoasema', 'Lähin on Kuusamossa, 59 kilometrin päässä. Rovaniemelle on 132 kilometriä.'],
          ['Juna', 'Lähimmät asemat ovat Kemijärvellä (97 km) ja Rovaniemellä (132 km).'],
          ['Bussit', 'Posiolle pääsee bussilla Rovaniemeltä ja Kuusamosta.'],
        ], ['https://www.posio.fi/wp-content/uploads/2025/09/Uusi_posiolla.pdf', 'Muuttajan opas (pdf)', 'posio_guide']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Posiolla on asukkaita?', a: 'Posiolla asui 2 826 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Mitä vuokra-asunto maksaa Posiolla?', a: 'Taika-Asuntojen haussa oli 23.12.2026 esimerkiksi 33 neliön yksiö 340 eurolla ja 80 neliön kolmio 624 eurolla kuukaudessa.' },
      { q: 'Mitä etuja Posiolle muuttava saa?', a: 'Uusi asukas voi hakea muuttajapaketin kuuden kuukauden kuluessa muutosta. Lapsiperheille varhaiskasvatus on maksutonta, ja vauvarahaa maksetaan 2 000 euroa kolmen vuoden aikana.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Majoitus näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Posio', destination: 'Posio', sid: 'rentals_posio_first_weeks' }, { label: 'Kuusamo', destination: 'Kuusamo', sid: 'rentals_posio_kuusamo' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Posio: Free Flats and What They Cost',
    metaDescription: 'In Posio a studio costs a little over €300 and a three-room flat about €630. See the free flats, how to apply, benefits for newcomers and services.',
    breadcrumb: 'Posio',
    hero: { eyebrow: 'Posio, 2,826 residents', title: 'Rentals in Posio.', subtitle: 'The municipal Taika-Asunnot has room, and every new resident can claim a welcome package. Daycare is free for families.' },
    authorNote: 'Available flats and rents from the search service of Posion Taika-Asunnot Oy on 23 December 2026, newcomer benefits from the Municipality of Posio, other figures from Varke and Statistics Finland.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Posio has 2,826 residents (Statistics Finland, 31 Dec 2025). It lies between Rovaniemi and Kuusamo, and buses run to both.',
      'The municipal company Taika-Asunnot has 118 rental flats, and about a tenth of them are usually vacant. All flats are open for applications all the time, so you can apply whenever you like (posio.fi).',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'Taika-Asunnot, the school residence and the portals.',
        cards: [
          { title: 'Posion Taika-Asunnot Oy', body: 'The municipal company’s search service shows available flats and rents, and you send the application there. The deposit is one month’s rent. A paper form can be printed from the municipality’s page.', href: 'https://app.kodia.fi/public/Posion-Taika-Asunnot-Oy/apply', linkLabel: 'See available flats', event: 'posio_company' },
          { title: 'The school residence in summer', body: 'Rooms are also let to summer workers. A single room costs €198 and a double room €308 a month. Students of the upper secondary school come first.', href: 'https://www.posio.fi/asuminen/', linkLabel: 'Municipal housing page', event: 'posio_housing' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies in the municipality of Posio.', href: PORTAALIT('Posio'), linkLabel: 'Oikotie, Posio', event: 'oikotie' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'Three rooms for about €630 a month.',
        table: {
          caption: 'Flats listed on 23 December 2026, €/month', head: ['Flat', 'Size', 'Rent'],
          rows: [['Studio, Sairaalantie', '33 m²', '340'], ['Three rooms, sauna, Kotitie', '65 m²', '588'], ['Three rooms, Koulutie', '80 m²', '624–636'], ['Three rooms, sauna, Miilutie', '77.5 m²', '650']],
          foot: 'Posion Taika-Asunnot Oy, search service, read 23 December 2026. The available flats and rents change.',
        },
        paras: [
          'The average rent in state-subsidised flats in Posio is €10.0 per m² (Varke 2026). With private landlords the average was €8.85 per m² where the tenant gets housing allowance (November 2026).',
          'The studios at Sairaalantie 3 are reserved for people over 65. Ask the company directly about other furnished flats.',
        ],
      },
      kelaMuut('en', 'Posio is in the group “other municipalities”.'),
      {
        id: 'benefits', kicker: 'For newcomers', h2: 'A welcome package and a baby bonus.',
        bullets: [
          '<strong>The welcome package</strong> can be claimed within six months of moving permanently. It includes a one-month gym card and a €40 voucher for the adult education centre.',
          '<strong>The baby bonus</strong> is €2,000, paid over the child’s first three years.',
          '<strong>Daycare</strong> is free for families.',
          '<strong>Plots</strong> are for sale in Kirintövaara and Jakkarasaari.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Posio'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 13.3 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Employers', 'The largest include the municipality, the health care provider Coronaria and the ceramics company Pentik.'],
          ['Jobs', '71.2 percent of jobs are in services.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'Posio daycare centre is at Aholantie 6. Apply four months before you start.'],
          ['School', 'Grades 1–9 share one school on Koulutie with 143 pupils.'],
          ['After that', 'The upper secondary school is at the same address. It focuses on ceramics and sports and has its own residence.'],
        ], ['https://www.posio.fi/koulutus/varhaiskasvatus/paivahoito/', 'Apply for daycare (in Finnish)', 'posio_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Sairaalantie 2 A, weekdays from 8 to 16. Appointments on 016 439 300 on weekdays from 8 to 11.'],
          ['Emergencies', 'At other times call 116117. Lapland Central Hospital is in Rovaniemi.'],
          ['Shops', 'K-Market Muikku, S-market Ahola and a pharmacy. The self-service library is open daily until 20.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_posio']),
        kortti('en', 'liikenne', [
          ['Airport', 'The nearest is in Kuusamo, 59 kilometres away. Rovaniemi is 132 kilometres away.'],
          ['Trains', 'The nearest stations are in Kemijärvi (97 km) and Rovaniemi (132 km).'],
          ['Buses', 'You can reach Posio by bus from Rovaniemi and Kuusamo.'],
        ], ['https://www.posio.fi/wp-content/uploads/2025/09/Uusi_posiolla.pdf', 'Guide for newcomers (pdf, in Finnish)', 'posio_guide']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Posio?', a: 'Posio had 2,826 residents at the end of 2025 (Statistics Finland).' },
      { q: 'What does a rental flat cost in Posio?', a: 'On 23 December 2026 Taika-Asunnot listed a 33 m² studio for €340 and an 80 m² three-room flat for €624 a month.' },
      { q: 'What does a newcomer to Posio get?', a: 'New residents can claim a welcome package within six months of moving. Daycare is free for families, and the baby bonus is €2,000 over three years.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A place to stay while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Posio', destination: 'Posio', sid: 'rentals_posio_first_weeks' }, { label: 'Kuusamo', destination: 'Kuusamo', sid: 'rentals_posio_kuusamo' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
