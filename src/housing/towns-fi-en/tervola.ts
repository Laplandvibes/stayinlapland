import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä: OpenSEO 23.12.2026, fi/2246 (Shared/Transfers/…/asumishaut-21-kuntaa.md). */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['terKodia', 'Tervolan Vuokratalot Oy: Vapaat asunnot ja hakemus (luettu 23.12.2026)', 'Tervolan Vuokratalot Oy: Available flats and application (read 23 Dec 2026)', 'https://app.kodia.fi/public/tervolan-vuokratalot-oy/apply'],
  ['terVuokra', 'Tervolan Vuokratalot Oy: Asuntohakemus ja kohteet (luettu 23.12.2026)', 'Tervolan Vuokratalot Oy: Applying and buildings (read 23 Dec 2026)', 'https://www.tervolanvuokratalot.fi/asuntohakemus'],
  ['terTp', 'Tervolan kunnan tilinpäätös 2025', 'Municipality of Tervola: Financial statements 2025', 'https://tervola.fi/wp-content/uploads/2026/06/tilinpaatos-2025.pdf'],
  ['terVauva', 'Tervolan kunnan vauvaraha (luettu 23.12.2026)', 'Municipality of Tervola: Baby bonus (read 23 Dec 2026)', 'https://tervola.fi/varhaiskasvatus-ja-koulutus/tervolan-kunnan-vauvaraha/'],
  ['terKuntalisa', 'Tervolan kunta: Kuntalisä ja asiakasmaksut (luettu 23.12.2026)', 'Municipality of Tervola: Home care supplement and daycare fees (read 23 Dec 2026)', 'https://tervola.fi/varhaiskasvatus-ja-koulutus/kuntalisa/'],
];
const ARKI: readonly Lahde[] = [
  ['terTyo', 'Tervolan kunta: Tietoa Tervolasta (luettu 23.12.2026)', 'Municipality of Tervola: Facts (read 23 Dec 2026)', 'https://tervola.fi/osallistuminen-ja-paatoksenteko/tietoa-tervolasta/'],
  ['terVaka', 'Tervolan kunta: Varhaiskasvatukseen hakeminen (luettu 23.12.2026)', 'Municipality of Tervola: Applying for daycare (read 23 Dec 2026)', 'https://tervola.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/varhaiskasvatukseen-hakeminen/'],
  ['terKoulut', 'Tervolan kunta: Koulut ja oppilasmäärät (15.8.2025)', 'Municipality of Tervola: Schools and pupil numbers (15 Aug 2025)', 'https://tervola.fi/ajankohtaista/tervolan-lukion-opiskelijamaara-nousi-myos-syntyvyys-nayttaa-valoisalta/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['terVr', 'VR: Tervolan asema (luettu 23.12.2026)', 'VR: Tervola station (read 23 Dec 2026)', 'https://www.vr.fi/rautatieasemat-ja-reitit/tervola'],
  ['terBussi', 'Meri-Lapin joukkoliikenne: Seutuliikenteen aikataulut 2026–2027', 'Meri-Lappi public transport: Regional timetables 2026–2027', 'https://meri-lapinjoukkoliikenne.fi/aikataulut-ja-reitit/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Tervola, vapaat asunnot ja vuokrat',
    metaDescription: 'Tervolassa on kunnan 224 vuokra-asuntoa, oma juna-asema ja 6 000 euron vauvaraha. Katso vapaat asunnot, vuokrat, hakuohje ja arjen palvelut.',
    breadcrumb: 'Tervola',
    hero: { eyebrow: 'Tervola, 2 837 asukasta', title: 'Vuokra-asunnot Tervolassa.', subtitle: 'Kemijoen varressa Rovaniemen ja Kemin välissä. Kunnan yhtiöllä on 224 vuokra-asuntoa, ja juna pysähtyy omassa kylässä.' },
    authorNote: 'Asuntojen määrä, vapaat asunnot ja vuokrat Tervolan Vuokratalot Oy:ltä 23.12.2026, etuudet Tervolan kunnalta, muut luvut Varkesta ja Tilastokeskukselta.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Tervolassa asuu 2 837 ihmistä (Tilastokeskus 31.12.2025), ja määrä kasvoi vuodessa 11 hengellä. Kemiin on 45, Tornioon 50 ja Rovaniemelle 75 kilometriä, joten töissä voi käydä kolmessa kaupungissa.',
      'Kunnan yhtiön asunnoista 87 prosenttia oli vuokrattuna vuonna 2025. Vapaita asuntoja on yleensä muutama, ja ne näkyvät yhtiön hakupalvelussa.',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunnan yhtiö ja portaalit.',
        cards: [
          { title: 'Tervolan Vuokratalot Oy', body: 'Kunnan yhtiöllä on 224 asuntoa 20 taloyhtiössä. Hakemus tehdään verkossa ja on voimassa kuusi kuukautta. Täysi-ikäisten hakijoiden luottotiedot tarkistetaan.', href: 'https://app.kodia.fi/public/tervolan-vuokratalot-oy/apply', linkLabel: 'Katso vapaat asunnot', event: 'tervola_company' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset. Hae myös Keminmaasta ja Kemistä, jos työpaikka on siellä.', href: PORTAALIT('Tervola'), linkLabel: 'Oikotie, Tervola', event: 'oikotie' },
          { title: 'Omakotitontti', body: 'Kunnan tontteja on tarjolla jokirannassa ja taajamassa. Vapaat tontit ovat kunnan tonttipörssissä.', href: 'https://tervola.fi/asuminen-ja-rakentaminen/tonttiporssi/', linkLabel: 'Kunnan tonttipörssi', event: 'tervola_plots' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Kaksio noin 565 euroa kuukaudessa.',
        table: {
          caption: 'Vapaita asuntoja 23.12.2026, €/kk', head: ['Asunto', 'Koko', 'Vuokra'],
          rows: [['1h+tk, Hakalantie', '38 m²', '450'], ['2h+kk, Hakalantie', '50 m²', '564'], ['2h+k, Seitasaarentie', '56,5 m²', '570'], ['3h+k, Päiväkodintie', '70 m²', '561']],
          foot: 'Tervolan Vuokratalot Oy, hakupalvelu, luettu 23.12.2026. Hakalantiellä vesiennakko on 27 €/henkilö/kk.',
        },
        paras: [
          'Valtion tukemien asuntojen keskivuokra on Tervolassa 10,2 euroa neliöltä (Varke 2026). Yksityisillä keskivuokra oli 7,77 euroa neliöltä niissä asunnoissa, joiden asukas saa asumistukea (marraskuu 2026).',
        ],
      },
      kelaMuut('fi', 'Tervola kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'edut', kicker: 'Lapsiperheen edut', h2: 'Vauvarahaa 6 000 euroa.',
        bullets: [
          '<strong>Vauvarahaa</strong> maksetaan syntymävuonna 2 000 euroa ja neljänä seuraavana vuonna 1 000 euroa vuodessa.',
          '<strong>Kotihoidon kuntalisä</strong> on 200 euroa kuukaudessa alle kaksivuotiaasta, jota hoidetaan kotona.',
          '<strong>Maksuton varhaiskasvatusvuosi</strong> kuuluu lapselle, joka on ollut kunnan varhaiskasvatuksessa vähintään vuoden.',
          '<strong>Lukiolainen</strong> saa B-kortin ajo-opetuksen maksutta heinäkuuhun 2029 asti. Viranomaismaksut jäävät itselle.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Tervolassa'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 10,4 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Alat', 'Suurimmat yksityiset työnantajat ovat konepajateollisuudessa ja mekaanisessa puunjalostuksessa.'],
          ['Työpaikat', 'Yksityisellä puolella oli 467 ja kunnan ja muun paikallishallinnon palveluksessa 338 työpaikkaa vuonna 2024.'],
        ], ['https://tervola.fi/osallistuminen-ja-paatoksenteko/avoimet-tyopaikat/', 'Kunnan avoimet työpaikat', 'tervola_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkodit', 'Lapinniemen päiväkoti sekä ryhmäperhepäiväkodit kirkonkylässä ja Louella. Paikka haetaan neljä kuukautta ennen tarvetta.'],
          ['Peruskoulut', 'Lapinniemessä ovat kaikki luokat. Louen, Kaisajoen ja Mattisen kouluissa opetetaan kuudenteen luokkaan asti.'],
          ['Lukio ja jatko', 'Tervolassa on lukio, ja Ammattiopisto Lappialla on toimipiste Louella.'],
        ], ['https://tervola.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/varhaiskasvatukseen-hakeminen/', 'Hae päiväkotipaikkaa', 'tervola_daycare']),
        kortti('fi', 'terveys', [
          ['Terveysasema', 'Keskustie 78, ajanvaraus 016 860 4210. Auki maanantaista torstaihin klo 8–16 ja perjantaisin klo 8–14.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Sairaalat ovat Kemissä ja Rovaniemellä.'],
          ['Kaupat', 'K-Market, Sale ja apteekki. Kirjastoon pääsee omatoimisesti joka päivä klo 7–22.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveysaseman tiedot', 'lapha_tervola']),
        kortti('fi', 'liikenne', [
          ['Juna', 'Oma asema on kahden kilometrin päässä keskustasta, Asematie 25.'],
          ['Lentoasema', 'Kemi-Tornion kentälle on noin 40 kilometriä.'],
          ['Bussit', 'Kemiin ja Tornioon ajetaan kouluvuoden arkipäivinä. Kunnan asiointikyyti hakee kerran viikossa, 5 euroa suunta.'],
        ], ['https://www.vr.fi/rautatieasemat-ja-reitit/tervola', 'Tervolan juna-asema', 'tervola_train']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Tervolassa on asukkaita?', a: 'Tervolassa asui 2 837 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Miten Tervolan kunnan vuokra-asuntoa haetaan?', a: 'Tervolan Vuokratalot Oy:n verkkohakemuksella. Hakemus on voimassa kuusi kuukautta, ja luottotiedot tarkistetaan.' },
      { q: 'Kuinka suuri Tervolan vauvaraha on?', a: 'Yhteensä 6 000 euroa. Syntymävuonna maksetaan 2 000 euroa ja neljänä seuraavana vuonna 1 000 euroa vuodessa.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Hotelli näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Kemi', destination: 'Kemi', sid: 'rentals_tervola_kemi' }, { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_tervola_rovaniemi' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Tervola. Free Flats and What They Cost',
    metaDescription: 'Tervola has 224 municipal rental flats, its own railway station and a €6,000 baby bonus. See free flats, rents, how to apply and local services.',
    breadcrumb: 'Tervola',
    hero: { eyebrow: 'Tervola, 2,837 residents', title: 'Rentals in Tervola.', subtitle: 'On the river Kemijoki between Rovaniemi and Kemi. The municipal company has 224 rental flats, and trains stop in the village.' },
    authorNote: 'Flat numbers, available flats and rents from Tervolan Vuokratalot Oy on 23 December 2026, benefits from the Municipality of Tervola, other figures from Varke and Statistics Finland.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Tervola has 2,837 residents (Statistics Finland, 31 Dec 2025), 11 more than a year earlier. Kemi is 45 kilometres away, Tornio 50 and Rovaniemi 75, so you can commute to three cities.',
      'In 2025, 87 percent of the municipal company’s flats were let. A few are usually available, and they show up in the company’s search service.',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The municipal company and the portals.',
        cards: [
          { title: 'Tervolan Vuokratalot Oy', body: 'The municipal company has 224 flats in 20 housing companies. You apply online, and the application is valid for six months. The credit records of adult applicants are checked.', href: 'https://app.kodia.fi/public/tervolan-vuokratalot-oy/apply', linkLabel: 'See available flats', event: 'tervola_company' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies. Search in Keminmaa and Kemi too if you work there.', href: PORTAALIT('Tervola'), linkLabel: 'Oikotie, Tervola', event: 'oikotie' },
          { title: 'A plot for a house', body: 'The municipality has plots on the river bank and in the village. The available ones are listed on its plot page.', href: 'https://tervola.fi/asuminen-ja-rakentaminen/tonttiporssi/', linkLabel: 'Municipal plots (in Finnish)', event: 'tervola_plots' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'Two rooms for about €565 a month.',
        table: {
          caption: 'Available flats on 23 December 2026, €/month', head: ['Flat', 'Size', 'Rent'],
          rows: [['Studio, Hakalantie', '38 m²', '450'], ['Two rooms, Hakalantie', '50 m²', '564'], ['Two rooms, Seitasaarentie', '56.5 m²', '570'], ['Three rooms, Päiväkodintie', '70 m²', '561']],
          foot: 'Tervolan Vuokratalot Oy, search service, read 23 December 2026. On Hakalantie water costs €27 per person a month in advance.',
        },
        paras: [
          'The average rent in state-subsidised flats in Tervola is €10.2 per m² (Varke 2026). With private landlords the average was €7.77 per m² where the tenant gets housing allowance (November 2026).',
        ],
      },
      kelaMuut('en', 'Tervola is in the group “other municipalities”.'),
      {
        id: 'benefits', kicker: 'For families', h2: 'A baby bonus of €6,000.',
        bullets: [
          '<strong>The baby bonus</strong> is €2,000 in the year of birth and €1,000 a year for the next four years.',
          '<strong>The home care supplement</strong> is €200 a month for a child under two who is cared for at home.',
          '<strong>A free year of daycare</strong> is given to a child who has been in municipal daycare for at least a year.',
          '<strong>Upper secondary students</strong> get driving lessons for a car licence free of charge until July 2029. You pay the official fees yourself.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Tervola'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 10.4 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Industries', 'The largest private employers are in engineering and wood processing.'],
          ['Jobs', 'There were 467 jobs in the private sector and 338 in local government in 2024.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'Lapinniemi daycare centre and family daycare groups in Tervola village and Loue. Apply four months ahead.'],
          ['Schools', 'Lapinniemi has all grades. Loue, Kaisajoki and Mattinen teach up to grade six.'],
          ['After that', 'Tervola has an upper secondary school, and vocational college Lappia has a campus in Loue.'],
        ], ['https://tervola.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/varhaiskasvatukseen-hakeminen/', 'Apply for daycare (in Finnish)', 'tervola_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Keskustie 78, appointments on 016 860 4210. Open Mon–Thu from 8 to 16 and Fri from 8 to 14.'],
          ['Emergencies', 'At other times call 116117. The hospitals are in Kemi and Rovaniemi.'],
          ['Shops', 'A K-Market, a Sale and a pharmacy. The self-service library is open daily from 7 to 22.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_tervola']),
        kortti('en', 'liikenne', [
          ['Trains', 'Tervola has its own station two kilometres from the centre, Asematie 25.'],
          ['Airport', 'Kemi-Tornio Airport is about 40 kilometres away.'],
          ['Buses', 'Buses run to Kemi and Tornio on weekdays during the school year. A weekly door-to-door service costs €5 each way.'],
        ], ['https://www.vr.fi/rautatieasemat-ja-reitit/tervola', 'Tervola station (in Finnish)', 'tervola_train']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Tervola?', a: 'Tervola had 2,837 residents at the end of 2025 (Statistics Finland).' },
      { q: 'How do I apply for a municipal flat in Tervola?', a: 'With the online application of Tervolan Vuokratalot Oy. It is valid for six months, and credit records are checked.' },
      { q: 'How big is the baby bonus in Tervola?', a: 'It is €6,000 in total, €2,000 in the year of birth and €1,000 a year for the next four years.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A hotel while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Kemi', destination: 'Kemi', sid: 'rentals_tervola_kemi' }, { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_tervola_rovaniemi' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
