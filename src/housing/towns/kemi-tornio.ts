import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { kelaMuut } from '../sivuapu';

const SOURCES = ['tkVuokrat', 'tkVaesto', 'kela', 'kemi', 'itatuuli', 'keminmaa', 'keminmaaVuokra', 'tornio', 'ahvl', 'rakli'] as const;

/** Mitattu kysyntä (OpenSEO 18.9.2026, fi/2246): "vuokra-asunnot kemi" 3 600/kk, "vuokra-asunnot tornio" 3 600/kk. */
export const TOWN_KEMI_TORNIO: HousingCopyMap = {
  fi: {
    // 24.12.2026: Keminmaalla (1 000 hakua/kk, OpenSEO 23.12.2026) on oma sivunsa suomeksi ja englanniksi, joten se ei ole enää tässä otsikossa.
    metaTitle: 'Vuokra-asunnot Kemi ja Tornio, hinnat ja vuokranantajat',
    metaDescription:
      'Vuokra-asunnot Kemissä ja Torniossa. Kaupunkien vuokrayhtiöt Itätuuli ja Tornion Krunni, neliöhinnat, välittäjät, Kelan asumistuki ja arjen palvelut.',
    breadcrumb: 'Kemi ja Tornio',
    hero: {
      eyebrow: 'Meri-Lapin rannikko',
      title: 'Vuokra-asunnot Kemissä ja Torniossa.',
      subtitle:
        'Rannikon kaksoiskaupunki, jossa kaupunkien omilla vuokrayhtiöillä on satoja asuntoja ja hakemus jätetään verkossa. Mistä aloittaa ja mitä vuokra maksaa.',
    },
    authorNote:
      'Vuokrayhtiöiden asuntomäärät kuntien omilta sivuilta, hakuehdot yhtiöiltä, neliövuokrat Tilastokeskukselta (Lapin maakunta, heinä-, elo- ja syyskuu 2026) ja Varkesta. Tarkistettu 24.12.2026.',
    checked: 'Tarkistettu 24.12.2026',
    intro: [
      'Kemissä asuu 19 339 ja Torniossa 20 823 ihmistä (Tilastokeskus 31.12.2025). Kaupungit ovat naapureita, joten asunto voi olla toisessa ja työpaikka toisessa.',
      'Aloita kaupungin omasta vuokrayhtiöstä. Kemissä se on Kiinteistö Oy Itätuuli, jonka asunnot ovat viiden kilometrin säteellä keskustasta. Torniossa kaupungin asuntoja hallinnoi Tornion Krunni Oy.',
      'Kemissä tyhjiä asuntoja on enemmän kuin hakijoita. Huhtikuussa 2026 valtion tukemissa asunnoissa oli 230 tyhjää asuntoa ja 90 hakijaa (Varke).',
    ],
    sections: [
      {
        id: 'hinnat',
        kicker: 'Mitä vuokra maksaa',
        h2: '50 neliön kaksio noin 490–555 euroa kuukaudessa.',
        table: {
          caption: 'Keskivuokra €/m²/kk vuonna 2026',
          head: ['', 'Keskivuokra'],
          rows: [
            ['Kemi, valtion tukemat asunnot', '11,1'],
            ['Kemi, yksityiset vuokranantajat', '9,84'],
            ['Tornio, valtion tukemat asunnot', '9,8'],
            ['Tornio, yksityiset vuokranantajat', '10,62'],
            ['Lappi, tavalliset vuokra-asunnot', '13,14'],
            ['Koko maa, tavalliset vuokra-asunnot', '15,99'],
          ],
          foot: 'Kunnan luvut Varkesta. Yksityisten luku on marraskuulta 2026 ja koskee asuntoja, joiden asukas saa asumistukea. Lapin ja koko maan luvut ovat Tilastokeskukselta, heinä-, elo- ja syyskuu 2026.',
        },
        paras: [
          '<strong>Näin laskettiin.</strong> Valtion tukemissa asunnoissa neliö maksaa Torniossa keskimäärin 9,8 ja Kemissä 11,1 euroa. 50 neliön kaksio on silloin Torniossa noin 490 ja Kemissä noin 555 euroa kuukaudessa.',
          'Vuokra on molemmissa kaupungeissa selvästi pienempi kuin Rovaniemellä, jossa tavallisen vuokra-asunnon neliö maksaa keskimäärin 14,63 euroa.',
        ],
      },
      kelaMuut('fi', 'Kemi ja Tornio kuuluvat ryhmään ”muut kunnat”.'),
      {
        id: 'kanavat',
        kicker: 'Keneltä asuntoa haetaan',
        h2: 'Kaupungin yhtiö ensin, sitten välittäjät.',
        band: true,
        cards: [
          {
            title: 'Kiinteistö Oy Itätuuli, Kemi',
            body: 'Itätuuli on Kemin suurin vuokranantaja, ja sen asunnot ovat viiden kilometrin säteellä keskustasta. Hakemus tehdään verkossa ja on voimassa neljä kuukautta. Vakuutta ei peritä. Yksityisiä välittäjiä ovat muun muassa Forenom, Habita Kemi, Kiinteistömaailma ja OP Koti Kemi.',
            href: 'https://www.kemi.fi/asuminen-ja-ymparisto/asuminen/vuokra-asunnot/',
            linkLabel: 'Kemin vuokra-asunnot',
            event: 'kemi_city',
          },
          {
            title: 'Tornion Krunni Oy, Tornio',
            body: 'Yhtiö hallinnoi kaupungin vuokra-asuntoja, opiskelija-asuntoja ja palveluasuntoja. Asuntoja kysytään puhelimella. Kaupunki neuvoo kysymään asuntoja myös yksityisiltä vuokranantajilta ja välittäjiltä.',
            href: 'https://www.tornio.fi/asuminen-ja-ymparisto/asuminen/vuokra-asunnot/',
            linkLabel: 'Tornion vuokra-asunnot',
            event: 'tornio_city',
          },
          {
            title: 'Keminmaan Vuokra-asunnot Oy',
            body: 'Naapurikunnan yhtiöllä on noin 300 asuntoa, ja vesi kuuluu vuokraan. Hakemus on voimassa kolme kuukautta, ja vakuus on yhden kuukauden vuokra.',
            href: '/rentals/keminmaa',
            linkLabel: 'Vuokra-asunnot Keminmaa',
            event: 'keminmaa',
          },
          {
            title: 'Oikotie ja Vuokraovi',
            body: 'Yksityisten ja välittäjien ilmoitukset. Hae Kemi ja Tornio erikseen, koska portaaleissa jokainen kunta on oma hakunsa.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/kemi',
            linkLabel: 'Oikotie, Kemi',
            event: 'oikotie',
          },
        ],
      },
      {
        id: 'sopimus',
        kicker: 'Sopimus',
        h2: 'Kaksi lakipykälää, jotka kannattaa tietää.',
        bullets: [
          'Vakuus on enintään kolmen kuukauden vuokra (laki asuinhuoneiston vuokrauksesta 8 §).',
          'Vakuus palautetaan 14 päivässä vuokrasuhteen päättymisestä. Jos vuokranantaja pidättää sen, siitä pitää kertoa kirjallisesti samassa ajassa (laki 1.10.2026 alkaen, Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Miten Kemin kaupungin vuokra-asuntoa haetaan?',
        a: 'Kiinteistö Oy Itätuulen omalla sähköisellä hakemuksella, joka on voimassa neljä kuukautta. Itätuuli on Kemin suurin vuokra-asuntotoimija ja tarjoaa asuntoja viiden kilometrin säteellä keskustasta. Se vuokraa kaikki asuntonsa ilman vakuutta (kiinteistoitatuuli.fi). Keminmaan Vuokra-asunnot Oy:llä on oma hakemuksensa.',
      },
      {
        q: 'Mitä vuokra maksaa Kemissä ja Torniossa?',
        a: 'Valtion tukemissa asunnoissa neliö maksaa Kemissä keskimäärin 11,1 ja Torniossa 9,8 euroa (Varke 2026). Koko Lapissa tavallisten vuokra-asuntojen keskivuokra on 13,14 euroa neliöltä, ja luvussa on mukana kalliimpi Rovaniemi (Tilastokeskus).',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'Ensimmäiset viikot',
      h2: 'Näytöt paikan päällä.',
      lead: 'Varaa majoitus näyttöjen ajaksi ja katso asunto ennen kuin allekirjoitat.',
      chips: [
        { label: 'Kemi', destination: 'Kemi', sid: 'rentals_kemi_first_weeks' },
        { label: 'Tornio', destination: 'Tornio', sid: 'rentals_tornio_first_weeks' },
      ],
    },
    sources: pickSources('fi', SOURCES),
  },
  en: {
    metaTitle: 'Rentals in Kemi and Tornio: Rents and Municipal Flats',
    metaDescription:
      'Renting in Kemi and Tornio on Lapland’s coast: the municipal companies Itätuuli and Tornion Krunni, rents per m², agencies, Kela support and daily life.',
    breadcrumb: 'Kemi and Tornio',
    hero: {
      eyebrow: 'The coast of Sea Lapland',
      title: 'Rentals in Kemi and Tornio.',
      subtitle:
        'The coastal twin towns, where the municipal housing companies hold hundreds of flats and applications are filed online. Where to start and what rent costs.',
    },
    authorNote:
      'Housing-company flat counts from the municipalities’ own pages for Kemi, Tornio and Keminmaa, application terms from the companies’ own pages, rents per m² from Statistics Finland (Lapland region 2026Q3). Checked 24 December 2026.',
    checked: 'Checked 24 December 2026',
    intro: [
      'Kemi has 19,339 residents, Tornio 20,823 and Keminmaa 7,576 (Statistics Finland, 31 Dec 2025). The three municipalities border one another, so the flat can sit in a different municipality from the job.',
      'The municipal housing companies are the first place to ask. Kemi’s municipal flats are run by Kiinteistö Oy Itätuuli (kemi.fi), the town’s largest rental housing provider, with flats within five kilometres of the centre (kiinteistoitatuuli.fi). Keminmaan Vuokra-asunnot Oy has 18 properties with about 300 flats (keminmaa.fi). Each company has its own online application. In Tornio the city’s flats are managed by Tornion Krunni Oy, which includes Tornion Vuokra-asunnot Oy (tornio.fi).',
      'Statistics Finland’s current rent table has no separate row for Kemi or Tornio, so the Lapland regional figure is shown below. Rovaniemi’s figures are on its own page.',
    ],
    sections: [
      {
        id: 'prices',
        kicker: 'What rent costs',
        h2: 'Lapland regional rents per m².',
        table: {
          caption: 'Average rent €/m²/month, free-market rental flats, 2026Q3',
          head: ['', 'Lapland (region)', 'Rovaniemi', 'Whole country'],
          rows: [
            ['Studios', '17.25', '18.63', '20.49'],
            ['Two-room flats', '12.87', '14.40', '15.07'],
            ['Three rooms or more', '11.08', '12.29', '13.98'],
            ['All flats', '13.14', '14.63', '15.99'],
          ],
          foot: 'Statistics Finland, rents 2026Q3, table 15fa. The regional figure includes Rovaniemi, so the Kemi–Tornio level is probably below it; the current table does not show it separately.',
        },
        paras: [
          '<strong>Examples at the regional average.</strong> A 30 m² studio costs about €520 a month (17.25 × 30), a 50 m² two-room flat about €640 (12.87 × 50) and a 75 m² three-room flat about €830 (11.08 × 75).',
        ],
      },
      {
        id: 'housing-allowance',
        kicker: 'Kela housing allowance',
        h2: 'Kemi, Tornio and Keminmaa fall under Kela’s “other municipalities”.',
        table: {
          caption: 'Maximum housing costs 2026, €/month, Kela group “other municipalities”',
          head: ['Household size', 'Maximum housing costs'],
          rows: [
            ['1 person', '394'],
            ['2 persons', '574'],
            ['3 persons', '734'],
            ['4 persons', '875'],
            ['Each additional person', '+129'],
          ],
          foot: 'Kela, general housing allowance 2026. The allowance is at most 70% of accepted housing costs; an allowance below €15 is not paid.',
        },
      },
      {
        id: 'channels',
        kicker: 'Who to apply to',
        h2: 'The municipal company first, then the agencies.',
        band: true,
        cards: [
          {
            title: 'Kiinteistö Oy Itätuuli, Kemi',
            body: 'The city’s rental flats. Itätuuli is Kemi’s largest rental housing provider, and its flats are within five kilometres of the centre. Its own online application is valid for four months, and no deposit is charged. Visit Kemi’s business info page also lists the private agencies Forenom, Habita Kemi, HVC Group, Kiinteistömaailma, KVP Group, OP Koti Kemi, Pihlajaniemi & Co, Solecco and AJK Asunnot.',
            href: 'https://www.kemi.fi/asuminen-ja-ymparisto/asuminen/vuokra-asunnot/',
            linkLabel: 'kemi.fi: Rental housing',
            event: 'kemi_city',
          },
          {
            title: 'Keminmaan Vuokra-asunnot Oy',
            body: 'The municipality-owned housing company has 18 properties with about 300 flats, and water and heating are included in the rent. Its own online application is valid for three months, and the deposit is one month’s rent.',
            href: 'https://www.keminmaanvuokra-asunnot.fi/asunnonhaku.html',
            linkLabel: 'Keminmaan Vuokra-asunnot: How to apply',
            event: 'keminmaa',
          },
          {
            title: 'Tornion Krunni Oy, Tornio',
            body: 'Manages Tornion Vuokra-asunnot Oy, Tornion Oppilasasuntola Oy and Tornion Palveluasunnot Oy; the city’s facilities unit also handles flats the city owns directly. Housing enquiries are taken by phone, and the city’s page points to private landlords and agencies too.',
            href: 'https://www.tornio.fi/asuminen-ja-ymparisto/asuminen/vuokra-asunnot/',
            linkLabel: 'tornio.fi: Rental housing',
            event: 'tornio_city',
          },
          {
            title: 'Oikotie and Vuokraovi',
            body: 'Private and agency listings. Search Kemi, Tornio and Keminmaa one at a time, because on the portals each municipality is a search of its own.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/kemi',
            linkLabel: 'Rentals in Kemi on Oikotie',
            event: 'oikotie',
          },
        ],
      },
      {
        id: 'contract',
        kicker: 'The contract',
        h2: 'Two sections of the law worth knowing.',
        bullets: [
          'The deposit is at most three months’ rent (Act on Residential Leases, section 8).',
          'From 1 October 2026 the deposit must be returned, or its retention explained in writing, within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I apply for a municipal flat in Kemi?',
        a: 'With Kiinteistö Oy Itätuuli’s own online application, valid for four months. Itätuuli is Kemi’s largest rental housing provider, with flats within five kilometres of the centre, and it lets all of them with no deposit (kiinteistoitatuuli.fi). Keminmaan Vuokra-asunnot Oy has its own application.',
      },
      {
        q: 'What does rent cost in Kemi and Tornio?',
        a: 'Statistics Finland’s current table has no separate row for the towns. The Lapland regional average was €13.14 per m² in July–September 2026 (studios 17.25, two-room flats 12.87), and that figure includes the dearer Rovaniemi.',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'The first weeks',
      h2: 'Viewings in person.',
      lead: 'Book a place to stay for the viewings and see the flat before you sign.',
      chips: [
        { label: 'Kemi', destination: 'Kemi', sid: 'rentals_kemi_first_weeks' },
        { label: 'Tornio', destination: 'Tornio', sid: 'rentals_tornio_first_weeks' },
      ],
    },
    sources: pickSources('en', SOURCES),
  },
};
