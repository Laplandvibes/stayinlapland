import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { kelaMuut } from '../sivuapu';

const SOURCES = ['tkVuokrat', 'tkVaesto', 'kela', 'inari', 'ahvl', 'rakli'] as const;

/** Mitattu kysyntä (OpenSEO 18.9.2026, fi/2246): "vuokra-asunto ivalo" 590/kk. */
export const TOWN_IVALO_INARI: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Ivalo ja Inari, kunnan yhtiö ja yksityiset',
    metaDescription:
      'Inarin kunnan yhtiöllä on yli 500 vuokra-asuntoa Ivalossa, Inarissa ja Saariselällä. Katso vuokrat, hakemus, yksityiset vuokranantajat ja asumistuki.',
    breadcrumb: 'Ivalo ja Inari',
    hero: {
      eyebrow: 'Inarin kunta, 7 244 asukasta',
      title: 'Vuokra-asunnot Ivalossa ja Inarissa.',
      subtitle:
        'Kunnan yhtiöllä on yli 500 asuntoa, ja niihin on jonoa. Näin haet, ja näiltä yksityisiltä kannattaa kysyä samalla.',
    },
    authorNote:
      'Inarin Vuokra-asunnot Oy:n ja yksityisten vuokranantajien tiedot Inarin kunnan omalta Asuminen-sivulta, väkiluku Tilastokeskukselta, vuokrat ja hakijat Varkesta. Tarkistettu 24.12.2026.',
    checked: 'Tarkistettu 24.12.2026',
    intro: [
      'Inarin kunnassa asuu 7 244 ihmistä (Tilastokeskus 31.12.2025), ja asunnoista on kova kysyntä. Huhtikuussa 2026 valtion tukemissa asunnoissa oli 190 hakijaa eikä yhtään tyhjää asuntoa (Varke).',
      'Kunnan oma yhtiö Inarin Vuokra-asunnot Oy vuokraa yli 500 asuntoa Ivalossa, Inarissa, Saariselällä, Nellimissä ja Sevettijärvellä, yksiöistä perheasuntoihin. Kunnan sivulla on lisäksi lista yksityisistä vuokranantajista.',
      'Jos tulet Saariselälle töihin, kysy asuntoa ensin työnantajalta. Moni majoittaa kausityöntekijänsä itse.',
    ],
    sections: [
      {
        id: 'kanavat',
        kicker: 'Keneltä asuntoa haetaan',
        h2: 'Kunnan yhtiö ja kunnan lista.',
        band: true,
        cards: [
          {
            title: 'Inarin Vuokra-asunnot Oy',
            body: 'Kunnan yhtiöllä on yli 500 asuntoa Ivalossa, Inarissa, Saariselällä, Nellimissä ja Sevettijärvellä. Vapaat asunnot ja hakemus ovat yhtiön omilla sivuilla.',
            href: 'https://inarinvuokra-asunnot.fi/',
            linkLabel: 'Katso asunnot ja hae',
            event: 'inari_company',
          },
          {
            title: 'Yksityiset vuokranantajat',
            body: 'Kunnan sivulla ovat yhteystiedot, esimerkiksi Bilto, Ivalon vuokra-asunnot, IvaloCenter, Rakennusliike Holmberg ja Uni Kodit. Sieltä löydät myös alueen asuntoryhmän Facebookissa.',
            href: 'https://www.inari.fi/fi/palvelut/asuminen.html',
            linkLabel: 'Kunnan lista',
            event: 'inari_city',
          },
          {
            title: 'Oikotie ja Vuokraovi',
            body: 'Kun haet kunnan nimellä Inari, näet myös Ivalon ja Saariselän asunnot. Ilmoituksia on vähän, joten laita hakuvahti päälle.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/inari',
            linkLabel: 'Oikotie, Inari',
            event: 'oikotie',
          },
          {
            title: 'Saariselän kausityöntekijälle',
            body: 'Saariselän työnantajat majoittavat henkilökuntaa myös itse, ja kunnan yhtiöllä on siellä asuntoja. Kysy asunnosta jo haastattelussa.',
            href: '/seasonal-worker-housing',
            linkLabel: 'Kausityöntekijän asuminen',
            event: 'seasonal_page',
          },
        ],
      },
      {
        id: 'hinnat',
        kicker: 'Mitä vuokra maksaa',
        h2: '50 neliön kaksio noin 610 euroa kuukaudessa.',
        table: {
          caption: 'Keskivuokra €/m²/kk vuonna 2026',
          head: ['', 'Keskivuokra'],
          rows: [
            ['Inari, valtion tukemat asunnot', '12,2'],
            ['Inari, yksityiset vuokranantajat', '12,46'],
            ['Lappi, tavalliset vuokra-asunnot', '13,14'],
            ['Koko maa, tavalliset vuokra-asunnot', '15,99'],
          ],
          foot: 'Kunnan luvut Varkesta. Yksityisten luku on marraskuulta 2026 ja koskee asuntoja, joiden asukas saa asumistukea. Lapin ja koko maan luvut ovat Tilastokeskukselta, heinä-, elo- ja syyskuu 2026.',
        },
        paras: [
          '<strong>Näin laskettiin.</strong> Valtion tukemissa asunnoissa neliö maksaa Inarin kunnassa keskimäärin 12,2 euroa, joten 50 neliön kaksio on noin 610 euroa kuukaudessa.',
          'Luvuissa ovat mukana Ivalo, Inarin kylä ja Saariselkä. Loma-asunnot eivät ole tilastossa, ja Saariselällä niiden hinta seuraa sesonkia.',
        ],
      },
      kelaMuut('fi', 'Inari kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'sopimus',
        kicker: 'Sopimus',
        h2: 'Vakuus ja sen palautus.',
        bullets: [
          'Vakuus on enintään kolmen kuukauden vuokra (laki asuinhuoneiston vuokrauksesta 8 §).',
          'Vakuus palautetaan 14 päivässä vuokrasuhteen päättymisestä. Jos vuokranantaja pidättää sen, siitä pitää kertoa kirjallisesti samassa ajassa (laki 1.10.2026 alkaen, Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Mistä Ivalosta saa vuokra-asunnon?',
        a: 'Kunnan yhtiöltä Inarin Vuokra-asunnot Oy:ltä, jolla on yli 500 asuntoa, tai yksityisiltä vuokranantajilta, esimerkiksi Bilto, Ivalon vuokra-asunnot, IvaloCenter, Rakennusliike Holmberg ja Uni Kodit. Portaaleissa ilmoituksia on vähän.',
      },
      {
        q: 'Onko Saariselällä vuokra-asuntoja?',
        a: 'Kunnan yhtiöllä on asuntoja myös Saariselällä, ja työnantajat majoittavat kausityöntekijöitä itse. Muut Saariselän asunnot ovat pääosin loma-asuntoja.',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'Ensimmäiset yöt',
      h2: 'Ennen avaimia.',
      lead: 'Kumppanimme haku näyttää Ivalon ja Saariselän vapaat huoneet päivän hinnoin.',
      chips: [
        { label: 'Ivalo', destination: 'Ivalo', sid: 'rentals_ivalo_first_weeks' },
        { label: 'Saariselkä', destination: 'Saariselkä', sid: 'rentals_saariselka_first_weeks' },
      ],
    },
    sources: pickSources('fi', SOURCES),
  },
  en: {
    metaTitle: 'Rentals in Ivalo and Inari: Municipal and Private Landlords',
    metaDescription:
      'Renting in Ivalo, Inari and Saariselkä: over 500 municipal flats (Inarin Vuokra-asunnot Oy), private landlords listed by the municipality and Kela support.',
    breadcrumb: 'Ivalo and Inari',
    hero: {
      eyebrow: 'Municipality of Inari, 7,244 residents',
      title: 'Rentals in Ivalo and Inari.',
      subtitle:
        'Finland’s northernmost rental market has one municipal company, a few private landlords and the Saariselkä season. This is where to start.',
    },
    authorNote:
      'Inarin Vuokra-asunnot Oy and the private landlords from the Municipality of Inari’s own housing page, population from Statistics Finland, rents per m² from Statistics Finland (Lapland region 2026Q3). Checked 24 December 2026.',
    checked: 'Checked 24 December 2026',
    intro: [
      'The municipality of Inari has 7,244 residents (Statistics Finland, 31 Dec 2025), and according to the municipality interest in living there has grown, which is why it has compiled a list of rental providers on its page (inari.fi).',
      'The municipal company Inarin Vuokra-asunnot Oy lets over 500 flats in Ivalo, Inari, Saariselkä, Nellim and Sevettijärvi, from studios to family flats. The private landlords on the municipality’s list are Bilto Oy, Ivalon vuokra-asunnot, IvaloCenter, Rakennusliike Holmberg Oy and Uni Kodit (inari.fi).',
      'Statistics Finland publishes no separate rent figure for Inari, so the Lapland regional figure is shown below. Housing for Saariselkä’s seasonal workers has its own page.',
    ],
    sections: [
      {
        id: 'channels',
        kicker: 'Who to apply to',
        h2: 'The municipal company and the municipality’s list.',
        band: true,
        cards: [
          {
            title: 'Inarin Vuokra-asunnot Oy',
            body: 'The municipal housing company has over 500 flats in Ivalo, Inari, Saariselkä, Nellim and Sevettijärvi, within easy reach of basic services. Vacancies and applications are on the company’s own site.',
            href: 'https://inarinvuokra-asunnot.fi/',
            linkLabel: 'inarinvuokra-asunnot.fi',
            event: 'inari_company',
          },
          {
            title: 'Private landlords listed by the municipality',
            body: 'The municipality’s housing page lists Bilto Oy, Ivalon vuokra-asunnot, IvaloCenter, Rakennusliike Holmberg Oy and Uni Kodit with contact details, plus the Sodankylä–Inari–Utsjoki rental group on Facebook. More information from inari@inari.fi.',
            href: 'https://www.inari.fi/fi/palvelut/asuminen.html',
            linkLabel: 'inari.fi: Housing',
            event: 'inari_city',
          },
          {
            title: 'Oikotie and Vuokraovi',
            body: 'Private listings under the municipality Inari; Ivalo and Saariselkä homes are in the same search. Listings are few, so set up a search alert.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/inari',
            linkLabel: 'Rentals in Inari on Oikotie',
            event: 'oikotie',
          },
          {
            title: 'For Saariselkä’s seasonal workers',
            body: 'Saariselkä employers also house staff themselves, and the municipal company has flats in Saariselkä. Ask about housing at the interview; the whole picture is on the seasonal workers’ page.',
            href: '/seasonal-worker-housing',
            linkLabel: 'Seasonal worker housing',
            event: 'seasonal_page',
          },
        ],
      },
      {
        id: 'prices',
        kicker: 'What rent costs',
        h2: 'Lapland regional rents per m².',
        table: {
          caption: 'Average rent €/m²/month, free-market rental flats, 2026Q3',
          head: ['', 'Lapland (region)', 'Whole country'],
          rows: [
            ['Studios', '17.25', '20.49'],
            ['Two-room flats', '12.87', '15.07'],
            ['Three rooms or more', '11.08', '13.98'],
            ['All flats', '13.14', '15.99'],
          ],
          foot: 'Statistics Finland, rents 2026Q3, table 15fa. No separate figure is published for Inari.',
        },
      },
      {
        id: 'housing-allowance',
        kicker: 'Kela housing allowance',
        h2: 'Inari falls under Kela’s “other municipalities”.',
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
        id: 'contract',
        kicker: 'The contract',
        h2: 'The deposit and its return.',
        bullets: [
          'The deposit is at most three months’ rent (Act on Residential Leases, section 8).',
          'From 1 October 2026 the deposit must be returned, or its retention explained in writing, within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where do I find a rental in Ivalo?',
        a: 'From the municipal company Inarin Vuokra-asunnot Oy, which has over 500 flats in Ivalo, Inari and Saariselkä, or from the private landlords the municipality lists (Bilto, Ivalon vuokra-asunnot, IvaloCenter, Rakennusliike Holmberg, Uni Kodit). The portals carry few listings.',
      },
      {
        q: 'Are there rentals in Saariselkä?',
        a: 'The municipal company has flats in Saariselkä too, and employers house seasonal staff themselves. On the open market Saariselkä’s flats are mostly holiday homes.',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'The first nights',
      h2: 'Before you get the keys.',
      lead: 'The partner search shows available rooms in Ivalo and Saariselkä at today’s prices.',
      chips: [
        { label: 'Ivalo', destination: 'Ivalo', sid: 'rentals_ivalo_first_weeks' },
        { label: 'Saariselkä', destination: 'Saariselkä', sid: 'rentals_saariselka_first_weeks' },
      ],
    },
    sources: pickSources('en', SOURCES),
  },
};
