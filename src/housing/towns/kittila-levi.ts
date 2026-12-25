import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { kelaMuut } from '../sivuapu';

const SOURCES = ['tkVuokrat', 'tkVaesto', 'kela', 'kittila', 'yle2023', 'yle2017', 'ahvl', 'rakli'] as const;

/** Mitattu kysyntä (OpenSEO 18.9.2026, fi/2246): "vuokra-asunnot kittilä" 880/kk, "vuokra-asunto kittilä" 880, "vuokra-asunnot levi" 320. */
export const TOWN_KITTILA_LEVI: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Kittilä ja Levi, vuokrat ja kausiasunnot',
    metaDescription:
      'Kittilässä 50 neliön kaksio maksaa noin 650 euroa kuussa. Katso kunnan asunnot, Levin kausivuokrat, työnantajan asunnot kausityöntekijälle ja Kelan tuki.',
    breadcrumb: 'Kittilä ja Levi',
    hero: {
      eyebrow: 'Kittilä, 6 973 asukasta',
      title: 'Vuokra-asunnot Kittilässä ja Levillä.',
      subtitle:
        'Kunnan asuntoihin on jonoa, ja Levillä hinta seuraa kautta. Näin löydät asunnon vakituisesti tai talveksi.',
    },
    authorNote:
      'Väkiluku ja kasvu Tilastokeskukselta, Kittilän Vuokratalot Oy kunnan ja yhtiön omilta sivuilta, Levin kausihinnat Ylen uutisesta 25.5.2023. Tarkistettu 24.12.2026.',
    checked: 'Tarkistettu 24.12.2026',
    intro: [
      'Kittilässä asuu 6 973 ihmistä (Tilastokeskus 31.12.2025), ja väkiluku kasvoi vuodessa 2,0 prosenttia. Kasvu tulee Leviltä, jonne palkataan talveksi reilut 2 000 kausityöntekijää (Levin Matkailun arvio vuodelta 2017, Yle).',
      'Levillä vuokra seuraa kautta. Kesällä asunnon saa kuukaudeksi, talvella se vuokrataan viikoksi kerrallaan. Lomahuoneistoon ei aina saa virallista osoitetta (Yle 25.5.2023).',
      'Vakituinen asunto löytyy helpommin Kittilän kirkonkylästä kuin Leviltä. Jonoa on silti. Huhtikuussa 2026 valtion tukemissa asunnoissa oli 267 hakijaa ja 38 tyhjää asuntoa (Varke).',
    ],
    sections: [
      {
        id: 'kanavat',
        kicker: 'Keneltä asuntoa haetaan',
        h2: 'Kunnan yhtiö, portaalit ja Levin ryhmä.',
        band: true,
        cards: [
          {
            title: 'Kittilän Vuokratalot Oy',
            body: 'Yhtiö vuokraa kunnan asuntoja kirkonkylässä ja Levin Sirkassa. Hakemus tehdään yhtiön sivuilla, ja se käsitellään vain, kun kaikki liitteet ovat mukana. Toimisto on kunnantalon ala-aulassa, Valtatie 15.',
            href: 'https://kittila.fi/asuminen-ja-ymparisto/asuminen/vuokra-asunnot',
            linkLabel: 'Hae kunnan asuntoa',
            event: 'kittila_city',
          },
          {
            title: 'Oikotie, Vuokraovi ja TA-Asunnot',
            body: 'Yksityisten ja välittäjien ilmoitukset. Kun haet kunnan nimellä Kittilä, näet myös Levin asunnot. TA-Asunnoilla on Kittilässä omia vuokra-asuntoja.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/kittil%C3%A4',
            linkLabel: 'Oikotie, Kittilä',
            event: 'oikotie',
          },
          {
            title: 'Työnantajan asunto',
            body: 'Levin työnantajat vuokraavat rivitaloja ja vapaa-ajan asuntoja henkilökunnalle koko kaudeksi, ja vuokra peritään palkasta. Kysy asunnosta kirjallisesti jo työtarjouksen yhteydessä.',
            href: '/seasonal-worker-housing',
            linkLabel: 'Kausityöntekijän asuminen',
            event: 'seasonal_page',
          },
          {
            title: 'Levin asuntohaku Facebookissa',
            body: 'Tunturikylän nopein kanava, josta moni kausityöntekijä löytää asuntonsa. Ilmoituksia ei tarkista kukaan. Älä maksa vakuutta ennen näyttöä, ja pyydä sopimus kirjallisena.',
          },
        ],
      },
      {
        id: 'hinnat',
        kicker: 'Mitä vuokra maksaa',
        h2: 'Kittilässä 50 neliön kaksio noin 650 euroa kuukaudessa.',
        table: {
          caption: 'Keskivuokra €/m²/kk vuonna 2026',
          head: ['', 'Keskivuokra'],
          rows: [
            ['Kittilä, valtion tukemat asunnot', '13,0'],
            ['Kittilä, yksityiset vuokranantajat', '12,00'],
            ['Lappi, tavalliset vuokra-asunnot', '13,14'],
            ['Koko maa, tavalliset vuokra-asunnot', '15,99'],
          ],
          foot: 'Kunnan luvut Varkesta. Yksityisten luku on marraskuulta 2026 ja koskee asuntoja, joiden asukas saa asumistukea. Lapin ja koko maan luvut ovat Tilastokeskukselta, heinä-, elo- ja syyskuu 2026.',
        },
        paras: [
          '<strong>Näin laskettiin.</strong> Valtion tukemissa asunnoissa neliö maksaa Kittilässä keskimäärin 13 euroa, joten 50 neliön kaksio on noin 650 euroa kuukaudessa.',
          '<strong>Levi on eri asia.</strong> Sama 80 neliön asunto lähellä keskustaa maksoi toukokuusta marraskuuhun 750 euroa kuukaudessa, sesongissa 2 000 euroa viikossa ja ympäri vuoden vuokrattuna 1 650 euroa kuukaudessa (Yle 25.5.2023).',
        ],
      },
      { ...kelaMuut('fi', 'Kittilä kuuluu ryhmään ”muut kunnat”.'), paras: ['Vapaa-ajan asunnossa ilman virallista osoitetta tuen ehdot eivät täyty.'] },
      {
        id: 'milloin',
        kicker: 'Milloin hakea',
        h2: 'Kesällä, ennen kuin viikkovuokrat alkavat.',
        bullets: [
          'Vapaa-ajan asunnon saa kuukausivuokralle vain toukokuusta marraskuuhun, ja sesonkina siitä maksetaan viikkovuokraa (Yle 25.5.2023). Hae talven asuntoa jo kesällä.',
          'Jätä kunnan yhtiön hakemus ennen kauden alkua ja kysy, kuinka kauan se on voimassa.',
          'Vakuus on enintään kolmen kuukauden vuokra, ja se palautetaan 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Mistä Leviltä saa vuokra-asunnon talveksi?',
        a: 'Todennäköisimmin työnantajalta. Levin yritykset vuokraavat rivitaloja ja vapaa-ajan asuntoja henkilökunnalle koko kaudeksi. Muuten Levin asunnot vuokrataan talvella viikoksi kerrallaan (Yle 25.5.2023), joten kuukausivuokralle pääsee lähinnä toukokuusta marraskuuhun. Kunnan yhtiöllä on asuntoja sekä Kittilän kirkonkylässä että Sirkassa Levillä.',
      },
      {
        q: 'Miten Kittilän kunnan vuokra-asuntoa haetaan?',
        a: 'Kittilän Vuokratalot Oy:n hakemuksella yhtiön sivuilla. Hakemusta ei käsitellä, jos liitteitä puuttuu. Toimisto on kunnantalon ala-aulassa, Valtatie 15.',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'Ensimmäiset yöt',
      h2: 'Ennen kuin asunto vapautuu.',
      lead: 'Kumppanimme haku näyttää Levin ja Kittilän vapaat huoneet ja huoneistot päivän hinnoin.',
      chips: [
        { label: 'Levi', destination: 'Levi', sid: 'rentals_levi_first_weeks' },
        { label: 'Kittilä', destination: 'Kittilä', sid: 'rentals_kittila_first_weeks' },
      ],
    },
    sources: pickSources('fi', SOURCES),
  },
  en: {
    metaTitle: 'Rentals in Kittilä and Levi. Municipal Flats, Seasonal Leases',
    metaDescription:
      'Renting in Kittilä and Levi. The municipal Kittilän Vuokratalot Oy, seasonal rents on holiday apartments, staff housing for seasonal workers and Kela support.',
    breadcrumb: 'Kittilä and Levi',
    hero: {
      eyebrow: 'Kittilä, 6,973 residents',
      title: 'Rentals in Kittilä and Levi.',
      subtitle:
        'One of Lapland’s fastest-growing municipalities and its ski resort, where the same flat costs a monthly rent in summer and a weekly rate in winter. Where to apply and when.',
    },
    authorNote:
      'Population and growth from Statistics Finland, Kittilän Vuokratalot Oy from the municipality’s and the company’s own pages, Levi seasonal prices from Yle, 25 May 2023. Checked 24 December 2026.',
    checked: 'Checked 24 December 2026',
    intro: [
      'Kittilä had 6,973 residents at the end of 2025 and grew 2.0 percent in a year, the second-fastest growth among Lapland’s municipalities. Only Pelkosenniemi grew faster, at 2.4 percent (Statistics Finland). The engine is Levi. In 2017 Levin Matkailu Oy estimated that the resort area would hire just over 2,000 seasonal workers for the winter season (Yle, 25 Oct 2017).',
      'Levi’s rental market follows the season. An 80 m² alpine-style flat near the centre cost €750 a month from May to November, €2,000 a week in high season and €1,650 a month year-round (Yle, 25 May 2023). You may also be unable to get an official address at a holiday apartment.',
      'A permanent rental is likelier in Kittilä village than in Levi centre. The municipality’s flats are let by Kittilän Vuokratalot Oy, and you apply online through the company’s site (kittila.fi, Kittilän Vuokratalot).',
    ],
    sections: [
      {
        id: 'channels',
        kicker: 'Who to apply to',
        h2: 'The municipal company, the portals and the Levi group.',
        band: true,
        cards: [
          {
            title: 'Kittilän Vuokratalot Oy',
            body: 'Lets the municipality’s own rental flats. The office is on the ground floor of the municipal hall (Valtatie 15, 99100 Kittilä). The company only processes online applications made through its website with the required attachments included. Its pages do not say how long an application stays valid, so ask the company.',
            href: 'https://kittila.fi/asuminen-ja-ymparisto/asuminen/vuokra-asunnot',
            linkLabel: 'kittila.fi: Rental housing',
            event: 'kittila_city',
          },
          {
            title: 'Oikotie, Vuokraovi and TA-Asunnot',
            body: 'Private and agency listings under the municipality Kittilä; Levi homes are in the same search. TA-Asunnot has its own vacant rental flats in Kittilä.',
            href: 'https://asunnot.oikotie.fi/vuokra-asunnot/kittil%C3%A4',
            linkLabel: 'Rentals in Kittilä on Oikotie',
            event: 'oikotie',
          },
          {
            title: 'Staff housing',
            body: 'Resort employers rent row houses and holiday apartments for staff for the whole season and take the rent from your pay. Ask about housing in writing with the job offer. The whole picture is on the seasonal workers’ page.',
            href: '/seasonal-worker-housing',
            linkLabel: 'Seasonal worker housing',
            event: 'seasonal_page',
          },
          {
            title: 'The Levi housing group on Facebook',
            body: 'This is the fastest channel in the fell village, and seasonal workers often find their flat here. Nobody vouches for the listings, so never pay a deposit before a viewing, and get the contract in writing.',
          },
        ],
      },
      {
        id: 'prices',
        kicker: 'What rent costs',
        h2: 'The regional figure and the Levi exception.',
        table: {
          caption: 'Average rent €/m²/month, free-market rental flats, 2026Q3',
          head: ['', 'Lapland (region)', 'Whole country'],
          rows: [
            ['Studios', '17.25', '20.49'],
            ['Two-room flats', '12.87', '15.07'],
            ['Three rooms or more', '11.08', '13.98'],
            ['All flats', '13.14', '15.99'],
          ],
          foot: 'Statistics Finland, rents 2026Q3, table 15fa. No separate figure is published for Kittilä, and Levi’s seasonal rents are not in the statistics at all.',
        },
        paras: [
          '<strong>The Levi example (Yle, 25 May 2023).</strong> An 80 m² alpine-style flat cost €750 a month from May to November (€9.38 per m²), €2,000 a week in high season and €1,650 a month year-round (€20.63 per m²). The same flat is cheaper than the regional average in summer and dearer than the national studio price year-round.',
        ],
      },
      {
        id: 'housing-allowance',
        kicker: 'Kela housing allowance',
        h2: 'Kittilä falls under Kela’s “other municipalities”.',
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
          foot: 'Kela, general housing allowance 2026. The allowance is at most 70% of accepted housing costs. In a holiday apartment without a registered address the conditions are not met.',
        },
      },
      {
        id: 'when',
        kicker: 'When to apply',
        h2: 'In summer, before weekly rates begin.',
        bullets: [
          'Holiday apartments can be rented by the month only from May to November; in high season they are let by the week (Yle, 25 May 2023). For the winter season, find the flat in summer.',
          'File the municipal company’s application before the season and ask the company how long it stays valid.',
          'The deposit is at most three months’ rent (Act on Residential Leases, section 8), and from 1 October 2026 it is returned within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where do I find a winter rental at Levi?',
        a: 'Most likely from your employer. Resort companies rent row houses and holiday apartments for staff for the whole season. On the open market Levi’s flats are let by the week in winter (Yle, 25 May 2023), so monthly rent is mainly possible from May to November. The municipal company has flats both in Kittilä village and in Sirkka at Levi (Kittilän Vuokratalot).',
      },
      {
        q: 'How do I apply for a municipal flat in Kittilä?',
        a: 'With Kittilän Vuokratalot Oy’s online application on the company’s site. Applications missing any of the required attachments are not processed. The office is on the ground floor of the municipal hall, Valtatie 15 (kittila.fi, Kittilän Vuokratalot).',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'The first nights',
      h2: 'Before a flat becomes available.',
      lead: 'The partner search shows available rooms and apartments at Levi and in Kittilä at today’s prices.',
      chips: [
        { label: 'Levi', destination: 'Levi', sid: 'rentals_levi_first_weeks' },
        { label: 'Kittilä', destination: 'Kittilä', sid: 'rentals_kittila_first_weeks' },
      ],
    },
    sources: pickSources('en', SOURCES),
  },
};
