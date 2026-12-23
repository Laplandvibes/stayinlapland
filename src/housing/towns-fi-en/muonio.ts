import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä (OpenSEO 23.12.2026, fi/2246): "asunnot muonio" 260/kk, "vuokra-asunnot muonio" 210, "muonio vuokra-asunnot" 170. */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['muoVuokra', 'Muonion kunta: Kunnan vuokra-asunnot (päivitetty 20.10.2026)', 'Municipality of Muonio: Municipal rental flats (updated 20 Oct 2026)', 'https://www.muonio.fi/asuminen-ja-ymparisto/asuminen/kunnan-vuokra-asunnot.html'],
  ['muoSolu', 'Muonion kunta: Soluasunnot (päivitetty 23.11.2026)', 'Municipality of Muonio: Shared flats (updated 23 Nov 2026)', 'https://www.muonio.fi/asuminen-ja-ymparisto/asuminen/kunnan-vuokra-asunnot/soluasunnot.html'],
  ['muoTp', 'Muonion kunnan tilinpäätös 2025', 'Municipality of Muonio: Financial statements 2025', 'https://www.muonio.fi/media/ahallinto/talous/muonion-kunta-tilinpaatos-2025-kvalt-20260608.pdf'],
  ['muoNeuvonta', 'Muonion kunta: Asumisneuvonta (päivitetty 27.4.2026)', 'Municipality of Muonio: Housing advice (updated 27 Apr 2026)', 'https://www.muonio.fi/asuminen-ja-ymparisto/asuminen/asumisneuvonta-2.html'],
  ['muoLausunto', 'Muonion kunnan lausunto vuokra-asumisesta (26.6.2026)', 'Statement by the Municipality of Muonio on rental housing (26 Jun 2026)', 'https://api.hankeikkuna.fi/asiakirjat/9196a1f6-3567-44d4-89dd-ac754e2b2321/f6325b68-7649-4874-b5a7-2f91cd8d3c69/LAUSUNTO_20260628060348.PDF'],
];
const ARKI: readonly Lahde[] = [
  ['muoTa', 'Muonion kunnan talousarvio 2027', 'Municipality of Muonio: Budget 2027', 'https://www.muonio.fi/media/ahallinto/talous/muonio-ta27-tasu28_29-kvalt-20231130-c2-a7-57.pdf'],
  ['muoVaka', 'Muonion kunta: Varhaiskasvatus (päivitetty 5.6.2026)', 'Municipality of Muonio: Daycare (updated 5 Jun 2026)', 'https://www.muonio.fi/kasvatus-ja-koulutus/varhaiskasvatus.html'],
  ['muoLappia', 'Muonion kunta: Ammattiopisto Lappia ja lukio (luettu 23.12.2026)', 'Municipality of Muonio: Vocational college Lappia and upper secondary school (read 23 Dec 2026)', 'https://www.muonio.fi/kasvatus-ja-koulutus/ammattiopisto-lappia.html'],
  ...LAPHA, LAPHA_KIIREETON,
  ['muoApteekki', 'Muonion apteekki (luettu 23.12.2026)', 'Muonio pharmacy (read 23 Dec 2026)', 'https://muonionapteekki.com/'],
  ['muoSaapuminen', 'Discover Muonio: Sijainti ja saapuminen (luettu 23.12.2026)', 'Discover Muonio: Location and arrival (read 23 Dec 2026)', 'https://discovermuonio.fi/sijainti-ja-saapuminen/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Muonio, vuokrat ja asunnon haku',
    metaDescription: 'Muoniossa on yli sata kunnan vuokra-asuntoa, ja hakijoita on moninkertaisesti. Katso vuokrat, soluasunnot, asumisneuvonta, koulut ja terveys.',
    breadcrumb: 'Muonio',
    hero: { eyebrow: 'Muonio, 2 323 asukasta', title: 'Vuokra-asunnot Muoniossa.', subtitle: 'Kunnan asunnot ovat edullisia ja lähes aina täynnä. Aloita kunnan hakemuksesta ja pyydä apua asumisneuvonnasta.' },
    authorNote: 'Asuntojen määrä, vuokrat ja hakuohje Muonion kunnalta, muut luvut Varkesta ja Tilastokeskukselta. Tarkistettu 23.12.2026.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Muoniossa asuu 2 323 ihmistä (Tilastokeskus 31.12.2025), ja määrä kasvoi vuodessa kymmenellä. Talveksi tulee väkeä töihin matkailuun ja autojen kylmätestaukseen, ja moni heistä etsii asuntoa määräajaksi.',
      'Kunnan mukaan asunnon hakijoita on moninkertaisesti saajiin verrattuna. Huhtikuussa 2026 valtion tukemissa asunnoissa oli 25 hakijaa eikä yhtään tyhjää asuntoa (Varke).',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunta, soluasunto ja asumisneuvonta.',
        cards: [
          { title: 'Muonion kunta', body: 'Kunnalla on yli sata vuokra-asuntoa, enimmäkseen yksiöitä, kaksioita ja kolmioita, kaikki aivan keskustan tuntumassa. Hakemus tehdään verkossa. Kysymyksiin vastaa asumisneuvonta@muonio.fi.', href: 'https://www.muonio.fi/asuminen-ja-ymparisto/asuminen/kunnan-vuokra-asunnot.html', linkLabel: 'Asunnot ja hakemus', event: 'muonio_municipality' },
          { title: 'Kalustettu huone soluasunnosta', body: 'Pirkantiellä huone maksaa 385 euroa kuukaudessa, ja hintaan sisältyvät lämpö, sähkö ja vesi. Vakuus on 350 euroa. Opiskelijat sekä kunnalle ja hyvinvointialueelle töihin tulevat ovat etusijalla.', href: 'https://www.muonio.fi/asuminen-ja-ymparisto/asuminen/kunnan-vuokra-asunnot/soluasunnot.html', linkLabel: 'Soluasunnot', event: 'muonio_shared' },
          { title: 'Asumisneuvonta', body: 'Kunnan maksuton neuvonta auttaa asunnon etsimisessä ja muutossa. Myös yksityiset vuokranantajat ilmoittavat sille asunnoistaan.', href: 'https://www.muonio.fi/asuminen-ja-ymparisto/asuminen/asumisneuvonta-2.html', linkLabel: 'Kunnan asumisneuvonta', event: 'muonio_advice' },
          { title: 'Oikotie ja Vuokraovi', body: 'Yksityisten ja välittäjien ilmoitukset kunnalla Muonio.', href: PORTAALIT('Muonio'), linkLabel: 'Oikotie, Muonio', event: 'oikotie' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Kunnan asunnossa 8,50–10,20 euroa neliöltä.',
        table: {
          caption: 'Kunnan yhtiöiden keskivuokrat 2025, €/m²/kk', head: ['Yhtiö', 'Asuntoja', 'Keskivuokra'],
          rows: [['Muonion Kotikontu', '29', '8,46'], ['Kotikontu, peruskorjatut', '', '8,70'], ['Muonion Lakka', '10', '9,39'], ['Muonion Hilla', '10', '10,20']],
          foot: 'Muonion kunnan tilinpäätös 2025. Yksityisillä keskivuokra oli 9,84 €/m² niissä asunnoissa, joiden asukas saa asumistukea (Varke, marraskuu 2026).',
        },
        paras: [
          '<strong>Esimerkki.</strong> 50 neliön kaksio maksaa kunnan asunnossa noin 425–510 euroa kuukaudessa (8,46–10,20 × 50).',
          'Talveksi tulevan kannattaa sopia asunnosta työnantajan kanssa ennen muuttoa, koska kunnan asuntoja ei riitä kaikille.',
        ],
      },
      kelaMuut('fi', 'Muonio kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'edut', kicker: 'Lapsiperheen edut', h2: 'Vauvalle potkukelkka.',
        bullets: [
          '<strong>Vauvalahja</strong> on potkukelkka 1.1.2026 alkaen syntyneille.',
          '<strong>Kotihoidontuen kuntalisä</strong> on 150 euroa nuorimmasta lapsesta ja 50 euroa seuraavista.',
          '<strong>Vakuus</strong> saa lain mukaan olla enintään kolmen kuukauden vuokra, ja se palautetaan 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Muoniossa'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 6,5 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Alat', 'Pääelinkeinot ovat matkailu, kylmätestaus ja luonnonvara-alat. Yrityksiä on yli 200.'],
          ['Kunta', 'Kunnassa on töissä 129 ihmistä. Hiihtokeskukset ovat Olos ja Pallas.'],
        ], ['https://www.kuntarekry.fi/fi/tyonantajat/muonion-kunta/', 'Kunnan avoimet työpaikat', 'muonio_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkoti', 'Tunturihelmi, Opintie 3. Paikka haetaan neljä kuukautta ennen, äkillisen työn alkaessa kaksi viikkoa ennen.'],
          ['Peruskoulu', 'Muonion yhtenäiskoulussa ovat luokat 1–9 ja 226 oppilasta.'],
          ['Lukio ja jatko', 'Muonion lukio ja Ammattiopisto Lappia ovat Koulutie 8:ssa. Lappiassa voi opiskella hoitoalaa, palveluja, tekniikkaa ja luontoalaa.'],
        ], ['https://www.muonio.fi/kasvatus-ja-koulutus/varhaiskasvatus.html', 'Hae päiväkotipaikkaa', 'muonio_daycare']),
        kortti('fi', 'terveys', [
          ['Terveyskeskus', 'Pirkantie 11, arkisin klo 8–16. Ajanvaraus 040 684 5934. Samassa talossa ovat hammashoitola, laboratorio, röntgen ja vuodeosasto.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Sairaalat ovat Rovaniemellä ja Kemissä.'],
          ['Kaupat', 'S-market, K-Market ja apteekki. Kirjastoon pääsee omatoimisesti joka päivä klo 7–21.'],
        ], ['https://lapha.fi/muonion-yhteystiedot', 'Terveyspalvelut Muoniossa', 'lapha_muonio']),
        kortti('fi', 'liikenne', [
          ['Etäisyydet', 'Kittilän lentoasemalle 74, Kolarin juna-asemalle 77 ja Rovaniemelle 240 kilometriä.'],
          ['Yöjunalle', 'Bussi ajaa joka päivä Kolarin ja Muonion väliä ja sopii yöjunan aikatauluun.'],
          ['Rovaniemelle', 'Bussimatka kestää 3 tuntia 10 minuuttia.'],
        ], ['https://discovermuonio.fi/sijainti-ja-saapuminen/', 'Matkustaminen Muonioon', 'muonio_transport']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Muoniossa on asukkaita?', a: 'Muoniossa asui 2 323 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Mitä vuokra-asunto maksaa Muoniossa?', a: 'Kunnan yhtiöiden keskivuokra oli vuonna 2025 yhtiöstä riippuen 8,46–10,20 euroa neliöltä. Kalustettu huone soluasunnosta maksaa 385 euroa kuukaudessa, ja sähkö ja vesi kuuluvat hintaan.' },
      { q: 'Mistä Muoniosta saa asunnon talveksi?', a: 'Kysy ensin työnantajalta ja ota yhteyttä kunnan maksuttomaan asumisneuvontaan. Kunnan asuntoihin hakijoita on moninkertaisesti, joten jätä hakemus hyvissä ajoin.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Majoitus näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanihaku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Muonio', destination: 'Muonio', sid: 'rentals_muonio_first_weeks' }, { label: 'Levi', destination: 'Levi', sid: 'rentals_muonio_levi' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Muonio: Rents and How to Find a Flat',
    metaDescription: 'Muonio has over a hundred municipal rental flats and many times more applicants. See rents, furnished rooms, free housing advice, schools and health.',
    breadcrumb: 'Muonio',
    hero: { eyebrow: 'Muonio, 2,323 residents', title: 'Rentals in Muonio.', subtitle: 'Municipal flats are affordable and almost always full. Start with the municipal application and ask the housing adviser for help.' },
    authorNote: 'Flat numbers, rents and application rules from the Municipality of Muonio, other figures from Varke and Statistics Finland. Checked 23 December 2026.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Muonio has 2,323 residents (Statistics Finland, 31 Dec 2025), ten more than a year earlier. In winter people come to work in tourism and cold-weather car testing, and many of them need a home for a fixed period.',
      'The municipality says there are many times more applicants than flats to give. In April 2026 there were 25 applicants for state-subsidised flats and not a single empty one (Varke).',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The municipality, a furnished room and housing advice.',
        cards: [
          { title: 'Municipality of Muonio', body: 'The municipality has over a hundred rental flats, mostly with one to three rooms, all close to the centre. You apply online. Questions go to asumisneuvonta@muonio.fi.', href: 'https://www.muonio.fi/asuminen-ja-ymparisto/asuminen/kunnan-vuokra-asunnot.html', linkLabel: 'Flats and application', event: 'muonio_municipality' },
          { title: 'A furnished room in a shared flat', body: 'A room on Pirkantie costs €385 a month, and heating, electricity and water are included. The deposit is €350. Students and people coming to work for the municipality or the health service have priority.', href: 'https://www.muonio.fi/asuminen-ja-ymparisto/asuminen/kunnan-vuokra-asunnot/soluasunnot.html', linkLabel: 'Shared flats (in Finnish)', event: 'muonio_shared' },
          { title: 'Housing advice', body: 'The municipality’s free service helps you look for a flat and plan the move. Private landlords also tell it about their flats.', href: 'https://www.muonio.fi/asuminen-ja-ymparisto/asuminen/asumisneuvonta-2.html', linkLabel: 'Housing advice (in Finnish)', event: 'muonio_advice' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by private landlords and agencies in the municipality of Muonio.', href: PORTAALIT('Muonio'), linkLabel: 'Oikotie, Muonio', event: 'oikotie' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: '€8.50–10.20 per m² in a municipal flat.',
        table: {
          caption: 'Average rents of the municipal companies 2025, €/m²/month', head: ['Company', 'Flats', 'Average rent'],
          rows: [['Muonion Kotikontu', '29', '8.46'], ['Kotikontu, renovated', '', '8.70'], ['Muonion Lakka', '10', '9.39'], ['Muonion Hilla', '10', '10.20']],
          foot: 'Municipality of Muonio, financial statements 2025. With private landlords the average was €9.84 per m² where the tenant gets housing allowance (Varke, November 2026).',
        },
        paras: [
          '<strong>Example.</strong> A 50 m² two-room flat costs about €425–510 a month in a municipal flat (8.46–10.20 × 50).',
          'If you come for the winter, agree on housing with your employer before you move, because there are not enough municipal flats for everyone.',
        ],
      },
      kelaMuut('en', 'Muonio is in the group “other municipalities”.'),
      {
        id: 'benefits', kicker: 'For families', h2: 'A kicksled for the baby.',
        bullets: [
          '<strong>The baby gift</strong> is a kicksled for children born since 1 January 2026.',
          '<strong>The home care supplement</strong> is €150 for the youngest child and €50 for each of the others.',
          '<strong>The deposit</strong> may by law be at most three months’ rent, and it is returned within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Muonio'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 6.5 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Industries', 'Tourism, cold-weather testing and natural resources. There are over 200 companies.'],
          ['Municipality', 'The municipality employs 129 people. The ski resorts are Olos and Pallas.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'Tunturihelmi, Opintie 3. Apply four months ahead, or two weeks ahead when a job starts suddenly.'],
          ['School', 'Muonio school has grades 1–9 and 226 pupils.'],
          ['After that', 'The upper secondary school and vocational college Lappia are at Koulutie 8. Lappia teaches care work, services, technology and nature-based trades.'],
        ], ['https://www.muonio.fi/kasvatus-ja-koulutus/varhaiskasvatus.html', 'Apply for daycare (in Finnish)', 'muonio_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Pirkantie 11, weekdays from 8 to 16. Appointments on 040 684 5934. The building also has a dentist, a laboratory, X-ray and a ward.'],
          ['Emergencies', 'At other times call 116117. The hospitals are in Rovaniemi and Kemi.'],
          ['Shops', 'An S-market, a K-Market and a pharmacy. The self-service library is open daily from 7 to 21.'],
        ], ['https://lapha.fi/muonion-yhteystiedot', 'Health services in Muonio (in Finnish)', 'lapha_muonio']),
        kortti('en', 'liikenne', [
          ['Distances', '74 kilometres to Kittilä Airport, 77 to Kolari railway station and 240 to Rovaniemi.'],
          ['Night train', 'A daily bus between Kolari and Muonio is timed to the night train.'],
          ['To Rovaniemi', 'The bus takes 3 hours 10 minutes.'],
        ], ['https://discovermuonio.fi/sijainti-ja-saapuminen/', 'Getting to Muonio (in Finnish)', 'muonio_transport']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Muonio?', a: 'Muonio had 2,323 residents at the end of 2025 (Statistics Finland).' },
      { q: 'What does a rental flat cost in Muonio?', a: 'In 2025 the average rent of the municipal companies was €8.46–10.20 per m² depending on the company. A furnished room in a shared flat costs €385 a month, electricity and water included.' },
      { q: 'Where can I find a flat in Muonio for the winter?', a: 'Ask your employer first and contact the municipality’s free housing advice. There are many times more applicants than municipal flats, so apply in good time.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A place to stay while you view homes.', lead: 'See the flat in person before you sign. The partner search shows free rooms at today’s prices.',
      chips: [{ label: 'Muonio', destination: 'Muonio', sid: 'rentals_muonio_first_weeks' }, { label: 'Levi', destination: 'Levi', sid: 'rentals_muonio_levi' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
