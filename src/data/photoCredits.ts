/**
 * Avoimella lisenssillä käytettyjen kuvien tekijätiedot JA lisenssikuitti.
 *
 * Vesa 18.9.2026: *"tottakai on lupa kunhan kuva vastaa itse aihetta"* (lupa
 * ladata Wikimedia Commonsista, kun omaa kuvaa ei ole). Heinäkuun 2026
 * ajomatkalla ei käyty Sodankylän kirkonkylässä, Ivalossa eikä Saariselällä
 * (GPS-haku 1 145 puhelinkuvasta, leveys ≥ 68,2°: 0 osumaa), joten niiden
 * paikkakuntakortit ja Ivalo–Inari-sivun hero tulevat Commonsista.
 *
 * Jokainen kuva tarkistettu 18.9.2026:
 *   - Paikka: Commonsin kuvaus + luokka + EXIF-aika. Kuva näyttää juuri sen
 *     paikan, jonka kortti nimeää (Vesan ehto).
 *   - Lisenssi: ei NC eikä ND. CC BY / CC BY-SA sallivat kaupallisen käytön.
 *   - Ei tunnistettavia ihmisiä. Rekisterikilvet zoomattu julkaistavassa
 *     koossa: Sodankylän kuvassa kaksi kilpeä sumennettu (CC0, muokkaus
 *     sallittu ilman velvoitteita); muissa ei näkyvää kilpeä.
 *   - Ei käytössä muilla LV-sivustoilla (laplandwellness photoCredits.ts ja
 *     _reissu-2026-07/KUVA-INVENTAARIO.md §6b tarkistettu). Kirjattu §6b:hen.
 *
 * 🔴 CC BY- ja CC BY-SA -kuvia EI rajata eikä muokata: tiedosto on alkuperäinen
 * teos pienennettynä ja WebP-muotoon muunnettuna. Rajaus tapahtuu vain CSS:n
 * object-coverilla. Rajattu tai muokattu tiedosto olisi muokattu teos, joka
 * pitäisi merkitä ja julkaista samalla lisenssillä (BY-SA).
 *
 * 🔴 Tekijätieto piirtyy kuvan päälle automaattisesti kuvan polun perusteella
 * (`creditFor(src)`), ei kutsupaikassa: sama tiedosto voi päätyä usealle
 * pinnalle, ja yhdestä unohtunut merkintä olisi lisenssirikkomus juuri siellä.
 * Linkitettäviä kortteja ei voi sisäkkäistää linkkiin, joten kortin päällä on
 * teksti (tekijä + lisenssi) ja sivun lopussa lista linkkeineen (kuvan sivu +
 * lisenssi). Hero-kuvassa merkintä on linkki.
 *
 * Kuitti: lähde, tunniste, lisenssi, päivä, hinta 0 €.
 */
import type { Lang } from '../i18n/useLang';

/** Paikan nimi kielittäin; puuttuva kieli käyttää englantia. */
export type PlaceNames = { en: string } & Partial<Record<Lang, string>>;

export type PhotoCredit = {
  /** Tekijä siinä muodossa kuin hän on sen Commonsiin merkinnyt (lyhennettynä). */
  author: string;
  license: 'CC BY 2.0' | 'CC BY 3.0' | 'CC BY-SA 2.0' | 'CC BY-SA 3.0' | 'CC BY-SA 4.0' | 'CC0 1.0' | 'Unsplash License' | 'Pexels License';
  licenseUrl: string;
  /** Commonsin tiedostosivu: kuvaus, tekijä ja lisenssi alkuperäisessä muodossa. */
  sourceUrl: string;
  /** Tiedoston nimi Commonsissa. */
  title: string;
  /** Kuvauspäivä Commonsin tai EXIFin mukaan. */
  taken: string;
  /** Mitä kuvalle tehtiin. */
  changes: string;
  fetched: string;
  cost: '0 €';
  /** "Kuvassa: …" -rivi kuvan päällä, vain kun paikka on varmistettu Commonsin GPS:stä, luokista tai kuvauksesta. */
  place?: PlaceNames;
};

export const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  // Ylitornion vuokrasivun yläkuva: Aavasaksa lännestä huhtikuun hangella. Paikka on kuvaajan kuvauksesta ja Commonsin luokasta Aavasaksa.
  '/images/housing-ylitornio-hero-aavasaksa.webp': {
    author: 'Swevixen',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aavasaksa_5.jpg',
    title: 'Aavasaksa 5.jpg',
    taken: '2012-04-09',
    changes: 'Rajaus 16:9 ja puhelimen rajaus, vaalennettu.',
    fetched: '2026-12-25',
    cost: '0 €',
    place: { en: 'Aavasaksa, Ylitornio', fi: 'Aavasaksa, Ylitornio' },
  },
  // Sovelluksen puhelinkuvissa (sovelluskortti ja verkostovalikko) näkyvät avoimen lisenssin kuvat, ks. SOVELLUSKUVAT.
  '/images/app-promo/near-fi.webp': {
    author: 'themadpenguin',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rovaniemi_Lumberjack%E2%80%99s_Candle_Bridge.jpg',
    title: 'Rovaniemi Lumberjack’s Candle Bridge.jpg',
    taken: 'katso tiedostosivu',
    changes: 'Sovelluksen Lähellä-näkymän yläkuva, näkyy puhelinkuvassa rajattuna.',
    fetched: '2026-12-24',
    cost: '0 €',
  },
  '/images/app-promo/now-fi.webp': {
    author: 'Thomas Hubauer',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://www.flickr.com/photos/drth80/11480214216/',
    title: 'Panting Joy',
    taken: '2013-12-21',
    changes: 'Sovelluksen etusivun huskykortti, näkyy puhelinkuvassa rajattuna.',
    fetched: '2026-12-24',
    cost: '0 €',
  },
  '/images/housing-sodankyla-jaamerentie.webp': {
    author: 'Leonhard Lenz',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:J%C3%A4%C3%A4merentie_Sodankyl%C3%A4_2022-09-14_05.jpg',
    title: 'Jäämerentie Sodankylä 2022-09-14 05.jpg',
    taken: '2022-09-14 14:29',
    changes: 'Pienennetty 8384 → 1200 px, WebP; kaksi rekisterikilpeä sumennettu (CC0 sallii).',
    fetched: '2026-09-18',
    cost: '0 €',
  },
  '/images/loma-lasi-iglut.webp': {
    author: 'Tarja Mitrovic',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kakslauttanen_Igloo_village.jpg',
    title: 'Kakslauttanen Igloo village.jpg',
    taken: '2012-05-07 (julkaistu)',
    changes: 'WebP 1024 px, ei rajausta.',
    fetched: '2026-12-23',
    cost: '0 €',
    place: { en: 'Kakslauttanen' },
  },
  // Etusivun majoitustavat (Home.tsx). Kuvapankin lisenssi ei vaadi tekijän nimeä, mutta se kerrotaan samassa luettelossa. Kuitit: STOCK_RECEIPTS.
  '/images/loma-hotelli.webp': {
    author: 'Mark Blackwell',
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
    sourceUrl: 'https://unsplash.com/photos/p_Bhl4Xf1uk',
    title: 'Rovaniemi',
    taken: '2020-04-06 (julkaistu)',
    changes: 'Rajaus 3:2, 1200 px.',
    fetched: '2026-12-23',
    cost: '0 €',
  },
  '/images/pillar-long-stays-card.webp': {
    author: 'LePei Visual',
    license: 'Pexels License',
    licenseUrl: 'https://www.pexels.com/license/',
    sourceUrl: 'https://www.pexels.com/photo/6672145/',
    title: 'Pexels 6672145',
    taken: '2021-02-01 (julkaistu)',
    changes: 'Rajaus 16:10, 960 px.',
    fetched: '2026-10-09',
    cost: '0 €',
  },
  '/images/pillar-wilderness-card.webp': {
    author: 'Cristian Manieri',
    license: 'Pexels License',
    licenseUrl: 'https://www.pexels.com/license/',
    sourceUrl: 'https://www.pexels.com/photo/5841636/',
    title: 'Snow Covered Lapland in Finland',
    taken: '2020-11-09 (julkaistu)',
    changes: 'Rajaus 16:10, 960 px.',
    fetched: '2026-10-09',
    cost: '0 €',
  },
  '/images/housing-ivalo-joki.webp': {
    author: 'Nemo bis',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:2018-07_Ivalo_088.jpg',
    title: '2018-07 Ivalo 088.jpg',
    taken: '2018-07-27 22:09',
    changes: 'Vain pienennys 4000 → 1200 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-18',
    cost: '0 €',
  },
  '/images/housing-saariselka-hirsitalot.webp': {
    author: 'Ninara',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saariselk%C3%A4,_Finland_(15620908878).jpg',
    title: 'Saariselkä, Finland (15620908878).jpg',
    taken: '2014-11-13',
    changes: 'Vain pienennys 5142 → 1200 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-18',
    cost: '0 €',
  },
  '/images/housing-ivalo-ilmakuva.webp': {
    author: 'Markus Säynevirta',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ivalo_(Feb_2017)_4.jpg',
    title: 'Ivalo (Feb 2017) 4.jpg',
    taken: '2017-02-22 12:38',
    changes: 'Vain pienennys 4000 → 1920 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-18',
    cost: '0 €',
  },
  // ── 23.9.2026: Vesan palaute ("kuvat ei ole parhaat mahdolliset", "käytät liikaa samoja kuvia").
  // Tarkistettu Commonsin rajapinnasta 23.9.2026 (lisenssi, tekijä, päivä, koko). Vain pienennys.
  '/images/housing-rovaniemi-hero-talvikatu.webp': {
    author: 'JIP',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lapinrinne_in_January.jpg',
    title: 'Lapinrinne in January.jpg',
    taken: '2021-01-16',
    changes: 'Vain pienennys 4608 → 1920 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-23',
    cost: '0 €',
  },
  '/images/housing-rovaniemi-card-talvikatu.webp': {
    author: 'JIP',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lapinrinne_in_January.jpg',
    title: 'Lapinrinne in January.jpg',
    taken: '2021-01-16',
    changes: 'Vain pienennys 4608 → 1000 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-23',
    cost: '0 €',
  },
  '/images/housing-seasonal-card-yllas-tunturi.webp': {
    author: 'Ximonic (Simo Räsänen)',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:%C3%84k%C3%A4slompolo_and_Yll%C3%A4s_in_Kolari,_Lapland,_Finland,_2018_September.jpg',
    title: 'Äkäslompolo and Ylläs in Kolari, Lapland, Finland, 2018 September.jpg',
    taken: '2018-09-19',
    changes: 'Vain pienennys 2800 → 1200 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-23',
    cost: '0 €',
  },
  // ── 23.9.2026 ilta: viisi saman päivän Commons-kuvaa oli jo laplandactivitiesillä / laplandweddingsillä
  // (käytössä 19.9. alkaen) ⇒ vaihdettu näihin. Tarkistettu verkoston sivustokansioista (grep -r, kaikki
  // koodaukset) ja Commonsin rajapinnasta 23.9.2026. CC BY / BY-SA: vain pienennys, ei rajausta.
  '/images/housing-card-rovaniemi-ounasvaara.webp': {
    author: 'Ninara',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Suutarinkorva_bridges_from_Ounasvaara.jpg',
    title: 'Suutarinkorva bridges from Ounasvaara.jpg',
    taken: '2020-06-04 17:21',
    changes: 'Vain pienennys 4467 → 1000 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-23',
    cost: '0 €',
  },
  '/images/housing-kittila-levi-hero-kyla.webp': {
    author: 'Hansjoerg Eberle',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kittil%C3%A4,_Finland_-_panoramio_(58).jpg',
    title: 'Kittilä, Finland - panoramio (58).jpg',
    taken: '2015-11-05',
    changes: 'Vain pienennys 5184 → 1920 px ja WebP-muunnos, ei rajausta. Kuvauspaikka Levitunturin laki (Commonsin koordinaatit 67,8002 N, 24,8126 E).',
    fetched: '2026-09-23',
    cost: '0 €',
  },
  '/images/housing-kittila-levi-card-kyla.webp': {
    author: 'Hansjoerg Eberle',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kittil%C3%A4,_Finland_-_panoramio_(58).jpg',
    title: 'Kittilä, Finland - panoramio (58).jpg',
    taken: '2015-11-05',
    changes: 'Vain pienennys 5184 → 1200 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-23',
    cost: '0 €',
  },
  '/images/housing-card-inari-juutuanjoki.webp': {
    author: 'Ximonic (Simo Räsänen)',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Buildings_by_partly_frozen_Juutuanjoki_in_Inari,_Lapland,_Finland,_2018_March.jpg',
    title: 'Buildings by partly frozen Juutuanjoki in Inari, Lapland, Finland, 2018 March.jpg',
    taken: '2018-03-24',
    changes: 'Vain pienennys 3600 → 1000 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-23',
    cost: '0 €',
  },
  // Sodankylän paikkakuntasivun hero 23.9.2026. Omaa kuvaa ei ole (heinäkuun ajomatka ei käynyt Sodankylässä).
  // Commonsin oma 1920 px -renderöinti, vain WebP-muunnos, ei rajausta. Ei muilla LV-sivustoilla (grep, 23.9.2026).
  '/images/housing-sodankyla-hero-vanha-kirkko.webp': {
    author: 'EerikLehto',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_old_church_of_Sodankyl%C3%A4.jpg',
    title: 'The old church of Sodankylä.jpg',
    taken: '2019-08-10',
    changes: 'Vain pienennys 5400 → 1920 px (Commonsin oma renderöinti) ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-23',
    cost: '0 €',
  },
  '/images/housing-arki-keskiyo-hetta.webp': {
    author: 'Jussi Heikkilä',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ounasj%C3%A4rvi_and_Ounastunturi_in_midnight_sun.jpg',
    title: 'Ounasjärvi and Ounastunturi in midnight sun.jpg',
    taken: '2009-06-21',
    changes: 'Vain pienennys 3648 → 1200 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-09-23',
    cost: '0 €',
  },
  // ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // Kuvavaihto 9.10.2026 (Vesa 4.10.: tekoälykuvat aidoiksi). Kohteiden herot, bandit, etusivun kortit ja kolme
  // majoituskorttia. Tarkistukset per kuva: katsottu isona (aito valokuva, ei tunnistettavia kasvoja, ei luettavia
  // rekisterikilpiä, ei kolmannen osapuolen logoa pääaiheena); paikka vain Commonsin kuvauksesta, GPS:stä tai
  // luokista; verkoston nimi-, tekijä- ja pikselihaku (claim.mjs) + sisarruututarkistus (sibling_check.mjs):
  // ei muulla LV-sivustolla 9.10.2026. Kuvat ovat vain pienennetty, ei rajausta (BY-SA).
  // ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
  '/images/dest-rovaniemi-hero.webp': {
    author: 'Tejasello',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Salmij%C3%A4rvi.jpg',
    title: 'Salmijärvi.jpg',
    taken: '2010-03-04',
    changes: 'Vain pienennys 3264 → 1920 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Salmijärvi, Rovaniemi',
      ja: 'サルミヤルヴィ、ロヴァニエミ',
      ko: '살미야르비, 로바니에미',
      'zh-CN': '萨尔米耶尔维，罗瓦涅米',
    },
  },
  '/images/dest-rovaniemi-card.webp': {
    author: 'Tejasello',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Salmij%C3%A4rvi.jpg',
    title: 'Salmijärvi.jpg',
    taken: '2010-03-04',
    changes: 'Vain pienennys 3264 → 800 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Salmijärvi, Rovaniemi',
      ja: 'サルミヤルヴィ、ロヴァニエミ',
      ko: '살미야르비, 로바니에미',
      'zh-CN': '萨尔米耶尔维，罗瓦涅米',
    },
  },
  '/images/dest-rovaniemi-band.webp': {
    author: 'Pom\' from France',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:P%C3%B6ykk%C3%B6l%C3%A4,_Lapland,_Finland_-_Flickr_-_pom%27..jpg',
    title: 'Pöykkölä, Lapland, Finland - Flickr - pom\'..jpg',
    taken: '2014-02-14',
    changes: 'Vain pienennys 3000 → 1600 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Ounasjoki, Rovaniemi',
      ja: 'オウナス川、ロヴァニエミ',
      ko: '오우나스강, 로바니에미',
      'zh-CN': '奥纳斯河，罗瓦涅米',
    },
  },
  '/images/dest-yllas-hero.webp': {
    author: 'Antti Simonen',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sunset_In_Winter_Wonderland_(241499495).jpeg',
    title: 'Sunset In Winter Wonderland (241499495).jpeg',
    taken: '2017-12-26',
    changes: 'Vain pienennys 2048 → 1920 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Äkäslompolo, Kolari',
      ja: 'アカスロンポロ、コラリ',
      ko: '아캬슬롬폴로, 콜라리',
      'zh-CN': '阿卡斯隆波洛，科拉里',
    },
  },
  '/images/dest-yllas-card.webp': {
    author: 'Antti Simonen',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sunset_In_Winter_Wonderland_(241499495).jpeg',
    title: 'Sunset In Winter Wonderland (241499495).jpeg',
    taken: '2017-12-26',
    changes: 'Vain pienennys 2048 → 800 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Äkäslompolo, Kolari',
      ja: 'アカスロンポロ、コラリ',
      ko: '아캬슬롬폴로, 콜라리',
      'zh-CN': '阿卡斯隆波洛，科拉里',
    },
  },
  '/images/dest-yllas-band.webp': {
    author: 'Markus Trienke',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Misty_Morning_in_Pallas-Yll%C3%A4stunturi_National_Park_(148429695).jpg',
    title: 'Misty Morning in Pallas-Yllästunturi National Park (148429695).jpg',
    taken: '2016-03-24',
    changes: 'Vain pienennys 2048 → 1800 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Pallas-Yllästunturi National Park',
      fi: 'Pallas-Yllästunturin kansallispuisto',
      sv: 'Pallas-Yllästunturi nationalpark',
      de: 'Nationalpark Pallas-Yllästunturi',
      fr: 'parc national de Pallas-Yllästunturi',
      es: 'Parque Nacional Pallas-Yllästunturi',
      it: 'Parco nazionale Pallas-Yllästunturi',
      nl: 'Nationaal Park Pallas-Yllästunturi',
      'pt-BR': 'Parque Nacional Pallas-Yllästunturi',
      ja: 'パッラス＝ユッラストゥントゥリ国立公園',
      ko: '팔라스-윌래스툰투리 국립공원',
      'zh-CN': '帕拉斯-于拉斯通图里国家公园',
    },
  },
  '/images/dest-saariselka-hero.webp': {
    author: 'Ninara',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Y1A9737_Lapland_(15621124787).jpg',
    title: 'Y1A9737 Lapland (15621124787).jpg',
    taken: '2014-11-13',
    changes: 'Vain pienennys 5760 → 1920 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Saariselkä',
      ja: 'サーリセルカ',
      ko: '사리셀카',
      'zh-CN': '萨利色尔卡',
    },
  },
  '/images/dest-saariselka-card.webp': {
    author: 'Ninara',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Y1A9737_Lapland_(15621124787).jpg',
    title: 'Y1A9737 Lapland (15621124787).jpg',
    taken: '2014-11-13',
    changes: 'Vain pienennys 5760 → 800 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Saariselkä',
      ja: 'サーリセルカ',
      ko: '사리셀카',
      'zh-CN': '萨利色尔卡',
    },
  },
  '/images/dest-saariselka-band.webp': {
    author: 'Nicolas Buffler',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Laponie_2019_(46344164685).jpg',
    title: 'Laponie 2019 (46344164685).jpg',
    taken: '2019-02-21',
    changes: 'Vain pienennys 3008 → 1800 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Kaunispää, Saariselkä',
      ja: 'カウニスパー、サーリセルカ',
      ko: '카우니스패, 사리셀카',
      'zh-CN': '考尼斯帕，萨利色尔卡',
    },
  },
  '/images/stay-rovaniemi-treehouse.webp': {
    author: 'Leonhard Lenz',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Arctic_TreeHouse_Hotel_Rovaniemi_2022-09-15_01.jpg',
    title: 'Arctic TreeHouse Hotel Rovaniemi 2022-09-15 01.jpg',
    taken: '2022-09-15',
    changes: 'Vain pienennys 8384 → 960 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Arctic TreeHouse Hotel, Rovaniemi',
      ja: 'Arctic TreeHouse Hotel、ロヴァニエミ',
      ko: 'Arctic TreeHouse Hotel, 로바니에미',
      'zh-CN': 'Arctic TreeHouse Hotel，罗瓦涅米',
    },
  },
  '/images/stay-rovaniemi-chalet.webp': {
    author: 'Pom\' from France',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rovaniemi,_Lapland,_Finland.jpg',
    title: 'Rovaniemi, Lapland, Finland.jpg',
    taken: '2014-02-15',
    changes: 'Vain pienennys 3024 → 960 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Rovaniemi',
      ja: 'ロヴァニエミ',
      ko: '로바니에미',
      'zh-CN': '罗瓦涅米',
    },
  },
  '/images/stay-saariselka-wilderness.webp': {
    author: 'Kospo75',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vellins%C3%A4rpim%C3%A4ojan_autiotupa.jpg',
    title: 'Vellinsärpimäojan autiotupa.jpg',
    taken: '2014-09-14',
    changes: 'Vain pienennys 3072 → 960 px ja WebP-muunnos, ei rajausta.',
    fetched: '2026-10-09',
    cost: '0 €',
    place: {
      en: 'Vellinsärpimäoja wilderness hut, Saariselkä',
      fi: 'Vellinsärpimäojan autiotupa, Saariselkä',
      de: 'Wildnishütte Vellinsärpimäoja, Saariselkä',
      sv: 'Vellinsärpimäoja ödestuga, Saariselkä',
      fr: 'refuge Vellinsärpimäoja, Saariselkä',
      es: 'refugio Vellinsärpimäoja, Saariselkä',
      it: 'rifugio Vellinsärpimäoja, Saariselkä',
      nl: 'wildernishut Vellinsärpimäoja, Saariselkä',
      'pt-BR': 'refúgio Vellinsärpimäoja, Saariselkä',
      ja: 'Vellinsärpimäoja の無人小屋、サーリセルカ',
      ko: 'Vellinsärpimäoja 무인 오두막, 사리셀카',
      'zh-CN': 'Vellinsärpimäoja 荒野小屋，萨利色尔卡',
    },
  },
};

/**
 * Kuitit kuville, jotka eivät vaadi näkyvää merkintää (Pexels-lisenssi, CC0, public domain).
 * Ei renderöidä sivulle; kuitti on tässä, jotta lähde, lupa ja tehdyt tarkistukset löytyvät
 * koodista (lv_permanent_rules §24: URL, tunnus, päivä, lisenssi).
 *
 * Tarkistukset per kuva 23.9.2026 (Pexels-lisenssi ei tarkista näitä puolestamme):
 *   - katsottu 1600 px:nä: aito valokuva, ei AI-piirteitä; uudet (2024–2026) lataukset erikseen
 *   - ei tunnistettavia kasvoja (pilkkijät ja tunturin laen kävijät siluetteina / pieninä)
 *   - ei vieraita merkkejä eikä luettavia rekisterikilpiä (Kemin kadun auton merkki ja kilpi
 *     sumennettu; Ylläsjärven kuvasta ravintolarakennus rajattu pois)
 *   - paikka: alt-teksti väittää paikan vain, kun se on varmistettu (Kemin kirkko tunnistettava;
 *     muissa alt ei nimeä paikkaa). Hylätty tarkistuksessa: 31126201 ja 31126199 (kuvaajan
 *     tunnisteissa Norja), 34701725 (amerikkalainen pistorasia), 29290472 (keskieurooppalainen
 *     maisema), 30855507 (todennäköisesti Oulu), 24738498 (Bodø).
 * Yksi kuva = yksi sivusto: tunnukset haettu muiden LV-sivustojen src/-kansioista, 0 osumaa.
 */
export const STOCK_RECEIPTS = [
  { file: 'dest-inari-hero.webp + dest-inari-card.webp', source: 'Pexels', id: '30654164', url: 'https://www.pexels.com/photo/30654164/', author: 'Michelle Chadwick', published: '2025-02-10', changes: 'Pienennys 1920/800 px, ei rajausta; paikkaa ei väitetä (alt ei nimeä paikkaa)' },
  { file: 'dest-inari-band.webp', source: 'Pexels', id: '6601867', url: 'https://www.pexels.com/photo/6601867/', author: 'Joni Tuohimaa', published: '2021-01-26', changes: 'Pienennys 1800 px, ei rajausta; paikkaa ei väitetä' },
  { file: 'dest-levi-hero.webp + dest-levi-card.webp', source: 'Pexels', id: '36628122', url: 'https://www.pexels.com/photo/36628122/', author: 'Markku Soini', published: '2026-03-18', changes: 'Pienennys 1920/800 px, ei rajausta; paikkaa ei väitetä' },
  { file: 'dest-levi-band.webp', source: 'Pexels', id: '19744151', url: 'https://www.pexels.com/photo/19744151/', author: 'Teemu Sironen', published: '2024-01-04', changes: 'Pienennys 1800 px, ei rajausta; paikkaa ei väitetä' },
  { file: 'housing-sodankyla-hero-talvi.webp', source: 'Pexels', id: '30668141', url: 'https://www.pexels.com/photo/30668141/', author: 'Michelle Chadwick', published: '2025-02-10', changes: 'Pienennys 1920 px, ei rajausta; paikkaa ei väitetä (talvikauden hero, kesällä vanha kirkko)' },
  { file: 'housing-kemijarvi-hero-talvi.webp', source: 'Pexels', id: '35874614', url: 'https://www.pexels.com/photo/35874614/', author: 'Markku Soini', published: '2026-01-28', changes: 'Pienennys 1920 px, ei rajausta; paikkaa ei väitetä (talvikauden hero, kesällä oma kuva)' },
  { file: 'housing-home-hero-talo.webp, -2560.webp, -puhelin.webp, -leve.webp ja -leve-2560.webp', source: 'Pexels', id: '17648895', url: 'https://www.pexels.com/photo/17648895/', author: 'Gu Bra', published: '2023-07-18', changes: 'Rajaus 16:9 (768, 1920 ja 2560 px), puhelimelle oma rajaus 960 px, isolle näytölle koko kuva 3:2 (1920 ja 2560 px)' },
  { file: 'housing-rentals-hero-talvikatu.webp', source: 'Pexels', id: '20412426', url: 'https://www.pexels.com/photo/20412426/', author: 'Ahmet Yüksek', published: '2024-02-26', changes: 'Auton merkki ja rekisterikilpi sumennettu, 1920 px' },
  // ── 24.12.2026: paikkakuntasivujen leveät talviset yläkuvat (tilaus "lämmin leveä talvikuva paikkakunnalta"). Kaikki katsottu 3000 px:nä:
  // aito valokuva, ei tunnistettavia kasvoja eikä luettavia kilpiä. Paikka on kuvaajan oma merkintä kuvasivulla. Jokaisesta on 768, 1920 ja
  // 2560 px:n kopio (16:9) ja puhelimen rajaus 960 px (-puhelin). Verkoston varauskirja: vapaita 23.12.2026.
  { file: 'housing-rovaniemi-hero-koskikatu.webp', source: 'Unsplash', id: 'LeT_eMmXyzk', url: 'https://unsplash.com/photos/LeT_eMmXyzk', author: 'Tom Brunberg', published: '2021-11-17', changes: 'Rajaus 16:9; kuvaajan merkintä Rovaniemi' },
  { file: 'housing-rentals-hero-punainen-auto.webp', source: 'Unsplash', id: 'lbrSpow-6bc', url: 'https://unsplash.com/photos/lbrSpow-6bc', author: 'Tania Malréchauffé', published: '2020-01-26', changes: 'Rajaus 16:9; kuvaajan merkintä Rovaniemi' },
  { file: 'housing-inari-hero-hirsitalot.webp', source: 'Unsplash', id: '_Uw06032stA', url: 'https://unsplash.com/photos/_Uw06032stA', author: 'Mark Blackwell', published: '2020-04-06', changes: 'Pienennys, ei rajausta; kuvaajan merkintä Ivalo, Inari' },
  { file: 'housing-sodankyla-hero-kiilopaa.webp', source: 'Unsplash', id: 'BARjx4dEaCE', url: 'https://unsplash.com/photos/BARjx4dEaCE', author: 'Harri P', published: '2023-01-23', changes: 'Pienennys, ei rajausta; kuvaajan merkintä Kiilopää, Sodankylä' },
  { file: 'housing-kittila-levi-hero-talvi.webp', source: 'Unsplash', id: 'HShd0DeMRIc', url: 'https://unsplash.com/photos/HShd0DeMRIc', author: 'Joakim Honkasalo', published: '2018-12-30', changes: 'Rajaus 16:9; kuvaajan merkintä Lapland Wilderness, Levi' },
  { file: 'housing-kolari-hero-yllastunturi.webp', source: 'Pexels', id: '19896878', url: 'https://www.pexels.com/photo/19896878/', author: 'Fanny Hagan-Södervall', published: '2024-01-17', changes: 'Rajaus 16:9; kuvaajan merkintä Ylläs' },
  { file: 'housing-kemijarvi-hero-mokit.webp', source: 'Unsplash', id: 'MYJVaCl6M4M', url: 'https://unsplash.com/photos/MYJVaCl6M4M', author: 'Datingscout', published: '2021-01-05', changes: 'Rajaus 16:9; kuvaajan merkintä Lapland, Finland, alt ei nimeä paikkaa' },
  { file: 'housing-pelkosenniemi-hero-jarvi.webp', source: 'Pexels', id: '30654164', url: 'https://www.pexels.com/photo/30654164/', author: 'Michelle Chadwick', published: '2025-02-10', changes: 'Rajaus 16:9; kuvaajan merkintä Pelkosenniemi' },
  { file: 'housing-simo-hero-joki.webp', source: 'Unsplash', id: 'JvV4bT_vLt8', url: 'https://unsplash.com/photos/JvV4bT_vLt8', author: 'Matthias Speicher', published: '2020-03-22', changes: 'Rajaus 16:9; kuvaajan merkintä Finland, alt ei nimeä paikkaa' },
  { file: 'housing-talvitie-kaarre.webp', source: 'Unsplash', id: 'ieNq7CrC6io', url: 'https://unsplash.com/photos/ieNq7CrC6io', author: 'Himmel S', published: '2026-05-19', changes: 'Oikea reuna rajattu; kuvaajan merkintä Saariselkä, alt ei nimeä paikkaa' },
  { file: 'housing-ruka-talvi-768.webp', source: 'Unsplash', id: 'Ah_hBiz2-ao', url: 'https://unsplash.com/photos/Ah_hBiz2-ao', author: 'Aiva Apsite', published: '2022-05-29', changes: 'Rajaus 3:2, värikylläisyys 72 %; kuvaajan merkintä Ruka' },
  { file: 'housing-savukoski-hero-latu.webp', source: 'Unsplash', id: 'tKiyyE5LRGY', url: 'https://unsplash.com/photos/tKiyyE5LRGY', author: 'Marsumilae', published: '2026-03-02', changes: 'Rajaus 16:9; kuvaajan merkintä Saariselkä, alt ei nimeä paikkaa' },
  { file: 'housing-keminmaa-hero-aamu.webp', source: 'Pexels', id: '35874614', url: 'https://www.pexels.com/photo/35874614/', author: 'Markku Soini', published: '2026-01-28', changes: 'Rajaus 16:9; kuvaajan merkintä Keminmaa' },
  { file: 'housing-enontekio-hero-saana.webp', source: 'Unsplash', id: 'L13zTGttVJE', url: 'https://unsplash.com/photos/L13zTGttVJE', author: 'Hendrik Morkel', published: '2022-02-21', changes: 'Rajaus 16:9; kuvaajan merkintä Kilpisjärvi, Saana' },
  { file: 'housing-muonio-hero-jarvi.webp', source: 'Unsplash', id: 'GciMZwDU0M8', url: 'https://unsplash.com/photos/GciMZwDU0M8', author: 'Jørgen Vervliet', published: '2022-01-08', changes: 'Rajaus 16:9; kuvaajan merkintä Pallas-Yllästunturin kansallispuisto, Muonio' },
  { file: 'housing-salla-hero-tie.webp', source: 'Unsplash', id: 'dDIlxZgYYqU', url: 'https://unsplash.com/photos/dDIlxZgYYqU', author: 'Felix Rottmann', published: '2025-12-26', changes: 'Pienennys, ei rajausta; kuvaajan merkintä Salla' },
  { file: 'housing-posio-hero-riisitunturi.webp', source: 'Unsplash', id: 'NeqHpttQA6U', url: 'https://unsplash.com/photos/NeqHpttQA6U', author: 'Himmel S', published: '2026-01-16', changes: 'Rajaus 16:9; kuvaajan merkintä Riisitunturin kansallispuisto' },
  { file: 'housing-utsjoki-hero-tunturi.webp', source: 'Unsplash', id: 'JGIg4PwTqKU', url: 'https://unsplash.com/photos/JGIg4PwTqKU', author: 'Jaakko Kemppainen', published: '2023-05-02', changes: 'Rajaus 16:9; kuvaajan merkintä Kaunispää, alt ei nimeä paikkaa' },
  { file: 'housing-pello-hero-talviaamu.webp', source: 'Pexels', id: '35728989', url: 'https://www.pexels.com/photo/35728989/', author: 'Ivan Dražić', published: '2026-01-18', changes: 'Rajaus 16:9, värikylläisyys 70 %; kuvaajan merkintä Lapland, alt ei nimeä paikkaa' },
  { file: 'housing-ylitornio-hero-jokilaakso.webp', source: 'Pexels', id: '20039608', url: 'https://www.pexels.com/photo/20039608/', author: 'Horia Surdu', published: '2024-01-28', changes: 'Rajaus 16:9; ei paikkamerkintää. Ei käytössä 25.12.2026 alkaen, tilalla housing-ylitornio-hero-aavasaksa.webp' },
  { file: 'housing-ranua-hero-kuuset.webp', source: 'Pexels', id: '30433167', url: 'https://www.pexels.com/photo/30433167/', author: 'Mari Anteroinen', published: '2025-01-27', changes: 'Rajaus 16:9; kuvaajan merkintä Lapland, alt ei nimeä paikkaa' },
  { file: 'housing-tervola-hero-metsa.webp', source: 'Pexels', id: '36099395', url: 'https://www.pexels.com/photo/36099395/', author: 'Daniel Shipilov', published: '2026-02-10', changes: 'Pienennys, ei rajausta; kuvaajan merkintä Finland, alt ei nimeä paikkaa' },
  { file: 'housing-kemi-hero-kaupungintalo-talvi.webp', source: 'Wikimedia Commons', id: 'File:Kemin kaupungintalo Kemi 2026-01-06 01.jpg', url: 'https://commons.wikimedia.org/wiki/File:Kemin_kaupungintalo_Kemi_2026-01-06_01.jpg', author: 'Leonhard Lenz', published: '2026-01-06', changes: 'CC0: rajaus 16:9' },
  { file: 'housing-seasonal-hero-yllasjarvi.webp + housing-seasonal-card-yllasjarvi.webp', source: 'Pexels', id: '19896963', url: 'https://www.pexels.com/photo/19896963/', author: 'Fanny Hagan-Södervall', published: '2024-01-17', changes: 'Rajattu yläosaan: ravintolarakennus nimikyltteineen pois' },
  { file: 'housing-moving-hero-talvitie.webp + housing-moving-card-talvitie.webp', source: 'Pexels', id: '34803461', url: 'https://www.pexels.com/photo/34803461/', author: 'Manish Jain', published: '2025-11-19', changes: 'Rajaus 16:9 ja 4:3' },
  { file: 'housing-cost-hero-polttopuut.webp + housing-cost-card-polttopuut.webp', source: 'Pexels', id: '14841536', url: 'https://www.pexels.com/photo/14841536/', author: 'Valentin Angel Fernandez', published: '2022-12-21', changes: 'Rajaus 16:9 ja 4:3' },
  { file: 'loma-hirsimokki.webp', source: 'Unsplash', id: 'XL9sfEbJ4Dg', url: 'https://unsplash.com/photos/XL9sfEbJ4Dg', author: 'Oscar Brouchot', published: '2025-03-19', changes: 'Pienennys 1200 px, ei rajausta; paikka Muonio kuvaajan merkinnästä (Oloshotellintie, Muonio, Nikon Z 6)' },
  { file: 'loma-hotelli.webp', source: 'Unsplash', id: 'p_Bhl4Xf1uk', url: 'https://unsplash.com/photos/p_Bhl4Xf1uk', author: 'Mark Blackwell', published: '2020-04-06', changes: 'Rajaus 3:2, 1200 px; kuvaajan merkintä Rovaniemi, alt ei nimeä hotellia' },
  { file: 'insurance-porot-tiella.webp', source: 'Pexels', id: '10493062', url: 'https://www.pexels.com/photo/10493062/', author: 'Ayves', published: '2021-12-09', changes: 'Rajaus 4:3 (2400x1600 → 1400x1050 WebP q80); paikkaa ei väitetä (kuvaajan tunnisteissa Ruotsi, alt ei nimeä paikkaa). Vakuutussivun yläosa, haettu 22.12.2026, 0 €' },
  { file: 'pillar-long-stays-hero-mokki.webp + housing-longstay-card-mokki.webp', source: 'Pexels', id: '803270', url: 'https://www.pexels.com/photo/803270/', author: 'Baptiste Valthier', published: '2018-01-15', changes: 'Rajaus 4:3 kortille' },
  { file: 'whentogo-hero-tykky.webp', source: 'Pexels', id: '28359749', url: 'https://www.pexels.com/photo/28359749/', author: 'Sergey Guk', published: '2024-09-11', changes: 'Rajaus 16:9; paikkaa ei väitetä (kuvaajan paikkatiedot epäluotettavia)' },
  { file: 'bookingguide-hero-puutalo.webp, -768.webp ja -puhelin.webp', source: 'Pexels', id: '26926867', url: 'https://www.pexels.com/photo/small-house-in-finland-in-winter-26926867/', author: 'Katja Rutsch', published: '2024-07-03', changes: 'Rajaus 4:3 ja puhelimen rajaus, vaalennettu; kuvattu 1.4.2024, kuvaajan merkintä Rovaniemi, Lapland, alt ei nimeä paikkaa' },
  { file: 'bookingguide-hero-tunturi.webp', source: 'Pexels', id: '19896878', url: 'https://www.pexels.com/photo/19896878/', author: 'Fanny Hagan-Södervall', published: '2024-01-17', changes: 'Rajaus 16:9. Ei käytössä 25.12.2026 alkaen, sama kuva on Kolarin sivulla' },
  { file: 'housing-card-kemin-kirkko.webp', source: 'Pexels', id: '37254048', url: 'https://www.pexels.com/photo/37254048/', author: 'Markku Soini', published: '2026-04-25', changes: 'Rajaus 4:3' },
  { file: 'housing-arki-revontulet.webp', source: 'Pexels', id: '11747543', url: 'https://www.pexels.com/photo/11747543/', author: 'Jamo Images', published: '2022-04-08', changes: 'Rajaus 4:3' },
  { file: 'housing-arki-pilkki.webp', source: 'Pexels', id: '3224109', url: 'https://www.pexels.com/photo/3224109/', author: 'Hert Niks', published: '2019-11-14', changes: 'Rajaus 4:3; paikkaa ei väitetä' },
  { file: 'housing-arki-ruska.webp', source: 'Pexels', id: '15884211', url: 'https://www.pexels.com/photo/15884211/', author: 'Veli-Jussi Lietsala', published: '2023-03-10', changes: 'Rajaus 4:3; paikkaa eikä kuukautta väitetä' },
  { file: 'housing-kemi-hero-kaupungintalo.webp + housing-kemi-card-kaupungintalo.webp', source: 'Wikimedia Commons', id: 'File:Kemin kaupungintalo Kemi 2026-01-06 01.jpg', url: 'https://commons.wikimedia.org/wiki/File:Kemin_kaupungintalo_Kemi_2026-01-06_01.jpg', author: 'Leonhard Lenz', published: '2026-01-06', changes: 'CC0: rajaus 16:9 ja 4:3' },
  // 9.10.2026 ilta: Home.tsx (de/ja/es/br/cn/kr/it/sv) tekoälykuvat aidoiksi. Katsottu täysikokoisena (aito valokuva, ei tunnistettavia
  // kasvoja), verkoston tunniste-, kuvaaja- ja 64x36-pikselihaku: ei muualla. Pexelsin paikkatieto on kuvaajan kotipaikka, ei kuvauspaikka,
  // eikä kuvauksen "Finland" ole kuvaajan oma: alt ei väitä paikkaa.
  { file: 'hero-winter-1200/1920/2560.webp + .avif', source: 'Pexels', id: '12736972', url: 'https://www.pexels.com/photo/12736972/', author: 'Joni Tuohimaa', published: '2022-07-07', changes: 'Pienennys 1200/1920/2560 px, ei rajausta; paikkaa ei väitetä (Home.tsx talvihero, lokakuu–huhtikuu)' },
  { file: 'hero-summer-1200/1920/2560.webp + .avif', source: 'Pexels', id: '3109271', url: 'https://www.pexels.com/photo/3109271/', author: 'Olivier Darny', published: '2019-10-20', changes: 'Pienennys 1200/1920/2560 px, ei rajausta; paikkaa ei väitetä (Home.tsx kesähero, toukokuu–syyskuu; syksyn alun värit)' },
  { file: 'pillar-long-stays-card.webp', source: 'Pexels', id: '6672145', url: 'https://www.pexels.com/photo/6672145/', author: 'LePei Visual', published: '2021-02-01', changes: 'Rajaus 16:10 (5184x3240, ylhäältä 216 px pois), 960x600 px WebP; paikkaa ei väitetä' },
  { file: 'pillar-wilderness-card.webp', source: 'Pexels', id: '5841636', url: 'https://www.pexels.com/photo/5841636/', author: 'Cristian Manieri', published: '2020-11-09', changes: 'Rajaus 16:10 (5040x3150, x 280), 960x600 px WebP; kaksi pientä hahmoa mökin katoksen alla, ei tunnistettavissa; kuvaajan oma otsikko "Snow Covered Lapland in Finland", alt ei väitä paikkaa' },
] as const;

/**
 * 🔴 `scripts/version-images.mjs` kirjoittaa buildissa jokaiseen kuvapolkuun
 * `?v=<hash>` -tunnisteen, MYÖS tämän taulun avaimiin. Siksi sekä avain että
 * haettava polku normalisoidaan ilman kyselyosaa; muuten haku ei osu koskaan
 * ja tekijämerkintä katoaa hiljaa (mitattu 18.9.2026 ensimmäisessä buildissa).
 */
const bare = (p: string) => p.split('?')[0];
const BY_PATH: Record<string, PhotoCredit> = Object.fromEntries(
  Object.entries(PHOTO_CREDITS).map(([k, v]) => [bare(k), v]),
);

/** Puhelinkuvat, joissa näkyy avoimen lisenssin kuva. Tekijät ovat kotisivun lopun kuvaluettelossa. Päivitä, kun puhelinkuvat otetaan uudelleen. */
export const SOVELLUSKUVAT = ['/images/app-promo/near-fi.webp', '/images/app-promo/now-fi.webp'];

/** Kuvan tekijätieto polun perusteella (polku voi sisältää ?v=-versiotunnisteen). */
export function creditFor(src?: string): PhotoCredit | undefined {
  if (!src) return undefined;
  return BY_PATH[bare(src)];
}

/**
 * "Kuvassa: …" ja tekijärivin etuliite kaikilla 12 kielellä (kuvavaihto 9.10.2026, Vesa 4.10.: tekoälykuvat aidoiksi).
 * Paikka näytetään vain kun se on varmistettu (PHOTO_CREDITS[..].place); Pexels-kuvilla ei väitetä paikkaa.
 */
export const PICTURED: Record<Lang, string> = {
  en: 'Pictured: ', fi: 'Kuvassa: ', de: 'Im Bild: ', ja: '写真：', es: 'En la foto: ', 'pt-BR': 'Na foto: ',
  'zh-CN': '图：', ko: '사진: ', fr: 'Sur la photo : ', it: 'Nella foto: ', nl: 'Op de foto: ', sv: 'På bilden: ',
};
export const PHOTO_BY: Record<Lang, string> = {
  en: 'Photo', fi: 'Kuva', de: 'Foto', ja: '撮影', es: 'Foto', 'pt-BR': 'Foto',
  'zh-CN': '摄影', ko: '촬영', fr: 'Photo', it: 'Foto', nl: 'Foto', sv: 'Foto',
};

/** Varmistettu paikka kuvalle, kielellä `lang` (puuttuva kieli: englanti). */
export function placeFor(src: string | undefined, lang: Lang): string | undefined {
  const p = creditFor(src)?.place;
  return p ? (p[lang] ?? p.en) : undefined;
}

/** Kuvaluettelon otsikko ja johdanto (Home.tsx:n korttikuvat, 12 kieltä). */
export const PHOTO_LIST_TEXT: Record<Lang, { heading: string; lead: string }> = {
  en: { heading: 'Photo credits', lead: 'Photographers and licences. The other photos are our own or from Unsplash and Pexels.' },
  fi: { heading: 'Kuvien tekijät', lead: 'Kuvaajat ja lisenssit. Muut kuvat ovat omiamme tai Unsplashin ja Pexelsin kuvia.' },
  de: { heading: 'Bildnachweise', lead: 'Urheber und Lizenzen. Die übrigen Fotos sind unsere eigenen oder stammen von Unsplash und Pexels.' },
  ja: { heading: '写真クレジット', lead: '撮影者とライセンスです。その他の写真は、当サイトのもの、またはUnsplashとPexelsのものです。' },
  es: { heading: 'Créditos de las fotos', lead: 'Autores y licencias. Las demás fotos son nuestras o proceden de Unsplash y Pexels.' },
  'pt-BR': { heading: 'Créditos das fotos', lead: 'Autores e licenças. As demais fotos são nossas ou vêm do Unsplash e do Pexels.' },
  'zh-CN': { heading: '图片来源', lead: '摄影师与许可协议。其余照片为我们自有，或来自 Unsplash 和 Pexels。' },
  ko: { heading: '사진 출처', lead: '촬영자와 라이선스입니다. 그 밖의 사진은 저희가 찍은 것이거나 Unsplash와 Pexels에서 가져온 것입니다.' },
  fr: { heading: 'Crédits photo', lead: 'Photographes et licences. Les autres photos sont les nôtres ou viennent d’Unsplash et de Pexels.' },
  it: { heading: 'Crediti fotografici', lead: 'Autori e licenze. Le altre foto sono nostre o provengono da Unsplash e Pexels.' },
  nl: { heading: 'Fotocredits', lead: 'Fotografen en licenties. De andere foto’s zijn van onszelf of komen van Unsplash en Pexels.' },
  sv: { heading: 'Bildkällor', lead: 'Fotografer och licenser. Övriga bilder är våra egna eller från Unsplash och Pexels.' },
};
