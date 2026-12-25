import type { HousingCopyMap } from '../types';
import { pickSources } from '../sources';
import { LAPHA, LAPHA_KIIREETON, arkiOtsikko, kortti, lahteet, type Lahde } from '../arkiapu';
import { PORTAALIT, kelaMuut, omat, type LisaLahde } from '../sivuapu';

/** Mitattu kysyntä: OpenSEO 23.12.2026, fi/2246: "savukoski vuokra-asunnot" 110/kk. */
const SOURCES = ['tkVaesto', 'tkVuokrat', 'kela', 'ahvl', 'rakli'] as const;
const OMAT: readonly LisaLahde[] = [
  ['savuVuokra', 'Savukosken kunta: Vuokrattavat ja myytävät asunnot (luettu 23.12.2026)', 'Municipality of Savukoski: Flats to rent and buy (read 23 Dec 2026)', 'https://www.savukoski.fi/asuminen-ja-ymparisto/myytavat-ja-vuokrattavat-asunnot/'],
  ['savuTippa', 'Savukosken kunta: Tippakujan yksiö (8.10.2025)', 'Municipality of Savukoski: Studio on Tippakuja (8 Oct 2025)', 'https://www.savukoski.fi/apartment-article/tippakuja-10-as-7-2/'],
  ['savuTp', 'Savukosken kunnan tilinpäätös 2024', 'Municipality of Savukoski: Financial statements 2024', 'https://www.savukoski.fi/wp-content/uploads/2025/12/tilinpaatos-2024.pdf'],
  ['savuLukio', 'Savukosken kunta: Savukosken lukio (luettu 23.12.2026)', 'Municipality of Savukoski: Savukoski High School (read 23 Dec 2026)', 'https://www.savukoski.fi/sivistyspalvelut/lukiot/'],
  ['savuTontit', 'Savukosken kunta: Vapaat tontit ja hinta (luettu 23.12.2026)', 'Municipality of Savukoski: Available plots and price (read 23 Dec 2026)', 'https://www.savukoski.fi/vapaat-savukosken-kunnan-tontit/'],
];
const ARKI: readonly Lahde[] = [
  ['savuEta', 'Savukosken kunta: Etätyöpiste (luettu 23.12.2026)', 'Municipality of Savukoski: Remote work room (read 23 Dec 2026)', 'https://www.savukoski.fi/elinkeino/etatyopiste/'],
  ['savuVaka', 'Savukosken kunta: Varhaiskasvatus (luettu 23.12.2026)', 'Municipality of Savukoski: Daycare (read 23 Dec 2026)', 'https://www.savukoski.fi/sivistyspalvelut/varhaiskasvatus/'],
  ['savuKoulu', 'Savukosken kunta: Esi- ja perusopetus (luettu 23.12.2026)', 'Municipality of Savukoski: Preschool and school (read 23 Dec 2026)', 'https://www.savukoski.fi/sivistyspalvelut/esi-ja-perusopetus/'],
  ...LAPHA, LAPHA_KIIREETON,
  ['savuApteekki', 'Pelkosenniemen apteekki: Savukosken sivuapteekki (luettu 23.12.2026)', 'Pelkosenniemi pharmacy: Savukoski branch (read 23 Dec 2026)', 'https://www.pelkosenniemenapteekki.fi/'],
  ['savuKutsu', 'Savukosken kunta: Kutsutaksi 2026', 'Municipality of Savukoski: Shared taxi 2026', 'https://www.savukoski.fi/elinkeino/kutsutaksi/'],
  ['savuTieto', 'Savukosken kunta: Tietoa kunnasta (luettu 23.12.2026)', 'Municipality of Savukoski: About the municipality (read 23 Dec 2026)', 'https://www.savukoski.fi/kunta-ja-paatoksenteko/tietoa-kunnasta/'],
  ['savuEtaisyys', 'Korvatunturi.fi: Etäisyydet Savukoskelta (luettu 23.12.2026)', 'Korvatunturi.fi: Distances from Savukoski (read 23 Dec 2026)', 'https://korvatunturi.fi/en/yhteydet-2/'],
];

const sivu: HousingCopyMap = {
  fi: {
    metaTitle: 'Vuokra-asunnot Savukoski, kunnan asunnot ja vuokrat',
    metaDescription: 'Savukosken kunnalla on 42 vuokra-asuntoa, ja 42 neliön yksiö maksaa 260 euroa kuussa. Katso vapaat asunnot, hakulomake, tontit ja arjen palvelut.',
    breadcrumb: 'Savukoski',
    hero: { eyebrow: 'Savukoski, 974 asukasta', title: 'Vuokra-asunnot Savukoskella.', subtitle: 'Korvatunturin kunnassa vuokra on Lapin edullisimpia. Kunta vuokraa asuntonsa itse, ja hakemus täytetään verkossa.' },
    authorNote: 'Vapaat asunnot, vuokrat ja hakuohje Savukosken kunnan sivuilta 23.12.2026, asuntojen määrä kunnan tilinpäätöksestä 2024, muut luvut Varkesta ja Tilastokeskukselta.',
    checked: 'Tarkistettu 23.12.2026',
    modified: '2026-12-24',
    intro: [
      'Savukoskella asuu 974 ihmistä (Tilastokeskus 31.12.2025). Sallaan on 82, Kemijärvelle 95 ja Rovaniemelle 175 kilometriä, joten asunto ja työpaikka kannattaa etsiä samasta kunnasta.',
      'Kunnalla oli 42 vuokra-asuntoa, ja niistä 35 oli vuokrattuna vuoden 2024 lopussa. Vapaita oli siis seitsemän.',
    ],
    sections: [
      {
        id: 'kanavat', kicker: 'Keneltä asuntoa haetaan', h2: 'Kunta itse, yksityiset ja portaalit.',
        cards: [
          { title: 'Savukosken kunta', body: 'Kunta vuokraa asuntonsa itse. Täytä hakemus verkossa ja soita kuntaan, koska osa sivun ilmoituksista on vanhoja.', href: 'https://www.savukoski.fi/asuminen-ja-ymparisto/myytavat-ja-vuokrattavat-asunnot/vuokra-asunto-hakemus/', linkLabel: 'Täytä hakemus', event: 'savukoski_muni' },
          { title: 'Ilmoitukset kunnan sivulla', body: 'Samassa luettelossa ovat kunnan vapaat asunnot ja yksityisten ilmoitukset, esimerkiksi rivitaloasunnot Tippakujalla.', href: 'https://www.savukoski.fi/asuminen-ja-ymparisto/myytavat-ja-vuokrattavat-asunnot/', linkLabel: 'Katso ilmoitukset', event: 'savukoski_list' },
          { title: 'Oikotie ja Vuokraovi', body: 'Välittäjien ja yksityisten ilmoitukset. Savukoskelta niitä on vähän, joten aloita kunnasta.', href: PORTAALIT('Savukoski'), linkLabel: 'Oikotie, Savukoski', event: 'oikotie' },
          { title: 'Omakotitontti', body: 'Kunnalla on kirkonkylässä 40 tonttia omakoti- ja pientaloille. Hinta on 3 euroa neliöltä, ja päälle tulevat lohkominen ja liittymät.', href: 'https://www.savukoski.fi/vapaat-savukosken-kunnan-tontit/', linkLabel: 'Vapaat tontit', event: 'savukoski_plots' },
        ],
      },
      {
        id: 'hinnat', kicker: 'Mitä vuokra maksaa', h2: 'Yksiö 260 euroa kuukaudessa.',
        table: {
          caption: 'Ilmoituksia kunnan sivulla 23.12.2026, €/kk', head: ['Asunto', 'Koko', 'Vuokra'],
          rows: [['1h+k+s, kunta', '42 m²', '260'], ['2h+k+s, yksityinen', '57 m²', '490'], ['3h+k+s, yksityinen', '77 m²', '510']],
          foot: 'Savukosken kunta, luettu 23.12.2026. Kaikissa on sähkölämmitys. Yksityisissä teet oman sähkösopimuksen, vesi maksaa 28 €/henkilö/kk ja jätehuolto 20 €/kk.',
        },
        paras: [
          'Yksityisillä keskivuokra oli 6,74 euroa neliöltä niissä asunnoissa, joiden asukas saa asumistukea (Varke, marraskuu 2026). Se on tilaston matalin luku Lapissa.',
          'Laske mukaan sähkö. Pakkasella lämmitys voi maksaa enemmän kuin etelässä, joten kysy edellisen talven sähkölaskua.',
        ],
      },
      kelaMuut('fi', 'Savukoski kuuluu ryhmään ”muut kunnat”.'),
      {
        id: 'lukio', kicker: 'Opiskelijan asunto', h2: 'Lukiolainen asuu maksutta.',
        bullets: [
          '<strong>Asunto on maksuton</strong> Savukosken lukion opiskelijalle. Asunnot ovat koulun lähellä, ja huone jaetaan toisen opiskelijan kanssa.',
          '<strong>Lukiossa on noin 20 opiskelijaa</strong>, ja puolet heistä tulee ulkomailta. Ryhmät ovat pieniä.',
          '<strong>Lukio on ilmasto- ja luontolukio.</strong> Se tekee yhteistyötä Helsingin yliopiston Värriön tutkimusaseman kanssa.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('fi', 'Savukoskella'),
      kortit: [
        kortti('fi', 'tyo', [
          ['Työtilanne', 'Työttömiä oli 14,1 prosenttia työvoimasta vuonna 2024. Koko maassa osuus oli 11,7 prosenttia.'],
          ['Alat', 'Töitä on kunnassa, porotaloudessa, metsätaloudessa ja matkailussa.'],
          ['Etätyö', 'Kunnanvirastolta voi vuokrata etätyöhuoneen. Päivä maksaa 12,40 ja viikko 37,20 euroa.'],
        ], ['https://www.savukoski.fi/elinkeino/avoimet-tyopaikat/', 'Kunnan avoimet työpaikat', 'savukoski_jobs']),
        kortti('fi', 'koulut', [
          ['Päiväkoti', 'Korvatunturin Kehto on osoitteessa Sauherrantie 23 E. Hae paikkaa hyvissä ajoin.'],
          ['Peruskoulu', 'Korvatunturin koulussa ovat esiopetus ja luokat 1–9. Uusi rakennus otettiin käyttöön vuonna 2021.'],
          ['Lukio', 'Savukoskella on oma lukio, jossa on noin 20 opiskelijaa.'],
        ], ['https://www.savukoski.fi/sivistyspalvelut/varhaiskasvatus/', 'Hae päiväkotipaikkaa', 'savukoski_daycare']),
        kortti('fi', 'terveys', [
          ['Terveysasema', 'Uittotie 2, ajanvaraus 040 563 7757. Auki maanantaista torstaihin klo 8–15.30 ja perjantaisin klo 8–14.30.'],
          ['Päivystys', 'Muina aikoina soita numeroon 116117. Kemijärvellä lääkäri päivystää myös viikonloppuisin klo 10–16.'],
          ['Kaupat', 'Sale on Uittotiellä. Sivuapteekki on auki maanantaisin, keskiviikkoisin ja perjantaisin klo 9–16.30.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Terveysaseman tiedot', 'lapha_savukoski']),
        kortti('fi', 'liikenne', [
          ['Kutsutaksi', 'Arkisin Pelkosenniemeltä klo 10.15 ja takaisin klo 16.30, hinta kuin bussissa. Varaa edellisenä iltana klo 18 mennessä, puhelin 0400 589 090.'],
          ['Juna', 'Lähin asema on Kemijärvellä, 95 kilometrin päässä.'],
          ['Lentoasemat', 'Lähimmät ovat Rovaniemellä, Kittilässä, Kuusamossa ja Ivalossa.'],
        ], ['https://www.savukoski.fi/elinkeino/kutsutaksi/', 'Kutsutaksin aikataulu', 'savukoski_taxi']),
      ],
      lahteet: lahteet(ARKI, 'fi'),
    },
    faqs: [
      { q: 'Paljonko Savukoskella on asukkaita?', a: 'Savukoskella asui 974 ihmistä vuoden 2025 lopussa (Tilastokeskus).' },
      { q: 'Paljonko vuokra on Savukoskella?', a: 'Kunnan 42 neliön yksiö maksaa 260 euroa kuukaudessa. Asunnossa on sähkölämmitys, joten kysy kunnalta, kuuluuko se vuokraan. Yksityisellä 57 neliön kaksio oli 490 euroa joulukuussa 2026.' },
      { q: 'Onko Savukoskella lukio?', a: 'On. Lukiossa on noin 20 opiskelijaa, ja opiskelija-asunto on maksuton.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'Ensimmäiset yöt', h2: 'Hotelli näyttöjen ajaksi.', lead: 'Katso asunto paikan päällä ennen allekirjoitusta. Kumppanimme haku näyttää vapaat huoneet päivän hinnoin.',
      chips: [{ label: 'Pyhä', destination: 'Pyhä', sid: 'rentals_savukoski_pyha' }, { label: 'Salla', destination: 'Salla', sid: 'rentals_savukoski_salla' }],
    },
    sources: [...pickSources('fi', SOURCES), ...omat(OMAT, 'fi')],
  },
  en: {
    metaTitle: 'Rentals in Savukoski. Municipal Flats and What They Cost',
    metaDescription: 'The Municipality of Savukoski has 42 rental flats, and a 42 m² studio costs €260 a month. See free flats, how to apply, plots and local services.',
    breadcrumb: 'Savukoski',
    hero: { eyebrow: 'Savukoski, 974 residents', title: 'Rentals in Savukoski.', subtitle: 'The home of Korvatunturi fell has some of the lowest rents in Lapland. The municipality lets its flats itself, and you apply online.' },
    authorNote: 'Available flats, rents and application advice from the Municipality of Savukoski on 23 December 2026, the number of flats from its financial statements 2024, other figures from Varke and Statistics Finland.',
    checked: 'Checked 23 December 2026',
    modified: '2026-12-24',
    intro: [
      'Savukoski has 974 residents (Statistics Finland, 31 Dec 2025). Salla is 82 kilometres away, Kemijärvi 95 and Rovaniemi 175, so look for a home and a job in the same municipality.',
      'The municipality had 42 rental flats, and 35 of them were let at the end of 2024. That left seven empty.',
    ],
    sections: [
      {
        id: 'channels', kicker: 'Who to apply to', h2: 'The municipality, private landlords and portals.',
        cards: [
          { title: 'Municipality of Savukoski', body: 'The municipality lets its flats itself. Fill in the online form and call the office too, because some of the listings are old.', href: 'https://www.savukoski.fi/asuminen-ja-ymparisto/myytavat-ja-vuokrattavat-asunnot/vuokra-asunto-hakemus/', linkLabel: 'Application form (in Finnish)', event: 'savukoski_muni' },
          { title: 'Listings on the municipal website', body: 'One page lists the municipality’s available flats and private rentals, such as terraced flats on Tippakuja.', href: 'https://www.savukoski.fi/asuminen-ja-ymparisto/myytavat-ja-vuokrattavat-asunnot/', linkLabel: 'See the listings (in Finnish)', event: 'savukoski_list' },
          { title: 'Oikotie and Vuokraovi', body: 'Listings by agencies and private landlords. There are few in Savukoski, so start with the municipality.', href: PORTAALIT('Savukoski'), linkLabel: 'Oikotie, Savukoski', event: 'oikotie' },
          { title: 'A plot for a house', body: 'The municipality has 40 plots for houses in the village. They cost €3 per m², plus parcelling and connection fees.', href: 'https://www.savukoski.fi/vapaat-savukosken-kunnan-tontit/', linkLabel: 'Available plots (in Finnish)', event: 'savukoski_plots' },
        ],
      },
      {
        id: 'prices', kicker: 'What rent costs', h2: 'A studio for €260 a month.',
        table: {
          caption: 'Listings on the municipal website on 23 December 2026, €/month', head: ['Flat', 'Size', 'Rent'],
          rows: [['Studio with sauna, municipality', '42 m²', '260'], ['Two rooms, private', '57 m²', '490'], ['Three rooms, private', '77 m²', '510']],
          foot: 'Municipality of Savukoski, read 23 December 2026. All have electric heating. In the private flats you have your own electricity contract, water costs €28 per person a month and waste €20 a month.',
        },
        paras: [
          'With private landlords the average was €6.74 per m² where the tenant gets housing allowance (Varke, November 2026). It is the lowest figure for Lapland in the statistics.',
          'Remember electricity. Heating can cost more in the cold than in the south, so ask to see last winter’s bill.',
        ],
      },
      kelaMuut('en', 'Savukoski is in the group “other municipalities”.'),
      {
        id: 'school', kicker: 'Student housing', h2: 'Students live free of charge.',
        bullets: [
          '<strong>Housing is free</strong> for students of Savukoski High School. The flats are near the school, and you share a room with another student.',
          '<strong>The school has about 20 students</strong>, and half of them come from abroad. The groups are small.',
          '<strong>The focus is on climate and nature.</strong> The school works with the University of Helsinki’s Värriö research station.',
        ],
      },
    ],
    arki: {
      ...arkiOtsikko('en', 'Savukoski'),
      kortit: [
        kortti('en', 'tyo', [
          ['Jobs market', 'Unemployment was 14.1 percent of the workforce in 2024. The figure for the whole country was 11.7 percent.'],
          ['Industries', 'There is work in the municipality, reindeer herding, forestry and tourism.'],
          ['Remote work', 'You can rent a room for remote work at the municipal office. A day costs €12.40 and a week €37.20.'],
        ], ['https://laplandwork.com/', 'Open jobs in Lapland', 'laplandwork_arki']),
        kortti('en', 'koulut', [
          ['Daycare', 'Korvatunturin Kehto is at Sauherrantie 23 E. Apply well in advance.'],
          ['School', 'Korvatunturi school has preschool and grades 1–9. The new building opened in 2021.'],
          ['After that', 'Savukoski has its own upper secondary school with about 20 students.'],
        ], ['https://www.savukoski.fi/sivistyspalvelut/varhaiskasvatus/', 'Apply for daycare (in Finnish)', 'savukoski_daycare']),
        kortti('en', 'terveys', [
          ['Health centre', 'Uittotie 2, appointments on 040 563 7757. Open Mon–Thu from 8 to 15.30 and Fri from 8 to 14.30.'],
          ['Emergencies', 'At other times call 116117. In Kemijärvi a doctor is also on call on weekends from 10 to 16.'],
          ['Shops', 'There is a Sale on Uittotie. The branch pharmacy is open on Mondays, Wednesdays and Fridays from 9 to 16.30.'],
        ], ['https://lapha.fi/hoitajan-ja-laakarin-kiireeton-vastaanotto', 'Health centre details (in Finnish)', 'lapha_savukoski']),
        kortti('en', 'liikenne', [
          ['Shared taxi', 'On weekdays from Pelkosenniemi at 10.15 and back at 16.30, for the price of a bus ticket. Book by 18.00 the evening before on 0400 589 090.'],
          ['Trains', 'The nearest station is in Kemijärvi, 95 kilometres away.'],
          ['Airports', 'The nearest are in Rovaniemi, Kittilä, Kuusamo and Ivalo.'],
        ], ['https://www.savukoski.fi/elinkeino/kutsutaksi/', 'Shared taxi timetable (in Finnish)', 'savukoski_taxi']),
      ],
      lahteet: lahteet(ARKI, 'en'),
    },
    faqs: [
      { q: 'How many people live in Savukoski?', a: 'Savukoski had 974 residents at the end of 2025 (Statistics Finland).' },
      { q: 'How much is rent in Savukoski?', a: 'A 42 m² municipal studio costs €260 a month. It has electric heating, so ask whether that is included. A private 57 m² two-room flat was €490 in December 2026.' },
      { q: 'Is there an upper secondary school in Savukoski?', a: 'Yes. It has about 20 students, and student housing is free of charge.' },
    ],
    cta: {
      partner: 'hotels', kicker: 'The first nights', h2: 'A hotel while you view homes.', lead: 'See the flat in person before you sign. The partner search shows available rooms at today’s prices.',
      chips: [{ label: 'Pyhä', destination: 'Pyhä', sid: 'rentals_savukoski_pyha' }, { label: 'Salla', destination: 'Salla', sid: 'rentals_savukoski_salla' }],
    },
    sources: [...pickSources('en', SOURCES), ...omat(OMAT, 'en')],
  },
};
export default sivu;
