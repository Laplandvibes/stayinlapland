import type { HousingCopyMap } from './types';
import { pickSources } from './sources';

const SOURCES = [
  'yle2017', 'yle2023', 'yle2026yllas', 'kesko2026', 'yle2026rovaniemi', 'yle2025das',
  'tkVaesto', 'kittila', 'inari', 'sodankyla', 'rakli', 'dvv',
] as const;

export const SEASONAL: HousingCopyMap = {
  fi: {
    metaTitle: 'Kausityö Lapissa, näin löydät asunnon kaudeksi',
    metaDescription:
      'Missä kausityöntekijä asuu Levillä, Ylläksellä, Saariselällä ja Rovaniemellä? Työnantajan asunto, kausivuokra tai kunnan asunto, ja mitä kysyä ensin.',
    breadcrumb: 'Kausityöntekijälle',
    hero: {
      eyebrow: 'Kausityö talvella ja kesällä',
      title: 'Missä kausityöntekijä\u00a0asuu?',
      subtitle:
        'Työnantajan asunto, loma-asunto kausivuokralla tai kunnan vuokra-asunto. Tunturikeskuksissa asunnoista on pulaa, joten hoida asunto ennen kuin otat työn vastaan.',
    },
    authorNote:
      'Asuntopulan luvut Ylen ja Keskon uutisista vuosilta 2017–2026, hakukanavat kuntien omilta sivuilta. Avoimet työpaikat ovat sisarsivustolla laplandwork.com.',
    intro: [
      'Leville palkataan talveksi reilut 2 000 kausityöntekijää, arvioi Levin Matkailu jo vuonna 2017 (Yle 25.10.2017). Asunnoista on yhä pulaa. Keväällä 2023 Yle kertoi Levin ja Ylläksen työntekijöistä, jotka asuvat loma-asunnoissa eivätkä voi ilmoittaa sinne osoitettaan.',
      'Äkäslompolossa K-Market Jounin Kaupan kauppiaat rakennuttavat kolme rivitaloa omille työntekijöilleen, koska asuntoja on liian vähän (Yle 16.6.2026). Kauppa palkkaa noin 20 kausityöntekijää vuodessa, ja noin puolet heistä tarvitsee vuokra-asunnon (Kesko 17.6.2026).',
      'Rovaniemellä rekrytointiyhtiö Career.fi toi Lappiin noin 250 työntekijää ja majoitti heidät kymmeneen eri paikkaan. Yhtiön mukaan asuntojen löytäminen on ”aikamoinen show joka vuosi” (Yle 9.3.2026).',
    ],
    sections: [
      {
        id: 'kolme-tapaa',
        kicker: 'Kolme tapaa asua kausi',
        h2: 'Työnantajan asunto, kausivuokra vai kunnan asunto.',
        cards: [
          {
            title: '1. Työnantajan asunto',
            body:
              'Yleisin ratkaisu hiihtokeskuksissa. Työnantaja vuokraa rivitaloja, mökkejä ja loma-asuntoja henkilökunnalle koko kaudeksi, ja vuokra peritään palkasta. Katto on valmiina, kun saavut, mutta asunto loppuu, kun työ loppuu.',
          },
          {
            title: '2. Loma-asunto kausivuokralla',
            body:
              'Halpaa kesällä, kallista talvella. Levillä sama 80 neliön asunto maksoi toukokuusta marraskuuhun 750 euroa kuukaudessa ja sesongissa 2 000 euroa viikossa. Lomahuoneistoon ei saa virallista osoitetta (Yle 25.5.2023).',
          },
          {
            title: '3. Kunnan vuokra-asunto',
            body:
              'Kysy Kittilän Vuokrataloilta, Inarin Vuokra-asunnoilta (yli 500 asuntoa) ja Sodankylän Asentopuulaakilta (noin 720 asuntoa). Jätä hakemus kesällä ennen kauden alkua ja kysy, kuinka kauan se on voimassa.',
          },
        ],
      },
      {
        id: 'paikkakunnat',
        kicker: 'Paikkakunnat',
        h2: 'Sama pula, eri ratkaisut.',
        band: true,
        cards: [
          {
            title: 'Levi ja Kittilä',
            image: { src: '/images/housing-levi-keskusta-card.webp', alt: 'Levin keskustan puurakennuksia kesäpäivänä' },
            body:
              'Työnantajat vuokraavat rivitaloja henkilökunnalle koko kaudeksi, ja loput etsivät asuntonsa Levin asuntohaun Facebook-ryhmästä. Kunnan yhtiöllä on asuntoja Kittilän kirkonkylässä ja Levin Sirkassa.',
            href: 'https://kittila.fi/asuminen-ja-ymparisto/asuminen/vuokra-asunnot',
            linkLabel: 'Kunnan vuokra-asunnot',
            event: 'kittila',
          },
          {
            title: 'Ylläs, Äkäslompolo ja Ylläsjärvi',
            image: { src: '/images/housing-seasonal-card-yllas-tunturi.webp', alt: 'Ylläs Äkäslompolon järven takaa syyskuun aamuna' },
            body:
              'Jounin Kaupan kolmen rivitalon piti valmistua marras- tai joulukuussa 2026. Niissä on yksiöitä, soluasuntoja ja perheasuntoja, ja jokaisessa on sauna (Kesko 17.6.2026). Kolarin kunnan asunnot ovat käytännössä aina varattuja.',
            href: '/rentals/kolari-yllas',
            linkLabel: 'Asunnot Kolarissa ja Ylläksellä',
            event: 'yllas',
          },
          {
            title: 'Saariselkä ja Ivalo',
            image: { src: '/images/housing-saariselka-hirsitalot.webp', alt: 'Hirsirakennuksia Saariselällä marraskuussa' },
            body:
              'Kunnan yhtiöllä on asuntoja sekä Saariselällä että Ivalossa, ja kunnan sivulla on lista yksityisistä vuokranantajista. Kysy jo haastattelussa, järjestääkö työnantaja asunnon.',
            href: 'https://www.inari.fi/fi/palvelut/asuminen.html',
            linkLabel: 'Kunnan lista asunnoista',
            event: 'inari',
          },
          {
            title: 'Rovaniemi',
            image: { src: '/images/housing-rovaniemi-lappia-card.webp', alt: 'Lappia-talo Rovaniemen keskustassa' },
            body:
              'Yksiöistä kilpailevat samaan aikaan opiskelijat, matkailijat ja kausityöntekijät. Opiskelija-asuntosäätiö DAS sai kesällä 2026 noin 550 kiireellistä hakemusta, ja lähes 90 prosenttia hakijoista halusi yksiön (Yle 27.7.2026).',
            href: '/rentals/rovaniemi',
            linkLabel: 'Vuokra-asunnot Rovaniemellä',
            event: 'rovaniemi',
          },
          {
            title: 'Ruka ja Kuusamo',
            image: { src: '/images/housing-ruka-kyla-card.webp', alt: 'Rukan kävelykylän aukio ja punainen näkötorni kesällä' },
            body:
              'Ruka ei ole Lapissa, mutta kausi ja pula ovat samat. Rukan ravintolayhtiö kasvoi talveksi reilusta 20 työntekijästä yli 80:een ja vuokrasi heille neljä loma-asuntoa marraskuusta toukokuuhun (Yle 25.10.2017).',
            href: 'https://yle.fi/a/3-9895965',
            linkLabel: 'Lue Ylen juttu',
            event: 'ruka',
          },
        ],
      },
      {
        id: 'kesa',
        kicker: 'Kesäkausi',
        h2: 'Kesä ei ole hiljainen.',
        paras: [
          'Kesällä töitä on Rovaniemen matkailussa, retkeilyalueilla, rakennustyömailla ja kaupoissa. Loma-asunnon saa kesällä kuukaudeksi kerrallaan. Levin esimerkissä se maksoi 750 euroa kuukaudessa toukokuusta marraskuuhun (Yle 25.5.2023).',
          'Talveksi rakennettu henkilöstöasunto on kesällä usein tyhjä. Rovaniemellä rekrytointiyhtiö toivoo saavansa samaan taloon talvella kausityöntekijät ja kesällä rakentajat ja urheilujoukkueet (Yle 9.3.2026).',
        ],
        image: {
          src: '/images/housing-jouninkauppa.webp',
          alt: 'K-Market Jounin Kaupan julkisivu Äkäslompolossa kesällä',
          caption:
            'K-Market Jounin Kauppa, Äkäslompolo, heinäkuu 2026. Kauppiaat rakennuttavat kolme rivitaloa työntekijöilleen (Kesko 17.6.2026).',
          ratio: '4/3',
        },
      },
      {
        id: 'kysy',
        kicker: 'Ennen allekirjoitusta',
        h2: 'Kysy nämä työnantajalta.',
        bullets: [
          'Sisältyykö asunto työsuhteeseen vai vuokraatko sen erikseen? Paljonko palkasta lähtee, ja näkyykö se palkkalaskelmassa?',
          'Saatko oman huoneen vai jaatko sen? Montako ihmistä asunnossa on, ja onko sinulla oma lukko?',
          'Mitä sopimukselle tapahtuu, jos työsuhde päättyy ennen kauden loppua tai jatkuu sen yli?',
          'Voitko ilmoittaa asunnon osoitteeksesi? Muuttoilmoitus tehdään viimeistään viikon kuluttua muutosta, ja loma-asuntoon se ei usein onnistu.',
          'Kuka maksaa sähkön, veden ja netin?',
          'Miten pääset töihin ilman autoa? Kysy matkan pituus sekä bussin ja hiihtobussin vuorot.',
          'Pitääkö maksaa vakuus, ja milloin saat sen takaisin? Lain mukaan se palautetaan 14 päivässä vuokrasuhteen päättymisestä (Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Järjestääkö työnantaja kausityöntekijälle asunnon Levillä?',
        a: 'Usein, mutta ei aina eikä ilmaiseksi. Työnantajat vuokraavat rivitaloja ja loma-asuntoja henkilökunnalle koko kaudeksi ja perivät vuokran palkasta. Pyydä tarjous kirjallisena ja katso, mitä asunnolle tapahtuu, jos työ päättyy.',
      },
      {
        q: 'Milloin asuntoa kannattaa alkaa etsiä talvikaudelle?',
        a: 'Kesällä. Hae kuntien vuokrayhtiöistä Kittilässä, Inarissa ja Sodankylässä ennen kautta. Levin esimerkissä loma-asunnon sai kuukausivuokralle vain toukokuusta marraskuuhun (Yle 25.5.2023).',
      },
      {
        q: 'Voinko asua loma-asunnossa koko kauden?',
        a: 'Voit, jos omistaja vuokraa sen koko kaudeksi. Virallista osoitetta loma-asuntoon ei kuitenkaan saa (Yle 25.5.2023).',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'Ensimmäiset yöt',
      h2: 'Ennen kuin avaimet ovat kädessä.',
      lead:
        'Kausi alkaa usein ennen kuin asunto vapautuu. Kumppanimme haku näyttää vapaat huoneet ja huoneistot päivän hinnoin.',
      chips: [
        { label: 'Levi', destination: 'Levi', sid: 'seasonal_first_nights_levi' },
        { label: 'Ylläs', destination: 'Äkäslompolo', sid: 'seasonal_first_nights_yllas' },
        { label: 'Saariselkä', destination: 'Saariselkä', sid: 'seasonal_first_nights_saariselka' },
        { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'seasonal_first_nights_rovaniemi' },
      ],
    },
    sources: pickSources('fi', SOURCES),
  },
  en: {
    metaTitle: 'Seasonal Worker Housing in Lapland. Levi, Ylläs, Saariselkä',
    metaDescription:
      'Where seasonal workers live at Levi, Ylläs, Saariselkä and Rovaniemi. Staff housing, a seasonal lease or a municipal flat, and what to ask before you sign.',
    breadcrumb: 'Seasonal workers',
    hero: {
      eyebrow: 'Seasonal work, winter and summer',
      title: 'Where do seasonal workers live?',
      subtitle:
        'A shared staff flat, a holiday apartment on a seasonal lease or a municipal rental. The ski resorts are short of housing, and this is how people live with it.',
    },
    authorNote:
      'Shortage figures from Yle and Kesko news 2017–2026, search channels from the municipalities’ own pages. Our sister site laplandwork.com handles the jobs themselves.',
    intro: [
      'Kristiina Kukkohovi, managing director of Levin Matkailu Oy, estimated back in 2017 that the Levi tourist area hires just over 2,000 seasonal workers for the winter season. She said the housing shortage was becoming a big problem in every Lapland resort (Yle, 25 Oct 2017). It has not eased. In spring 2023 Yle reported on Levi and Ylläs workers living in holiday apartments where they cannot register an address.',
      'In June 2026 the owners of K-Market Jounin Kauppa in Äkäslompolo decided to build three row houses for their own staff, because there are too few flats and rents have climbed high (Yle, 16 Jun 2026). The shop employs about 20 seasonal workers a year, and roughly half of them need a rented home (Kesko, 17 Jun 2026).',
      'In Rovaniemi the recruitment company Career.fi brought about 250 workers to Lapland and housed them in some ten different places. Two Estonian workers spent two winters living with the family of the company’s growth director after pipe replacement work began in their rental flat. Finding housing is “quite a show every year” (Yle, 9 Mar 2026).',
    ],
    sections: [
      {
        id: 'three-ways',
        kicker: 'Three ways to live a season',
        h2: 'Staff housing, a seasonal lease or a municipal flat.',
        cards: [
          {
            title: '1. Staff housing',
            body:
              'This is the most common answer in the ski resorts. The employer rents row houses, cabins and holiday apartments for staff for the whole season and takes the rent from your pay. At Ruka a restaurant group was already renting four holiday properties from November to May for its staff in 2017 (Yle, 25 Oct 2017). The upside is that a roof is ready when you arrive. The risk is that you lose the flat when the job ends.',
          },
          {
            title: '2. A holiday apartment on a seasonal lease',
            body:
              'An 80 m² alpine-style flat at Levi cost €750 a month from May to November, €2,000 a week in high season and €1,650 a month year-round (Yle, 25 May 2023). Cheap in summer, impossible in winter. You also cannot get an official address at a holiday apartment (Yle, 25 May 2023).',
          },
          {
            title: '3. A municipal rental',
            body:
              'Kittilän Vuokratalot Oy, Inarin Vuokra-asunnot Oy (over 500 flats in Ivalo, Inari and Saariselkä) and Asentopuulaaki in Sodankylä (about 720 flats). Apply in summer before the season starts; ask the company how long an application stays valid.',
          },
        ],
      },
      {
        id: 'places',
        kicker: 'Places',
        h2: 'Same shortage, different fixes.',
        band: true,
        cards: [
          {
            title: 'Levi and Kittilä',
            image: { src: '/images/housing-levi-keskusta-card.webp', alt: 'Wooden buildings in the centre of Levi on a summer day' },
            body:
              'Kittilä’s population grew 2.0 percent in 2025, the second-fastest growth of any Lapland municipality after Pelkosenniemi’s 2.4 percent (Statistics Finland). Employers rent row houses for staff for the whole season, and everyone else searches the Levi housing group on Facebook. Kittilän Vuokratalot Oy lists flats both in Kittilä village and in Sirkka at Levi.',
            href: 'https://kittila.fi/asuminen-ja-ymparisto/asuminen/vuokra-asunnot',
            linkLabel: 'Kittilän Vuokratalot Oy',
            event: 'kittila',
          },
          {
            title: 'Äkäslompolo and Ylläsjärvi at Ylläs',
            image: { src: '/images/housing-seasonal-card-yllas-tunturi.webp', alt: 'Ylläs seen across the lake at Äkäslompolo on a September morning' },
            body:
              'Shopkeepers are building for themselves. Jounin Kauppa’s three row houses are due in November–December 2026 as things stand, with studios, two-bedroom flats meant for sharing and three-bedroom family flats, each with a sauna (Kesko, 17 Jun 2026). The village’s first modular building was almost finished in October 2025 (Yle, 16 Jun 2026).',
            href: 'https://www.kesko.fi/media/uutiset-ja-tiedotteet/uutiset/2026/lapin-asuntopulaa-ratkomassa-k-market-jounin-kaupan-kauppiaat-rakennuttavat-kolme-rivitaloa-tyontekijoilleen/',
            linkLabel: 'Kesko, 17 Jun 2026',
            event: 'yllas',
          },
          {
            title: 'Saariselkä and Ivalo',
            image: { src: '/images/housing-saariselka-hirsitalot.webp', alt: 'Log buildings in Saariselkä in November' },
            body:
              'The municipal company Inarin Vuokra-asunnot Oy has flats in both Saariselkä and Ivalo, and the municipality’s page lists private landlords and the Sodankylä–Inari–Utsjoki Facebook group. Ask at the interview whether the employer provides housing.',
            href: 'https://www.inari.fi/fi/palvelut/asuminen.html',
            linkLabel: 'inari.fi: Housing',
            event: 'inari',
          },
          {
            title: 'Rovaniemi',
            image: { src: '/images/housing-rovaniemi-lappia-card.webp', alt: 'Lappia House in the centre of Rovaniemi' },
            body:
              'Students, tourists and seasonal workers compete for the same studios at the same time. In summer 2026 the student housing foundation DAS received about 550 urgent applications, 15 percent more than a year earlier, and nearly 90 percent of applicants wanted a studio (Yle, 27 Jul 2026).',
            href: 'https://yle.fi/a/74-20213937',
            linkLabel: 'Yle, 9 Mar 2026: Rovaniemi housing shortage',
            event: 'rovaniemi',
          },
          {
            title: 'Ruka and Kuusamo',
            image: { src: '/images/housing-ruka-kyla-card.webp', alt: 'The square and red lookout tower in Ruka pedestrian village in summer' },
            body:
              'Ruka is in Northern Ostrobothnia, not Lapland, but the season and the shortage are the same. In 2017 Ruka’s restaurant group grew from just over 20 permanent staff to over 80 in winter and rented four holiday properties for staff from November to May (Yle, 25 Oct 2017).',
            href: 'https://yle.fi/a/3-9895965',
            linkLabel: 'Yle, 25 Oct 2017',
            event: 'ruka',
          },
        ],
      },
      {
        id: 'summer',
        kicker: 'The summer season',
        h2: 'Summer is not quiet.',
        paras: [
          'Summer work in Lapland is a season of its own. It comes from Rovaniemi’s year-round tourism, the hiking areas, construction sites and the shops’ summer peak. In summer, holiday apartments are let by the month (€750 a month from May to November in the Levi example, Yle, 25 May 2023).',
          'In Rovaniemi a recruitment company’s growth director hopes to put seasonal workers under one roof in winter and construction workers and sports teams there in summer (Yle, 9 Mar 2026). For a summer arrival that is good news, because staff housing built for winter stands empty in summer.',
        ],
        image: {
          src: '/images/housing-jouninkauppa.webp',
          alt: 'The front of the K-Market Jounin Kauppa store in Äkäslompolo in summer',
          caption:
            'K-Market Jounin Kauppa, Äkäslompolo, July 2026. The owners are building three row houses for their staff (Kesko, 17 Jun 2026).',
          ratio: '4/3',
        },
      },
      {
        id: 'ask',
        kicker: 'Before you sign',
        h2: 'Ask your employer these questions.',
        bullets: [
          'Is the flat part of the employment package or a separate lease? How much comes off your pay, and does it show on the payslip?',
          'Your own room or shared? How many people in the flat, and is there a lock on your door?',
          'What happens to the lease if the job ends before the season does, or continues past it?',
          'Can you register your address there? The change-of-address notification to DVV is due within a week of moving, and a holiday apartment often will not qualify.',
          'Who pays for electricity, water and the internet?',
          'How do you get to work without a car? Ask about the distance, the bus and the ski bus.',
          'Is there a deposit, and when is it returned? By law, from 1 October 2026 it must be returned within 14 days of the tenancy ending (Rakli).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the employer provide housing for seasonal workers at Levi?',
        a: 'Often, but not always and not for free. Employers rent row houses and holiday apartments for staff for the whole season and take the rent from your pay. Get the offer in writing and check what happens to the flat if the job ends.',
      },
      {
        q: 'When should I start looking for winter-season housing?',
        a: 'In summer. Apply to the municipal housing companies (Kittilä, Inari, Sodankylä) before the season, and in the Levi example a holiday apartment could be rented by the month only from May to November (Yle, 25 May 2023).',
      },
      {
        q: 'Can I live in a holiday apartment for the whole season?',
        a: 'Yes, if the owner offers a seasonal lease, but you cannot get an official address at a holiday apartment (Yle, 25 May 2023).',
      },
    ],
    cta: {
      partner: 'hotels',
      kicker: 'The first nights',
      h2: 'Before the keys are in your hand.',
      lead:
        'The season often starts before the flat is free. Our partner search shows available rooms and apartments at today’s prices.',
      chips: [
        { label: 'Levi', destination: 'Levi', sid: 'seasonal_first_nights_levi' },
        { label: 'Ylläs', destination: 'Äkäslompolo', sid: 'seasonal_first_nights_yllas' },
        { label: 'Saariselkä', destination: 'Saariselkä', sid: 'seasonal_first_nights_saariselka' },
        { label: 'Rovaniemi', destination: 'Rovaniemi', sid: 'seasonal_first_nights_rovaniemi' },
      ],
    },
    sources: pickSources('en', SOURCES),
  },
};
