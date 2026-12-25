import type { SectionCopy } from './copy';

export const copyDE: SectionCopy = {
  nav: {
    longStays: 'Langzeitaufenthalte',
    hotels: 'Hotels',
    glassIgloos: 'Glasiglus',
    wilderness: 'Wildnis',
    whenToGo: 'Reisezeit',
    bookingGuide: 'Buchungsleitfaden',
    browseStays: 'Unterkünfte ansehen',
    homeAria: 'StayInLapland, Startseite',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
  },
  hero: {
    eyebrow: 'Finnisch-Lappland · Redaktioneller Leitfaden',
    h1Line1: 'Lappland ist mehr',
    h1Line2: 'als eine Woche Urlaub.',
    lead:
      'Blockhütten zur Wochenmiete, Designhotels in Rovaniemi, Glasiglus für besondere Nächte und Wildnishütten weit weg von allem.',
    liveLabel: 'Live-Verfügbarkeit · Sembo-Suche',
    browseLongStays: 'Langzeitaufenthalte ansehen',
    seeHotels: 'Hotels anzeigen',
  },
  newsletter: {
    eyebrow: 'Langzeitfenster · Nebensaison-Preise',
    h2: 'Unterkünfte, die Sie noch nicht buchen können.',
    lead:
      'Die meisten Langzeit-Unterkünfte dieser Seite geben ihre Winterkontingente Ende August frei, und sie sind schnell weg. Wir berichten, wann die Buchungsfenster öffnen, und über die Nebensaison-Wochen (November, Ende April), in denen die Übernachtungspreise sinken, während die Polarlichter noch zu sehen sind.',
    placeholder: 'Ihre E-Mail-Adresse',
    subscribe: 'Abonnieren',
    subscribing: 'Wird abonniert…',
    success:
      'Fast geschafft. Bestätigen Sie Ihr Abo über die E-Mail, die wir Ihnen gerade geschickt haben.',
    errorPrefix: 'Abonnement nicht möglich, ',
    pleaseTryAgain: 'bitte erneut versuchen',
    footnote: 'Wir versenden niemals Spam. Mit einem Klick abbestellbar.',
  },
  authorByline: {
    reviewed: 'Geprüft von der Redaktion des LaplandVibes-Netzwerks',
    defaultNote:
      'Verfasst und faktengeprüft mit Partnern vor Ort in ganz Finnisch-Lappland. Wir erhalten Affiliate-Provisionen aus Buchungen, sie beeinflussen jedoch nie unsere Empfehlung.',
  },
  affiliateDisclosure:
    'Einige Links auf dieser Seite sind Affiliate-Links. Bei einer Buchung darüber erhalten wir eine Provision, ohne Aufpreis für Sie. Die Objekte werden nach Qualität ausgewählt, nicht nach Provision.',
  langSwitchAria: { en: 'Auf Englisch', fi: 'Auf Finnisch', de: 'Auf Deutsch', ja: 'Auf Japanisch', es: 'Auf Spanisch', 'pt-BR': 'Auf Portugiesisch', 'zh-CN': 'Auf Chinesisch', ko: 'Auf Koreanisch', fr: 'Auf Französisch', it: 'Auf Italienisch', nl: 'Auf Niederländisch', sv: 'Auf Schwedisch' },
  marginNoteDefault: 'Randnotiz',
  comparison: {
    property: 'Unterkunft',
    verdict: 'Fazit',
    nOutOf5: (n) => `${n} von 5`,
  },
  editorsPick: {
    kicker: 'Redaktionsempfehlung',
    perNight: '/ Nacht',
    note: 'Hinweis',
    cta: 'Preise prüfen & buchen',
  },
  propertyCard: {
    short: '1–3 Nächte',
    medium: '3–6 Nächte',
    long: '7+ Nächte',
    nights: (n) => `${n} ${n === 1 ? 'Nacht' : 'Nächte'}`,
    minPrefix: 'Min.',
    perNight: '/ Nacht',
    cta: 'Preise prüfen & buchen',
  },
  workInLaplandPromo: {
    inlineEyebrow: 'Kommen Sie zum Arbeiten nach Lappland?',
    inlineBodyPrefix:
      'Saisonjobs, Orte für Remote-Arbeit und offene Stellen in Skigebieten finden Sie auf unserer Schwesterseite ',
    inlineBodyBrand: 'laplandwork.com',
    inlineBodySuffix: '.',
    inlineCta: 'Stellen ansehen',
    fullEyebrow: 'Schwesterseite · laplandwork.com',
    fullH2A: 'Kommen Sie nach Lappland',
    fullH2B: 'zum Arbeiten?',
    fullP1:
      'Viele Langzeitaufenthalte auf dieser Seite buchen Menschen, die für eine Skisaison, einen Ingenieurauftrag in der Arktis oder einen Monat Remote-Arbeit kamen und gern geblieben sind. Wenn das auf Sie zutrifft, gibt es für das Thema Arbeit eine eigene Website.',
    fullP2A: 'LaplandWork.com',
    fullP2B:
      ' ist die zentrale Stellenbörse für Finnisch-Lappland, mit Saisonjobs in Hotels und Gastronomie, Stellen in Skigebieten und auf Huskyfarmen sowie Jobs in Krankenhäusern und im Ingenieurwesen in Rovaniemi, Levi, Saariselkä und Inari. Kostenlos für Bewerber, drei Tarife für Arbeitgeber.',
    fullCta: 'Jobs in Lappland ansehen',
    blocks: [
      { label: 'Saisonjobs in Hotels', tag: 'Levi · Ylläs · Saariselkä' },
      { label: 'Huskyfarmen', tag: 'Nov.–Apr. saisonal' },
      { label: 'Remote-Arbeit', tag: 'Ganzjährig, Glasfaser' },
      { label: 'Gesundheit + IT', tag: 'Feste Stellen' },
    ],
  },
  longTermRentals: {
    eyebrow: 'Nach Lappland ziehen · 6 Monate und länger',
    h2A: 'Suchen Sie eine richtige Wohnung,',
    h2B: 'keine Ferienunterkunft?',
    lead:
      'Die Objekte auf dieser Seite sind Kurz- bis Mittelfristmieten über unseren Buchungspartner, die richtige Wahl für Reisen bis zu vier Wochen. Für 6 Monate, ein Jahr oder einen dauerhaften Umzug benötigen Sie die finnischen Mietportale. Dies sind die sechs aktivsten für Lappland-Inserate.',
    process: {
      title: 'Typischer Ablauf',
      body:
        'E-Mail an Vermieter/Makler → Besichtigung vor Ort → Bewerbungsformular (palkkatodistus = Gehaltsnachweis, luottotiedot = Bonitätsauskunft) → 1–2 Monatskautionen + erste Monatsmiete → Schlüssel. 2–6 Wochen Vorlauf sind realistisch.',
    },
    cost: {
      title: 'Kosten',
      body:
        'Rovaniemi 1-Zimmer-Wohnung: 600–900 €/Monat. Levi/Saariselkä 1-Zimmer (Wintersaison): 900–1 400 €. Außerhalb des Winterhochs in Skiorten fallen die Preise um 30–40 %. Alle Angaben inklusive Wasser; Strom + Heizung meist separat.',
    },
    abroad: {
      title: 'Kommen Sie aus dem Ausland?',
      body:
        'EU/EWR-Bürger können frei mieten. Nicht-EU-Bürger benötigen eine Aufenthaltserlaubnis (Migri-Bearbeitung 1–4 Monate). Die Jobseite laplandwork.com behandelt Migri, Kela-Anmeldung, finnisches Bankkonto, Steuerkarte und die vollständige Umzugscheckliste.',
    },
    tags: {
      national: 'NATIONAL',
      rentalOnly: 'NUR MIETE',
      corporate: 'GROSSVERMIETER',
      classifieds: 'DIREKT VOM VERMIETER',
    },
  },
  tripRecommender: {
    weBook: 'Wir würden buchen',
    items: [
      {
        forWho: 'Erste Reise · 4–6 Nächte · mit Kindern',
        recommendation: 'Boutique-Hotel in Rovaniemi',
        rationale:
          'Ein Designhotel wie Arctic Light oder Arctic TreeHouse bietet kurze Wege zum Flughafen, zu Restaurants und zum Weihnachtsmanndorf, und die Familie muss nicht in eine abgelegene Hütte, in der das Heizen zur Abendaufgabe wird.',
        ctaLabel: 'Hotels anzeigen',
      },
      {
        forWho: 'Wiederkehrender Gast · 7–14 Nächte · ein fester Standort',
        recommendation: 'Hütte für längere Aufenthalte in Levi oder Saariselkä',
        rationale:
          'Bleiben Sie eine Woche. Ein Apartment mit zwei Schlafzimmern im Levi Spirit oder eine Hütte auf einer Anhöhe bei Saariselkä bietet Wochenpreise, eine eigene Sauna und genug Zeit, um in Lappland anzukommen, statt von einem Höhepunkt zum nächsten zu eilen.',
        ctaLabel: 'Langzeitaufenthalte ansehen',
      },
      {
        forWho: 'Hochzeitstag · Ruhestand · Gruppenbuchung',
        recommendation: 'Eine Wildnishütte',
        rationale:
          'Eine Wildnishütte ist die exklusivste Art, den Anlass zu feiern. Eine Iso-Syöte Eagle View Suite bietet Abgeschiedenheit oberhalb der Baumgrenze, und zu einer Villa im Wilderness Hotel Nangu kommen von Sámi geführte Aktivitäten am Inarisee hinzu. Beide sind so privat, dass sich die ganze Landschaft wie Ihre eigene anfühlt, ohne den Preis für eine Exklusivbuchung des ganzen Hauses.',
        ctaLabel: 'Wildnishütten ansehen',
      },
    ],
  },
  home: {
    metaTitle: 'Leben in Lappland, Finnland. Wohnen, Saisonarbeit und Alltag',
    metaDescription:
      'Leben in Finnisch-Lappland. Mietwohnungen von Rovaniemi bis Ivalo, Unterkunft für Saisonkräfte, Umzug, Lebenshaltungskosten und der Alltag im Jahreslauf.',
    schemaName: 'StayInLapland, Langzeitaufenthalte und Boutique-Hotels in Finnisch-Lappland',
    breadcrumbHome: 'Startseite',
    stats: { stays: 'Kuratierte Unterkünfte', bases: 'Standorte in Lappland', categories: 'Arten zu wohnen', months: 'Bewertete Monate' },
    intro: {
      p1: 'Eine gute Lappland-Reise verbindet oft mehr als eine Art von Unterkunft. Dieser Leitfaden hilft Ihnen, für jeden Teil Ihrer Reise die passende zu wählen.',
      p2: 'Wir teilen Lapplands Unterkünfte in vier Kategorien ein, Langzeitmieten, Hotels, Glasiglus und Wildnishütten. Unten finden Sie die sechzehn Häuser, die wir ausgewählt haben. Daraus lässt sich eine Reise zusammenstellen, etwa eine Woche Blockhütte bei Levi, zwei Stadtnächte in einem Designhotel in Rovaniemi und eine Nacht im Glasiglu vor dem Heimflug. So lohnt sich ein längerer Aufenthalt in Lappland.',
      p3: 'Dieser Leitfaden sammelt keine Preise aus Portalen, schreibt keine Bewertungen ab und tut nicht so, als deckten wir Orte ab, an denen niemand aus dem Netzwerk je übernachtet hat.',
    },
    authorNote:
      'Eine kuratierte Auswahl, verfasst und faktengeprüft mit Partnern vor Ort in ganz Finnisch-Lappland.',
    fourWays: {
      kicker: 'Vier Arten zu übernachten',
      h2A: 'Wählen Sie eine.',
      h2B: 'Oder verbinden Sie zwei.',
      lead:
        'Wählen Sie die Kategorie, die zu Ihrer Reise passt. Dann wählen Sie einen Ort. Wer länger bleibt, kombiniert meist zwei, eine Woche in der Hütte und zwei Nächte in einer anderen Unterkunft.',
    },
    propertyWord: 'Unterkunft',
    propertiesWord: 'Unterkünfte',
    explore: 'Entdecken',
    pullQuote: {
      text:
        'Lappland ist größer, als die meisten erwarten, und die Strecke zwischen Rovaniemi und Saariselkä frisst in jede Richtung einen halben Tag. Der größte Anfängerfehler ist, in fünf Nächten drei verschiedene Standorte zu buchen.',
      attr: 'Lappland-Unterkunftsbericht · Lapin Liitto, 2024',
    },
    tripKicker: 'Wissen Sie schon, was Sie ungefähr suchen?',
    tripH2: 'Tipps von Einheimischen.',
    destKicker: 'Fünf Standorte in Lappland',
    readGuide: 'Lesen Sie den',
    faqKicker: 'Echte Fragen, echte Antworten',
    faqH2: 'Bevor Sie irgendwo klicken.',
    faqs: [
      {
        q: 'Wie lang ist ein „Langzeitaufenthalt“ auf dieser Seite?',
        a: 'Als Langzeitaufenthalt gilt alles ab vier Nächten. Ab dieser Dauer bieten die meisten Häuser in Lappland Wochenpreise an, und eine eigene Küche wird wichtig. Die vorgestellten Objekte verlangen je nach Einheit einen Mindestaufenthalt von 3 bis 7 Nächten. Wie viele es sind, steht auf jeder Karte.',
      },
      {
        q: 'Warum stellt die Startseite Langzeitaufenthalte in den Mittelpunkt und nicht Glasiglus?',
        a: 'Glasiglus gehören zu Lappland und haben eine eigene Seite. Am liebsten erinnern sich Reisende aber nicht an drei Nächte in einer Glaskuppel, sondern an eine Woche in einer Hütte oder einem Designhotel mit ein bis zwei Nächten anderswo. Danach ist diese Seite aufgebaut.',
      },
      {
        q: 'Ist Kakslauttanen den hohen Preis wert?',
        a: 'Ja, aber nur die Kelo-Glasiglus, nicht die klassischen Glasiglus. Ein Kelo-Glasiglu verbindet das Panorama-Glasdach mit einer beheizten Blockhütte, einer Kochnische und einem eigenen Kamin. Bleiben Sie mindestens zwei Nächte. Die beste Zeit für Polarlichter ist Anfang Februar und Ende März.',
      },
      {
        q: 'Wo sollte ich übernachten, wenn der Langzeitaufenthalt ortsunabhängiges Arbeiten einschließt?',
        a: 'Rovaniemi. Es ist mit gut 66.000 Einwohnern die größte Stadt in Finnisch-Lappland. Geschäfte und Restaurants haben das ganze Jahr geöffnet, und nach Helsinki gibt es täglich Flüge. Fragen Sie den Gastgeber vor der Buchung nach der Internetverbindung.',
      },
    ],
    fullGuideCta: 'Vollständigen Buchungsleitfaden lesen',
    categoryDescriptions: {
      longStays: 'Wochen- und Monatsmieten, Villen, Designhütten, Skiapartments.',
      hotels: 'Boutique-, Design- und klassische Lappland-Hotels für kurze Aufenthalte.',
      glassIgloos: 'Vier Resorts mit Glasiglus in Lappland.',
      wilderness: 'Zwei Häuser in der Wildnis, weit weg von allem.',
    },
    categoryNames: {
      longStays: 'Langzeitaufenthalte',
      hotels: 'Hotels',
      glassIgloos: 'Glasiglus',
      wilderness: 'Wildnishütten',
    },
  },
  hotels: {
    metaTitle: 'Boutique- und Designhotels in Finnisch-Lappland',
    metaDescription:
      'Fünf Lappland-Hotels, die eine Buchung wert sind, Arctic TreeHouse, Arctic Light, Levi Spirit, Lapland Hotels Saaga und Star Arctic. Für Kurzaufenthalte.',
    breadcrumb: 'Hotels',
    pageHero: {
      eyebrow: 'Fünf buchungswürdige Hotels',
      title: 'Hotels in Lappland.',
      subtitle:
        'Boutique-, Design- und verlässlich klassische Lappland-Hotels, für Kurzaufenthalte, Geschäftsreisen und die zwei Stadtnächte rund um eine längere Hüttenbasis.',
    },
    authorNote:
      'Fünf Objekte gegengeprüft anhand der veröffentlichten Betreiberangaben und aktueller Gästebewertungen in der Saison 2025/26.',
    introP1:
      'In Lappland gibt es viele Kettenhotels mittlerer Preisklasse, Scandic, Sokos, die für 90–140 €/Nacht solide Grundleistung bieten. Sie werden hier nicht gelistet; ihre Buchungsentscheidung läuft meist auf „nächstgelegen zum Flughafen, günstigste Woche“ hinaus.',
    introP2:
      'Die fünf Hotels unten verdienen ihren Platz aus einem anderen Grund, Design, Architektur, Aussicht oder Servicemix. Sie sind die richtige Wahl, wenn das Hotel selbst Teil des Reisegrundes ist und nicht nur Basislager.',
    picksKicker: 'Fünf Empfehlungen',
    picksH2: 'Kuratiert, nicht aggregiert.',
    pullQuote: {
      text:
        'Rovaniemi wurde nach 1944 dreimal wieder aufgebaut, beim dritten Mal von Alvar Aalto, der den Stadtplan in Form eines Rentiergeweihs zeichnete. Das Arctic Light Hotel steht im Geweih, in einem Gebäude von 1939, das alle drei Wiederaufbauten überstand.',
      attr: 'Architectural Record · Bericht zum Arctic Light Hotel',
    },
    glanceKicker: 'Alle fünf auf einen Blick',
    glanceH2: 'Meinungsstarke Übersicht.',
    rubric:
      'Fünf Punkte sind das Beste. Design = Innenraum und Materialqualität. Architektur = das Gebäude selbst. Aktivitäten = Ski-in/out, Husky-Zwinger, lokale Kultur in 15 Min.',
    axes: ['Design', 'Architektur', 'Spa / Sauna', 'Aktivitäten', 'Restaurant'],
    rows: [
      { name: 'Arctic TreeHouse', verdict: 'Bestes Designhotel in Rovaniemi.' },
      { name: 'Arctic Light', verdict: 'Architektonisch interessantestes Gebäude.' },
      { name: 'Levi Spirit', verdict: 'Erwachsenenstimmung. Spa + Ski-in.' },
      { name: 'Lapland Hotels Saaga', verdict: 'Ski-in/out-Klassiker am Ylläs. Spa inklusive.' },
      { name: 'Star Arctic', verdict: 'Hügelkuppe · dunkelster Himmel · Hütten-/Hotel-Mix.' },
    ],
    marginLabel: 'Insider',
    marginBody:
      'Arctic TreeHouse und Levi Spirit betreiben ihre eigenen Restaurants, Rakas (TreeHouse) und Spirit Kitchen (Levi). Beide setzen auf lokale Produkte. Wer eines bucht, sollte am selben Tag auch einen Tisch reservieren, sie sind am Wochenende schneller ausgebucht als das Hotel.',
    counterKicker: 'Ehrliche Gegenempfehlung',
    counterH2: 'Wenn ein Hotel nicht die Antwort ist.',
    counterP1:
      'Für 5+ Nächte mit gleichem Tagesrhythmus, Skifahren, Kochen, Sauna, Wiederholung, schlägt eine Langzeithütte oder ein Apartment jedes dieser Hotels bei Übernachtungspreis und Lebensqualität. Hotels sind richtig, wenn die Tage sehr unterschiedlich sind.',
    counterP2:
      'Für die eine Wunsch-Polarlicht-Nacht gewinnen Glasiglus. Keines der obigen Hotels hat ein Glasdach.',
    seeLong: 'Langzeitaufenthalte ansehen',
    seeIgloos: 'Glasiglus ansehen',
    browseAll: 'Unterkünfte bei Sembo ansehen',
  },
  glassIgloos: {
    metaTitle: 'Glasiglus in Finnisch-Lappland',
    metaDescription:
      'Glasiglu-Resorts in Finnisch-Lappland, die den Namen verdienen, Kakslauttanen, Levin Iglut, Aurora Village, Aurora Pyramids. Nach Himmelssicht bewertet.',
    breadcrumb: 'Glasiglus',
    pageHero: {
      eyebrow: 'Das ikonische Format Lapplands',
      title: 'Glasiglus in Finnisch-Lappland.',
      subtitle:
        'Die finnische Glasdachkuppel wurde in Saariselkä erfunden. Heute verdienen vier Häuser den Namen, und es gibt einen spürbaren Unterschied zwischen ihnen.',
    },
    authorNote:
      'Vier Resorts gegengeprüft anhand der veröffentlichten Betreiberangaben und aktueller Gästebewertungen. Preise zuletzt geprüft: Februar 2026.',
    pickWhy: [
      'Kakslauttanen steht auf jeder Liste, weil es dorthin gehört. Das Resort begann 1973 in Saariselkä, zu einer Zeit, als „touristische Unterkunft in Saariselkä“ ein hölzernes Hostel meinte und man die Polarlichter vom Parkplatz aus betrachtete, und erfand später das moderne Glasiglu.',
      'Es gibt jedoch eine Gabelung: Buchen Sie die Kelo-Glas-Iglus, nicht die klassischen Glasiglus. Kelo-Glas verbindet ein Panorama-Glasdach mit einer beheizten Blockstruktur, einer eigenen Kochnische und einem Kamin. Die klassischen Glasiglus sind kleiner, voller, und das Bad ist ein 50-Meter-Marsch bei -25 °C.',
      'Die Preisdifferenz liegt bei rund 200 €/Nacht. Über drei Nächte verdient das Kelo-Glas seinen Aufpreis allein dadurch, dass man nicht um 4 Uhr früh Schneestiefel anziehen muss.',
    ],
    pickCaveat:
      'Die klassischen Glasiglus sind rund 30 % günstiger, das Erlebnis ist jedoch spürbar schlechter. Wer bei 400 €/Nacht die Grenze zieht, sollte sich Aurora Village oder Aurora Pyramids ansehen, derselbe Himmel, oft eine bessere See- oder Wildnislage.',
    pullQuote: {
      text:
        'Das erste Glasiglu wurde gebaut, damit Gäste die Polarlichter sehen, ohne bei -30 °C draußen zu stehen. Jahrzehnte später ist das immer noch das ganze Konzept, und was jeder Nachahmer falsch macht, ist das, was passiert, wenn die Aurora wieder weg ist.',
      attr: 'Kakslauttanen Ursprungsgeschichte · Resort 1973 gegründet',
    },
    runnersKicker: 'Die anderen drei',
    runnersH2: 'Wenn Kakslauttanen nicht die richtige Antwort ist.',
    glanceKicker: 'Alle vier auf einen Blick',
    glanceH2: 'Die meinungsstarke Übersicht.',
    rubric:
      'Fünf Punkte sind das Beste. Zugang = Aufwand vom nächsten Flughafen. Himmel = Dunkelheit + Blickgeometrie. Privatsphäre = Abstand zu Nachbareinheiten. Komfort = Bad, Küche, Schalldämmung. Ruf = wie gut das Resort dem Prospekt entspricht.',
    axes: ['Zugang', 'Himmel', 'Privatsphäre', 'Komfort', 'Ruf'],
    rows: [
      { name: 'Kakslauttanen', verdict: 'Das Original. Teuer. Nur als Kelo-Glas lohnt es sich.' },
      { name: 'Levin Iglut', verdict: 'Beste Technik. Motorisierte Aurora-Betten.' },
      { name: 'Aurora Village', verdict: 'Abgelegenstes Gefühl. 30 Min. von Ivalo.' },
      { name: 'Aurora Pyramids', verdict: 'Seereflexionen verdoppeln die Polarlichter.' },
    ],
    marginLabel: 'Kompromiss',
    marginBody:
      'Kein Resort gewinnt auf allen fünf Achsen. Aurora Pyramids schlägt alle bei der Himmelsreflexion, verliert aber beim Zugang (40 Min. von Ivalo). Levin Iglut gewinnt bei der Technik, liegt aber in einem belebten Skidorf. Wählen Sie die Priorität, die zählt.',
    counterKicker: 'Ehrliche Gegenempfehlung',
    counterH2: 'Wann Glasiglus ganz ausgelassen werden sollten.',
    counterP1:
      'Bei Aufenthalten von vier und mehr Nächten ist die Kombination aus zwei Glasiglu-Nächten und einem Langzeit-Hüttenblock die bessere Reise als vier Glasiglu-Nächte. Der Reiz verfliegt nach Nacht zwei; eine Blockhütte mit privater Sauna liefert den Lappland-Teil, den eine Glaskuppel nicht kann.',
    counterP2:
      'An Weihnachten (22.12. → 02.01.) verdreifachen sich die Preise und 90 % des Kontingents gehen bis zum Frühjahr an britische Pauschalveranstalter. Verschieben Sie die Daten nach Möglichkeit in die zweite Januarhälfte, kälter, dunkler, halber Preis, bessere Polarlichter.',
    seeLong: 'Langzeitaufenthalte ansehen',
    bookingGuideBtn: 'Buchungsleitfaden',
    browseAll: 'Unterkünfte bei Sembo ansehen',
  },
  wilderness: {
    metaTitle: 'Wildnishütten in Finnisch-Lappland',
    metaDescription:
      'Wildnishütten jenseits der letzten Straße, Iso-Syöte Eagle View Suites und Wilderness Hotel Muotka. Polarlichter oberhalb der Baumgrenze, Aurora-Weckdienst.',
    breadcrumb: 'Wildnis',
    pageHero: {
      eyebrow: 'Jenseits der letzten Straße',
      title: 'Wildnishütten.',
      subtitle:
        'Die neue Tradition Lapplands, architektonisch entworfene Refugien, gebaut seit den 2010er Jahren dort, wo die Touristenstraße endet. Zwei Hütten, zwei unterschiedliche Definitionen von Wildnis.',
    },
    authorNote:
      'Die Angaben zu beiden Objekten wurden anhand der veröffentlichten Betreiberinformationen und aktueller Gästebewertungen geprüft.',
    pickWhy: [
      'Die Iso-Syöte Eagle View Suites liegen auf 432 m auf dem südlichsten echten Fjell Finnlands, aus Kiefernholz gebaute Suiten mit Nordlichtbeobachtung oberhalb der Baumgrenze und ohne den langen Flug in den Norden.',
      'Die Glasfronten weisen zum offenen Himmel, sodass sich der Aurorabogen in klaren Nächten vom Bett aus lesen lässt. Polarlichter beobachtet man von der eigenen Suite auf dem Bergrücken statt von einem gemeinsamen Unterstand, Privatsphäre, ohne gleich das ganze Haus buchen zu müssen.',
      'Und es ist die am einfachsten erreichbare ernsthafte Wildnishütte: 90 Minuten vom Flughafen Oulu, was sie zum seltenen Refugium macht, das sogar für eine kurze Reise funktioniert.',
    ],
    pickCaveat:
      'Der Button „Preise prüfen“ auf dieser Seite führt zur Sembo-Suche nach der nächstgelegenen buchbaren Unterkunft. Die Eagle View Suites sind an klaren Wochenenden am schnellsten ausverkauft, buchen Sie die Daten, nicht die Wettervorhersage.',
    pullQuote: {
      text:
        'Das Wort „abgelegen“ ist meist Marketingsprache. Hier oben ist es zutreffend. Die Straße endet, die Baumgrenze fällt unter Sie ab, und das einzige Licht ist das, was der Himmel zu machen beschließt. An einen solchen Ort schaut man nicht einfach vorbei, man lässt sich auf ihn ein.',
      attr: 'Auf der Iso-Syöte-Fjellstraße, mit Blick nach oben',
    },
    runnersKicker: 'Die andere',
    runnersH2: 'Wenn eine ganze Suite auf dem Bergrücken zu viel ist.',
    glanceKicker: 'Zwei Definitionen von Wildnis',
    glanceH2: 'Auf einen Blick.',
    rubric:
      'Abgeschiedenheit = wie allein man sich tatsächlich fühlt. Service = Personal-zu-Gast-Verhältnis. Aktivitäten = enthaltene oder verfügbare geführte Erlebnisse.',
    axes: ['Zugang', 'Abgeschiedenheit', 'Service', 'Aktivitäten', 'Einmal-im-Leben-Faktor'],
    rows: [
      { name: 'Iso-Syöte Eagle View', verdict: 'Oberhalb der Baumgrenze. Am einfachsten aus Südfinnland.' },
      { name: 'Hotel Muotka', verdict: 'Aurora-Weckdienst vor Ort. Hotelkomfort.' },
    ],
    marginLabel: 'Aurora-Weckdienst in Muotka',
    marginBody:
      'Das Wilderness Hotel Muotka beschäftigt einen diensthabenden Nordlichtjäger, der den Kp-Index überwacht und persönlich an die Türen klopft, sobald die Aurora aufzieht. Es ist das beste Einzelmerkmal jedes Objekts in diesem Leitfaden und den Preisaufschlag wert, wenn Sie nur eine Nacht bleiben.',
    counterKicker: 'Ehrliche Gegenempfehlung',
    counterH2: 'Wildnishütten sind nicht für jeden.',
    counterP1:
      'Zu beiden Hütten sind es 1–3 Stunden Transfer vom nächsten Flughafen. Bei Reisen unter drei Nächten ist der Zeitaufwand für die Anreise überproportional.',
    counterP2:
      'Für Erstreisende in der Arktis: Erst eine Tour nach Rovaniemi oder Saariselkä. Eine Wildnishütte, exklusiv für die eigene Gruppe gebucht, ist an jemanden verschwendet, der -25 °C-Kleidung erst noch lernen muss.',
    seeLong: 'Langzeitaufenthalte ansehen',
    browseAll: 'Unterkünfte bei Sembo ansehen',
  },
  longStays: {
    metaTitle: 'Langzeitaufenthalte in Finnisch-Lappland',
    metaDescription:
      'Fünf Lappland-Objekte für Mieten ab einer Woche: Arctic-TreeHouse-Suiten, Levi-Residenzen, Ounasvaara-Chalets, Pyhä-Blockhütten, Inarisee-Villen.',
    breadcrumb: 'Langzeitaufenthalte',
    pageHero: {
      eyebrow: 'Fünf Langzeitobjekte',
      title: 'Eine Woche bleiben. Oder einen Monat.',
      subtitle:
        'Die richtige Antwort für wiederkehrende Gäste, Remote-Worker, Familien und alle, deren Lappland-Reise länger als drei Nächte dauert. Wochenpreise, private Saunen, echte Küchen, von Designsuiten bis Ski-in-Apartments.',
    },
    authorNote:
      'Fünf Objekte gegengeprüft mit Partnern vor Ort und Wochenpreis-Kalendern in der Saison 2025/26.',
    pickWhy: [
      'Das Arctic TreeHouse Resort ist die Antwort, wenn die Frage lautet: „Wie mache ich einen richtigen Langzeitaufenthalt in Rovaniemi, ohne eine rohe Hütte zu mieten?“ Designsuiten, die in den Kiefernwald am Rand des Santa Park gebaut sind, jede mit Kochnische und einer Panorama-Glasfront zum Wald.',
      'Der Wochenpreis fällt um etwa 25 % gegenüber dem Übernachtungspreis, und jede Suite hat Zugang zum Sauna-Dorf des Resorts, eine Woche hier kostet also pro Nacht weniger als eine Reihe von Einzelbuchungen, mit weit mehr Raum, um wirklich anzukommen.',
      'Es ist außerdem die flexibelste Basis dieser Liste: Flughafen, Restaurants und Designkultur von Rovaniemi sind zehn Minuten entfernt, während die Suite selbst auf nichts als Wald blickt. Der Button „Preise prüfen“ unten leitet Sie direkt zur Wochenverfügbarkeit.',
    ],
    pickCaveat:
      'Der Wochenrabatt erscheint im Buchungssystem, sobald 7+ Nächte gewählt werden, er steht nicht immer im angezeigten Übernachtungspreis. Hochsaisonwochen um Weihnachten sind Monate im Voraus ausgebucht; Mitte November und Ende April sind deutlich günstiger.',
    pullQuote: {
      text:
        'Der Auftrag war, im Bergrücken zu verschwinden. Verwenden Sie Holz, das vom Grundstück stammt, Glas nur nach Norden, und heben Sie die Dachlinie nie über die Baumgrenze. Was Sie sehen, war schon da, wir haben es nur möglich gemacht, darin zu wohnen.',
      attr: 'Studio Puisto · Architekten-Statement',
    },
    runnersKicker: 'Die anderen vier',
    runnersH2: 'Von Ski-in-Apartments zu Villen am See.',
    runnersLead:
      'Jedes der vier folgenden hat eine eigene Langzeit-Logik, Nähe zum Liftsystem, Werktags-Remote-Work-Infrastruktur, familienfreundliche Küche oder kulturell reichhaltige Seebasis.',
    weeklyKicker: 'Wie Wochenpreise funktionieren',
    weeklyH2: 'Der Preis fällt schneller, als die meisten erwarten.',
    weeklyP1:
      'Über die Objekte auf dieser Seite liegt der Wochenpreis im Schnitt <strong>23 % günstiger pro Nacht</strong> als der angezeigte Übernachtungspreis. Levi Residences fällt um 30 %, Pyhä Bear’s Lodge um 18 %, Arctic TreeHouse um 25 %. Die meisten Häuser werben nicht damit, der Rabatt erscheint im Buchungssystem, sobald 7+ Nächte gewählt werden.',
    weeklyP2:
      'Die Übergangswochen, <strong>Mitte November</strong> (kurz bevor sich der Schnee stabilisiert) und <strong>Ende April</strong> (kurz nach der Schmelze), bringen weitere 30–50 % Nachlass obendrauf. Die Polarlichter sind in beiden Fenstern aktiv. Das ist der Sweet Spot für Langzeitaufenthalte mit flexiblem Arbeitskalender.',
    marginLabel: 'Buchungstaktik',
    marginBody:
      'Bei einem vierwöchigen Aufenthalt kann die Aufteilung auf zwei Häuser eine Einzelbuchung schlagen, Sie umgehen den „Hochwochen“-Aufschlag zu Weihnachten und in den Februar-Skiferien und sehen tatsächlich zwei Seiten Lapplands. Der Transfertag dauert einen halben Tag; das gesparte Geld zahlt meist zwei zusätzliche Nächte anderswo.',
    counterKicker: 'Ehrliche Gegenempfehlung',
    counterH2: 'Wann KEIN Langzeitaufenthalt gebucht werden sollte.',
    counterP1:
      'Für eine 2–3 Nächte lange Erstreise lassen Sie Langzeitmieten aus. Check-in, Lebensmitteleinkauf und das Erlernen des Herds fressen die Einsparung auf. Buchen Sie stattdessen ein Hotel.',
    counterP2:
      'Für eine einzige Wunsch-Polarlicht-Nacht sind Glasiglus die bessere Antwort. Das Glasdach ist das Erlebnis, weswegen Sie kamen; eine Langzeithütte bietet ein Fenster.',
    counterP3:
      'Bei Gruppen mit gemischter Mobilität rufen Sie vor der Buchung direkt im Haus an, die meisten Langzeithütten sind nicht stufenfrei, und insbesondere die Saunen befinden sich im Untergeschoss auf Holzboden.',
    seeHotels: 'Hotels anzeigen',
    seeIgloos: 'Glasiglus ansehen',
    browseAll: 'Unterkünfte bei Sembo ansehen',
  },
  bookingGuide: {
    metaTitle: 'Lappland-Buchungsleitfaden',
    metaDescription:
      'Wann Sie für Polarlichter nach Lappland reisen, wie Sie hinkommen, was Sie einpacken, was die Reise kostet und worauf Sie bei der Stornierung achten.',
    breadcrumb: 'Buchungsleitfaden',
    pageHero: {
      eyebrow: 'Ihre Reise planen',
      title: 'Der Lappland-Buchungsleitfaden.',
      subtitle:
        'Praktische Tipps mit klarer Meinung. Wann Sie anreisen, wie Sie hinkommen, was Sie einpacken und was es kostet.',
    },
    sections: [
      {
        title: 'Wann anreisen',
        body: [
          'Die Polarlicht-Saison reicht von Ende August bis Anfang April. Am besten sind September–Oktober und Februar–März, wenn lange dunkle Nächte mit hoher Sonnenaktivität zusammentreffen.',
          'Ende November und Anfang Dezember ist es dunkel, aber der Schnee kann noch dünn sein, und nicht alle Aktivitäten haben begonnen. Prüfen Sie vor der Buchung, wann die Saison der Unterkunft beginnt.',
          'Weihnachten und Neujahr sind zuerst ausgebucht, und die Preise sind dann am höchsten im ganzen Jahr. Die zweite Januarhälfte ist ruhiger und kälter, und der Himmel ist noch dunkel genug für Polarlichter.',
        ],
      },
      {
        title: 'Anreise',
        body: [
          'Drei Flughäfen in Lappland decken das meiste ab. Rovaniemi (RVN) für das Weihnachtsmanndorf und den Süden, Kittilä (KTT) für Levi und Ylläs, Ivalo (IVL) für Saariselkä, Inari und den Norden.',
          'Der Inlandsflug von Helsinki (HEL) nach Lappland dauert 90 Minuten. Von Dezember bis März gibt es auch Direktflüge aus London, Berlin und Paris.',
          'Der Nachtzug Helsinki–Rovaniemi ist langsam, aber die Fahrt die Küste des Bottnischen Meerbusens hinauf über Kemi ist schön, und im Wagen sitzen viele Einheimische, die dieselbe Reise machen.',
        ],
      },
      {
        title: 'Packliste',
        body: [
          'Die meisten Häuser stellen arktische Außenkleidung (-30 °C-Anzüge, Stiefel, Handschuhe, Mützen) kostenlos oder gegen eine kleine Tagesgebühr zur Verfügung. Klären Sie das, bevor Sie mit einem Koffer voller Skiausrüstung fliegen.',
          'Schichten sind wichtiger als dicke Kleidung. Tragen Sie Merinowäsche, darüber Fleece und außen eine winddichte Jacke. Baumwolle hat draußen nichts zu suchen.',
          'Tragen Sie Reserveakkus für die Kamera in der Innentasche der Jacke. Kälte leert sie schnell.',
        ],
      },
      {
        title: 'Was die Reise kostet',
        body: [
          'Blockhütte pro Woche: 800–1\u00a0700 €, für 4–6 Personen im Januar.',
          'Hotel in Rovaniemi: 240–400 €, pro Nacht für zwei im Januar.',
          'Glasiglu: 765–1\u00a0850 €, pro Nacht für zwei im Winter.',
          'Wildnishotel: 480–1\u00a0450 €, pro Nacht für zwei im Januar.',
          'In Levi und Ylläs kostet eine vergleichbare Hütte in den finnischen Skiferien Anfang März 1\u00a0600–3\u00a0300 €. Bei Glasiglu und Wildnishotel ist das Frühstück inbegriffen.',
          'Ausflüge bezahlen Sie extra. Eine Nordlichttour kostet 119–159 € pro Erwachsenen, eine Huskysafari rund 170 € und eine ganztägige Schneemobilsafari 259 €.',
          'Wir haben die Preise am 24. Dezember 2026 auf den Websites von Lomarengas, Sembo, Ranua Resort und der Veranstalter gelesen. Sie ändern sich täglich. Prüfen Sie deshalb vor der Buchung Ihren eigenen Termin.',
        ],
      },
      {
        title: 'Stornobedingungen',
        body: [
          'Die meisten Häuser in Lappland verkaufen die Wochen der Hochsaison inzwischen zu nicht erstattbaren Preisen. Lesen Sie das Kleingedruckte vor dem Klick auf „Buchen“.',
          'Für eine teure Reise lohnt sich eine Reiseversicherung mit Rücktrittsschutz. Lesen Sie in den Bedingungen nach, welche Gründe sie abdeckt.',
          'Unsere Buchungspartner halten die bei der Buchung angezeigten Stornobedingungen ein. Buchen Sie über die Weiterleitung auf dieser Seite, damit Sie durchgehend denselben Preis sehen.',
        ],
      },
      {
        title: 'Insider-Tipps',
        body: [
          'Saariselkä und Inari sind kälter, dunkler und haben stärkere Polarlichter als Rovaniemi, aber Rovaniemi hat den Flughafen, die Aktivitäten, das Weihnachtsmanndorf. Kombinieren Sie beides.',
          'Wenn Sie nur 3 Nächte haben, verbringen Sie sie an einem Ort. Lappland ist größer als erwartet, und Transfers verschlingen Tage.',
          'Polarlicht-Vorhersagen (NOAA, Aurora Service Europe) sind 30–90 Minuten im Voraus genau, nicht Tage im Voraus. Bleiben Sie flexibel.',
        ],
      },
    ],
    readyTitle: 'Bereit zur Buchung?',
    readyLead:
      'Sehen Sie sich handverlesene Objekte nach Kategorie an oder prüfen Sie direkt die aktuelle Verfügbarkeit bei Sembo.',
    browseAll: 'Alle Lappland-Unterkünfte ansehen',
    landscapeAlt: 'Winterlandschaft',
  },
  whenToGo: {
    metaTitle: 'Reisezeit Lappland, Monat-für-Monat-Leitfaden',
    metaDescription:
      'Monat-für-Monat-Leitfaden für Finnisch-Lappland, wann die Polarlichter am stärksten sind, wann der Schnee hält und welche Wochen Einheimische selbst buchen.',
    breadcrumb: 'Reisezeit',
    pageHero: {
      eyebrow: 'Monat für Monat',
      title: 'Wann nach Lappland.',
      subtitle:
        'Der richtige Monat hängt von der Reise ab. Polarlicht zuerst, Skifahren zuerst, Langzeit-Wert, Weihnachtsspitze, jedes Profil hat seinen Sweet Spot. Hier der redaktionelle Monatsüberblick.',
    },
    authorNote:
      'Zusammengestellt aus Berichten von Partnern vor Ort in ganz Finnisch-Lappland.',
    pullQuote: {
      text:
        'Die meisten Polarlichter über Finnisch-Lappland zeigen sich zwischen Abend und den frühen Morgenstunden, und die langen, dunklen Monate von Herbst bis Frühjahr bieten die besten Chancen. Klarer Himmel und etwas Geduld zählen mehr als das genaue Datum.',
      attr: 'LaplandVibes, aus den Polarlicht-Aufzeichnungen unserer Partner in ganz Finnisch-Lappland',
    },
    months: [
      {
        name: 'September',
        pitch: 'Polarlicht-Saison beginnt',
        body:
          'Lange dunkle Nächte setzen ein. Es ist noch kein Schnee gefallen, dies ist die „Ruska“-Zeit, in der die Birken rot und golden werden. Die Polarlichter zeichnen sich gegen kahlen Boden ab; die Farben sind die meistfotografierten des Jahres.',
        bestFor: ['Fotografen', 'Polarlicht-Kurzaufenthalte', 'Wandern + Polarlicht-Kombination'],
        avoidIf: ['Sie kamen ausschließlich wegen des Schnees'],
      },
      {
        name: 'Oktober',
        pitch: 'Ruhige Nebensaison',
        body:
          'Erste Schneeschauer, der Boden bleibt aber meist erst Ende des Monats weiß. Hotels zu Nebensaisonpreisen (30 % unter dem Spitzenpreis), Polarlichter aktiv, sehr wenige Touristen. Das günstigste Polarlicht-Fenster mit vollständiger Aktivitäts-Infrastruktur.',
        bestFor: ['Nordlichtjäger mit Budget', 'Langzeit-Anreise vor der Hochsaison'],
        avoidIf: ['Sie wollen Ski- oder Schneemobilgarantien'],
      },
      {
        name: 'November',
        pitch: 'Polarnacht beginnt, Schnee stabilisiert sich',
        body:
          'Kältester Start in den Lappland-Winter. Im hohen Norden (Utsjoki) beginnt die Polarnacht in den letzten Tagen des Monats. Schnee bleibt Ende November liegen, bis Monatsende öffnen die meisten Resorts und Schneehotels. Ende November bietet das mit Abstand beste Preis-Leistungs-Verhältnis für Langzeitaufenthalte.',
        bestFor: ['Langzeitaufenthalte 50 % unter Spitzenpreis', 'Wiederkehrende Gäste, die die Kälte kennen'],
        avoidIf: ['Erstreisende (Schneeunsicherheit)'],
      },
      {
        name: 'Dezember',
        pitch: 'Weihnachtsspitze',
        body:
          'Weihnachten bis Neujahr ist Spitze in allem, Spitzenpreise, Spitzennachfrage, Spitze des Weihnachtsmann-Tourismus in Rovaniemi. Glasiglus verdreifachen sich, Schneehotels voll geöffnet. Polarlichter weiterhin aktiv, das Wetter aber häufig bewölkter.',
        bestFor: ['Weihnachts-Familienreisen', 'Erstreisende mit Wunsch nach Schneegarantie'],
        avoidIf: ['Budget-empfindliche Reisen', 'Polarlicht-Fokus'],
      },
      {
        name: 'Januar',
        pitch: 'Die lokale Wahl',
        body:
          'Die zweite Januarhälfte ist der ruhige Sweet Spot, Spitzenpreise sind zurückgegangen, die Tage werden spürbar länger, der Schnee ist stabil, die Polarlichter sind besonders aktiv. Die Weihnachtsgäste sind abgereist, die Februar-Schulferien haben noch nicht begonnen.',
        bestFor: ['Langzeitaufenthalte', 'Flitterwochen', 'Polarlicht-Fotografie'],
        avoidIf: ['Sie brauchen irgendeine Form warmer Witterung'],
      },
      {
        name: 'Februar',
        pitch: 'Stärkster Polarlicht-Monat',
        body:
          'Mitte Februar bis Mitte März ist statistisch das stärkste Polarlicht-Fenster des Jahres, dunkler Himmel trifft auf aktives Sonnenwetter. Langzeitaufenthalte wegen europäischer Schulferien wieder zu Spitzenpreisen; 6 Monate im Voraus buchen.',
        bestFor: ['Glasiglus', 'Polarlicht-Wunschreisen'],
        avoidIf: ['Kurzfristplaner'],
      },
      {
        name: 'März',
        pitch: 'Das Licht kehrt zurück',
        body:
          'Die Tage werden rasch länger, bis Monatsende 13 Stunden Tageslicht. Polarlichter weiterhin stark in dunklen Morgen- und späten Abendstunden. Frühjahrsskifahren an den Südhängen der Fjells. Der fotogenste Skimonat.',
        bestFor: ['Ski-in-Langzeitaufenthalte', 'Wer Licht + Polarlichter will'],
        avoidIf: ['Fotografen, die wegen der Polarnacht kamen'],
      },
      {
        name: 'April',
        pitch: 'Frühlingsschnee + Licht',
        body:
          'Schnee weiterhin tief, Skifahren auf den Fjells weiterhin ausgezeichnet. Die Polarlicht-Saison endet Anfang April, da die Nächte zu hell werden. Ende April ist erneut Übergangszeit, Preise fallen um 30 %, Häuser weiter geöffnet, Sonne 16+ Stunden über dem Horizont.',
        bestFor: ['Spätsaison-Ski-Langzeitaufenthalte', 'Langlauf'],
        avoidIf: ['Polarlicht-Fokus'],
      },
    ],
    bestForLabel: 'Am besten für',
    skipIfLabel: 'Auslassen wenn',
    cheatKicker: 'Der lokale Spickzettel',
    cheatH2: 'Drei Wochen, die sich Einheimische selbst sichern.',
    cheatP1:
      '<strong class="text-charcoal">Ende November (Woche 47–48).</strong> Der Schnee hat sich gerade stabilisiert, die dunkelsten Wochen des Jahres beginnen, die Polarlicht-Saison ist voll aktiv. Langzeit-Preise 40–50 % unter Spitze. Einige Häuser noch nicht vollständig geöffnet, vor Buchung prüfen.',
    cheatP2:
      '<strong class="text-charcoal">Zweite Januarhälfte (Woche 3–4).</strong> Die einzige beste Polarlicht-vs-Kosten-Woche der Saison. Weihnachtsgäste weg, Februar-Ferien noch nicht begonnen, Tage werden länger, Schnee voll gelegt. Genau dann nimmt unser Redakteur Urlaub.',
    cheatP3:
      '<strong class="text-charcoal">Ende April (Woche 16–17).</strong> Höhepunkt des Frühlingsskifahrens, Sonne 16 h/Tag über dem Horizont, Schnee weiterhin tief auf nordseitigen Hängen. Das Polarlicht-Fenster ist geschlossen, doch das Licht allein lohnt die Reise. Preise fallen nach Ostern um 30 %.',
    marginLabel: 'Buchungstiming',
    marginBody:
      'Spitze Februar: 6 Monate vorab buchen. Ende Januar: 3 Monate. Übergangszeit (November, Ende April): 6–8 Wochen reichen. Weihnachten / Silvester: mindestens 9 Monate, mit Ersatzdaten, die Spitze ist im Frühjahr weg.',
    readGuide: 'Buchungsleitfaden lesen',
    seeLong: 'Langzeitaufenthalte ansehen',
  },
  hotelsData: [
    {
      name: 'Arctic TreeHouse Resort',
      location: 'Rovaniemi',
      highlight: 'Designhotel · Suiten am Waldrand',
      description:
        'Ein Designhotel mit 70 Suiten, eingebettet in den Kiefernwald hinter dem Santa Park in Rovaniemi. Jede Suite hat eine Panorama-Glasfront zum Wald und eine nordisch-minimalistische Einrichtung. Starkes hauseigenes Restaurant, Rakas, regional bezogen, und das Resort-Saunadorf steht allen Gästen offen.',
    },
    {
      name: 'Arctic Light Hotel',
      location: 'Rovaniemi Zentrum',
      highlight: 'Boutique 57 Zimmer · funktionalistischer Bau von 1939',
      description:
        'Ein Boutique-Hotel mit 57 Zimmern in einem funktionalistischen Bau von 1939, einst Redaktion der Lokalzeitung, wiederaufgebaut nach der Zerstörung Rovaniemis im Lappland-Krieg 1944. Jede Etage hat ein eigenes Interieurthema; die Dach-Suite hat eine eigene Sauna. Das architektonisch ernsthafteste Hotel der Stadt.',
    },
    {
      name: 'Levi Spirit',
      location: 'Levi',
      highlight: 'Designvillen · Spa · Ski-in/out',
      description:
        'Hochwertiges Villenhotel am Fuß des Levi-Fjells. Private Außen-Hot-Tubs, Sauna in jeder Villa, Ski-in/out-Zugang zu den Liften und ein Vollservice-Spa. Für Erwachsene konzipiert, kein Kinderprogramm, dafür ruhige Zimmer und gutes Essen.',
    },
    {
      name: 'Lapland Hotels Saaga',
      location: 'Ylläsjärvi (Ylläs)',
      highlight: 'Ylläs-Klassiker · Ski-in/out · Spa & Pool',
      description:
        'Das klassische Hotel auf der ruhigeren Ylläsjärvi-Seite des Ylläs, rund hundert Meter vom Iso-Ylläs-Lift entfernt, im Winter Ski-in/Ski-out. Pool-, Spa- und Fitnessbereich sind für Standard- und Superior-Zimmer inklusive; die Apartments haben zusätzlich eigene Saunen. Das Buffetrestaurant Biegga blickt auf das Fjell und den See Ylläsjärvi.',
    },
    {
      name: 'Star Arctic Hotel',
      location: 'Saariselkä',
      highlight: 'Hügelkuppe · dunkelster Himmel · Suiten- & Glashütten-Mix',
      description:
        'Ein Hybridhaus, klassische Hotelzimmer plus Glasdach-Hütten auf dem höchsten Punkt über Saariselkä. Praktisch keine Lichtverschmutzung. Die Hotelzimmer bieten dieselbe Hügel-Aussicht durch ein überdimensioniertes Fenster und kosten rund 40 % weniger als die Hütten.',
    },
  ],
  longStaysData: [
    {
      name: 'Arctic TreeHouse Resort, Langzeit',
      location: 'Rovaniemi',
      highlight: 'Designsuiten · Wochenpreise · Saunadorf',
      description:
        'Designsuiten mit Blick auf den Kiefernwald am Rand des Santa Park. Wochenpreis 25 % unter dem Nachtpreis. Jede Suite verfügt über eine Kochnische, eine Panorama-Glasfront und Zugang zum Resort-Saunadorf, eine der wenigen Möglichkeiten, einen vollständigen Langzeitaufenthalt in Rovaniemi ohne klassische Blockhütte zu buchen.',
    },
    {
      name: 'Levi Residences, Penthouse-Suiten',
      location: 'Levi-Dorf',
      highlight: '2-Zimmer · Ski-in · private Sauna · Wochenpreise',
      description:
        'Zwei-Zimmer-Apartments am Fuß des Levi-Fjells, fußläufig zu Liften und Dorf. Jede Einheit verfügt über eine private holzbeheizte Sauna, eine echte Küche und ein Vier-Nächte-Minimum von Dezember bis März. Die Wahl für Familien, die eine Skiwoche verbringen, ohne auf städtische Annehmlichkeiten zu verzichten.',
    },
    {
      name: 'Lapland Hotels Ounasvaara Chalets',
      location: 'Rovaniemi · Ounasvaara-Fjell',
      highlight: 'Ski-in/out · Fußweg ins Zentrum Rovaniemis',
      description:
        'Voll ausgestattete Chalets am Ounasvaara-Fjell. Im Winter Ski-in/Ski-out, zehn Minuten Fußweg ins Zentrum Rovaniemis. Die flexibelste Langzeit-Option, wenn Sie städtische Bequemlichkeit mit arktischen Morgenstunden verbinden möchten.',
    },
    {
      name: "Lapland Hotels Bear's Lodge",
      location: 'Nationalpark Pyhä-Luosto',
      highlight: 'Nationalpark vor der Tür · private Sauna · Familien',
      description:
        'Traditionelle Blockhütten neben dem Nationalpark Pyhä-Luosto. Volle Küchen, private holzbeheizte Saunen, Seezugang. Die richtige Antwort für einen mehrwöchigen Familienaufenthalt, in dem die Tage um Schneeschuhwandern und Langlaufloipen kreisen, nicht um Sehenswürdigkeiten.',
    },
    {
      name: 'Wilderness Hotel Nangu, Seeufervillen',
      location: 'Inarisee, Südufer',
      highlight: 'Samische Aktivitäten · Seeblick · Langzeitpreise',
      description:
        'Seevillen am Inarisee mit Räumen zum Wasser. Samisch geführtes Eisfischen, geführtes Wildnis-Skifahren, das Sami-Museum Inari zwanzig Minuten entfernt. Langzeitpreise ab vier Nächten, der kulturreichste See-Langzeitaufenthalt.',
    },
  ],
  glassIgloosData: [
    {
      name: 'Kakslauttanen Arctic Resort',
      location: 'Saariselkä',
      highlight: 'Das originale Glasiglu · Kelo-Glas verfügbar',
      description:
        'Das Resort, das das moderne Glasiglu erfand. Wählen Sie Kelo-Glas statt der klassischen Glasiglus, Kelo verbindet das Panorama-Glasdach mit einer beheizten Blockstruktur, einer Kochnische und einem Kamin. Zwei-Nächte-Minimum holt das Beste heraus.',
    },
    {
      name: 'Levin Iglut',
      location: 'Levi-Fjell',
      highlight: 'Motorisierte Aurora-Betten · Lage auf der Fjellkuppe',
      description:
        'Premium-Glasiglus auf dem Levi-Fjell, deutlich über der Lichtglocke des Dorfes. Motorisierte Betten richten sich zum Polarlichtbogen aus, jede Einheit hat eine eigene Kochnische, technisch das beste der fünf finnischen Resorts.',
    },
    {
      name: 'Aurora Village',
      location: 'Ivalo',
      highlight: 'Wildnislage nahe Ivalo · weit gesetzte Hütten',
      description:
        'Glasdach-Hütten in unberührtem Wald nahe Ivalo. Die Hütten stehen weit auseinander für Privatsphäre, die Umgebung ist dunkel genug, dass die Polarlichter durch dünne Wolken erkennbar sind. Das am abgeschiedensten wirkende Glasiglu-Objekt auf dieser Seite.',
    },
    {
      name: 'Aurora Pyramids',
      location: 'Inarisee',
      highlight: 'Pyramidenhütten · Seereflexionen',
      description:
        'Pyramidenförmige Hütten mit Glasfront am Ufer des Inarisees. Der gefrorene See spiegelt den Polarlichtbogen, sobald der Wind unter 3 m/s fällt, eine Blickgeometrie, die kein anderes finnisches Objekt bietet.',
    },
  ],
  wildernessData: [
    {
      name: 'Iso-Syöte Eagle View Suites',
      location: 'Iso-Syöte (Pudasjärvi, knapp südlich Lapplands)',
      highlight: 'Oberhalb der Baumgrenze · aus Oulu erreichbar',
      description:
        'Suiten in Kiefernbauweise auf 432 m am Iso-Syöte-Fjell, dem südlichsten echten Fjell Finnlands. Nordlichtbeobachtung oberhalb der Baumgrenze ohne den langen Flug nach Saariselkä, und 90 Minuten vom Flughafen Oulu.',
    },
    {
      name: 'Wilderness Hotel Muotka',
      location: 'Region Saariselkä',
      highlight: 'Aurora-Weckdienst · Hotelkomfort',
      description:
        'Aurora-Hütten mit raumhoher Verglasung zu den umliegenden Fjells. Vor Ort beschäftigte Nordlichtjäger wecken Gäste bei zunehmender Aktivität, nützlich, da die meisten Polarlicht-Fenster deutlich nach Mitternacht auftreten. Hotelkomfort in Wildnislage.',
    },
  ],
  allCategoriesSummary: [
    { slug: 'long-stays', description: 'Wochen- und Monatsmieten, Villen, Designhütten, Skiapartments.' },
    { slug: 'hotels', description: 'Boutique-, Design- und klassische Lappland-Hotels für kurze Aufenthalte.' },
    { slug: 'glass-igloos', description: 'Vier Resorts mit Glasiglus in Lappland.' },
    { slug: 'wilderness', description: 'Zwei Häuser in der Wildnis, weit weg von allem.' },
  ],
};
