import type { HousingCopyMap, Source } from './types';

/**
 * Vakuutussivu (/insurance, fi ja en), 22.12.2026. Opas Lappiin muuttavalle, ei mainoksia eikä kumppanilinkkejä.
 *
 * Hakudata OpenSEO 22.12.2026 (Suomi, fi/2246): moottorikelkan vakuutus 880/kk, onko kotivakuutus pakollinen 260,
 * vuokralaisen kotivakuutus 210, kotivakuutus muutto 110, porokolari 70, pakolliset vakuutukset 50.
 * Englanniksi Suomessa: car insurance finland 390, home insurance finland 260, health insurance finland 260,
 * insurance finland 140. Ruotsiksi (Ruotsi) 10/kk hakua kohti, joten ruotsia ei kirjoitettu.
 *
 * 🔴 Sivu kertoo yleistä tietoa. Se ei neuvo, vertaile eikä suosittele yksittäistä vakuutusta. Jokainen väite on
 * viranomaisen, Liikennevakuutuskeskuksen tai InfoFinlandin sivulta. Vakuutusyhtiöitä ei nimetä.
 * Lähteet ovat tässä tiedostossa eivätkä sources.ts:ssä, koska sinne lisätty tunnus vaatisi nimen kymmenelle
 * käännöskielelle, joilla tätä sivua ei ole.
 */
const SRC: { id: string; fi: string; en: string; fiUrl: string; enUrl?: string }[] = [
  {
    id: 'liikennevakuutuslaki',
    fi: 'Liikennevakuutuslaki (460/2016), 5 ja 6 § vakuuttamisvelvollisuus ja 8 § poikkeukset (luettu 22.12.2026)',
    en: 'Motor Liability Insurance Act (460/2016), sections 5, 6 and 8 on the obligation to insure and its exceptions (in Finnish, read 22 Dec 2026)',
    fiUrl: 'https://www.finlex.fi/fi/lainsaadanto/2016/460',
  },
  {
    id: 'lvk-velvollisuus',
    fi: 'Liikennevakuutuskeskus: Ajoneuvon vakuuttamisvelvollisuus (luettu 22.12.2026)',
    en: 'Finnish Motor Insurers’ Centre: Obligation to insure a vehicle (read 22 Dec 2026)',
    fiUrl: 'https://www.lvk.fi/ajoneuvon-vakuuttaminen/ajoneuvon-vakuuttamisvelvollisuus/',
    enUrl: 'https://www.lvk.fi/en/obligation-to-insure/obligation-to-insure/',
  },
  {
    id: 'lvk-perustiedot',
    fi: 'Liikennevakuutuskeskus: Perustiedot liikennevakuutuksesta (luettu 22.12.2026)',
    en: 'Finnish Motor Insurers’ Centre: Basics of motor liability insurance (in Finnish, read 22 Dec 2026)',
    fiUrl: 'https://www.lvk.fi/ajoneuvon-vakuuttaminen/perustiedot-liikennevakuutuksesta/',
  },
  {
    id: 'lvk-kelkka',
    fi: 'Liikennevakuutuskeskus 25.11.2026: Moottorikelkat aiheuttavat vuosittain satoja vahinkoja',
    en: 'Finnish Motor Insurers’ Centre, 25 Nov 2026: Snowmobiles cause hundreds of accidents a year (in Finnish)',
    fiUrl: 'https://www.sttinfo.fi/tiedote/72532873/moottorikelkat-aiheuttavat-vuosittain-satoja-vahinkoja?lang=fi',
  },
  {
    id: 'lvk-poro',
    fi: 'Liikennevakuutuskeskus 3.11.2020: Toimi näin, jos törmäät autolla poroon tai muuhun hirvieläimeen',
    en: 'Finnish Motor Insurers’ Centre, 3 Nov 2020: What to do if you hit a reindeer or a deer (in Finnish)',
    fiUrl: 'https://www.lvk.fi/liikennevakuutuskeskus/blogikirjoitukset/toimi-nain-jos-tormaat-autolla-poroon-tai-muuhun-hirvielaimeen/',
  },
  {
    id: 'paliskunnat',
    fi: 'Paliskuntain yhdistys: Porokolarin sattuessa (luettu 22.12.2026)',
    en: 'Reindeer Herders’ Association: In case of a reindeer collision (in Finnish, read 22 Dec 2026)',
    fiUrl: 'https://paliskunnat.fi/py/porovahingot/liikennevahingot/porokolarin-sattuessa/',
  },
  {
    id: 'infofinland-vuokra',
    fi: 'InfoFinland: Vuokra-asunto (kotivakuutus, luettu 22.12.2026)',
    en: 'InfoFinland: Rental home (home insurance, read 22 Dec 2026)',
    fiUrl: 'https://infofinland.fi/fi/housing/rental-home',
    enUrl: 'https://infofinland.fi/en/housing/rental-home',
  },
  {
    id: 'infofinland-ongelmat',
    fi: 'InfoFinland: Asumisen ongelmat (vesivahinko ilman vakuutusta, luettu 22.12.2026)',
    en: 'InfoFinland: Housing problems (water damage without insurance, read 22 Dec 2026)',
    fiUrl: 'https://infofinland.fi/fi/housing/housing-problems',
    enUrl: 'https://infofinland.fi/en/housing/housing-problems',
  },
  {
    id: 'das-muutto',
    fi: 'Domus Arctica -säätiö (DAS), Rovaniemi: Sisäänmuutto (luettu 22.12.2026)',
    en: 'Domus Arctica Foundation (DAS), Rovaniemi: Moving in (in Finnish, read 22 Dec 2026)',
    fiUrl: 'https://www.das.fi/fi/asuminen/sisaanmuutto',
  },
  {
    id: 'infofinland-terveys',
    fi: 'InfoFinland: Terveyspalvelut Suomessa (kotikunta ja oikeus hoitoon, luettu 22.12.2026)',
    en: 'InfoFinland: Health services in Finland (municipality of residence and the right to care, read 22 Dec 2026)',
    fiUrl: 'https://infofinland.fi/fi/health/health-services-in-finland',
    enUrl: 'https://infofinland.fi/en/health/health-services-in-finland',
  },
  {
    id: 'migri-opiskelija',
    fi: 'Maahanmuuttovirasto: Tietoa opiskelijalle (vakuutus oleskelulupaa varten, luettu 22.12.2026)',
    en: 'Finnish Immigration Service: Information for students (insurance for a residence permit, read 22 Dec 2026)',
    fiUrl: 'https://migri.fi/tietoa-opiskelijalle',
    enUrl: 'https://migri.fi/en/information-for-students',
  },
  {
    id: 'tvk',
    fi: 'Tapaturmavakuutuskeskus: Työtapaturma- ja ammattitautivakuutus lyhyesti (luettu 22.12.2026)',
    en: 'Finnish Workers’ Compensation Center: Occupational accident insurance in brief (in Finnish, read 22 Dec 2026)',
    fiUrl: 'https://www.tvk.fi/vakuuttaminen/vakuutuksesta-lyhyesti/',
  },
  {
    id: 'info-pohjola',
    fi: 'Info Pohjola (Pohjoismaiden ministerineuvosto): Vakuutukset Suomessa (luettu 22.12.2026)',
    en: 'Info Norden (Nordic Council of Ministers): Insurance in Finland (read 22 Dec 2026)',
    fiUrl: 'https://www.norden.org/fi/info-norden/vakuutukset-suomessa',
    enUrl: 'https://www.norden.org/en/info-norden/insurance-finland',
  },
];

const sources = (lang: 'fi' | 'en'): Source[] =>
  SRC.map((s) => ({ id: s.id, label: s[lang], url: lang === 'en' ? (s.enUrl ?? s.fiUrl) : s.fiUrl }));

/** Yläosan kolme vastausta. Linkit vievät sivun omiin osioihin. */
export interface InsuranceAnswer { label: string; text: string; href: string }
export const INSURANCE_HERO: Record<'fi' | 'en', { answersLabel: string; answers: [InsuranceAnswer, InsuranceAnswer, InsuranceAnswer]; imageAlt: string }> = {
  fi: {
    answersLabel: 'Mikä on pakollista',
    answers: [
      { label: 'Laki vaatii', text: 'Liikennevakuutus autoon ja moottorikelkkaan', href: '#liikenne' },
      { label: 'Vuokranantaja vaatii yleensä', text: 'Kotivakuutus', href: '#koti' },
      { label: 'Päätät itse', text: 'Kasko, tapaturma, matka ja sairauskulut', href: '#terveys' },
    ],
    imageAlt: 'Kolme poroa seisoo hiekkatien reunassa lumisen metsän vieressä',
  },
  en: {
    answersLabel: 'What is mandatory',
    answers: [
      { label: 'Required by law', text: 'Motor liability insurance for a car or snowmobile', href: '#vehicle' },
      { label: 'Usually required by landlords', text: 'Home insurance', href: '#home' },
      { label: 'Up to you', text: 'Comprehensive car, accident, travel and private health cover', href: '#health' },
    ],
    imageAlt: 'Three reindeer standing on the edge of a gravel road beside a snowy forest',
  },
};

export const INSURANCE: HousingCopyMap = {
  fi: {
    metaTitle: 'Vakuutukset muuttajalle, mikä on pakollinen ja mikä ei',
    metaDescription:
      'Liikennevakuutus on pakollinen autossa ja moottorikelkassa. Kotivakuutusta laki ei vaadi, mutta vuokranantaja yleensä vaatii. Vakuutukset Lappiin muuttavalle.',
    breadcrumb: 'Vakuutukset',
    hero: {
      eyebrow: 'Vakuutukset',
      title: 'Vakuutukset Lappiin muuttavalle',
      subtitle: 'Yhden vakuutuksen vaatii laki, toisen yleensä vuokranantaja. Muista päätät yleensä itse.',
    },
    checked: 'Tarkistettu 22.12.2026',
    modified: '2026-12-22',
    authorNote:
      'Vakuuttamisvelvollisuus on tarkistettu liikennevakuutuslaista ja Liikennevakuutuskeskukselta, vuokralaisen tiedot InfoFinlandista ja terveydenhuolto InfoFinlandista, Maahanmuuttovirastosta ja Tapaturmavakuutuskeskukselta. Tarkistettu 22.12.2026.',
    intro: [
      'Lapissa vakuutuksia tulee mietittyä myös syistä, joita etelässä ei juuri ole. Poro voi seistä tiellä mutkan takana, ja monessa pihassa on moottorikelkka.',
      'Tällä sivulla kerromme, mitkä vakuutukset ovat pakollisia ja mihin muita tarvitaan. Emme neuvo yksittäisen vakuutuksen valinnassa. Siihen saat apua <a href="https://www.fine.fi/" target="_blank" rel="noopener">Vakuutus- ja rahoitusneuvonta FINEstä</a>.',
    ],
    sections: [
      {
        id: 'liikenne',
        kicker: 'Liikennevakuutus',
        h2: 'Auto ja moottorikelkka on vakuutettava.',
        image: { src: '/images/insurance-talvitie-nelostie.webp', alt: 'Luminen nelostie talviaamuna, puut kuurassa tien molemmin puolin' },
        bullets: [
          '<strong>Auto.</strong> Vakuutuksesta vastaavat auton omistaja ja haltija siitä päivästä, jona auto siirtyy heille (liikennevakuutuslaki 6 §). Vakuutusta ei tarvita, jos auto on poistettu liikennekäytöstä eikä sillä ajeta (8 §).',
          '<strong>Moottorikelkka.</strong> Liikennevakuutuksen on oltava voimassa aina, kun kelkalla ajetaan. Sääntö koskee myös metsää, jäätä ja omaa pihaa (Liikennevakuutuskeskus).',
          '<strong>Korvaukset.</strong> Liikennevakuutus korvaa yleensä henkilövahingot myös vahingon aiheuttajalle. Jos aiheutat vahingon itse, oman auton tai kelkan vauriot korvaa vain vapaaehtoinen kasko (Liikennevakuutuskeskus).',
          '<strong>Puuttuva vakuutus.</strong> Vakuuttamattomalla ajoneuvolla ei saa ajaa. Liikennekäyttöön rekisteröidystä ajoneuvosta peritään lisäksi korotettu maksu vakuuttamattomalta ajalta (Liikennevakuutuskeskus).',
        ],
      },
      {
        id: 'koti',
        kicker: 'Kotivakuutus',
        h2: 'Onko kotivakuutus pakollinen? Vuokralla yleensä on.',
        image: { src: '/images/housing-rovaniemi-card-talvikatu.webp', alt: 'Kerrostaloja ja kävelijöitä lumisella kadulla Rovaniemellä tammikuussa' },
        paras: [
          'Laki ei velvoita ottamaan kotivakuutusta, mutta useimmat vuokranantajat edellyttävät sitä. InfoFinland suosittelee vakuutusta, vaikka sopimus ei sitä vaatisi, ja neuvoo pitämään sen voimassa koko asumisen ajan.',
          'Ilman vakuutusta maksat aiheuttamasi vesivahingon korjauksen itse, ja lasku voi olla monta kymmentä tuhatta euroa (InfoFinland). Rovaniemellä opiskelija-asuntoja vuokraava DAS kehottaa uusia asukkaitaan hankkimaan kotivakuutuksen.',
          'Vanha kotivakuutus ei välttämättä siirry uuteen osoitteeseen itsestään. Kysy yhtiöstäsi, korvaako se muuton aikana sattuneet vahingot ja mistä päivästä uuden vakuutuksen on alettava.',
        ],
      },
      {
        id: 'porokolari',
        kicker: 'Porokolari',
        h2: 'Porokolarin jälkeen soitetaan aina 112.',
        bullets: [
          'Porokolareita sattuu tuhansia vuodessa, eniten marraskuussa (Liikennevakuutuskeskus).',
          'Soita hätäkeskukseen aina, kun kolhaiset poroa, vaikka se jatkaisi matkaansa. Aseta varoituskolmio tielle ja merkitse paikka näkyvästi (Paliskuntain yhdistys).',
          'Poron omistajan menetyksen korvaa Liikennevakuutuskeskus. Omaan autoon tulleet vauriot voi saada korvatuksi kaskosta. Tarkista ehdoista, että eläintörmäykset ja myös poro kuuluvat siihen.',
        ],
      },
      {
        id: 'terveys',
        kicker: 'Terveys ja tapaturmat',
        h2: 'Julkiseen hoitoon et tarvitse omaa vakuutusta.',
        bullets: [
          '<strong>Terveysasema ja sairaala.</strong> Voit käyttää julkisia terveyspalveluja, kun sinulla on kotikunta Suomessa. Ilman kotikuntaa oikeus voi syntyä esimerkiksi työn perusteella, ja sitä haetaan erikseen (InfoFinland). Lapissa palvelut järjestää Lapin hyvinvointialue.',
          '<strong>Työpaikka.</strong> Työnantajan on vakuutettava sinut työtapaturmien varalta. Vapaa-aika kuuluu mukaan vain, jos työnantaja on ottanut siihen erillisen vakuutuksen (Tapaturmavakuutuskeskus).',
          '<strong>Tapaturma- ja matkavakuutus</strong> ovat vapaaehtoisia. Ensimmäinen korvaa tapaturman hoito- ja lääkekuluja, toinen on tarkoitettu matkoille (Info Pohjola).',
          '<strong>Yksityinen sairauskuluvakuutus</strong> on yleensä vapaaehtoinen lisä lakisääteisen sairausvakuutuksen päälle (Info Pohjola).',
          '<strong>Opiskelijan oleskelulupa.</strong> Kun haet lupaa opintoja varten, tarvitset yksityisen vakuutuksen, joka korvaa sairaus- ja lääkekulut. Kela-kortti tai eurooppalainen sairaanhoitokortti käy sen sijasta (Maahanmuuttovirasto).',
        ],
      },
      {
        id: 'ulkomailta',
        kicker: 'Muutto ulkomailta',
        h2: 'Tilapäisesti asuva saa yleensä kotivakuutuksen.',
        image: { src: '/images/housing-kittila-airport.webp', alt: 'Kittilän lentoaseman terminaali kesäpäivänä' },
        paras: [
          'Useimmat yhtiöt myöntävät tapaturma- tai sairauskuluvakuutuksen vain, jos asut Suomessa vakituisesti tai kuulut Suomen sosiaaliturvaan. Kotivakuutuksen saa yleensä myös tilapäisesti asuva. Vaatimukset ovat yhtiöiden omia, joten kysy ne ennen muuttoa (Info Pohjola).',
          'Jos ostat auton toisesta ETA-maasta ja tuot sen Suomeen, vakuuta se heti, kun olet hyväksynyt toimituksen. Velvollisuus alkaa jo ennen kuin auto on rekisteröity Suomessa (liikennevakuutuslaki 6 §).',
          'Henkilötunnuksen, verokortin ja pankkitilin hankkimiseen saat ohjeet sisarsivustoltamme <a href="https://laplandwork.com/fi/moving-to-finland/" target="_blank" rel="noopener">laplandwork.comista</a>.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Mitä jos vuokralaisella ei ole kotivakuutusta?',
        a: 'Jos vuokrasopimus vaatii vakuutuksen, sinun on otettava se. Ilman vakuutusta maksat aiheuttamasi vahingon itse, ja vesivahingossa lasku voi olla monta kymmentä tuhatta euroa (InfoFinland).',
      },
      {
        q: 'Onko moottorikelkan vakuutus pakollinen?',
        a: 'Kyllä. Liikennevakuutuksen on oltava voimassa aina, kun kelkalla ajetaan, myös maastossa ja omalla pihalla (Liikennevakuutuskeskus). Kasko on vapaaehtoinen.',
      },
      {
        q: 'Korvaako liikennevakuutus porokolarin?',
        a: 'Poron omistaja saa korvauksen Liikennevakuutuskeskukselta. Oman auton vaurioihin tarvitset kaskon, jonka ehdoissa poro on mukana.',
      },
      {
        q: 'Tarvitseeko Lapissa yksityisen sairauskuluvakuutuksen?',
        a: 'Yleensä ei. Kun sinulla on kotikunta Suomessa, voit käyttää julkisia terveyspalveluja (InfoFinland). Opiskelija tarvitsee yksityisen vakuutuksen oleskelulupaa varten, ellei hänellä ole Kela-korttia tai eurooppalaista sairaanhoitokorttia (Maahanmuuttovirasto).',
      },
    ],
    sources: sources('fi'),
  },
  en: {
    metaTitle: 'Home, Car and Health Insurance in Finland for New Residents',
    metaDescription:
      'Motor liability insurance is mandatory for cars and snowmobiles in Finland. Home insurance is not required by law, but most landlords ask for it.',
    breadcrumb: 'Insurance',
    hero: {
      eyebrow: 'Insurance',
      title: 'Insurance when you move to Lapland',
      subtitle: 'The law requires one policy and landlords usually ask for another. The rest is usually up to you.',
    },
    checked: 'Checked 22 December 2026',
    modified: '2026-12-22',
    authorNote:
      'The obligation to insure is checked against the Motor Liability Insurance Act and the Finnish Motor Insurers’ Centre, tenancy rules against InfoFinland, and health care against InfoFinland, the Finnish Immigration Service and the Finnish Workers’ Compensation Center. Checked 22 December 2026.',
    intro: [
      'Lapland adds two reasons to think about insurance that you rarely meet further south. A reindeer can be standing behind the next bend, and there is often a snowmobile in the yard.',
      'This page explains which policies are mandatory in Finland and what the others are for. We do not advise on choosing a policy. For that, contact the <a href="https://www.fine.fi/en/" target="_blank" rel="noopener">Finnish Financial Ombudsman Bureau FINE</a>.',
    ],
    sections: [
      {
        id: 'vehicle',
        kicker: 'Car insurance',
        h2: 'Cars and snowmobiles must be insured.',
        image: { src: '/images/insurance-talvitie-nelostie.webp', alt: 'Highway 4 covered in snow on a winter morning, frosted trees on both sides' },
        bullets: [
          '<strong>Car.</strong> The owner and the holder must insure the car from the day it becomes theirs (Motor Liability Insurance Act, section 6). No insurance is needed if the car has been taken out of traffic use and is not driven (section 8).',
          '<strong>Snowmobile.</strong> Motor liability insurance has to be valid whenever the snowmobile is driven, and that includes forests, lake ice and your own yard (Finnish Motor Insurers’ Centre).',
          '<strong>What it covers.</strong> Motor liability insurance usually pays for injuries, including those of the driver at fault. If you cause the accident, damage to your own car or snowmobile is covered only by voluntary comprehensive insurance, called kasko in Finnish (Finnish Motor Insurers’ Centre).',
          '<strong>No insurance.</strong> An uninsured vehicle must not be driven. If it is registered for road use, you also pay an increased fee for the time it was uninsured (Finnish Motor Insurers’ Centre).',
        ],
      },
      {
        id: 'home',
        kicker: 'Home insurance',
        h2: 'Is home insurance mandatory in Finland? For tenants, usually yes.',
        image: { src: '/images/housing-rovaniemi-card-talvikatu.webp', alt: 'Apartment blocks and people walking on a snowy street in Rovaniemi in January' },
        paras: [
          'No law requires home insurance, but most landlords do. InfoFinland recommends it even when the agreement does not ask for it, and advises keeping it active for as long as you live in the home.',
          'Without insurance you pay for any water damage you cause, and the bill can run to tens of thousands of euros (InfoFinland). In Rovaniemi the student housing foundation DAS tells its new residents to get home insurance.',
          'An old policy does not necessarily follow you to a new address. Ask your insurer whether it covers damage during the move and from which day the new policy has to start.',
        ],
      },
      {
        id: 'collision',
        kicker: 'Reindeer collisions',
        h2: 'After hitting a reindeer, always call 112.',
        bullets: [
          'There are thousands of reindeer collisions in Finland every year, and November is the worst month (Finnish Motor Insurers’ Centre).',
          'Call the emergency number every time you hit a reindeer, even if it walks away. Put out a warning triangle and mark the spot clearly (Reindeer Herders’ Association).',
          'The Finnish Motor Insurers’ Centre compensates the owner of the reindeer. Damage to your own car may be covered by comprehensive insurance. Check that the terms include animal collisions and reindeer.',
        ],
      },
      {
        id: 'health',
        kicker: 'Health and accidents',
        h2: 'You do not need insurance for public health care.',
        bullets: [
          '<strong>Health centre and hospital.</strong> You can use public health services once you have a municipality of residence in Finland. Without one you may still have the right through work, for example, and you apply for it separately (InfoFinland). In Lapland the services are run by the wellbeing services county, Lapha.',
          '<strong>At work.</strong> Your employer must insure you against accidents at work. Free time is included only if the employer has added separate cover for it (Finnish Workers’ Compensation Center).',
          '<strong>Accident and travel insurance</strong> are voluntary. The first covers treatment and medicine after an accident, the second is meant for trips (Info Norden).',
          '<strong>Private health insurance</strong> is usually a voluntary addition to the statutory health insurance (Info Norden).',
          '<strong>Residence permit for studies.</strong> To get one, you need private insurance that covers medical and pharmaceutical expenses. A Kela card or a European Health Insurance Card is accepted instead (Finnish Immigration Service).',
        ],
      },
      {
        id: 'abroad',
        kicker: 'Moving from abroad',
        h2: 'Temporary residents can usually get home insurance.',
        image: { src: '/images/housing-kittila-airport.webp', alt: 'The terminal of Kittilä Airport on a summer day' },
        paras: [
          'Most insurers grant accident or private health insurance only if you live in Finland permanently or are covered by Finnish social security. Home insurance is usually available to temporary residents too. Each company sets its own conditions, so ask before you move (Info Norden).',
          'If you buy a car in another EEA country and bring it to Finland, insure it as soon as you have accepted the delivery. The obligation starts before the car is registered in Finland (Motor Liability Insurance Act, section 6).',
          'How to get a personal identity code, a tax card and a bank account is explained on our sister site <a href="https://laplandwork.com/moving-to-finland/" target="_blank" rel="noopener">laplandwork.com</a>.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What happens if a tenant has no home insurance?',
        a: 'If your tenancy agreement requires it, you must take it out. Without insurance you pay for the damage you cause, and water damage can cost tens of thousands of euros (InfoFinland).',
      },
      {
        q: 'Is snowmobile insurance mandatory in Finland?',
        a: 'Yes. Motor liability insurance must be valid whenever the snowmobile is driven, also off-road and in your own yard (Finnish Motor Insurers’ Centre). Comprehensive cover is voluntary.',
      },
      {
        q: 'Does car insurance cover a reindeer collision?',
        a: 'The owner of the reindeer is compensated by the Finnish Motor Insurers’ Centre. For damage to your own car you need comprehensive insurance with terms that include reindeer.',
      },
      {
        q: 'Do I need private health insurance in Lapland?',
        a: 'Usually not. Once you have a municipality of residence in Finland, you can use public health services (InfoFinland). Students need private insurance for a residence permit unless they have a Kela card or a European Health Insurance Card (Finnish Immigration Service).',
      },
    ],
    sources: sources('en'),
  },
};
