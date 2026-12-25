import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä: OpenSEO 23.12.2026, fi/2246 (Shared/Transfers/…/asumishaut-21-kuntaa.md). */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['utsVuokra', 'Utsjoen kunta: Vuokra-asunnot (luettu 23.12.2026)', 'Municipality of Utsjoki: Rental flats (read 23 Dec 2026)', 'https://www.utsjoki.fi/asuminen-ja-ymparisto-2/vuokra-asunnot/'],
  ['utsMuuttaja', 'Utsjoen kunta: Asunnot muuttajalle (luettu 23.12.2026)', 'Municipality of Utsjoki: Homes for newcomers (read 23 Dec 2026)', 'https://www.utsjoki.fi/asunnot-muuttajalle/'],
  ['utsHyvitys', 'Utsjoen kunta: Opintolainahyvitys ja ehdot (elokuu 2026)', 'Municipality of Utsjoki: Student loan compensation (August 2026)', 'https://www.utsjoki.fi/opintolainahyvitys/'],
  ['utsTontit', 'Utsjoen kunta: Tontit ja rakennuspaikat (luettu 23.12.2026)', 'Municipality of Utsjoki: Plots (read 23 Dec 2026)', 'https://www.utsjoki.fi/tontit-ja-rakennuspaikat/'],
  ['utsKh', 'Utsjoen kunnanhallitus 28.1.2026: vuokra-asuntojen tilanne', 'Utsjoki municipal board, 28 Jan 2026: Rental housing situation', 'https://www.utsjoki.fi/wp-content/uploads/2026/01/kunnanhallitus28-1-2026poytakirja.pdf'],
];
const ARKI: readonly Lahde[] = [
  ['utsTp', 'Utsjoen kunnan tilinpäätös 2025', 'Municipality of Utsjoki: Financial statements 2025', 'https://www.utsjoki.fi/wp-content/uploads/2026/03/tilinpaatos-2025-utsjoen-kunta-4.pdf'],
  ['utsKoulut', 'Utsjoen kunta: Esi- ja perusopetus (luettu 23.12.2026)', 'Municipality of Utsjoki: Schools (read 23 Dec 2026)', 'https://www.utsjoki.fi/kasvatus-ja-koulutus/esi-ja-perusopetus/'],
  ['utsVaka', 'Utsjoen kunta: Varhaiskasvatus (luettu 23.12.2026)', 'Municipality of Utsjoki: Daycare (read 23 Dec 2026)', 'https://www.utsjoki.fi/kasvatus-ja-koulutus/varhaiskasvatus/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['utsApteekki', 'Ivalon apteekki: Palvelupisteet Utsjoella (luettu 23.12.2026)', 'Ivalo pharmacy: Service points in Utsjoki (read 23 Dec 2026)', 'https://www.ivalonapteekki.fi/utsjoki-uulan-saasto'],
  ['utsYhteydet', 'Explore Utsjoki: Yhteydet ja kaupat (luettu 23.12.2026)', 'Explore Utsjoki: Connections and shops (read 23 Dec 2026)', 'https://exploreutsjoki.fi/yhteydet/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Utsjoki, Karigasniemi ja Nuorgam',
    metaDescription: 'Utsjoella vuokra-asuntoa haetaan kunnalta kolmesta kylästä. Katso hakuohje, vuokrataso, opintolainan hyvitys, koulut saameksi ja suomeksi ja yhteydet.',
    breadcrumb: 'Utsjoki',
    hero: { eyebrow: 'Utsjoki, 1 112 asukasta', title: 'Vuokra-asunnot Utsjoella.', subtitle: 'Suomen pohjoisin kunta, jossa asutaan kolmessa kylässä Tenon varrella. Vastavalmistunut voi saada kunnalta lähes 6 000 euroa opintolainaansa.' },
    authorNote: 'Hakuohje ja etuudet Utsjoen kunnalta, vuokrat Varkesta ja Tilastokeskukselta. Tarkistettu 23.12.2026.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Utsjoella asuu 1 112 ihmistä (Tilastokeskus 31.12.2025), ja kylät ovat Utsjoki, Karigasniemi ja Nuorgam. Jokaisessa on koulu, päiväkoti ja kauppa.',
      'Kunnan vuokra-asunnot ovat enimmäkseen käytössä, eikä uusia ole suunnitteilla lähiaikoina (kunnanhallitus 28.1.2026). Jätä hakemus ajoissa ja kysy asunnosta myös työnantajalta.',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunnan yhtiö, portaalit ja oma tontti.',
        cards: [
          { title: 'Kiinteistö Oy Ringinvatro', body: 'Yhtiö hoitaa kunnan vuokra-asuntoja Utsjoen kirkonkylällä, Karigasniemessä ja Nuorgamissa. Hakemus tehdään kunnan sivuilla ja on voimassa kolme kuukautta.', href: 'https://www.utsjoki.fi/vuokra-asuntohakemus/', linkLabel: 'Tee asuntohakemus', event: 'utsjoki_company' },
          { title: 'Lukiolaisen soluasunto', body: 'Kauempaa tuleva lukiolainen saa soluasunnon, jonka vuokra on 399 euroa kuukaudessa. Oppivelvolliselle asuminen on maksutonta, ja vesi ja sähkö kuuluvat hintaan.', href: 'https://www.utsjoki.fi/kasvatus-ja-koulutus/lukio/asuminen-ja-vapaa-aika/', linkLabel: 'Lukiolaisen asuminen', event: 'utsjoki_student' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset. Hae kunnan nimellä Utsjoki.', href: PORTAALIT('Utsjoki'), linkLabel: 'Oikotie, Utsjoki', event: 'oikotie' },
          { title: 'Omakotitontti', body: 'Asuintontti maksaa 2,90 euroa neliöltä, tai sen voi vuokrata kuudella prosentilla hinnasta vuodessa. Talo on rakennettava kahdessa vuodessa.', href: 'https://www.utsjoki.fi/tontit-ja-rakennuspaikat/', linkLabel: 'Vapaat tontit', event: 'utsjoki_plots' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Yksityisillä keskimäärin 8,80 euroa neliöltä.',
        table: {
          caption: 'Keskivuokra €/m²/kk, Utsjoki ja vertailu', head: ['', 'Utsjoki', 'Vertailu'],
          rows: [['Yksityiset, asukas saa asumistukea', '8,80', '14,04 koko maa'], ['Tavalliset vuokra-asunnot', 'ei tilastoa', '13,14 Lappi']],
          foot: 'Varke, keskivuokrat marraskuussa 2026 (14 ruokakuntaa). Tavallisten vuokra-asuntojen luku on Tilastokeskukselta, heinä-, elo- ja syyskuu 2026.',
        },
        paras: [
          'Kunta ei julkaise asuntojensa vuokria, joten kysy hinta ennen hakemusta. Kysy samalla, sisältyvätkö lämmitys ja vesi vuokraan.',
        ],
      },
      kelaMuut('fi', 'Utsjoki kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'edut', kicker: 'Muuttajan edut', h2: 'Opintolainasta takaisin enintään 5 800 euroa.',
        bullets: [
          '<strong>Kuka saa.</strong> Vastavalmistunut, joka muuttaa Utsjoelle ja tekee täällä töitä. Sama etu on Inarissa ja Sodankylässä.',
          '<strong>Paljonko.</strong> Ensimmäisenä vuonna 2 600 euroa ja kahtena seuraavana 1 600 euroa vuodessa, enintään 60 prosenttia lainasta.',
          '<strong>Milloin.</strong> Hakemuksia käsitellään aikaisintaan 1.1.2027.',
          '<strong>Vakuus</strong> saa lain mukaan olla enintään kolmen kuukauden vuokra, ja se palautetaan 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Utsjoella'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 7,4 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Työpaikat', 'Työpaikkoja on 440. Niistä 200 on julkisissa ja 140 yksityisissä palveluissa.'],
          ['Kunta', 'Kunnassa on töissä 84 ihmistä.'],
        ], ['https://www.utsjoki.fi/avoimet-tyopaikat/', 'Kunnan avoimet työpaikat', 'utsjoki_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkodit', 'Päivähoitoa on kaikissa kolmessa kylässä suomeksi ja saameksi. Paikka haetaan neljä kuukautta ennen aloitusta.'],
          ['Peruskoulut', 'Utsjoella ja Karigasniemessä kaikki luokat, Nuorgamissa luokat 1–6. Opetus on suomeksi ja pohjoissaameksi.'],
          ['Lukio', 'Utsjoen lukio on kirkonkylällä.'],
        ], ['https://www.utsjoki.fi/kasvatus-ja-koulutus/varhaiskasvatus/', 'Hae päiväkotipaikkaa', 'utsjoki_daycare']),
        kortti('fi', 'terveys', [
          ['Terveyskeskus', 'Kirkonkylällä osoitteessa Seitatie 1 A, ajanvaraus 040 181 0285. Auki maanantaista torstaihin klo 8–16 ja perjantaisin klo 8–15.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Ivalon terveyskeskus päivystää ympäri vuorokauden.'],
          ['Kaupat', 'Jokaisessa kylässä on ruokakauppa. Lääkkeet tilataan Ivalon apteekista kylien palvelupisteisiin.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveyskeskuksen tiedot', 'lapha_utsjoki']),
        kortti('fi', 'liikenne', [
          ['Lentoasema', 'Ivalon kentältä on Karigasniemeen 147, Utsjoelle 176 ja Nuorgamiin 217 kilometriä.'],
          ['Bussit', 'Ivalosta ajetaan joka päivä kaikkiin kolmeen kylään.'],
          ['Rovaniemelle', 'Matkaa on 453 kilometriä. Siellä on myös lähin juna-asema.'],
        ], ['https://exploreutsjoki.fi/yhteydet/', 'Utsjoen yhteydet', 'utsjoki_transport']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Utsjoella on asukkaita?', a: 'Utsjoella asui 1 112 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Miten Utsjoen kunnan vuokra-asuntoa haetaan?', a: 'Kunnan verkkosivujen lomakkeella. Hakemus on voimassa kolme kuukautta, ja asuntoja on Utsjoella, Karigasniemessä ja Nuorgamissa.' },
      { q: 'Kuka saa Utsjoen opintolainahyvityksen?', a: 'Vastavalmistunut, joka muuttaa kuntaan ja tekee siellä töitä. Hyvitys on enintään 5 800 euroa kolmen vuoden aikana, ja hakemuksia käsitellään aikaisintaan 1.1.2027.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Majoitus näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Utsjoki', destination: 'Utsjoki', sid: 'rentals_utsjoki_first_weeks' }, { label: 'Ivalo', destination: 'Ivalo', sid: 'rentals_utsjoki_ivalo' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Utsjoki, Karigasniemi and Nuorgam',
    metaDescription: 'In Utsjoki you apply to the municipality for a flat in one of three villages. See how, plus rents, student loan compensation, Sámi schools and buses.',
    breadcrumb: 'Utsjoki',
    hero: { eyebrow: 'Utsjoki, 1,112 residents', title: 'Rentals in Utsjoki.', subtitle: 'Finland’s northernmost municipality, with three villages by the river Teno. A recent graduate can get almost €6,000 back on a student loan.' },
    authorNote: 'Application rules and benefits from the Municipality of Utsjoki, rents from Varke and Statistics Finland. Checked 23 December 2026.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Utsjoki has 1,112 residents (Statistics Finland, 31 Dec 2025) in the villages of Utsjoki, Karigasniemi and Nuorgam. Each has a school, daycare and a shop.',
      'Most municipal flats are in use, and no new ones are planned in the near future (municipal board, 28 Jan 2026). Apply in good time and ask your employer about housing too.',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The municipal company, the portals and a plot of your own.',
        cards: [
          { title: 'Kiinteistö Oy Ringinvatro', body: 'The company manages the municipal flats in Utsjoki village, Karigasniemi and Nuorgam. You apply on the municipality’s site, and the application is valid for three months.', href: 'https://www.utsjoki.fi/vuokra-asuntohakemus/', linkLabel: 'Apply for a flat', event: 'utsjoki_company' },
          { title: 'Rooms for upper secondary students', body: 'Students from further away get a room for €399 a month. It is free for those in compulsory education, and water and electricity are included.', href: 'https://www.utsjoki.fi/kasvatus-ja-koulutus/lukio/asuminen-ja-vapaa-aika/', linkLabel: 'Student housing (in Finnish)', event: 'utsjoki_student' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies in the municipality of Utsjoki.', href: PORTAALIT('Utsjoki'), linkLabel: 'Oikotie, Utsjoki', event: 'oikotie' },
          { title: 'A plot for a house', body: 'A residential plot costs €2.90 per m², or you can rent it for six percent of the price a year. The house must be built within two years.', href: 'https://www.utsjoki.fi/tontit-ja-rakennuspaikat/', linkLabel: 'Available plots (in Finnish)', event: 'utsjoki_plots' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'About €8.80 per m² with private landlords.',
        table: {
          caption: 'Average rent €/m²/month, Utsjoki and comparison', head: ['', 'Utsjoki', 'Comparison'],
          rows: [['Private, tenant gets housing allowance', '8.80', '14.04 Finland'], ['Free market, all flats', 'no figure', '13.14 Lapland']],
          foot: 'Varke, average rents in November 2026 (14 households). The free-market figure is from Statistics Finland, 2026Q3.',
        },
        paras: [
          'The municipality does not publish its rents, so ask for the price before you apply. Ask at the same time whether heating and water are included.',
        ],
      },
      kelaMuut('en', 'Utsjoki is in the group “other municipalities”.'),
      {
        id: 'benefits', kicker: 'For newcomers', h2: 'Up to €5,800 back on a student loan.',
        bullets: [
          '<strong>Who gets it.</strong> A recent graduate who moves to Utsjoki and works here. Inari and Sodankylä offer the same.',
          '<strong>How much.</strong> €2,600 in the first year and €1,600 in each of the next two, at most 60 percent of the loan.',
          '<strong>When.</strong> Applications are handled from 1 January 2027 at the earliest.',
          '<strong>The deposit</strong> may by law be at most three months’ rent, and it is returned within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Utsjoki'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 7.4 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Jobs', 'There are 440 jobs, 200 of them in public and 140 in private services.'],
          ['Municipality', 'The municipality employs 84 people.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'All three villages have daycare in Finnish and Sámi. Apply four months before you start.'],
          ['Schools', 'Utsjoki and Karigasniemi have all grades, Nuorgam grades 1–6. Teaching is in Finnish and Northern Sámi.'],
          ['After that', 'The upper secondary school is in Utsjoki village.'],
        ], ['https://www.utsjoki.fi/kasvatus-ja-koulutus/varhaiskasvatus/', 'Apply for daycare (in Finnish)', 'utsjoki_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'In Utsjoki village at Seitatie 1 A, appointments on 040 181 0285. Open Mon–Thu from 8 to 16 and Fri from 8 to 15.'],
          ['Emergencies', 'At other times call 116117. Ivalo health centre takes emergencies around the clock.'],
          ['Shops', 'Every village has a grocery shop. Medicines are ordered from the Ivalo pharmacy to service points in the villages.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_utsjoki']),
        kortti('en', 'liikenne', [
          ['Airport', 'Ivalo Airport is 147 kilometres from Karigasniemi, 176 from Utsjoki and 217 from Nuorgam.'],
          ['Buses', 'Buses run daily from Ivalo to all three villages.'],
          ['To Rovaniemi', 'It is 453 kilometres. The nearest railway station is there too.'],
        ], ['https://exploreutsjoki.fi/yhteydet/', 'Getting to Utsjoki (in Finnish)', 'utsjoki_transport']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Utsjoki?', a: 'Utsjoki had 1,112 residents at the end of 2025 (Statistics Finland).' },
      { q: 'How do I apply for a municipal flat in Utsjoki?', a: 'With the form on the municipality’s website. It is valid for three months, and there are flats in Utsjoki, Karigasniemi and Nuorgam.' },
      { q: 'Who gets the student loan compensation in Utsjoki?', a: 'A recent graduate who moves to the municipality and works there. It is at most €5,800 over three years, and applications are handled from 1 January 2027 at the earliest.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A place to stay while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Utsjoki', destination: 'Utsjoki', sid: 'rentals_utsjoki_first_weeks' }, { label: 'Ivalo', destination: 'Ivalo', sid: 'rentals_utsjoki_ivalo' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
