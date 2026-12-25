import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä (OpenSEO 23.12.2026, fi/2246): "vuokra-asunnot ranua" 320/kk, "ranua vuokra-asunnot" 140, "avoimet työpaikat ranua" 320. */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['ranKodia', 'Ranuan Vuokra-asunnot Oy: Vapaat asunnot ja hakemus (luettu 23.12.2026)', 'Ranuan Vuokra-asunnot Oy: Available flats and application (read 23 Dec 2026)', 'https://app.kodia.fi/public/Ranuan-Vuokra-asunnot-Oy/apply'],
  ['ranVuokra', 'Ranuan kunta: Vuokra-asunnot (luettu 23.12.2026)', 'Municipality of Ranua: Rental flats (read 23 Dec 2026)', 'https://ranua.fi/asuminen-ja-rakentaminen/asuminen/vuokra-asunnot/'],
  ['ranTa', 'Ranuan kunnan talousarvio 2027', 'Municipality of Ranua: Budget 2027', 'https://ranua.fi/wp-content/uploads/2026/12/Vuoden-2027-talousarvio-ja-taloussuunnitelma-2028-2029-julkaistu.pdf'],
];
const ARKI: readonly Lahde[] = [
  ['ranVaka', 'Ranuan kunta: Varhaiskasvatus ja esiopetus (luettu 23.12.2026)', 'Municipality of Ranua: Daycare and preschool (read 23 Dec 2026)', 'https://ranua.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/'],
  ['ranKoulut', 'Ranuan kunta: Perusopetus ja koulut (luettu 23.12.2026)', 'Municipality of Ranua: Schools (read 23 Dec 2026)', 'https://ranua.fi/varhaiskasvatus-ja-koulutus/perusopetus-ja-koulut/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['ranApteekki', 'Ranuan apteekki (luettu 23.12.2026)', 'Ranua pharmacy (read 23 Dec 2026)', 'https://www.ranuanapteekki.fi/'],
  ['ranKunta', 'Ranuan kunta: Ranuan kunta lyhyesti, etäisyydet (luettu 23.12.2026)', 'Municipality of Ranua: Facts and distances (read 23 Dec 2026)', 'https://ranua.fi/paatoksenteko/ranuan-kunta/'],
  ['ranAsiointi', 'Ranuan kunta: Asiointiliikenne (luettu 23.12.2026)', 'Municipality of Ranua: On-demand transport (read 23 Dec 2026)', 'https://ranua.fi/asuminen-ja-rakentaminen/asuminen/asiointiliikenne/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Ranua, vapaat asunnot ja vuokrat',
    metaDescription: 'Ranualla on kunnan vuokra-asuntoja heti vapaana. Katso esimerkit kaksion ja kolmion vuokrista, hakuohje sekä koulut, terveys ja matka Rovaniemelle.',
    breadcrumb: 'Ranua',
    hero: { eyebrow: 'Ranua, 3 530 asukasta', title: 'Vuokra-asunnot Ranualla.', subtitle: 'Täällä asuntoa ei tarvitse jonottaa. Joulukuussa kunnan yhtiön haussa oli yli 30 asuntoa, joista suurin osa oli heti vapaana.' },
    authorNote: 'Vapaat asunnot ja vuokrat Ranuan Vuokra-asunnot Oy:n hakupalvelusta 23.12.2026, muut luvut kunnalta, Varkesta ja Tilastokeskukselta.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Ranualla asuu 3 530 ihmistä (Tilastokeskus 31.12.2025), ja Rovaniemelle on 82 kilometriä. Vuokra-asuntoja on kunnassa enemmän kuin hakijoita, joten muutto onnistuu nopeasti.',
      'Kunnan tytäryhtiöllä on 195 asuntoa, ja niistä 82 prosenttia on vuokrattuna. Kysyntä kohdistuu yksiöihin ja pieniin kaksioihin, joten niitä hakevan kannattaa olla liikkeellä ajoissa (kunnan talousarvio 2027).',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunnan yhtiön haussa näkyvät vapaat asunnot.',
        cards: [
          { title: 'Ranuan Vuokra-asunnot Oy', body: 'Kunnan yhtiö vuokraa asuntoja kirkonkylällä ja sivukylillä. Hakupalvelussa näet vapaat asunnot, vuokrat ja vapautumispäivät, ja lähetät hakemuksen samasta paikasta.', href: 'https://app.kodia.fi/public/Ranuan-Vuokra-asunnot-Oy/apply', linkLabel: 'Katso vapaat asunnot', event: 'ranua_company' },
          { title: 'Eläkeläisen asunto', body: 'Vanhustentalojen asunnot vuokraa Ranuan Vanhusten ja Eläkeläisten Tukiyhdistys. Yhteystiedot ovat kunnan sivulla.', href: 'https://ranua.fi/asuminen-ja-rakentaminen/asuminen/vuokra-asunnot/', linkLabel: 'Kunnan vuokra-asuntosivu', event: 'ranua_housing' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset. Hae kunnan nimellä Ranua.', href: PORTAALIT('Ranua'), linkLabel: 'Oikotie, Ranua', event: 'oikotie' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Kaksio 500–700 euroa kuukaudessa.',
        table: {
          caption: 'Vapaita asuntoja 23.12.2026, €/kk', head: ['Asunto', 'Koko', 'Vuokra'],
          rows: [['2h+k+s, Mustikkatie', '56 m²', '501'], ['2h+k, Laurintie', '57 m²', '636'], ['3h+k+s, Peurantie', '70 m²', '635'], ['3h+k+s, Tikantie', '74,5 m²', '889'], ['2h+k+s, Pohjasperä', '58,5 m²', '509']],
          foot: 'Ranuan Vuokra-asunnot Oy, hakupalvelu, luettu 23.12.2026. Vapaat asunnot ja vuokrat vaihtuvat.',
        },
        paras: [
          'Valtion tukemien asuntojen keskivuokra on Ranualla 10,6 euroa neliöltä (Varke 2026). Yksityisillä keskivuokra oli 9,36 euroa neliöltä niissä asunnoissa, joiden asukas saa asumistukea (marraskuu 2026).',
          'Kunta varautui talousarviossaan nostamaan vuokria 2,5 prosenttia vuonna 2027, joten tarkista hinta hakupalvelusta ennen päätöstä.',
        ],
      },
      kelaMuut('fi', 'Ranua kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'sopimus', kicker: 'Ennen muuttoa', h2: 'Kolme asiaa muistiin.',
        bullets: [
          '<strong>Kylä vai kirkonkylä.</strong> Pohjasperän ja Portimon kylissä on edullisia asuntoja, mutta kaupat, koulut ja terveyskeskus ovat kirkonkylällä.',
          '<strong>Vakuus</strong> saa lain mukaan olla enintään kolmen kuukauden vuokra, ja se palautetaan 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
          '<strong>Tontti.</strong> Kunnan tontteja voi ostaa tai vuokrata, ja vapaat tontit ovat kunnan karttapalvelussa.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Ranualla'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 11,2 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Työpaikat', 'Kunnassa on 1 142 työpaikkaa, ja niistä 74 prosenttia on palveluissa.'],
          ['Alat', 'Suurin ala on metsätalous ja puunkorjuu. Eläinpuistossa oli töissä keskimäärin 45 ihmistä vuonna 2024.'],
        ], ['https://ranua.fi/tyo-yrittaminen/avoimet-tyopaikat/', 'Kunnan avoimet työpaikat', 'ranua_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkodit', 'Hillankukka ja Kanervikko ovat vierekkäin Keskustiellä. Hillankukassa on vuorohoitoa.'],
          ['Milloin haet', 'Neljä kuukautta ennen aloitusta eDaisy-palvelussa.'],
          ['Koulut', 'Kuhan koulussa ovat luokat 1–6 ja Ranuan yhtenäiskoulussa luokat 1–9. Kunnassa on myös lukio.'],
        ], ['https://ranua.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/varhaiskasvatukseen-hakeminen-2/', 'Hae päiväkotipaikkaa', 'ranua_daycare']),
        kortti('fi', 'terveys', [
          ['Terveyskeskus', 'Sairaalatie 4, ajanvaraus 016 860 3520. Auki maanantaista torstaihin klo 8–16 ja perjantaisin klo 8–15.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Lapin keskussairaala on Rovaniemellä.'],
          ['Kaupat', 'S-market, K-Market Hillamarket ja apteekki ovat Keskustiellä. Kirjastoon pääsee omatoimisesti joka päivä klo 8–20.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveyskeskuksen tiedot', 'lapha_ranua']),
        kortti('fi', 'liikenne', [
          ['Etäisyydet', 'Rovaniemelle 82, Kemiin 119 ja Ouluun 160 kilometriä. Lähin juna-asema ja lentokenttä ovat Rovaniemellä.'],
          ['Bussit', 'Rovaniemen ja Ranuan välillä ajetaan joka päivä.'],
          ['Kylistä', 'Kunnan asiointikyyti hakee kotipihasta. Omavastuu on noin 0,60 euroa kilometriltä, enintään 20 euroa.'],
        ], ['https://ranua.fi/asuminen-ja-rakentaminen/asuminen/asiointiliikenne/', 'Asiointiliikenne', 'ranua_transport']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Ranualla on asukkaita?', a: 'Ranualla asui 3 530 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Onko Ranualla vapaita vuokra-asuntoja?', a: 'On. Kun haku tarkistettiin 23.12.2026, Ranuan Vuokra-asunnot Oy:llä oli yli 30 asuntoa vapaana tai vapautumassa. Suurin osa niistä oli kaksioita ja kolmioita.' },
      { q: 'Kuinka pitkä matka Ranualta on Rovaniemelle?', a: 'Matkaa on 82 kilometriä, ja bussi kulkee joka päivä. Rovaniemellä ovat myös lähin juna-asema ja lentokenttä.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Majoitus näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Ranua', destination: 'Ranua', sid: 'rentals_ranua_first_weeks' }, { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_ranua_rovaniemi' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Ranua: Free Flats and What They Cost',
    metaDescription: 'Ranua has municipal rental flats you can move into at once. See example rents for two and three rooms, how to apply, and schools, health and transport.',
    breadcrumb: 'Ranua',
    hero: { eyebrow: 'Ranua, 3,530 residents', title: 'Rentals in Ranua.', subtitle: 'You do not have to queue for a flat here. In December the municipal company listed over 30 flats, and most were available at once.' },
    authorNote: 'Available flats and rents from the search service of Ranuan Vuokra-asunnot Oy on 23 December 2026, other figures from the municipality, Varke and Statistics Finland.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Ranua has 3,530 residents (Statistics Finland, 31 Dec 2025), and Rovaniemi is 82 kilometres away. There are more rental flats than applicants, so you can move in quickly.',
      'The municipal company has 195 flats, and 82 percent of them are let. Demand is for studios and small two-room flats, so apply early if you want one (municipal budget 2027).',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The municipal company shows its available flats online.',
        cards: [
          { title: 'Ranuan Vuokra-asunnot Oy', body: 'The municipal company lets flats in Ranua village and in the smaller villages. The search service shows available flats, rents and move-in dates, and you send the application in the same place.', href: 'https://app.kodia.fi/public/Ranuan-Vuokra-asunnot-Oy/apply', linkLabel: 'See available flats', event: 'ranua_company' },
          { title: 'Homes for pensioners', body: 'The flats for older residents are let by a local pensioners’ association. The contact details are on the municipality’s page.', href: 'https://ranua.fi/asuminen-ja-rakentaminen/asuminen/vuokra-asunnot/', linkLabel: 'Municipal housing page', event: 'ranua_housing' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies in the municipality of Ranua.', href: PORTAALIT('Ranua'), linkLabel: 'Oikotie, Ranua', event: 'oikotie' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'Two rooms for €500–700 a month.',
        table: {
          caption: 'Available flats on 23 December 2026, €/month', head: ['Flat', 'Size', 'Rent'],
          rows: [['Two rooms, sauna, Mustikkatie', '56 m²', '501'], ['Two rooms, Laurintie', '57 m²', '636'], ['Three rooms, sauna, Peurantie', '70 m²', '635'], ['Three rooms, sauna, Tikantie', '74.5 m²', '889'], ['Two rooms, sauna, Pohjasperä', '58.5 m²', '509']],
          foot: 'Ranuan Vuokra-asunnot Oy, search service, read 23 December 2026. The available flats and rents change.',
        },
        paras: [
          'The average rent in state-subsidised flats in Ranua is €10.6 per m² (Varke 2026). With private landlords the average was €9.36 per m² where the tenant gets housing allowance (November 2026).',
          'The municipal budget allows for a 2.5 percent rent increase in 2027, so check the price in the search service before you decide.',
        ],
      },
      kelaMuut('en', 'Ranua is in the group “other municipalities”.'),
      {
        id: 'contract', kicker: 'Before you move', h2: 'Three things to remember.',
        bullets: [
          '<strong>Village or centre.</strong> Pohjasperä and Portimo have affordable flats, but the shops, schools and health centre are in Ranua village.',
          '<strong>The deposit</strong> may by law be at most three months’ rent, and it is returned within 14 days of the tenancy ending (Rakli).',
          '<strong>A plot.</strong> You can buy or rent a municipal plot, and the available ones are on the municipality’s map service.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Ranua'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 11.2 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Jobs', 'The municipality has 1,142 jobs, and 74 percent of them are in services.'],
          ['Industries', 'Forestry and logging are the largest. The wildlife park employed 45 people on average in 2024.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'Hillankukka and Kanervikko are side by side on Keskustie. Hillankukka offers shift care.'],
          ['When to apply', 'Four months before you start, in the eDaisy service.'],
          ['Schools', 'Kuha school has grades 1–6 and Ranua school grades 1–9. There is also an upper secondary school.'],
        ], ['https://ranua.fi/varhaiskasvatus-ja-koulutus/varhaiskasvatus-ja-esiopetus/varhaiskasvatukseen-hakeminen-2/', 'Apply for daycare (in Finnish)', 'ranua_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Sairaalatie 4, appointments on 016 860 3520. Open Mon–Thu from 8 to 16 and Fri from 8 to 15.'],
          ['Emergencies', 'At other times call 116117. Lapland Central Hospital is in Rovaniemi.'],
          ['Shops', 'An S-market, K-Market Hillamarket and the pharmacy are on Keskustie. The self-service library is open daily from 8 to 20.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_ranua']),
        kortti('en', 'liikenne', [
          ['Distances', '82 kilometres to Rovaniemi, 119 to Kemi and 160 to Oulu. The nearest railway station and airport are in Rovaniemi.'],
          ['Buses', 'There are daily buses between Rovaniemi and Ranua.'],
          ['From the villages', 'The municipal service picks people up at home. You pay about €0.60 per kilometre, at most €20.'],
        ], ['https://ranua.fi/asuminen-ja-rakentaminen/asuminen/asiointiliikenne/', 'On-demand transport (in Finnish)', 'ranua_transport']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Ranua?', a: 'Ranua had 3,530 residents at the end of 2025 (Statistics Finland).' },
      { q: 'Are there vacant rental flats in Ranua?', a: 'Yes. When we checked on 23 December 2026, Ranuan Vuokra-asunnot Oy had over 30 flats free or coming free. Most had two or three rooms.' },
      { q: 'How far is Ranua from Rovaniemi?', a: 'It is 82 kilometres, and a bus runs every day. The nearest railway station and airport are also in Rovaniemi.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A place to stay while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Ranua', destination: 'Ranua', sid: 'rentals_ranua_first_weeks' }, { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_ranua_rovaniemi' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
