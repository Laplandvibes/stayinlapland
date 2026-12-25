/**
 * Saksa (de) · etusivu. Käännetty englannista 25.12.2026 (Kielilokalisoija), otsikko ja kuvaus SEO-asiantuntijalta.
 * Lähde: src/housing/home.ts (`en`). Luvut, linkit, tunnisteet ja kuvat ovat samat kuin englannissa.
 */
import type { HousingHomeCopy } from '../../home';
import { pickSources } from '../../sources';
import common from './common';

const SOURCES = ['tkVaesto', 'tkVuokrat', 'kemi', 'sodankyla', 'inari', 'kesko2026', 'fmi', 'foreca', 'traficom', 'ounasvaara', 'yle2025das'] as const;

const copy: HousingHomeCopy = {
  metaTitle: 'Leben in Lappland, Finnland. Wohnen, Saisonarbeit und Alltag',
  metaDescription:
    'Leben in Finnisch-Lappland. Mietwohnungen von Rovaniemi bis Ivalo, Unterkunft für Saisonkräfte, Umzug, Lebenshaltungskosten und der Alltag im Jahreslauf.',
  schemaName: 'StayInLapland, Leben in Finnisch-Lappland',
  hero: {
    h1a: 'Leben in Lappland.',
    h1b: 'Von der Polarnacht zur Mitternachtssonne.',
    lead: 'Wo Sie eine Mietwohnung finden, was der Alltag kostet und wie man hier das ganze Jahr über lebt. Ein Studio in Rovaniemi kostet etwa 560 Euro im Monat.',
    ctaPrimary: 'Mietwohnungen',
    ctaSecondary: 'Für Saisonkräfte',
  },
  towns: {
    kicker: 'Mietwohnungen Ort für Ort',
    h2: 'Wohin ziehen Sie?',
    lead: 'In Lappland leben 176.215 Menschen, mehr als ein Drittel davon in Rovaniemi. Jede Seite zeigt das Mietniveau, die Vermieter und wo Sie sich bewerben.',
    items: [
      {
        slug: 'rovaniemi',
        name: 'Rovaniemi',
        stats: [
          { value: '66.191', label: 'Einwohner' },
          { value: '≈\u00a0560\u00a0€', label: 'Monatsmiete Studio' },
        ],
        body: 'Lapplands größter Mietmarkt. Studios werden im August und September knapp, wenn die Studierenden in die Stadt ziehen.',
        cta: 'Mieten in Rovaniemi',
        image: '/images/housing-card-rovaniemi-ounasvaara.webp',
        alt: 'Blick vom Ounasvaara auf Rovaniemi im Juni mit dem Fluss Kemijoki, den Suutarinkorva-Brücken und Wohngebieten',
      },
      {
        slug: 'kemi-tornio',
        name: 'Kemi und Tornio',
        stats: [
          { value: '19.339', label: 'Einwohner in Kemi' },
          { value: '20.823', label: 'Einwohner in Tornio' },
        ],
        body: 'Beginnen Sie bei den städtischen Wohnungsgesellschaften. In Kemi verwaltet Itätuuli die Mietwohnungen der Stadt.',
        cta: 'Mieten in Kemi und Tornio',
        image: '/images/housing-card-kemin-kirkko.webp',
        alt: 'Die Kirche von Kemi an einem verschneiten Winterabend',
      },
      {
        slug: 'kittila-levi',
        name: 'Kittilä und Levi',
        stats: [
          { value: '6.973', label: 'Einwohner' },
          { value: '+2,0\u00a0%', label: 'Bevölkerung 2025' },
        ],
        body: 'Die am zweitschnellsten wachsende Gemeinde Lapplands. Im Winter konkurrieren Tausende Saisonkräfte um dieselben Wohnungen.',
        cta: 'Mieten in Kittilä und Levi',
        image: '/images/housing-levi-uudet-talot.webp',
        alt: 'Neue Häuser im Bau in Levi, im Hintergrund der Levitunturi',
      },
      {
        slug: 'ivalo-inari',
        name: 'Ivalo, Inari und Saariselkä',
        stats: [
          { value: '7.244', label: 'Einwohner' },
          { value: 'über 500', label: 'kommunale Wohnungen' },
        ],
        body: 'Die gemeindeeigene Inarin Vuokra-asunnot Oy vermietet Wohnungen in Ivalo, Inari und Saariselkä. Bewerben Sie sich direkt bei der Gesellschaft.',
        cta: 'Mieten in Ivalo und Inari',
        image: '/images/housing-card-inari-juutuanjoki.webp',
        alt: 'Häuser am teilweise zugefrorenen Fluss Juutuanjoki im Dorf Inari im März',
      },
    ],
    more: 'Alle 21 Gemeinden in Lappland',
  },
  paths: {
    kicker: 'Je nach Situation',
    h2: 'Wo fangen Sie an?',
    lead: 'Kommen Sie für eine Saison zum Arbeiten, ziehen Sie dauerhaft um oder brauchen Sie für ein paar Wochen ein Dach über dem Kopf?',
    cards: [
      { key: 'seasonal', title: 'Wohnen für Saisonkräfte', body: 'Personalunterkunft, Ferienwohnung mit Saisonmietvertrag oder kommunale Wohnung. Was Sie vor der Unterschrift fragen sollten.', image: '/images/housing-seasonal-card-yllasjarvi.webp', alt: 'Ylläs und verschneite Wälder aus der Luft bei Sonnenuntergang im Winter' },
      { key: 'moving', title: 'Umzug nach Lappland', body: 'Adressänderung, Winterreifen, Kita, Stromvertrag und Polarnacht. Die Checkliste für den ersten Monat.', image: '/images/housing-moving-card-talvitie.webp', alt: 'Verschneite Landstraße durch einen Fichtenwald, am Straßenrand Schneestangen' },
      { key: 'cost', title: 'Lebenshaltungskosten', body: 'Miete, Strom, Kraftstoff und Wohngeld in Zahlen. Was hier günstiger ist und was nicht.', image: '/images/housing-cost-card-polttopuut.webp', alt: 'Brennholzstapel und Bank an der Wand eines Blockhauses an einem verschneiten Tag' },
      { key: 'longStays', title: 'Langzeitaufenthalte', body: 'Von einem Monat bis zu einem ganzen Winter. Möblierte Mietwohnung, Hütte zur Wochenmiete oder Personalunterkunft, und was das Mietrecht abdeckt.', image: '/images/housing-longstay-card-mokki.webp', alt: 'Rote Hütte zwischen bereiften Birken' },
    ],
  },
  work: {
    kicker: 'Schwesterseite LaplandWork.com',
    h2a: 'Erst der Job,',
    h2b: 'dann die Wohnung.',
    body: 'LaplandWork.com listet die offenen Stellen in Lappland auf, in Skigebieten, Hotels, bei Aktivitätsanbietern und im Gesundheitswesen. Saisonjobs bringen oft eine Unterkunft mit. Sehen Sie sich also zuerst die Stellenangebote an, bevor Sie nach einer Wohnung suchen.',
    stripText: 'LaplandWork.com zeigt offene Stellen in Lapplands Skigebieten, Hotels und im Gesundheitswesen.',
    cta: 'Stellen ansehen',
    image: '/images/housing-yllas-hiihtokeskus.webp',
    alt: 'Skiverleih und Skischule im Skigebiet Ylläs im Sommer, die Schneekanonen lagern unter dem Vordach',
    caption: 'Ylläs im Juli 2026. Die Schneekanonen warten auf die Saison.',
  },
  life: {
    kicker: 'Alltag in Lappland',
    h2: 'Vier Jahreszeiten, viermal anders.',
    lead: 'Hier ist eine Jahreszeit mehr als nur Wetter. Sie entscheidet, wie man abends unterwegs ist, was man am Wochenende macht und wann Wohnungen gesucht werden.',
    cards: [
      { season: 'November bis Januar', title: 'Polarnacht', body: 'Im nördlichsten Lappland geht die Sonne gar nicht auf. In Nuorgam dauert die Polarnacht vom 25. November bis zum 17. Januar. Ski gelaufen wird trotzdem. Am Ounasvaara in Rovaniemi sind rund 50 Kilometer Loipen beleuchtet, und an klaren Abenden sieht man die Polarlichter vom eigenen Hof aus.', image: '/images/housing-arki-revontulet.webp', alt: 'Polarlichter über einem verschneiten Waldweg in einer Winternacht', href: '/moving-to-lapland#light', linkLabel: 'Licht und Dunkel' },
      { season: 'März und April', title: 'Spätwinter', body: 'Das Licht kehrt schnell zurück, aber die Seen sind noch zugefroren. Das ist die Zeit zum Eisangeln, zum Skilaufen auf dem Harsch und für Fahrten mit dem Schneemobil auf markierten Routen. Spikereifen sind auch nach März erlaubt, wenn die Straßenverhältnisse es erfordern.', image: '/images/housing-arki-pilkki.webp', alt: 'Zwei Menschen beim Eisangeln im Sonnenuntergang', href: '/moving-to-lapland#car', linkLabel: 'Auto und Distanzen' },
      { season: 'Juni und Juli', title: 'Mitternachtssonne', body: 'In Nuorgam geht die Sonne vom 16. Mai bis zum 29. Juli nicht unter, und in Rovaniemi am Polarkreis bleibt sie um Mittsommer über dem Horizont. Die Abende verbringt man draußen, auf dem See und in der Hütte. Verdunkelungsvorhänge sind die wichtigste Anschaffung des Sommers.', image: '/images/housing-arki-keskiyo-hetta.webp', alt: 'Der See Ounasjärvi und der Ounastunturi in der Mitternachtssonne in Hetta im Juni, vorn ein Ruderboot', href: '/seasonal-worker-housing#summer', linkLabel: 'Arbeit im Sommer' },
      { season: 'September und Oktober', title: 'Herbstfärbung', body: 'Fjällbirken und Zwergsträucher färben sich, und mit den dunkler werdenden Abenden kehren die Polarlichter zurück. Der Herbst ist auch Umzugszeit. Im August und September kommen neue Studierende nach Rovaniemi, und dann ist die Konkurrenz um Studios am größten.', image: '/images/housing-arki-ruska.webp', alt: 'Flussufer in Herbstfarben und ein kleines Vorratshaus', href: '/rentals', linkLabel: 'Mietwohnungen' },
    ],
    more: { label: 'Wann nach Lappland? Monat für Monat', href: '/when-to-go' },
  },
  faq: {
    kicker: 'Häufig gefragt',
    h2: 'Vor dem Umzug.',
    items: [
      { q: 'Kann man in Lappland das ganze Jahr ohne Auto leben?', a: 'In Rovaniemi ja. Das Zentrum, die Universität und die Geschäfte sind zu Fuß oder mit dem Bus erreichbar. In den Fjäll-Dörfern und kleineren Gemeinden ist ein Auto praktisch unverzichtbar, weil die Entfernungen Dutzende Kilometer betragen und nur wenige Busse fahren.' },
      { q: 'Was kostet eine Mietwohnung in Rovaniemi?', a: 'Laut Statistik Finnland lag die Durchschnittsmiete eines frei finanzierten Studios in Rovaniemi von Juli bis September 2026 bei 18,63\u00a0€/m² und die einer Zweizimmerwohnung bei 14,40\u00a0€/m². Multiplizieren Sie den Wert mit der Wohnfläche. Ein Studio von 30\u00a0m² kostet etwa 560\u00a0€ im Monat und eine Zweizimmerwohnung von 50\u00a0m² etwa 720\u00a0€ im Monat.' },
      { q: 'Stellt der Arbeitgeber Saisonkräften eine Unterkunft?', a: 'Oft, aber nicht immer und nicht kostenlos. In den Skigebieten mieten Arbeitgeber Reihenhäuser und Ferienwohnungen für das Personal, und die Miete wird meist vom Lohn abgezogen. Fragen Sie schon beim Jobangebot schriftlich nach der Unterkunft.' },
      { q: 'Wie dunkel ist die Polarnacht?', a: 'Laut dem Finnischen Meteorologischen Institut dauert die Polarnacht in Nuorgam fast zwei Monate (25. November bis 17. Januar) und in Sodankylä nur vier Tage kurz vor Weihnachten. Rovaniemi hat keine Polarnacht im eigentlichen Sinn, weil ihre Grenze etwas nördlich des Polarkreises verläuft. Im Winter steht die Sonne niedrig, aber mittags ist es hell, und der Schnee vervielfacht das wenige Licht.' },
      { q: 'Wo bekomme ich Hilfe beim Umzug aus dem Ausland?', a: 'Unsere Schwesterseite laplandwork.com erklärt Aufenthaltsgenehmigung, Personenkennzahl, Steuerkarte und Bankkonto. Alles Praktische zu Wohnung und Alltag finden Sie auf der Seite „Umzug nach Lappland“.' },
    ],
  },
  holiday: {
    h2: 'Urlaub in Lappland?',
    lead: 'Wenn Sie nur zu Besuch kommen, wählen Sie ein Glasiglu, eine Blockhütte oder ein Hotel.',
    cta: { label: 'Unterkunft finden', href: 'https://laplandstays.com/de/' },
    cards: [
      { title: 'Glasiglus', link: 'Iglus ansehen', href: 'https://laplandstays.com/de/glass-igloos/', image: '/images/loma-lasi-iglut.webp', alt: 'Beleuchtete Glasiglus im verschneiten Wald in Kakslauttanen' },
      { title: 'Blockhütten', link: 'Hütten ansehen', href: 'https://laplandstays.com/de/cabins/', image: '/images/loma-hirsimokki.webp', alt: 'Blockhaus und Speicher im Schnee an einem Winterabend in Muonio, die Lampen brennen' },
      { title: 'Hotels', link: 'Hotels ansehen', href: 'https://laplandstays.com/de/property-types/#mountain-chalets', image: '/images/loma-hotelli.webp', alt: 'Hotelzimmer als einzelne Häuser in einem verschneiten Wald, aus der Luft fotografiert' },
    ],
  },
  authorNote:
    'Die Mieten sind gerundete Durchschnittsmieten pro m² für frei finanzierte Wohnungen von Statistik Finnland, Juli bis September 2026. Die Einwohnerzahlen gelten für den 31. Dezember 2025. Jede Zahl wurde im November 2026 anhand der unten aufgeführten Quelle geprüft, und wir aktualisieren die Mieten, wenn das nächste Quartal veröffentlicht wird.',
  sources: pickSources('de', SOURCES, common.sourceLabels),
};

export default copy;
