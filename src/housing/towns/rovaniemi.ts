import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';

const SOURCES = ['tkVuokrat', 'tkVaesto', 'kela', 'rovaniemi', 'das', 'yle2025das', 'yle2026rovaniemi', 'ahvl', 'rakli'] as const;

/** Mitattu kysyntä (OpenSEO 18.9.2026, fi/2246): "vuokra-asunnot rovaniemi" 14 800/kk, "vuokra-asunto rovaniemi" 14 800, "asunnot rovaniemi" 2 900, "opiskelija-asunnot rovaniemi" 210. */
export const TOWN_ROVANIEMI: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Rovaniemi, hinnat ja vuokranantajat',
    metaDescription:
      'Rovaniemellä yksiö maksaa noin 560–600 euroa kuussa. Katso neliövuokrat, vuokranantajat, DAS opiskelijoille, asumistuen katto ja milloin kannattaa hakea.',
    breadcrumb: 'Rovaniemi',
    hero: {
      eyebrow: 'Rovaniemi, 66 191 asukasta',
      title: 'Vuokra-asunnot Rovaniemellä.',
      subtitle:
        'Lapin suurin kaupunki, 66 191 asukasta. Mitä vuokra maksaa, keneltä asuntoa haetaan ja milloin.',
    },
    authorNote:
      'Neliövuokrat Tilastokeskuksen vuokratilastosta (heinä-, elo- ja syyskuu 2026), vuokranantajat Rovaniemen kaupungin omalta Asuminen-sivulta, asuntopulan luvut Ylen uutisista. Tarkistettu 24.12.2026.',
    checked: 'Tarkistettu 24.12.2026',
    intro: [
      'Rovaniemellä asuu 66 191 ihmistä (Tilastokeskus 31.12.2025), ja yksiöistä on kova kilpailu. Opiskelija-asuntosäätiö DAS sai kesällä 2026 noin 550 kiireellistä hakemusta, ja lähes 90 prosenttia hakijoista halusi yksiön. Osa kaupungin yksiöistä vuokrataan talveksi matkailijoille (Yle 27.7.2026).',
      'Rekrytointiyhtiö, joka toi Lappiin noin 250 työntekijää, majoitti heitä Rovaniemellä kymmeneen eri paikkaan (Yle 9.3.2026). Kausityöntekijät, opiskelijat ja matkailijat hakevat siis samoja pieniä asuntoja.',
      'Hyvä uutinen on hinta. Rovaniemellä keskivuokra on 14,63 euroa neliöltä, kun koko maassa se on 15,99 euroa (Tilastokeskus, heinä-, elo- ja syyskuu 2026).',
    ],
    sections: [
      {
        id: 'hinnat',
        kicker: 'Mitä vuokra maksaa',
        h2: 'Rovaniemen neliövuokrat.',
        table: {
          caption: 'Keskivuokra Rovaniemellä €/m²/kk, heinä-, elo- ja syyskuu 2026',
          head: ['', 'Kaikki vuokrat', 'Uudet vuokrat', 'Koko maa'],
          rows: [
            ['Yksiöt', '18,63', '20,14', '20,49'],
            ['Kaksiot', '14,40', '16,40', '15,07'],
            ['Kolmiot ja isommat', '12,29', '13,66', '13,98'],
            ['Kaikki asunnot', '14,63', '15,93', '15,99'],
          ],
          foot: 'Tilastokeskus, taulukko 15fa, vapaarahoitteiset asunnot. Uudet vuokrat ovat samojen kuukausien aikana alkaneista sopimuksista, joten ne kertovat, mitä asunnoista nyt pyydetään.',
        },
        paras: [
          '<strong>Esimerkkejä.</strong> 30 neliön yksiö maksaa noin 560 euroa kuukaudessa (18,63 × 30) ja uudessa sopimuksessa noin 600 euroa (20,14 × 30). 50 neliön kaksio maksaa noin 720 euroa (14,40 × 50) ja 75 neliön kolmio noin 920 euroa (12,29 × 75). Vesi ja sähkö tulevat yleensä päälle.',
          'Nyt vapautuva yksiö maksaa neliöltä 1,51 euroa eli 8 prosenttia enemmän kuin yksiöt keskimäärin. Kaikkien vuokrien keskiarvo on Rovaniemellä silti pienempi kuin koko maassa, oli asunto minkä kokoinen tahansa.',
        ],
      },
      {
        id: 'asumistuki',
        kicker: 'Kelan asumistuki',
        h2: 'Rovaniemellä katto on korkeampi.',
        lead:
          'Yleinen asumistuki on enintään 70 % hyväksyttävistä asumismenoista. Rovaniemellä hyväksyttävien menojen katto on korkeampi kuin muissa Lapin kunnissa, koska kaupunki on Kelan 24 suuremman kunnan ryhmässä (Kela 2026).',
        table: {
          caption: 'Enimmäisasumismenot 2026, €/kk, Kelan 24 suuremman kunnan ryhmä',
          head: ['Ruokakunnan koko', 'Enimmäisasumismenot'],
          rows: [
            ['1 henkilö', '447'],
            ['2 henkilöä', '652'],
            ['3 henkilöä', '828'],
            ['4 henkilöä', '981'],
            ['Jokainen lisähenkilö', '+134'],
          ],
          foot: 'Kela, yleinen asumistuki 2026. Alle 15 euron tukea ei makseta. Tulot pienentävät tukea perusomavastuun kautta.',
        },
      },
      {
        id: 'kanavat',
        kicker: 'Keneltä asuntoa haetaan',
        h2: 'Kaupungin lista, opiskelijasäätiö ja portaalit.',
        lead: 'Kaupunki listaa vuokranantajat ja hakupalvelut sivullaan. Omaa vuokra-asuntoyhtiötä se ei siellä mainitse.',
        band: true,
        cards: [
          {
            title: 'Kaupungin lista vuokranantajista',
            body: 'Kaupungin sivulta pääset vuokranantajien (KAS, M2-Kodit, Tarveasunnot, Avara ja Lumo) ja hakupalvelujen (Oikotie, Vuokraovi ja Qasa) sivuille. Jokaisella on oma verkkohaku. Jätä hakemus usealle yhtä aikaa.',
            href: 'https://www.rovaniemi.fi/Asuminen-ja-ymparisto/Asuminen',
            linkLabel: 'Avaa kaupungin lista',
            event: 'rovaniemi_city',
          },
          {
            title: 'DAS opiskelijalle',
            body: 'Domus Arctica -säätiöllä on noin 1 700 asuntoa, joista 700 on yksiöitä ja 460 kaksioita. Keskivuokra on 12,50 euroa neliöltä (Yle 27.7.2026). Hakemus on voimassa kolme kuukautta, ja uudet opiskelijat ovat etusijalla elo- ja syyskuussa.',
            href: 'https://www.das.fi/en/apply/applying-info',
            linkLabel: 'Näin haet DASilta',
            event: 'das',
          },
          {
            title: 'KAS asunnot',
            body: 'KAS vuokraa asuntoja usealla asuinalueella Rovaniemellä. Hakemus tehdään verkossa.',
            href: 'https://kas.fi/rovaniemen-vuokrattavat-kas-kodit/',
            linkLabel: 'KAS-kodit Rovaniemellä',
            event: 'kas',
          },
          {
            title: 'Lumo',
            body: 'Iso vuokranantaja, jolla on taloja myös Rovaniemellä. Asunto haetaan verkossa, ja muuttamaan pääsee nopeasti.',
            href: 'https://lumo.fi/vuokra-asunnot/Rovaniemi',
            linkLabel: 'Lumon asunnot Rovaniemellä',
            event: 'lumo',
          },
          {
            title: 'Oikotie ja Vuokraovi',
            body: 'Näissä kahdessa on suurin osa yksityisten ja välittäjien ilmoituksista. Hae kunnan nimellä Rovaniemi, niin näet myös Ounasvaaran, Saarenkylän ja keskustan ulkopuoliset asunnot.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/rovaniemi',
            linkLabel: 'Oikotie, Rovaniemi',
            event: 'oikotie',
          },
          {
            title: 'NAL Rovaniemi alle 30-vuotiaille',
            body: 'Nuorisoasuntoliiton Rovaniemen yhdistys vuokraa asuntoja alle 30-vuotiaille. Hyvä vaihtoehto, jos et ole opiskelija.',
            href: 'https://www.rovaniemi.fi/Asuminen-ja-ymparisto/Asuminen',
            linkLabel: 'Nuorisoasunnot',
            event: 'nal',
          },
        ],
      },
      {
        id: 'milloin',
        kicker: 'Milloin hakea',
        h2: 'Kaksi ruuhkaa vuodessa.',
        bullets: [
          '<strong>Elo- ja syyskuu</strong> ovat vaikeimmat. DAS ei pysty tarjoamaan asuntoa kaikille hakijoille, ja yksiöitä on muutenkin vähän (Yle 27.7.2026).',
          '<strong>Marras- ja joulukuussa</strong> osa yksiöistä on vuokrattu talveksi matkailijoille. Määräaikaiset sopimukset päättyvät usein lokakuun lopussa (Yle 27.7.2026).',
          '<strong>Keväällä</strong> talveksi matkailijoille vuokratut yksiöt vapautuvat.',
          '<strong>Vakuus</strong> on enintään kolmen kuukauden vuokra, ja se palautetaan 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Paljonko yksiö maksaa Rovaniemellä?',
        a: 'Yksiön keskivuokra on 18,63 euroa neliöltä ja uusissa sopimuksissa 20,14 euroa (Tilastokeskus, heinä-, elo- ja syyskuu 2026). 30 neliön yksiö maksaa siis noin 560–600 euroa kuukaudessa ilman sähköä.',
      },
      {
        q: 'Onko Rovaniemellä vaikea saada vuokra-asuntoa?',
        a: 'Yksiötä on vaikea saada elo- ja syyskuussa, koska DAS ei pysty tarjoamaan asuntoa kaikille hakijoille (Yle 27.7.2026). Kaksio tai kolmio löytyy helpommin.',
      },
      {
        q: 'Voiko asuntoa hakea ilman Rovaniemellä käyntiä?',
        a: 'Hakemuksen voi jättää verkossa kaikille kaupungin listaamille vuokranantajille ja DASiin. Näytössä kannattaa silti käydä itse tai pyytää videokierros, ja vakuus maksetaan vasta sopimuksen jälkeen.',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'Ensimmäiset viikot',
      h2: 'Hotelli tai huoneistohotelli näyttöjen ajaksi.',
      lead: 'Katso asunnot paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää Rovaniemen vapaat huoneet päivän hinnoin.',
      chips: [
        { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_rovaniemi_first_weeks' },
      ],
    },
    sources: pickSources('fi', SOURCES),
  },
  en: {
    metaTitle: 'Rentals in Rovaniemi. Rents, Landlords and How to Apply',
    metaDescription:
      'Renting a flat in Rovaniemi. Rent per m² (Statistics Finland), landlords listed by the city, DAS for students, Kela housing allowance and when to apply.',
    breadcrumb: 'Rovaniemi',
    hero: {
      eyebrow: 'Rovaniemi, 66,191 residents',
      title: 'Rentals in Rovaniemi.',
      subtitle:
        'Lapland’s largest city, 66,191 residents. What rent costs, who you apply to and when.',
    },
    authorNote:
      'Rents per m² from Statistics Finland (July–September 2026), landlords from the City of Rovaniemi’s own housing page, shortage figures from Yle. Checked 24 December 2026.',
    checked: 'Checked 24 December 2026',
    intro: [
      'Rovaniemi has 66,191 residents (Statistics Finland, 31 Dec 2025) and fierce competition for studios. The student housing foundation DAS received about 550 urgent applications in summer 2026, 15 percent more than a year earlier, and nearly 90 percent of applicants wanted a studio. On top of that, the city’s studios are let short-term to tourists for the winter season (Yle, 27 Jul 2026). According to DAS’s managing director, the foundation cannot offer a flat to every applicant in August and September.',
      'A recruitment company that brought about 250 workers to Lapland housed them in some ten different places in Rovaniemi (Yle, 9 Mar 2026). Seasonal workers, students and tourists are all after the same small flats.',
      'The good news is the price. Rovaniemi’s average rent of €14.63 per m² is below the national average of €15.99 (Statistics Finland 2026Q3). Below are the figures by flat size and the channels to apply through.',
    ],
    sections: [
      {
        id: 'prices',
        kicker: 'What rent costs',
        h2: 'Rovaniemi rents per m².',
        table: {
          caption: 'Average rent €/m²/month, free-market rental flats, Rovaniemi 2026Q3',
          head: ['', 'All rents', 'New rents', 'Whole country'],
          rows: [
            ['Studios', '18.63', '20.14', '20.49'],
            ['Two-room flats', '14.40', '16.40', '15.07'],
            ['Three rooms or more', '12.29', '13.66', '13.98'],
            ['All flats', '14.63', '15.93', '15.99'],
          ],
          foot: 'Statistics Finland, rents 2026Q3, table 15fa. New tenancies = contracts that started during the quarter, i.e. the rent being asked for available flats right now.',
        },
        paras: [
          '<strong>Examples.</strong> A 30 m² studio costs about €560 a month (18.63 × 30), or about €600 in a new tenancy (20.14 × 30). A 50 m² two-room flat costs about €720 (14.40 × 50) and a 75 m² three-room flat about €920 (12.29 × 75). Water and electricity usually come on top.',
          'The new-tenancy studio price of €20.14 per m² is €1.51 (8%) above the €18.63 average for all studios in Rovaniemi. A studio coming free right now costs more than one already let. Against the national average, Rovaniemi is cheaper in every flat size.',
        ],
      },
      {
        id: 'housing-allowance',
        kicker: 'Kela housing allowance',
        h2: 'Rovaniemi has a higher ceiling.',
        lead:
          'General housing allowance is at most 70% of accepted housing costs. In Rovaniemi the ceiling on accepted costs is higher than in the other Lapland municipalities, because the city is in Kela’s group of 24 larger municipalities (Kela 2026).',
        table: {
          caption: 'Maximum housing costs 2026, €/month, Kela’s group of 24 larger municipalities',
          head: ['Household size', 'Maximum housing costs'],
          rows: [
            ['1 person', '447'],
            ['2 persons', '652'],
            ['3 persons', '828'],
            ['4 persons', '981'],
            ['Each additional person', '+134'],
          ],
          foot: 'Kela, general housing allowance 2026. An allowance below €15 is not paid. Income reduces the allowance through the basic deductible.',
        },
      },
      {
        id: 'channels',
        kicker: 'Who to apply to',
        h2: 'The city’s list, the student foundation and the portals.',
        lead: 'The City of Rovaniemi’s housing page lists the landlords and search services; it does not name a municipal housing company of its own.',
        band: true,
        cards: [
          {
            title: 'Landlords listed by the City of Rovaniemi',
            body: 'The city’s page points to the corporate landlords KAS asunnot, M2-Kodit, Tarveasunnot, Avara and Lumo, and to the search services Oikotie, Vuokraovi and Qasa. Every landlord has its own online application; apply to several at once.',
            href: 'https://www.rovaniemi.fi/Asuminen-ja-ymparisto/Asuminen',
            linkLabel: 'rovaniemi.fi: Housing',
            event: 'rovaniemi_city',
          },
          {
            title: 'DAS for students',
            body: 'The Domus Arctica Foundation has about 1,700 flats, 700 of them studios and 460 two-room flats, at an average rent of €12.50 per m² (Yle, 27 Jul 2026). You can apply at any time, an application is valid for three months, and new students have priority in August and September. You can apply if you study in Rovaniemi at any level after comprehensive school.',
            href: 'https://www.das.fi/en/apply/applying-info',
            linkLabel: 'das.fi: How to apply',
            event: 'das',
          },
          {
            title: 'KAS asunnot',
            body: 'Rental homes in several Rovaniemi districts (city listing). Online application.',
            href: 'https://kas.fi/rovaniemen-vuokrattavat-kas-kodit/',
            linkLabel: 'kas.fi: Rovaniemi',
            event: 'kas',
          },
          {
            title: 'Lumo',
            body: 'A corporate landlord with buildings in Rovaniemi. Standard contract, online application, fast move-in.',
            href: 'https://lumo.fi/en/rental-apartments',
            linkLabel: 'lumo.fi: rental apartments',
            event: 'lumo',
          },
          {
            title: 'Oikotie and Vuokraovi',
            body: 'The national portals carry most private and agency listings. Filter by the municipality Rovaniemi, not by district, so that Ounasvaara, Saarenkylä and homes outside the centre show up too.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/rovaniemi',
            linkLabel: 'Rentals in Rovaniemi on Oikotie',
            event: 'oikotie',
          },
          {
            title: 'NAL Rovaniemi for under-30s',
            body: 'The Rovaniemi branch of the Finnish Youth Housing Association offers youth housing for under-30s (city listing). An option when DAS is not possible and you are not a student.',
            href: 'https://www.rovaniemi.fi/Asuminen-ja-ymparisto/Asuminen',
            linkLabel: 'rovaniemi.fi: youth housing',
            event: 'nal',
          },
        ],
      },
      {
        id: 'when',
        kicker: 'When to apply',
        h2: 'Two rushes a year.',
        bullets: [
          '<strong>August–September</strong> is the tightest time. DAS cannot house every applicant, and free-market studios are scarce (Yle, 27 Jul 2026).',
          '<strong>November–December.</strong> Some studios are let short-term to tourists for the winter season. Fixed-term contracts often end in late October (Yle, 27 Jul 2026).',
          '<strong>In spring</strong>, studios let for the winter season come back onto the market.',
          '<strong>The deposit</strong> is at most three months’ rent (Act on Residential Leases, section 8), and from 1 October 2026 it must be returned within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much is a studio in Rovaniemi?',
        a: 'According to Statistics Finland, €18.63 per m² across all tenancies and €20.14 per m² in new ones (2026Q3). A 30 m² studio is therefore about €560–600 a month before electricity.',
      },
      {
        q: 'Is it hard to find a rental in Rovaniemi?',
        a: 'Studios are hard to get in August–September, because DAS cannot house every applicant (Yle, 27 Jul 2026) and free-market studios are scarce. Two- and three-room flats are easier.',
      },
      {
        q: 'Can I apply without visiting Rovaniemi?',
        a: 'You can apply online to every landlord the city lists and to DAS. Still view the flat yourself or ask for a video tour, and pay the deposit only after the contract is signed.',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'The first weeks',
      h2: 'A hotel or aparthotel while you view flats.',
      lead: 'See the flats in person before you sign. The partner search shows Rovaniemi’s available rooms at today’s prices.',
      chips: [
        { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_rovaniemi_first_weeks' },
      ],
    },
    sources: pickSources('en', SOURCES),
  },
};
