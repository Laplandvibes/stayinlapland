/**
 * Italia (it) · etusivu. Käännetty englannista 25.12.2026 (Kielilokalisoija), otsikko ja kuvaus SEO-asiantuntijalta.
 * Lähde: src/housing/home.ts (`en`). Luvut, linkit, tunnisteet ja kuvat ovat samat kuin englannissa.
 */
import type { HousingHomeCopy } from '../../home';
import { pickSources } from '../../sources';
import common from './common';

const SOURCES = ['tkVaesto', 'tkVuokrat', 'kemi', 'sodankyla', 'inari', 'kesko2026', 'fmi', 'foreca', 'traficom', 'ounasvaara', 'yle2025das'] as const;

const copy: HousingHomeCopy = {
  metaTitle: 'Vivere in Lapponia, Finlandia. Casa, lavoro e vita quotidiana',
  metaDescription:
    'Vivere nella Lapponia finlandese. Affitti da Rovaniemi a Ivalo, alloggi per lavoratori stagionali, trasloco, costo della vita e vita quotidiana.',
  schemaName: 'StayInLapland, vivere nella Lapponia finlandese',
  hero: {
    h1a: 'Vivere in Lapponia.',
    h1b: 'Dalla notte polare al sole di mezzanotte.',
    lead: 'Dove trovare un appartamento in affitto, quanto costa la vita quotidiana e come si vive qui tutto l’anno. Un monolocale a Rovaniemi costa circa 560 euro al mese.',
    ctaPrimary: 'Affitti',
    ctaSecondary: 'Lavoro stagionale',
  },
  towns: {
    kicker: 'Affitti città per città',
    h2: 'Dove si trasferisce?',
    lead: 'In Lapponia vivono 176.215 persone, oltre un terzo a Rovaniemi. Ogni pagina riporta il livello degli affitti, i locatori e dove presentare domanda.',
    items: [
      {
        slug: 'rovaniemi',
        name: 'Rovaniemi',
        stats: [
          { value: '66.191', label: 'abitanti' },
          { value: '≈\u00a0560\u00a0€', label: 'monolocale al mese' },
        ],
        body: 'Il mercato degli affitti più grande della Lapponia. I monolocali scarseggiano ad agosto e settembre, quando gli studenti si trasferiscono in città.',
        cta: 'Affitti a Rovaniemi',
        image: '/images/housing-card-rovaniemi-ounasvaara.webp',
        alt: 'Rovaniemi vista da Ounasvaara a giugno, con il fiume Kemijoki, i ponti di Suutarinkorva e i quartieri residenziali',
      },
      {
        slug: 'kemi-tornio',
        name: 'Kemi e Tornio',
        stats: [
          { value: '19.339', label: 'abitanti a Kemi' },
          { value: '20.823', label: 'abitanti a Tornio' },
        ],
        body: 'Cominci dalle società di alloggi delle due città. A Kemi gli appartamenti in affitto della città sono gestiti da Itätuuli.',
        cta: 'Affitti a Kemi e Tornio',
        image: '/images/housing-card-kemin-kirkko.webp',
        alt: 'La chiesa di Kemi in una sera d’inverno innevata',
      },
      {
        slug: 'kittila-levi',
        name: 'Kittilä e Levi',
        stats: [
          { value: '6.973', label: 'abitanti' },
          { value: '+2,0%', label: 'popolazione 2025' },
        ],
        body: 'Il secondo comune della Lapponia per crescita della popolazione. In inverno migliaia di lavoratori stagionali si contendono gli stessi appartamenti.',
        cta: 'Affitti a Kittilä e Levi',
        image: '/images/housing-levi-uudet-talot.webp',
        alt: 'Case nuove in costruzione a Levi, con il fjäll Levi sullo sfondo',
      },
      {
        slug: 'ivalo-inari',
        name: 'Ivalo, Inari e Saariselkä',
        stats: [
          { value: '7.244', label: 'abitanti' },
          { value: 'oltre 500', label: 'alloggi comunali' },
        ],
        body: 'La società del comune, Inarin Vuokra-asunnot Oy, affitta appartamenti a Ivalo, Inari e Saariselkä. Presenti la domanda direttamente alla società.',
        cta: 'Affitti a Ivalo e Inari',
        image: '/images/housing-card-inari-juutuanjoki.webp',
        alt: 'Case sulla riva del fiume Juutuanjoki, in parte ghiacciato, nel villaggio di Inari a marzo',
      },
    ],
    more: 'Tutti i 21 comuni della Lapponia',
  },
  paths: {
    kicker: 'Caso per caso',
    h2: 'Da dove cominciare?',
    lead: 'Viene a lavorare per una stagione, si trasferisce per sempre o Le serve un tetto per qualche settimana?',
    cards: [
      { key: 'seasonal', title: 'Alloggio per stagionali', body: 'Alloggio del datore di lavoro, appartamento vacanza con affitto stagionale o alloggio comunale. Che cosa chiedere prima di firmare.', image: '/images/housing-seasonal-card-yllasjarvi.webp', alt: 'Ylläs e boschi innevati visti dall’alto in un tramonto d’inverno' },
      { key: 'moving', title: 'Trasferirsi in Lapponia', body: 'Cambio di indirizzo, pneumatici invernali, asilo, contratto di elettricità e notte polare. La lista per il primo mese.', image: '/images/housing-moving-card-talvitie.webp', alt: 'Strada innevata in un bosco di abeti, con paletti segnaneve sul ciglio' },
      { key: 'cost', title: 'Costo della vita', body: 'Affitto, elettricità, carburante e sussidio abitativo in cifre. Che cosa costa meno qui e che cosa no.', image: '/images/housing-cost-card-polttopuut.webp', alt: 'Catasta di legna e panca contro la parete di una casa in tronchi in un giorno di neve' },
      { key: 'longStays', title: 'Soggiorni lunghi', body: 'Da un mese a un intero inverno. Appartamento arredato in affitto, baita a settimana o alloggio del datore di lavoro, e che cosa copre la legge sugli affitti.', image: '/images/housing-longstay-card-mokki.webp', alt: 'Baita rossa tra betulle coperte di brina' },
    ],
  },
  work: {
    kicker: 'Sito gemello LaplandWork.com',
    h2a: 'Prima il lavoro,',
    h2b: 'poi arriva la casa.',
    body: 'LaplandWork.com raccoglie le offerte di lavoro aperte in Lapponia, nelle stazioni sciistiche, negli hotel, nelle aziende di attività all’aperto e nella sanità. I lavori stagionali includono spesso l’alloggio, quindi guardi prima le offerte e solo dopo cerchi un appartamento.',
    stripText: 'Su LaplandWork.com ci sono le offerte di lavoro nelle stazioni sciistiche, negli hotel e nella sanità della Lapponia.',
    cta: 'Vedi le offerte',
    image: '/images/housing-yllas-hiihtokeskus.webp',
    alt: 'Il noleggio sci e la scuola di sci della stazione di Ylläs in estate, con i cannoni da neve riposti sotto la tettoia',
    caption: 'Ylläs a luglio 2026. I cannoni da neve aspettano la stagione.',
  },
  life: {
    kicker: 'La vita quotidiana in Lapponia',
    h2: 'Quattro stagioni, quattro Lapponie diverse.',
    lead: 'Qui la stagione è più del tempo che fa. Decide come ci si sposta la sera, che cosa si fa nel fine settimana e quando si cerca casa.',
    cards: [
      { season: 'Da novembre a gennaio', title: 'Notte polare', body: 'Nell’estremo nord della Lapponia il sole non sorge affatto. A Nuorgam la notte polare dura dal 25 novembre al 17 gennaio. Lo sci però non si ferma. A Ounasvaara, a Rovaniemi, sono illuminati circa 50 chilometri di piste da fondo, e nelle sere serene l’aurora boreale si vede dal cortile di casa.', image: '/images/housing-arki-revontulet.webp', alt: 'Aurora boreale sopra una strada forestale innevata in una notte d’inverno', href: '/moving-to-lapland#light', linkLabel: 'Luce e buio' },
      { season: 'Marzo e aprile', title: 'Fine inverno', body: 'La luce torna in fretta, ma i laghi sono ancora ghiacciati. È il momento della pesca sul ghiaccio, dello sci sulla neve crostosa e della motoslitta sui percorsi segnalati. Gli pneumatici chiodati si possono usare anche dopo marzo, se le condizioni della strada lo richiedono.', image: '/images/housing-arki-pilkki.webp', alt: 'Due persone pescano sul ghiaccio al tramonto', href: '/moving-to-lapland#car', linkLabel: 'Auto e distanze' },
      { season: 'Giugno e luglio', title: 'Sole di mezzanotte', body: 'A Nuorgam il sole non tramonta dal 16 maggio al 29 luglio, e a Rovaniemi, sul Circolo polare artico, resta sopra l’orizzonte intorno alla festa di mezza estate. Le serate si passano all’aperto, sul lago e in baita. Le tende oscuranti sono l’acquisto più importante dell’estate.', image: '/images/housing-arki-keskiyo-hetta.webp', alt: 'Il lago Ounasjärvi e il fjäll Ounastunturi nel sole di mezzanotte a Hetta a giugno, con una barca a remi in primo piano', href: '/seasonal-worker-housing#summer', linkLabel: 'Estate e lavoro' },
      { season: 'Settembre e ottobre', title: 'Colori d’autunno', body: 'Le betulle dei fjäll e gli arbusti nani cambiano colore, e le sere sempre più buie riportano l’aurora boreale. L’autunno è anche tempo di traslochi. Ad agosto e settembre arrivano a Rovaniemi i nuovi studenti, ed è allora che la concorrenza per i monolocali è più forte.', image: '/images/housing-arki-ruska.webp', alt: 'La riva di un fiume nei colori d’autunno e un piccolo granaio', href: '/rentals', linkLabel: 'Affitti' },
    ],
    more: { label: 'Quando andare in Lapponia? Mese per mese', href: '/when-to-go' },
  },
  faq: {
    kicker: 'Le più richieste',
    h2: 'Prima di trasferirsi.',
    items: [
      { q: 'Si può vivere in Lapponia tutto l’anno senza auto?', a: 'A Rovaniemi sì. Il centro, l’università e i negozi si raggiungono a piedi o in autobus. Nei villaggi ai piedi dei fjäll e nei comuni più piccoli l’auto è di fatto indispensabile, perché le distanze sono di decine di chilometri e gli autobus sono pochi.' },
      { q: 'Quanto costa un appartamento in affitto a Rovaniemi?', a: 'Secondo Statistics Finland, da luglio a settembre 2026 l’affitto medio di un monolocale a libero mercato a Rovaniemi è stato di 18,63\u00a0€/m² e quello di un bilocale di 14,40\u00a0€/m². Moltiplichi la cifra per la superficie. Un monolocale di 30\u00a0m² costa circa 560\u00a0€ al mese e un bilocale di 50\u00a0m² circa 720\u00a0€ al mese.' },
      { q: 'Il datore di lavoro fornisce un alloggio agli stagionali?', a: 'Spesso, ma non sempre e non gratis. Nelle stazioni sciistiche i datori di lavoro affittano case a schiera e appartamenti vacanza per il personale, e l’affitto viene di solito trattenuto dallo stipendio. Chieda informazioni sull’alloggio per iscritto già al momento dell’offerta di lavoro.' },
      { q: 'Quanto è buia la notte polare?', a: 'Secondo l’Istituto meteorologico finlandese la notte polare dura quasi due mesi a Nuorgam (dal 25 novembre al 17 gennaio) e solo quattro giorni, appena prima di Natale, a Sodankylä. Rovaniemi non ha una notte polare in senso stretto, perché il suo limite passa un po’ a nord del Circolo polare artico. In inverno il sole resta basso, ma a mezzogiorno c’è luce, e la neve moltiplica la poca che c’è.' },
      { q: 'Dove trovo aiuto per trasferirmi dall’estero?', a: 'Il nostro sito gemello laplandwork.com spiega permessi di soggiorno, codice personale di identità, tessera fiscale e conto bancario. Gli aspetti pratici della casa e della vita quotidiana sono nella pagina «Trasferirsi in Lapponia».' },
    ],
  },
  holiday: {
    h2: 'Viene in vacanza?',
    lead: 'Se viene solo in visita, scelga un igloo di vetro, una baita di tronchi o un hotel.',
    cta: { label: 'Vedi gli alloggi', href: 'https://laplandstays.com/it/' },
    cards: [
      { title: 'Igloo di vetro', link: 'Vedi gli igloo', href: 'https://laplandstays.com/it/glass-igloos/', image: '/images/loma-lasi-iglut.webp', alt: 'Igloo di vetro illuminati in un bosco innevato a Kakslauttanen' },
      { title: 'Baite di tronchi', link: 'Vedi le baite', href: 'https://laplandstays.com/it/cabins/', image: '/images/loma-hirsimokki.webp', alt: 'Casa in tronchi e granaio nella neve in una sera d’inverno a Muonio, con le lampade accese' },
      { title: 'Hotel', link: 'Vedi gli hotel', href: 'https://laplandstays.com/it/property-types/#mountain-chalets', image: '/images/loma-hotelli.webp', alt: 'Camere d’albergo in case separate in un bosco innevato, viste dall’alto' },
    ],
  },
  authorNote:
    'I valori sono gli affitti medi al m² a libero mercato di Statistics Finland da luglio a settembre 2026, arrotondati. I dati sugli abitanti sono del 31 dicembre 2025. Ogni dato è stato verificato a novembre 2026 sulla fonte indicata sotto, e aggiorniamo gli affitti quando esce il trimestre successivo.',
  sources: pickSources('it', SOURCES, common.sourceLabels),
};

export default copy;
