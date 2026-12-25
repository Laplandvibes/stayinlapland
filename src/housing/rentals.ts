import type { HousingCopyMap } from './types';
import { pickSources } from './sources';

const SOURCES = [
  'tkVuokrat', 'kela', 'ahvl', 'rakli', 'kuluttajaliittoVuokra', 'yle2025das', 'yle2023', 'rovaniemi', 'das',
  'kittila', 'kemi', 'keminmaa', 'tornio', 'kemijarvi', 'kemijarviHaku', 'kemijarviVuostimo', 'kemijarviTalousarvio',
  'sodankyla', 'asentopuulaaki', 'asentopuulaakiVapaat', 'inari',
] as const;

export const RENTALS: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Lapissa, kaikki 21 kuntaa vertailussa',
    metaDescription:
      'Katso, mistä Lapin kunnasta vuokra-asunnon saa heti ja missä jonotetaan. Vuokranantajat, hakemukset, neliövuokrat ja Kelan asumistuki kunnittain.',
    breadcrumb: 'Vuokra-asunnot',
    hero: {
      eyebrow: 'Vuokra-asunnot Lapissa',
      title: 'Vuokra-asunnot Lapissa.',
      subtitle:
        'Mistä vuokra-asunnon löytää, mitä se maksaa ja paljonko Kela korvaa. Kunta kerrallaan.',
    },
    authorNote:
      'Neliövuokrat ovat Tilastokeskuksen vuokratilastosta, vapaarahoitteiset asunnot heinä-, elo- ja syyskuussa 2026. Kuntien vuokrayhtiöt on tarkistettu kuntien ja yhtiöiden omilta sivuilta 24.12.2026.',
    checked: 'Tarkistettu 24.12.2026',
    // 🔴 Johdanto kertoo, MISTÄ aloittaa (Vesa 23.9.2026: sivu "poukkoilee"). Aiemmat kolme kappaletta
    // olivat kolme eri aihetta (opiskelijat, Levin kausihinnat, kuntien yhtiöt) ennen kuin sivu kertoi
    // mistä asunto löytyy. Esimerkit asuvat nyt osioissa, joihin ne kuuluvat.
    intro: [
      'Vuokra-asunto löytyy Lapissa kunnan omalta vuokrayhtiöltä, valtakunnallisista portaaleista tai paikallisista ryhmistä. Aloita kunnasta. Kuntien yhtiöillä on satoja asuntoja, esimerkiksi Keminmaassa noin 300, Sodankylässä noin 720, Kemijärvellä 560 ja Inarissa yli 500. Hakemuksen voi jättää, vaikka vapaata asuntoa ei juuri nyt olisi.',
      'Hinta riippuu siitä, minne muutat. Rovaniemellä 30 neliön yksiö maksaa keskimäärin noin 560 euroa kuukaudessa, muualla Lapissa vähemmän. Tunturikylissä vuokra vaihtelee kauden mukaan, joten talveksi kannattaa kysyä ensin työnantajan asuntoa.',
    ],
    sections: [
      {
        id: 'paikkakunnat',
        kicker: 'Mistä asunto löytyy',
        h2: 'Paikkakunta kerrallaan.',
        lead: 'Jokaisella kunnalla on oma sivu, jolla ovat vuokranantajat, hakemus, vuokrat ja arjen palvelut. Muut kunnat ovat luettelossa korttien alla.',
        band: true,
        cards: [
          {
            title: 'Rovaniemi',
            image: { src: '/images/housing-rovaniemi-card-talvikatu.webp', alt: 'Kerrostaloja ja kävelijöitä lumisella kadulla Rovaniemellä tammikuussa' },
            body:
              'Vuokranantajia ovat muun muassa KAS, M2-Kodit, Tarveasunnot, Avara ja Lumo. Opiskelija hakee asuntoa DASilta, jolla on noin 1 700 asuntoa, ja alle 30-vuotias NAL Rovaniemeltä. Yksiöistä on kova kilpailu, eniten elo- ja syyskuussa.',
            href: '/rentals/rovaniemi',
            linkLabel: 'Vuokra-asunnot Rovaniemi',
          },
          {
            title: 'Kemi ja Tornio',
            image: { src: '/images/housing-kemi-card-kaupungintalo.webp', alt: 'Kemin kaupungintalo lumisena tammikuun aamuna' },
            body:
              'Kemissä kaupungin asunnot vuokraa Kiinteistö Oy Itätuuli, ja ne ovat viiden kilometrin säteellä keskustasta. Torniossa kaupungin asuntoja hallinnoi Tornion Krunni Oy. Kemissä tyhjiä asuntoja on enemmän kuin hakijoita.',
            href: '/rentals/kemi-tornio',
            linkLabel: 'Vuokra-asunnot Kemi ja Tornio',
          },
          {
            title: 'Kemijärvi',
            image: { src: '/images/housing-kemijarvi-card-kerrostalo.webp', alt: 'Kerrostalo ja vanha mänty Kemijärvellä heinäkuun iltana' },
            body:
              'Kaupungin kahdella yhtiöllä on 560 vuokra-asuntoa, ja osa niistä on tyhjillään. Hakemus on voimassa neljä kuukautta. Vuostimon rivitaloista on 14 kilometriä Pyhätunturille.',
            href: '/rentals/kemijarvi',
            linkLabel: 'Vuokra-asunnot Kemijärvi',
          },
          {
            title: 'Sodankylä',
            image: { src: '/images/housing-sodankyla-jaamerentie.webp', alt: 'Jäämerentie, Sodankylän kirkonkylän pääkatu, syyskuussa' },
            body:
              'Kunnan noin 720 asuntoa vuokraa Asentopuulaaki Oy, ja yhtiön haussa näkyvät vapaat ja vapautuvat asunnot. Vanhoissa taloissa neliö maksaa noin 9–12,50 euroa, vuonna 2025 valmistuneessa Käpyriihessä 18 euroa.',
            href: '/rentals/sodankyla',
            linkLabel: 'Vuokra-asunnot Sodankylä',
          },
          {
            title: 'Kittilä ja Levi',
            image: { src: '/images/housing-kittila-levi-card-kyla.webp', alt: 'Levin kylä Levitunturin laelta marraskuussa, taustalla järvi ja tunturit' },
            body:
              'Kunnan asuntoja välittää Kittilän Vuokratalot Oy, ja hakemus tehdään verkossa. Levin vapaa-ajan asuntoja saa kuukausivuokralle lähinnä toukokuusta marraskuuhun. Talvella sama asunto vuokrataan viikoksi kerrallaan.',
            href: '/rentals/kittila-levi',
            linkLabel: 'Vuokra-asunnot Kittilä ja Levi',
          },
          {
            title: 'Inari, Ivalo ja Saariselkä',
            image: { src: '/images/housing-ivalo-joki.webp', alt: 'Ivalo Ivalojoen yli kesäiltana' },
            body:
              'Inarin Vuokra-asunnot Oy:llä on yli 500 asuntoa Ivalossa, Inarissa, Saariselällä, Nellimissä ja Sevettijärvellä. Kunnan sivulta löydät myös yksityiset vuokranantajat ja alueen asuntoryhmän Facebookissa.',
            href: '/rentals/ivalo-inari',
            linkLabel: 'Vuokra-asunnot Ivalo ja Inari',
          },
        ],
      },
      {
        id: 'portaalit',
        kicker: 'Portaalit ja ryhmät',
        h2: 'Samat kanavat kuin muualla Suomessa.',
        bullets: [
          '<a href="https://asunnot.oikotie.fi/vuokra-asunnot/rovaniemi" target="_blank" rel="noopener">Oikotie</a> on valtakunnallinen. Hae kunnan nimellä, ei pelkällä kylällä.',
          '<a href="https://www.vuokraovi.com/vuokra-asunnot/rovaniemi" target="_blank" rel="noopener">Vuokraovi</a> on myös valtakunnallinen, ja siellä on vain vuokra-asuntoja.',
          '<a href="https://qasa.fi" target="_blank" rel="noopener">Qasa</a> on hakupalvelu, jossa sopimus allekirjoitetaan sähköisesti. Rovaniemen kaupunki mainitsee sen omalla sivullaan.',
          '<a href="https://www.tori.fi" target="_blank" rel="noopener">Tori</a> on ilmoituspalvelu, jossa on myös vuokra-asuntoja. Lue alta, mitä tarkistaa ennen maksua.',
          '<strong>Facebook-ryhmät</strong> ovat tunturikylissä nopein kanava, mutta ilmoituksia ei tarkista kukaan. Etsi Levin asuntohakua sekä Kemin ja Keminmaan ja Sodankylän, Inarin ja Utsjoen asuntoryhmiä.',
        ],
      },
      {
        id: 'hinnat',
        kicker: 'Mitä vuokra maksaa',
        h2: 'Neliövuokrat Tilastokeskukselta.',
        lead:
          'Taulukossa on tavallisten eli vapaarahoitteisten vuokra-asuntojen keskivuokra euroina neliöltä kuukaudessa.',
        table: {
          caption: 'Keskivuokra €/m²/kk, heinä-, elo- ja syyskuu 2026',
          head: ['', 'Rovaniemi', 'Lappi (maakunta)', 'Koko maa'],
          rows: [
            ['Yksiöt', '18,63', '17,25', '20,49'],
            ['Kaksiot', '14,40', '12,87', '15,07'],
            ['Kolmiot ja isommat', '12,29', '11,08', '13,98'],
            ['Kaikki asunnot', '14,63', '13,14', '15,99'],
            ['Uudet vuokrasuhteet, kaikki', '15,93', '13,39', '16,72'],
          ],
          foot: 'Tilastokeskus, taulukko 15fa. Uusi vuokrasuhde on alkanut samojen kuukausien aikana, joten se kertoo, mitä asunnoista nyt pyydetään.',
        },
        paras: [
          '<strong>Näin lasket.</strong> Kerro neliövuokra asunnon koolla. Rovaniemellä 30 neliön yksiö maksaa keskimäärin noin 560 euroa kuukaudessa (18,63 × 30) ja uudessa sopimuksessa noin 600 euroa (20,14 × 30). 50 neliön kaksio maksaa noin 720 euroa (14,40 × 50). Vesi ja sähkö tulevat yleensä päälle.',
          'Lapissa neliö maksaa vähemmän kuin Suomessa keskimäärin, oli asunto minkä kokoinen tahansa. Ero on pienin kaksioissa.',
        ],
        note: {
          label: 'Mitä tilasto ei kerro',
          body:
            'Tunturikeskusten kausivuokrat ja kalustetut lyhytvuokrat eivät ole näissä luvuissa. Levin keskustan lähellä sama 80 neliön asunto maksoi Ylen (25.5.2023) mukaan toukokuusta marraskuuhun 750 euroa kuukaudessa, sesongissa 2 000 euroa viikossa ja ympäri vuoden vuokrattuna 1 650 euroa kuukaudessa.',
        },
      },
      {
        id: 'asumistuki',
        kicker: 'Kelan asumistuki',
        h2: 'Katto riippuu kunnasta.',
        lead:
          'Yleinen asumistuki on enintään 70 % hyväksyttävistä asumismenoista, ja menoille on katto. Rovaniemi kuuluu Kelan 24 suuremman kunnan ryhmään, jossa katto on korkeampi. Muut Lapin kunnat ovat ryhmässä ”muut kunnat”.',
        table: {
          caption: 'Enimmäisasumismenot 2026, €/kk',
          head: ['Ruokakunnan koko', 'Rovaniemi', 'Muut Lapin kunnat'],
          rows: [
            ['1 henkilö', '447', '394'],
            ['2 henkilöä', '652', '574'],
            ['3 henkilöä', '828', '734'],
            ['4 henkilöä', '981', '875'],
            ['Jokainen lisähenkilö', '+134', '+129'],
          ],
          foot: 'Kela, yleinen asumistuki 2026. Alle 15 euron tukea ei makseta.',
        },
        paras: [
          'Jos asut yksin Rovaniemellä, Kela ottaa vuokrasta huomioon enintään 447 euroa, vaikka vuokra olisi 600. Loput maksat itse. Myös tulot pienentävät tukea. Oman tukesi näet Kelan laskurista.',
        ],
      },
      {
        id: 'sopimus',
        kicker: 'Vuokrasopimus',
        h2: 'Viisi asiaa ennen allekirjoitusta.',
        bullets: [
          '<strong>Vakuus on enintään kolmen kuukauden vuokra</strong> (laki asuinhuoneiston vuokrauksesta 8 §). Tavallisesti se on yhden tai kahden kuukauden vuokra.',
          '<strong>Vakuus palautetaan 14 päivässä</strong> siitä, kun vuokrasuhde päättyy tai asunto luovutetaan. Jos vuokranantaja pidättää vakuuden, siitä pitää kertoa kirjallisesti samassa ajassa (laki 1.10.2026 alkaen, Rakli).',
          '<strong>Vuokralaisen irtisanomisaika on yksi kuukausi.</strong> Vuokranantajan aika on kolme kuukautta, tai neljä kuukautta, jos vuokrasuhde on kestänyt vähintään kaksi vuotta (Rakli). Ennen 1.10.2026 tehdyissä sopimuksissa noudatetaan vanhoja aikoja (Kuluttajaliitto).',
          '<strong>Määräaikainen sopimus sitoo molempia loppuun asti.</strong> Kausityössä työnantajan asunto on usein sidottu työsuhteeseen. Lue, mitä tapahtuu, jos työ loppuu ennen kauden päättymistä.',
          '<strong>Luottotiedot tarkistetaan lähes aina.</strong> Maksuhäiriömerkintä ei estä vuokraamista, mutta kunnan vuokrayhtiö ja suora vuokranantaja ovat silloin todennäköisempiä kuin isot ketjut.',
        ],
      },
      {
        id: 'ennen-maksua',
        kicker: 'Ennen kuin maksat mitään',
        h2: 'Kolme sääntöä, jotka säästävät vakuuden.',
        bullets: [
          'Älä maksa vakuutta ennen näyttöä tai videokierrosta, jossa näet asunnon ja avaimet samassa kuvassa.',
          'Tee sopimus kirjallisesti ja katso, että siinä on vuokranantajan nimi ja y-tunnus tai henkilötunnus. Kunnan vuokrayhtiö on turvallisin, jos et tunne markkinaa.',
          'Kalustettu lyhytvuokraus on eri asia kuin vuokrasopimus. Lomahuoneistoon ei aina saa virallista osoitetta, ja ilman sitä asiointi on hankalaa, esimerkiksi kun luottotietoja tarkistetaan (Yle 25.5.2023).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Mitä yksiö maksaa Rovaniemellä?',
        a: 'Tilastokeskuksen mukaan yksiön keskivuokra oli Rovaniemellä 18,63 euroa neliöltä heinä-, elo- ja syyskuussa 2026 ja uusissa sopimuksissa 20,14 euroa. 30 neliön yksiö maksaa siis noin 560–600 euroa kuukaudessa ilman sähköä.',
      },
      {
        q: 'Saako Lapista vuokra-asunnon ilman luottotietoja?',
        a: 'Kyllä, mutta vaihtoehtoja on vähemmän. Kuntien vuokrayhtiöt ja suorat vuokranantajat harkitsevat tapauskohtaisesti, ja isompi vakuus (laki sallii enintään kolmen kuukauden vuokran) tai takaaja auttaa. Isot vuokrausketjut tarkistavat luottotiedot aina.',
      },
      {
        q: 'Milloin Rovaniemeltä kannattaa hakea asuntoa?',
        a: 'Mieluiten muulloin kuin elo- ja syyskuussa. Silloin DAS ei pysty tarjoamaan asuntoa kaikille hakijoille, ja yksiöitä on muutenkin vähän (Yle 27.7.2026). Talveksi matkailijoille vuokratut yksiöt vapautuvat keväällä.',
      },
      {
        q: 'Miksi Levin vuokra on talvella moninkertainen?',
        a: 'Koska sama asunto vuokrataan sesongissa viikoksi kerrallaan. Ylen (25.5.2023) esimerkissä 80 neliön asunto maksoi kesällä 750 euroa kuukaudessa ja talvella 2 000 euroa viikossa. Kuukausivuokralle pääsee toukokuusta marraskuuhun. Talveksi kannattaa kysyä työnantajan asuntoa tai kunnan vuokra-asuntoa Kittilästä.',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'Ensimmäiset viikot',
      h2: 'Näyttö tehdään paikan päällä.',
      lead:
        'Varaa ensimmäisiksi viikoiksi hotelli tai huoneistohotelli ja katso asunnot itse ennen kuin allekirjoitat. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [
        { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_first_weeks_rovaniemi' },
        { label: 'Levi', destination: 'Levi', sid: 'rentals_first_weeks_levi' },
        { label: 'Tornio', destination: 'Tornio', sid: 'rentals_first_weeks_tornio' },
        { label: 'Ivalo', destination: 'Ivalo', sid: 'rentals_first_weeks_ivalo' },
      ],
    },
    sources: pickSources('fi', SOURCES),
  },
  en: {
    metaTitle: 'Rent an Apartment in Lapland: Rovaniemi, Levi, Kemi–Tornio',
    metaDescription:
      'Long-term rentals in Finnish Lapland, from Rovaniemi and Kemi–Tornio to Levi and Inari: rent per m² (Statistics Finland), deposits and Kela housing allowance.',
    breadcrumb: 'Rentals',
    hero: {
      eyebrow: 'Renting in Lapland',
      title: 'Renting a home in Lapland.',
      subtitle:
        'Where to find a rental flat, what it costs and how much Kela covers. Town by town.',
    },
    authorNote:
      'Rents per m²: Statistics Finland rent statistics, free-market rental flats, July–September 2026. Municipal housing companies checked on the municipalities’ and companies’ own sites on 24 December 2026.',
    checked: 'Checked 24 December 2026',
    intro: [
      'In Lapland you find a rental flat in one of three places, which are the municipality’s own housing company, the national portals and local groups. Start with the municipality. Municipal companies own hundreds of flats, for example about 300 in Keminmaa, about 720 in Sodankylä, 560 in Kemijärvi and over 500 in Inari, and you can apply even when nothing is free right now.',
      'The price depends on where you move. In Rovaniemi a 30 m² studio averages about €560 a month, elsewhere in Lapland less. In the fell villages rent follows the season, so for the winter ask your employer about staff housing first.',
    ],
    sections: [
      {
        id: 'towns',
        kicker: 'Where the flats are',
        h2: 'Town by town.',
        lead: 'Each municipality has its own page with landlords, how to apply, rents and daily life. The rest are in the list below the cards. Staff housing at Ylläs is covered on the seasonal workers’ page.',
        band: true,
        cards: [
          {
            title: 'Rovaniemi',
            image: { src: '/images/housing-rovaniemi-card-talvikatu.webp', alt: 'Apartment blocks and people walking on a snowy street in Rovaniemi in January' },
            body:
              'The city’s own page points to the landlords KAS asunnot, M2-Kodit, Tarveasunnot, Avara and Lumo, and to the search services Oikotie, Vuokraovi and Qasa. Students apply to the Domus Arctica Foundation DAS (about 1,700 flats, 700 of them studios); under-30s to NAL Rovaniemi. A DAS application is valid for three months, and new students have priority in August and September.',
            href: '/rentals/rovaniemi',
            linkLabel: 'Rentals in Rovaniemi',
          },
          {
            title: 'Kemi and Tornio',
            image: { src: '/images/housing-kemi-card-kaupungintalo.webp', alt: 'Kemi city hall on a snowy January morning' },
            body:
              'Kemi’s municipal flats are run by Kiinteistö Oy Itätuuli, the town’s largest rental housing provider, with flats within five kilometres of the centre. Keminmaan Vuokra-asunnot Oy has about 300 flats, and each company has its own online application. In Tornio the city’s flats are managed by Tornion Krunni Oy (Tornion Vuokra-asunnot Oy).',
            href: '/rentals/kemi-tornio',
            linkLabel: 'Rentals in Kemi and Tornio',
          },
          {
            title: 'Kemijärvi',
            image: { src: '/images/housing-kemijarvi-card-kerrostalo.webp', alt: 'An apartment block and an old pine in Kemijärvi on a July evening' },
            body:
              'The city’s two property companies own 560 rental flats, and the budget aims for 80–85 percent of them to be let, so empty flats do exist. An application is valid for four months. The Vuostimo row houses are 14 km from Pyhätunturi.',
            href: '/rentals/kemijarvi',
            linkLabel: 'Rentals in Kemijärvi',
          },
          {
            title: 'Sodankylä',
            image: { src: '/images/housing-sodankyla-jaamerentie.webp', alt: 'Jäämerentie, the main street of Sodankylä village, in September' },
            body:
              'Asentopuulaaki Oy lets the municipality’s roughly 720 flats, and the company’s flat search shows which flats are free or coming free at any given time. Older buildings rent for about €9–12.50 per m², and Käpyriihi, completed in 2025, for €18.',
            href: '/rentals/sodankyla',
            linkLabel: 'Rentals in Sodankylä',
          },
          {
            title: 'Kittilä and Levi',
            image: { src: '/images/housing-kittila-levi-card-kyla.webp', alt: 'Levi village from the top of Levi fell in November, a lake and fells beyond' },
            body:
              'Kittilän Vuokratalot Oy lets the municipality’s own rental flats; the office is on the ground floor of the municipal hall (Valtatie 15). The application is filed online on the company’s website. Levi’s holiday apartments are let by the month mainly from May to November. In winter the same flats are let by the week.',
            href: '/rentals/kittila-levi',
            linkLabel: 'Rentals in Kittilä and Levi',
          },
          {
            title: 'Inari, Ivalo and Saariselkä',
            image: { src: '/images/housing-ivalo-joki.webp', alt: 'Ivalo seen across the Ivalo river on a summer evening' },
            body:
              'Inarin Vuokra-asunnot Oy has over 500 flats in Ivalo, Inari, Saariselkä, Nellim and Sevettijärvi. The municipality’s page also lists the private landlords (Bilto, Ivalon vuokra-asunnot, IvaloCenter, Rakennusliike Holmberg, Uni Kodit) and the Sodankylä–Inari–Utsjoki rental group on Facebook.',
            href: '/rentals/ivalo-inari',
            linkLabel: 'Rentals in Ivalo and Inari',
          },
        ],
      },
      {
        id: 'portals',
        kicker: 'Portals and groups',
        h2: 'The same channels as the rest of Finland.',
        bullets: [
          '<a href="https://asunnot.oikotie.fi/vuokra-asunnot/rovaniemi" target="_blank" rel="noopener">Oikotie</a> covers the whole country. Filter by municipality, not just by village.',
          '<a href="https://www.vuokraovi.com/vuokra-asunnot/rovaniemi" target="_blank" rel="noopener">Vuokraovi</a> has rentals only.',
          '<a href="https://qasa.fi" target="_blank" rel="noopener">Qasa</a> is listed by the City of Rovaniemi. The contract is signed electronically on the platform.',
          '<a href="https://www.tori.fi" target="_blank" rel="noopener">Tori</a> is a classifieds site that also carries rental flats. Read below what to check before you pay.',
          'Facebook has the groups Levi housing search, Kemi–Keminmaa and Sodankylä–Inari–Utsjoki. They are the fastest channel in the fell villages, but nobody vouches for the listings.',
        ],
      },
      {
        id: 'prices',
        kicker: 'What rent costs',
        h2: 'Per square metre, not by feel.',
        lead:
          'Statistics Finland publishes rents every quarter. Below is the average rent of free-market rental flats in July–September 2026, in euros per square metre per month.',
        table: {
          caption: 'Average rent €/m²/month, free-market rental flats, 2026Q3',
          head: ['', 'Rovaniemi', 'Lapland (region)', 'Whole country'],
          rows: [
            ['Studios', '18.63', '17.25', '20.49'],
            ['Two-room flats', '14.40', '12.87', '15.07'],
            ['Three rooms or more', '12.29', '11.08', '13.98'],
            ['All flats', '14.63', '13.14', '15.99'],
            ['New tenancies, all flats', '15.93', '13.39', '16.72'],
          ],
          foot: 'Statistics Finland, rents 2026Q3, table 15fa. New tenancy = contracts that started during the quarter; they show what is being asked right now.',
        },
        paras: [
          '<strong>How to calculate.</strong> Multiply the rent per m² by the floor area. In Rovaniemi a 30 m² studio averages about €560 a month (18.63 × 30) and about €600 in a new tenancy (20.14 × 30, the new-tenancy studio figure for Rovaniemi). A 50 m² two-room flat costs about €720 a month (14.40 × 50). Water and electricity usually come on top.',
          'Lapland’s rents per square metre are below the national average in every flat size, and the gap is smallest in two-room flats.',
        ],
        note: {
          label: 'What the statistics leave out',
          body:
            'Seasonal lets in the ski resorts and furnished short-term rentals are not in these figures. Near the centre of Levi an 80 m² alpine-style flat cost €750 a month from May to November, €2,000 a week in high season and €1,650 a month year-round (Yle, 25 May 2023). It is the same flat at three prices.',
        },
      },
      {
        id: 'housing-allowance',
        kicker: 'Kela housing allowance',
        h2: 'The ceiling depends on the municipality.',
        lead:
          'General housing allowance covers at most 70% of accepted housing costs, and accepted costs have a ceiling that depends on the municipality and household size. Kela sorts municipalities into three groups. Rovaniemi is in the group of 24 larger municipalities, and every other Lapland municipality falls under “other municipalities”, which has a lower ceiling.',
        table: {
          caption: 'Maximum housing costs 2026, €/month',
          head: ['Household size', 'Rovaniemi', 'Other Lapland municipalities'],
          rows: [
            ['1 person', '447', '394'],
            ['2 persons', '652', '574'],
            ['3 persons', '828', '734'],
            ['4 persons', '981', '875'],
            ['Each additional person', '+134', '+129'],
          ],
          foot: 'Kela, general housing allowance 2026. An allowance below €15 is not paid.',
        },
        paras: [
          'The ceiling means that in Rovaniemi a single-person household’s rent counts up to €447, even if the rent is €600. You pay the rest yourself. Income reduces the allowance through the basic deductible; Kela’s calculator shows your own case.',
        ],
      },
      {
        id: 'contract',
        kicker: 'The tenancy agreement',
        h2: 'Five things before you sign.',
        bullets: [
          '<strong>The deposit is at most three months’ rent</strong> (Act on Residential Leases, section 8). One or two months is usual.',
          '<strong>From 1 October 2026 the deposit must be returned</strong>, or its retention explained in writing, within 14 days of the tenancy ending or the flat being handed back (reform in force 1 Oct 2026, Rakli).',
          '<strong>The tenant’s notice period is one month.</strong> For contracts made on or after 1 October 2026 the landlord’s notice period is three months, and four months if the tenancy has lasted continuously for at least two years (Rakli). Contracts made before 1 October 2026 keep the old notice periods (Kuluttajaliitto).',
          '<strong>A fixed-term contract binds both sides to the end.</strong> In seasonal work an employer’s flat is often tied to the job, so read what happens if the job ends before the season does.',
          '<strong>Credit records are almost always checked.</strong> A default entry does not rule out renting, but a municipal housing company or a private landlord is then a likelier match than the large chains.',
        ],
      },
      {
        id: 'before-paying',
        kicker: 'Before you pay anything',
        h2: 'Three rules that save your deposit.',
        bullets: [
          'Never pay a deposit before a viewing or a video tour in which you see the flat and the keys in the same frame.',
          'Get the contract in writing, with the landlord’s name and business ID or personal identity code on it. A municipal housing company is the safest start if you do not know the market.',
          'A furnished short-term let is not a tenancy. You may not be able to get an official address at a holiday apartment, and without one, everyday dealings such as credit checks get harder (Yle, 25 May 2023).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much is a studio in Rovaniemi?',
        a: 'According to Statistics Finland the average rent of a free-market studio in Rovaniemi was €18.63 per m² in July–September 2026 and €20.14 per m² in new tenancies. A 30 m² studio is therefore about €560–600 a month before electricity.',
      },
      {
        q: 'Can I rent in Lapland without a Finnish credit record?',
        a: 'Yes, but with fewer options. Municipal housing companies and private landlords decide case by case, and a larger deposit (the law allows up to three months’ rent) or a guarantor helps. The large rental chains always run a credit check.',
      },
      {
        q: 'When is the best time to look for a flat in Rovaniemi?',
        a: 'Ideally any month other than August and September. Then DAS cannot house every applicant, and free-market studios are scarce (Yle, 27 Jul 2026). Studios let short-term for the winter season come back onto the market in spring.',
      },
      {
        q: 'Why is a Levi rent several times higher in winter?',
        a: 'Because in high season the same flat is let by the week. In Yle’s example (25 May 2023) an 80 m² alpine-style flat cost €750 a month in summer and €2,000 a week in winter. Monthly rent is possible from May to November; for winter, ask your employer about staff housing or the Kittilä municipal company.',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'The first weeks',
      h2: 'View the flat in person.',
      lead:
        'Book a hotel or aparthotel for the first weeks and see the flats yourself before you sign. Our partner search shows available rooms at today’s prices.',
      chips: [
        { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'rentals_first_weeks_rovaniemi' },
        { label: 'Levi', destination: 'Levi', sid: 'rentals_first_weeks_levi' },
        { label: 'Tornio', destination: 'Tornio', sid: 'rentals_first_weeks_tornio' },
        { label: 'Ivalo', destination: 'Ivalo', sid: 'rentals_first_weeks_ivalo' },
      ],
    },
    sources: pickSources('en', SOURCES),
  },
};
