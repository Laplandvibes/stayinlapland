import type { HousingCopyMap } from './types';
import { pickSources } from './sources';

const SOURCES = [
  'tkVuokrat', 'tkSahko', 'tkPolttoaine', 'kela', 'kuntaliitto', 'perusopetuslaki', 'lvDrive', 'yle2023',
] as const;

export const COST: HousingCopyMap = {
  fi: {
    metaTitle: 'Elinkustannukset Lapissa, vuokra, sähkö, bensa ja tuet',
    metaDescription:
      'Mitä kuukausi Lapissa maksaa? Neliövuokrat Rovaniemellä ja muualla Lapissa, sähkö, polttoaine, Kelan asumistuen katot ja päiväkotimaksut esimerkein.',
    breadcrumb: 'Elinkustannukset',
    hero: {
      eyebrow: 'Elinkustannukset Lapissa',
      title: 'Mitä eläminen Lapissa maksaa?',
      subtitle:
        'Vuokra on Lapissa halvempi kuin muualla Suomessa, auto ja lämmitys taas maksavat enemmän. Näin kuukauden menot koostuvat.',
    },
    authorNote:
      'Kaikki luvut ovat Tilastokeskuksen, Kelan ja Kuntaliiton julkaisuista. Esimerkit on laskettu näistä luvuista, ja kaava näkyy.',
    intro: [
      'Elinkustannuksissa on kaksi Lappia. Rovaniemi on yliopistokaupunki, jonka yksiöistä kilpailevat opiskelijat ja matkailijat. Tunturikeskuksissa hinta seuraa kautta. Rannikolla ja pienissä kunnissa asuminen on halvinta, mutta ilman autoa ei pärjää.',
      'Alla ovat vuokra, sähkö, liikkuminen ja lapset, eli ne menot, joista kuukauden budjetti yleensä koostuu. Ruoan hinnasta ei ole omaa tilastoa Lapista, joten sitä ei tässä arvata.',
    ],
    sections: [
      {
        id: 'vuokra',
        kicker: 'Vuokra',
        h2: 'Lapissa neliö maksaa vähemmän kuin koko maassa.',
        table: {
          caption: 'Keskivuokra €/m²/kk, heinä-, elo- ja syyskuu 2026',
          head: ['', 'Rovaniemi', 'Lappi (maakunta)', 'Koko maa'],
          rows: [
            ['Yksiöt', '18,63', '17,25', '20,49'],
            ['Kaksiot', '14,40', '12,87', '15,07'],
            ['Kolmiot ja isommat', '12,29', '11,08', '13,98'],
            ['Kaikki asunnot', '14,63', '13,14', '15,99'],
          ],
          foot: 'Tilastokeskus, taulukko 15fa, vapaarahoitteiset vuokra-asunnot.',
        },
        paras: [
          '<strong>Esimerkkejä.</strong> 30 neliön yksiö maksaa Rovaniemellä noin 560 euroa kuukaudessa (18,63 × 30) ja 50 neliön kaksio noin 720 euroa (14,40 × 50). Lapin keskihinnalla 75 neliön kolmio on noin 830 euroa (11,08 × 75).',
          'Tunturikeskusten talvi on poikkeus. Levin keskustan lähellä sama 80 neliön asunto maksoi toukokuusta marraskuuhun 750 euroa kuukaudessa, sesongissa 2 000 euroa viikossa ja ympäri vuoden vuokrattuna 1 650 euroa kuukaudessa (Yle 25.5.2023).',
        ],
      },
      {
        id: 'sahko',
        kicker: 'Sähkö ja lämmitys',
        h2: 'Kilowattitunti maksaa saman, mutta niitä kuluu enemmän.',
        table: {
          caption: 'Sähkön kokonaishinta kotitalouksille, snt/kWh, kesäkuu 2026, koko maa',
          head: ['Vuosikulutus', 'Kokonaishinta'],
          rows: [
            ['1 000–2 499 kWh (pieni kerrostaloasunto)', '28,2'],
            ['2 500–4 999 kWh (kerrostalo- tai rivitaloasunto)', '23,7'],
            ['5 000–15 000 kWh (omakotitalo, ei sähkölämmitystä)', '17,9'],
            ['yli 15 000 kWh (sähkölämmitteinen talo)', '14,9'],
          ],
          foot: 'Tilastokeskus, sähkön hinta kuluttajatyypeittäin, taulukko 13rb. Hinta sisältää energian, siirron ja verot.',
        },
        paras: [
          '<strong>Esimerkkejä.</strong> Kerrostalon kaksio kuluttaa noin 3 500 kWh vuodessa, joten sähkö maksaa noin 830 euroa vuodessa eli 69 euroa kuukaudessa (3 500 × 0,237). Sähkölämmitteinen omakotitalo kuluttaa noin 18 000 kWh, ja lasku on noin 2 680 euroa vuodessa eli 223 euroa kuukaudessa (18 000 × 0,149).',
          'Hinta on koko maan keskiarvo. Lapissa lämmityskausi on pidempi kuin etelässä, joten sama talo kuluttaa täällä enemmän. Kysy edelliseltä asukkaalta tai vuokranantajalta viime vuoden kulutus. Se on paras arvio.',
        ],
      },
      {
        id: 'liikkuminen',
        kicker: 'Liikkuminen',
        h2: 'Tämä on se erä, joka Lapissa on isompi.',
        paras: [
          '95E10-bensiini maksoi kesäkuussa 2026 koko maassa keskimäärin 2,09 euroa litralta ja diesel 2,15 euroa (Tilastokeskus). Matkat ovat pitkiä. Kemistä Rovaniemelle on 118, Rovaniemeltä Ylläkselle 175 ja Sodankylästä Saariselälle 130 kilometriä.',
          '<strong>Esimerkki.</strong> Jos työmatka on 40 kilometriä päivässä, työpäiviä on 22 ja auto kuluttaa 7 litraa sadalla, bensiiniin menee noin 129 euroa kuukaudessa (880 km × 0,07 l × 2,09 €). Rovaniemen keskustassa pärjää ilman autoa, tunturikylässä ei.',
        ],
      },
      {
        id: 'asumistuki',
        kicker: 'Kelan asumistuki',
        h2: 'Mikä osa vuokrasta lasketaan mukaan.',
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
          foot: 'Kela, yleinen asumistuki 2026. Tuki on enintään 70 % hyväksyttävistä asumismenoista, ja alle 15 euron tukea ei makseta.',
        },
        paras: [
          '<strong>Esimerkki.</strong> Asut yksin Rovaniemellä ja vuokra on 600 euroa. Kela ottaa siitä huomioon enintään 447 euroa, joten tuki on enintään 313 euroa kuukaudessa (447 × 0,70). Tulot pienentävät sitä. Oman tukesi näet Kelan laskurista.',
        ],
      },
      {
        id: 'lapset',
        kicker: 'Lapset',
        h2: 'Päiväkoti tulojen mukaan, koulu ilmaiseksi.',
        bullets: [
          'Varhaiskasvatuksen ylin maksu on 1.8.2026 alkaen 335 euroa kuukaudessa lapselta, pienin perittävä 32 euroa ja toisesta lapsesta enintään 134 euroa (Kuntaliitto). Maksu riippuu perheen tuloista, joten pienituloisella se voi olla nolla.',
          'Esiopetus ja perusopetus ovat maksuttomia oppimateriaaleineen ja kouluaterioineen (perusopetuslaki 31 §). Yli viiden kilometrin koulumatkalle kunta järjestää kuljetuksen (32 §).',
        ],
      },
      {
        id: 'yhteenveto',
        kicker: 'Yhteenveto',
        h2: 'Mikä on halvempaa, mikä kalliimpaa.',
        band: true,
        cards: [
          {
            title: 'Vuokra on halvempi',
            body: 'Lapissa neliö maksaa keskimäärin 13,14 euroa, koko maassa 15,99 euroa. Rovaniemi on näiden välissä, 14,63 euroa (Tilastokeskus, heinä-, elo- ja syyskuu 2026).',
          },
          {
            title: 'Liikkuminen ja lämmitys maksavat enemmän',
            body: 'Matkat ovat pitkiä ja lämmityskausi samoin. Litra ja kilowattitunti maksavat saman kuin etelässä, mutta niitä kuluu enemmän.',
          },
          {
            title: 'Päiväkoti ja koulu maksavat saman',
            body: 'Maksut ovat samat koko maassa, ja koulu on maksuton. Lapsiperhe säästää Lapissa eniten vuokrassa.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Onko Rovaniemi kallis kaupunki asua?',
        a: 'Vuokrilla mitattuna ei. Rovaniemellä neliö maksaa keskimäärin 14,63 euroa ja koko maassa 15,99 euroa (Tilastokeskus, heinä-, elo- ja syyskuu 2026). Rovaniemi on halvempi kaikissa asuntokooissa. Nyt vapautuva yksiö maksaa Rovaniemellä 20,14 euroa neliöltä, koko maassa 21,11 euroa.',
      },
      {
        q: 'Paljonko yksin asuva tarvitsee kuukaudessa Rovaniemellä?',
        a: 'Laskimme vain sen, mihin on lähde. 30 neliön yksiö maksaa noin 560 euroa kuukaudessa (18,63 × 30), ja sähköön menee noin 42 euroa, jos kulutat 1 800 kWh vuodessa. Ruoka, netti, vakuutukset ja liikkuminen tulevat päälle.',
      },
      {
        q: 'Saanko asumistukea Lapissa?',
        a: 'Kyllä, samoin ehdoin kuin muualla Suomessa. Jos asut yksin Rovaniemellä, asumismenoista otetaan huomioon enintään 447 euroa kuukaudessa, muissa Lapin kunnissa 394 euroa. Tuki on enintään 70 prosenttia siitä (Kela 2026).',
      },
    ],
    sources: pickSources('fi', SOURCES),
  },
  en: {
    metaTitle: 'Cost of Living in Lapland: Rent, Electricity, Fuel',
    metaDescription:
      'What living in Finnish Lapland costs: rent per m² (Statistics Finland), electricity, fuel, Kela housing allowance and daycare fees, with worked examples.',
    breadcrumb: 'Cost of living',
    hero: {
      eyebrow: 'Cost of living in Lapland',
      title: 'What does living in Lapland cost?',
      subtitle:
        'Rent is cheaper in Lapland than in the rest of Finland; the car and the heating are dearer. This is how a monthly budget adds up.',
    },
    authorNote:
      'Every figure is from Statistics Finland, Kela or the Association of Finnish Municipalities; the examples are calculated from those figures and show their formula. No estimates.',
    intro: [
      'There are two Laplands when it comes to costs. Rovaniemi is a university city where students and tourists compete for the studios; in the ski resorts the price follows the season. On the coast and in the small municipalities housing is roomiest and cheapest, but you need a car.',
      'Below are the four main items in a monthly budget, which are rent, electricity, getting around and children. There is no Lapland-specific statistic on food prices, so we do not guess at one.',
    ],
    sections: [
      {
        id: 'rent',
        kicker: 'Rent',
        h2: 'Cheaper than the national average, except when it is not.',
        table: {
          caption: 'Average rent €/m²/month, free-market rental flats, 2026Q3',
          head: ['', 'Rovaniemi', 'Lapland (region)', 'Whole country'],
          rows: [
            ['Studios', '18.63', '17.25', '20.49'],
            ['Two-room flats', '14.40', '12.87', '15.07'],
            ['Three rooms or more', '12.29', '11.08', '13.98'],
            ['All flats', '14.63', '13.14', '15.99'],
          ],
          foot: 'Statistics Finland, rents 2026Q3, table 15fa.',
        },
        paras: [
          '<strong>Examples.</strong> A 30 m² studio in Rovaniemi costs about €560 a month (18.63 × 30), a 50 m² two-room flat in Rovaniemi about €720 (14.40 × 50) and a 75 m² three-room flat at the Lapland regional average about €830 (11.08 × 75).',
          'The exception is winter in the ski resorts. Near the centre of Levi an 80 m² alpine-style flat cost €750 a month from May to November but €2,000 a week in high season (Yle, 25 May 2023). A year-round lease on the same flat was €1,650 a month. The resort price is not the Lapland price.',
        ],
      },
      {
        id: 'electricity',
        kicker: 'Electricity and heating',
        h2: 'A kilowatt-hour costs the same, you just use more of them.',
        table: {
          caption: 'Total price of electricity for households, cents/kWh, June 2026, whole country',
          head: ['Annual consumption', 'Total price'],
          rows: [
            ['1,000–2,499 kWh (small flat)', '28.2'],
            ['2,500–4,999 kWh (flat or row house)', '23.7'],
            ['5,000–15,000 kWh (detached house, no electric heating)', '17.9'],
            ['over 15,000 kWh (electrically heated house)', '14.9'],
          ],
          foot: 'Statistics Finland, price of electricity by type of consumer, table 13rb. Price includes energy, transmission and taxes.',
        },
        paras: [
          '<strong>Examples.</strong> A two-room flat using 3,500 kWh a year costs 3,500 × 0.237 = about €830 a year, or €69 a month. An electrically heated detached house using 18,000 kWh costs 18,000 × 0.149 = about €2,680 a year, or €223 a month.',
          'The price is a national average. Lapland’s heating season is longer than the south’s, so the same house uses more kilowatt-hours here. Ask the previous tenant or the landlord for last year’s consumption, because it is the best estimate you will get.',
        ],
      },
      {
        id: 'getting-around',
        kicker: 'Getting around',
        h2: 'This is the item that costs more in Lapland.',
        paras: [
          '95E10 petrol averaged €2.09 a litre across Finland in June 2026 and diesel €2.15 (Statistics Finland). Distances from the LaplandVibes driving routes: Kemi–Rovaniemi 118 km, Rovaniemi–Ylläs 175 km, Sodankylä–Saariselkä 130 km.',
          '<strong>Example.</strong> A 40 km daily commute on 22 working days at 7 l/100 km comes to 880 km × 0.07 l/km × €2.09 = about €129 a month in petrol. In central Rovaniemi you can live without a car. In a fell village the car is part of the rent even if the lease does not say so.',
        ],
      },
      {
        id: 'housing-allowance',
        kicker: 'Kela housing allowance',
        h2: 'How much of the rent counts.',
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
          foot: 'Kela, general housing allowance 2026. The allowance is at most 70% of accepted housing costs, and an allowance below €15 is not paid.',
        },
        paras: [
          '<strong>Example.</strong> You live alone in Rovaniemi and the rent is €600. At most €447 counts, and the allowance is at most 70% of that, so €313 a month (447 × 0.70) before income reduces it through the basic deductible. Kela’s calculator applies your own income.',
        ],
      },
      {
        id: 'children',
        kicker: 'Children',
        h2: 'Daycare by income, school for free.',
        bullets: [
          'From 1 August 2026 the highest early childhood education fee is €335 a month per child, the lowest charged €32, and the second child pays at most €134 (Association of Finnish Municipalities). The fee follows family income, so on a low income it can be zero.',
          'Pre-primary and basic education are free, learning materials and school meals included (Basic Education Act, section 31). For a school journey over five kilometres the municipality arranges transport (section 32).',
        ],
      },
      {
        id: 'summary',
        kicker: 'Summary',
        h2: 'What is cheaper, what is dearer.',
        band: true,
        cards: [
          {
            title: 'Rent is cheaper',
            body: 'Lapland’s average rent is €13.14 per m² against €15.99 nationally (Statistics Finland 2026Q3). Rovaniemi at €14.63 sits between the two.',
          },
          {
            title: 'Getting around and heating cost more',
            body: 'Hundred-kilometre distances and a long heating season. The price of a kilowatt-hour and a litre is the same as in the south; the quantity is not.',
          },
          {
            title: 'Daycare and school cost the same',
            body: 'Early childhood education fees and free schooling are national. For a family with children the biggest saving in Lapland is the rent.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Rovaniemi an expensive city to live in?',
        a: 'Not going by rents. The average €14.63 per m² is below the national €15.99 (Statistics Finland 2026Q3). Rovaniemi is cheaper than the country as a whole in every flat size, studios included (18.63 against 20.49). In new tenancies a Rovaniemi studio costs €20.14 per m². A studio coming free now costs about 8% more than one already let, but still less than a new-tenancy studio nationally (€21.11 per m²).',
      },
      {
        q: 'How much does a single person need per month in Rovaniemi?',
        a: 'We only calculate what has a source. A 30 m² studio costs about €560 a month (18.63 × 30) and electricity at 1,800 kWh a year about €42 a month (1,800 × 0.282 / 12). Food, internet, insurance and transport come on top according to your own habits.',
      },
      {
        q: 'Can I get housing allowance in Lapland?',
        a: 'On the same terms as anywhere in Finland. In Rovaniemi a single-person household’s housing costs count up to €447 a month, in other Lapland municipalities up to €394, and the allowance is at most 70% of that (Kela 2026).',
      },
    ],
    sources: pickSources('en', SOURCES),
  },
};
