import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä: OpenSEO 23.12.2026, fi/2246: "vuokra-asunnot pelkosenniemi" 110/kk, "vuokra-asunnot pyhätunturi" 50/kk. */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['pelkoVuokra', 'Pelkosenniemen kunta: Kunnan vuokra-asunnot ja hakeminen (luettu 23.12.2026)', 'Municipality of Pelkosenniemi: Municipal rental flats and applying (read 23 Dec 2026)', 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/vuokra-asunnot/kunnan-vuokra-asunnot/'],
  ['pelkoLista', 'Pelkosenniemen Vuokratalot Oy: Vapaat ja vapautuvat asunnot kirkonkylällä (2.11.2026)', 'Pelkosenniemen Vuokratalot Oy: Available flats in the village (2 Nov 2026)', 'https://pelkosenniemi.fi/wp-content/uploads/2026/11/01112026_vuokrattavat.pdf'],
  ['pelkoTa', 'Pelkosenniemen kunnan talousarvio 2027, asuntojen käyttöaste', 'Municipality of Pelkosenniemi: Budget 2027, occupancy of the flats', 'https://pelkosenniemi.fi/wp-content/uploads/2026/12/Talousarvio-2027.pdf'],
  ['pelkoTp', 'Pelkosenniemen kunnan tilinpäätös 2025', 'Municipality of Pelkosenniemi: Financial statements 2025', 'https://pelkosenniemi.fi/wp-content/uploads/2026/06/Pelkosenniemen-kunnan-tilinpaatos-ja-toimintakertomus-2025_hyv.-kvalt-15.6.2026.pdf'],
  ['pelkoAsuminen', 'Pelkosenniemen kunta: Asumisen kehittämissuunnitelma', 'Municipality of Pelkosenniemi: Housing development plan', 'https://pelkosenniemi.fi/wp-content/uploads/2025/02/Asumisen-kehittamissuunnitelma-valtuuston-hyvaksyma.pdf'],
  ['pelkoMuutto', 'Pelkosenniemen kunta: Muuttajalle (luettu 23.12.2026)', 'Municipality of Pelkosenniemi: For newcomers (read 23 Dec 2026)', 'https://pelkosenniemi.fi/muuttajalle/'],
  ['pelkoTontit', 'Pelkosenniemen kunta: Myytävät tontit ja kiinteistöt (luettu 23.12.2026)', 'Municipality of Pelkosenniemi: Plots for sale (read 23 Dec 2026)', 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/tekniset-palvelut/myytavat-tontit-ja-kiinteistot/'],
];
const ARKI: readonly Lahde[] = [
  ['pelkoVaka', 'Pelkosenniemen kunta: Varhaiskasvatus (luettu 23.12.2026)', 'Municipality of Pelkosenniemi: Daycare (read 23 Dec 2026)', 'https://pelkosenniemi.fi/varhaiskasvatus-ja-opetus/varhaiskasvatus/'],
  ['pelkoKoulu', 'Pelkosenniemen koulun lukuvuosisuunnitelma 2025–2026', 'Pelkosenniemi school: Plan for the school year 2025–2026', 'https://pelkosenniemi.fi/wp-content/uploads/2025/12/Lukuvuosisuunnitelma-2025-2026.pdf'],
  ['pelkoPalvelut', 'Pelkosenniemen kunta: Palvelut asukkaalle (luettu 23.12.2026)', 'Municipality of Pelkosenniemi: Services for residents (read 23 Dec 2026)', 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/palvelut-asukkaalle/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['pelkoSaapuminen', 'Pelkosenniemen kunta: Saapuminen, etäisyydet asemalle ja kentälle (luettu 23.12.2026)', 'Municipality of Pelkosenniemi: Getting here, distances to the station and airport (read 23 Dec 2026)', 'https://pelkosenniemi.fi/matkailijalle/saapuminen-pelkosenniemelle/'],
  ['pyhaBussi', 'Pyhä: Bussiyhteydet talvella 2026–2027 (luettu 23.12.2026)', 'Pyhä: Bus connections in winter 2026–2027 (read 23 Dec 2026)', 'https://www.pyha.fi/fi/bussiyhteydet'],
  ['pelkoKyydit', 'Pelkosenniemen kunta: Asiointikyydit 12.8.2026 alkaen', 'Municipality of Pelkosenniemi: Shared taxis from 12 Aug 2026', 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/liikenneyhteydet-ja-liikenneturva/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Pelkosenniemi ja Pyhä, vuokrat ja haku',
    metaDescription: 'Pelkosenniemellä yksiön saa 378 eurolla kuussa, Pyhällä kunnan asunnot ovat lähes aina täynnä. Katso vuokrat, hakuohje, tontit ja arjen palvelut.',
    breadcrumb: 'Pelkosenniemi',
    hero: { eyebrow: 'Pelkosenniemi, 932 asukasta', title: 'Vuokra-asunnot Pelkosenniemellä ja Pyhällä.', subtitle: 'Kirkonkylällä asuntoja on vapaana, Pyhätunturilla niihin jonotetaan. Näin haet molemmista ja tiedät, mitä vuokra maksaa.' },
    authorNote: 'Hakuohje ja vapaat asunnot Pelkosenniemen kunnan sivuilta 23.12.2026, asuntojen käyttöaste kunnan talousarviosta 2027, muut luvut Varkesta ja Tilastokeskukselta.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Pelkosenniemellä asuu 932 ihmistä (Tilastokeskus 31.12.2025), vähiten koko Lapissa. Pyhän uudelta asuinalueelta Kanervikkokadulta on kirkonkylälle 20 ja tunturin keskukseen 4 kilometriä.',
      'Kirkonkylän asunnoista noin 80 prosenttia on vuokrattuna, joten vapaita löytyy. Pyhällä kunnan yhtiöillä on 25 asuntoa, ja niille on kova kysyntä.',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunnan yhtiöt, yksityiset ja portaalit.',
        cards: [
          { title: 'Kunnan vuokra-asunnot', body: 'Kirkonkylän ja Pyhän asunnot haetaan Kairan Isännöinti Oy:n kautta. Haku on jatkuva. Luottotiedot tarkistetaan, ja vakuus on yhden kuukauden vuokra.', href: 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/vuokra-asunnot/kunnan-vuokra-asunnot/', linkLabel: 'Vapaat asunnot ja lomake', event: 'pelko_muni' },
          { title: 'Yksityiset vuokranantajat', body: 'Kunta kokoaa sivulleen yksityisten ilmoituksia. Tunturin mökkejä ja huoneistoja vuokrataan myös kaudeksi.', href: 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/vuokra-asunnot/yksityisten-vuokra-asunnot/', linkLabel: 'Yksityisten ilmoitukset', event: 'pelko_private' },
          { title: 'Oikotie ja Vuokraovi', body: 'Välittäjien ja yksityisten ilmoitukset. Hae myös Kemijärveltä ja Sodankylästä, jos kunnasta ei löydy.', href: PORTAALIT('Pelkosenniemi'), linkLabel: 'Oikotie, Pelkosenniemi', event: 'oikotie' },
          { title: 'Tontti', body: 'Kunnalla on omakoti-, rivitalo- ja kerrostalotontteja. Tontin voi ostaa tai vuokrata 50 vuodeksi.', href: 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/tekniset-palvelut/myytavat-tontit-ja-kiinteistot/', linkLabel: 'Kunnan tontit', event: 'pelko_plots' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Kaksio noin 630 euroa kuukaudessa.',
        table: {
          caption: 'Vapaita asuntoja kirkonkylällä 2.11.2026, €/kk', head: ['Asunto', 'Koko', 'Vuokra'],
          rows: [['1h+kk, Kirkkotie', '28 m²', '378'], ['2h+k, Turjalantie', '60,6 m²', '628'], ['2h+k+s, Tasalantie', '60 m²', '660'], ['3h+k, Turjalantie', '71,4 m²', '740'], ['3h+k+s, Tasalantie', '75 m²', '825']],
          foot: 'Pelkosenniemen Vuokratalot Oy, lista 2.11.2026. Kirkkotien vuokraan kuuluvat vesi ja sähkö, Turjalantien vuokraan vesi.',
        },
        paras: [
          'Valtion tukemien asuntojen keskivuokra on Pelkosenniemellä 11,5 euroa neliöltä (Varke 2026).',
          'Pyhän vuokria kunta ei julkaise listana. Kysy ne Kairan Isännöinnistä, puhelin 040 578 8717. Kysy samalla, kuuluuko lämmitys vuokraan.',
        ],
      },
      kelaMuut('fi', 'Pelkosenniemi kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'pyha', kicker: 'Asunto Pyhältä', h2: 'Tunturissa asunnosta sovitaan ennen töitä.',
        bullets: [
          '<strong>Kysy työnantajalta ensin.</strong> Kausityöhön voi kuulua asunto tai huone.',
          '<strong>Jätä hakemus ajoissa.</strong> Kunnan 25 asuntoa Pyhällä ovat lähes aina täynnä, mutta haku on jatkuva.',
          '<strong>Kirkonkylä on toinen vaihtoehto.</strong> Siellä on vapaita asuntoja ja koulu, terveysasema ja kauppa.',
          '<strong>Kausivuokra</strong> onnistuu usein mökistä tai huoneistosta. Sovi kirjallisesti, mitä sähkö ja siivous maksavat.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Pelkosenniemellä'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 6,6 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Alat', 'Töitä on matkailussa, majoituksessa ja rakentamisessa. Palveluissa on 87 prosenttia työpaikoista.'],
          ['Kunta', 'Kunnassa oli töissä 64 ihmistä vuoden 2025 lopussa.'],
        ], ['https://pelkosenniemi.fi/tyo-ja-yrittajyys/tyonhakijat-ja-tyollisyyspalvelut/', 'Avoimet työpaikat', 'pelko_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkodit', 'Kirkonkylällä ja Pyhällä on omat päiväkodit. Pyhän päiväkoti valmistui vuonna 2025. Paikkaa voi hakea ympäri vuoden.'],
          ['Peruskoulu', 'Kirkonkylän koulussa ovat luokat 1–9. Uusi rakennus otettiin käyttöön vuonna 2023.'],
          ['Lukio', 'Kunnassa ei ole lukiota. Lähimmät ovat Savukoskella, Kemijärvellä ja Sodankylässä.'],
        ], ['https://pelkosenniemi.fi/varhaiskasvatus-ja-opetus/varhaiskasvatus/', 'Hae päiväkotipaikkaa', 'pelko_daycare']),
        kortti('fi', 'terveys', [
          ['Terveysasema', 'Sodankyläntie 202 A, puhelin 040 563 8131. Auki maanantaista torstaihin klo 8–15.30 ja perjantaisin klo 8–14.30.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Kemijärvellä lääkäri päivystää myös viikonloppuisin klo 10–16.'],
          ['Kaupat', 'K-Market on kirkonkylällä ja Pyhällä. Apteekki on kirkonkylällä, ja Pyhän kaupassa on lääkekaappi.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveysaseman tiedot', 'lapha_pelko']),
        kortti('fi', 'liikenne', [
          ['Bussit', 'Rovaniemeltä pääsee Pyhälle talvella neljä kertaa päivässä, suoraan junilta ja lennoilta.'],
          ['Juna ja lento', 'Lähin asema on Kemijärvellä, 52 kilometriä kirkonkylältä. Rovaniemen kentälle on 131 kilometriä.'],
          ['Kylistä', 'Asiointikyyti tuo kylistä kirkonkylälle tiistaisin. Varaa paikka edellisenä iltana klo 18 mennessä.'],
        ], ['https://www.pyha.fi/fi/bussiyhteydet', 'Bussit Pyhälle', 'pyha_bus']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Pelkosenniemellä on asukkaita?', a: 'Pelkosenniemellä asui 932 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Onko Pyhällä vapaita vuokra-asuntoja?', a: 'Harvoin. Kunnan yhtiöillä on Pyhällä 25 asuntoa, ja niille on kova kysyntä. Kirkonkylällä asuntoja on vapaana.' },
      { q: 'Paljonko vuokra-asunto maksaa Pelkosenniemellä?', a: 'Kirkonkylällä vapaa yksiö maksoi 378 euroa ja kaksiot 628–746 euroa kuukaudessa marraskuussa 2026.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Hotelli näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Pyhä', destination: 'Pyhä', sid: 'rentals_pelkosenniemi_pyha' }, { label: 'Kemijärvi', destination: 'Kemijärvi', sid: 'rentals_pelkosenniemi_kemijarvi' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Pelkosenniemi and Pyhä: Rents and How to Apply',
    metaDescription: 'In Pelkosenniemi a studio costs €378 a month, while the municipal flats in Pyhä are nearly always full. See rents, how to apply and local services.',
    breadcrumb: 'Pelkosenniemi',
    hero: { eyebrow: 'Pelkosenniemi, 932 residents', title: 'Rentals in Pelkosenniemi and Pyhä.', subtitle: 'There are flats available in the village, but at the Pyhä ski resort people queue for them. Here is how to apply for both and what rent costs.' },
    authorNote: 'Application advice and available flats from the Municipality of Pelkosenniemi on 23 December 2026, occupancy from its budget 2027, other figures from Varke and Statistics Finland.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Pelkosenniemi has 932 residents (Statistics Finland, 31 Dec 2025), the fewest in Lapland. From Kanervikkokatu, the new housing area in Pyhä, it is 20 kilometres to the village and 4 to the resort centre.',
      'About 80 percent of the flats in the village are let, so some are available. In Pyhä the municipal companies have 25 flats, and demand for them is high.',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'Municipal companies, private landlords and portals.',
        cards: [
          { title: 'Municipal rental flats', body: 'You apply for flats in the village and in Pyhä through Kairan Isännöinti Oy. Applications are open all the time. Credit records are checked, and the deposit is one month’s rent.', href: 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/vuokra-asunnot/kunnan-vuokra-asunnot/', linkLabel: 'Available flats and form (in Finnish)', event: 'pelko_muni' },
          { title: 'Private landlords', body: 'The municipality lists private rentals on its website. Cabins and flats at the resort are also let for the season.', href: 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/vuokra-asunnot/yksityisten-vuokra-asunnot/', linkLabel: 'Private rentals (in Finnish)', event: 'pelko_private' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by agencies and private landlords. Search in Kemijärvi and Sodankylä too if you find nothing here.', href: PORTAALIT('Pelkosenniemi'), linkLabel: 'Oikotie, Pelkosenniemi', event: 'oikotie' },
          { title: 'A plot', body: 'The municipality has plots for houses, terraced houses and blocks of flats. You can buy one or rent it for 50 years.', href: 'https://pelkosenniemi.fi/asuminen-ja-ymparisto/tekniset-palvelut/myytavat-tontit-ja-kiinteistot/', linkLabel: 'Municipal plots (in Finnish)', event: 'pelko_plots' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'Two rooms for about €630 a month.',
        table: {
          caption: 'Available flats in the village on 2 November 2026, €/month', head: ['Flat', 'Size', 'Rent'],
          rows: [['Studio, Kirkkotie', '28 m²', '378'], ['Two rooms, Turjalantie', '60.6 m²', '628'], ['Two rooms, Tasalantie', '60 m²', '660'], ['Three rooms, Turjalantie', '71.4 m²', '740'], ['Three rooms, Tasalantie', '75 m²', '825']],
          foot: 'Pelkosenniemen Vuokratalot Oy, list of 2 November 2026. Water and electricity are included on Kirkkotie, water on Turjalantie.',
        },
        paras: [
          'The average rent in state-subsidised flats in Pelkosenniemi is €11.5 per m² (Varke 2026).',
          'The municipality does not publish rents in Pyhä. Ask Kairan Isännöinti, phone 040 578 8717, and ask at the same time whether heating is included.',
        ],
      },
      kelaMuut('en', 'Pelkosenniemi is in the group “other municipalities”.'),
      {
        id: 'pyha', kicker: 'A flat in Pyhä', h2: 'At the resort, agree on housing before you start work.',
        bullets: [
          '<strong>Ask your employer first.</strong> A seasonal job may come with a flat or a room.',
          '<strong>Apply early.</strong> The municipality’s 25 flats in Pyhä are nearly always full, but you can apply at any time.',
          '<strong>The village is another option.</strong> It has available flats, a school, a health centre and a shop.',
          '<strong>Seasonal leases</strong> are often available for cabins and flats. Agree in writing what electricity and cleaning cost.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Pelkosenniemi'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 6.6 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Industries', 'There is work in tourism, accommodation and construction. Services account for 87 percent of jobs.'],
          ['The municipality', 'It employed 64 people at the end of 2025.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'The village and Pyhä have their own daycare centres. The one in Pyhä opened in 2025. You can apply all year round.'],
          ['School', 'The village school has grades 1–9. The new building opened in 2023.'],
          ['After that', 'There is no upper secondary school. The nearest are in Savukoski, Kemijärvi and Sodankylä.'],
        ], ['https://pelkosenniemi.fi/varhaiskasvatus-ja-opetus/varhaiskasvatus/', 'Apply for daycare (in Finnish)', 'pelko_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Sodankyläntie 202 A, phone 040 563 8131. Open Mon–Thu from 8 to 15.30 and Fri from 8 to 14.30.'],
          ['Emergencies', 'At other times call 116117. In Kemijärvi a doctor is also on call on weekends from 10 to 16.'],
          ['Shops', 'There is a K-Market in the village and in Pyhä. The pharmacy is in the village, and the shop in Pyhä sells common medicines.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_pelko']),
        kortti('en', 'liikenne', [
          ['Buses', 'In winter four buses a day run from Rovaniemi to Pyhä, timed to trains and flights.'],
          ['Train and plane', 'The nearest station is in Kemijärvi, 52 kilometres from the village. Rovaniemi Airport is 131 kilometres away.'],
          ['From the villages', 'A shared taxi brings people to the main village on Tuesdays. Book by 18.00 the evening before.'],
        ], ['https://www.pyha.fi/en/bus-connection', 'Buses to Pyhä', 'pyha_bus']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Pelkosenniemi?', a: 'Pelkosenniemi had 932 residents at the end of 2025 (Statistics Finland).' },
      { q: 'Are there vacant rental flats in Pyhä?', a: 'Rarely. The municipal companies have 25 flats in Pyhä, and demand for them is high. There are flats available in the village.' },
      { q: 'What does a rental flat cost in Pelkosenniemi?', a: 'In the village an available studio cost €378 and two-room flats €628–746 a month in November 2026.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A hotel while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Pyhä', destination: 'Pyhä', sid: 'rentals_pelkosenniemi_pyha' }, { label: 'Kemijärvi', destination: 'Kemijärvi', sid: 'rentals_pelkosenniemi_kemijarvi' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
