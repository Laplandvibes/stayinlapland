/**
 * Espanja (es) · etusivu. Käännetty englannista 25.12.2026 (Kielilokalisoija), otsikko ja kuvaus SEO-asiantuntijalta.
 * Lähde: src/housing/home.ts (`en`). Luvut, linkit, tunnisteet ja kuvat ovat samat kuin englannissa.
 */
import type { HousingHomeCopy } from '../../home';
import { pickSources } from '../../sources';
import common from './common';

const SOURCES = ['tkVaesto', 'tkVuokrat', 'kemi', 'sodankyla', 'inari', 'kesko2026', 'fmi', 'foreca', 'traficom', 'ounasvaara', 'yle2025das'] as const;

const copy: HousingHomeCopy = {
  metaTitle: 'Vivir en Laponia, Finlandia. Vivienda, trabajo y día a día',
  metaDescription:
    'Vivir en la Laponia finlandesa. Alquileres de Rovaniemi a Ivalo, vivienda para trabajadores de temporada, mudanza, coste de vida y el día a día.',
  schemaName: 'StayInLapland, vivir en la Laponia finlandesa',
  hero: {
    h1a: 'Vivir en Laponia.',
    h1b: 'De la noche polar al sol de medianoche.',
    lead: 'Dónde encontrar un alquiler, cuánto cuesta el día a día y cómo se vive aquí todo el año. Un estudio en Rovaniemi cuesta unos 560 euros al mes.',
    ctaPrimary: 'Alquileres',
    ctaSecondary: 'Trabajo de temporada',
  },
  towns: {
    kicker: 'Alquiler localidad por localidad',
    h2: '¿Adónde se muda?',
    lead: 'En Laponia viven 176\u00a0215 personas, más de un tercio de ellas en Rovaniemi. Cada página recoge el nivel de los alquileres, los arrendadores y dónde presentar la solicitud.',
    items: [
      {
        slug: 'rovaniemi',
        name: 'Rovaniemi',
        stats: [
          { value: '66\u00a0191', label: 'habitantes' },
          { value: '≈\u00a0560\u00a0€', label: 'un estudio al mes' },
        ],
        body: 'El mayor mercado de alquiler de Laponia. Los estudios escasean en agosto y septiembre, cuando los estudiantes se mudan a la ciudad.',
        cta: 'Alquiler en Rovaniemi',
        image: '/images/housing-card-rovaniemi-ounasvaara.webp',
        alt: 'Rovaniemi visto desde Ounasvaara en junio, con el río Kemijoki, los puentes de Suutarinkorva y barrios residenciales',
      },
      {
        slug: 'kemi-tornio',
        name: 'Kemi y Tornio',
        stats: [
          { value: '19\u00a0339', label: 'habitantes en Kemi' },
          { value: '20\u00a0823', label: 'habitantes en Tornio' },
        ],
        body: 'Empiece por las empresas de vivienda de las propias ciudades. En Kemi, Itätuuli gestiona las viviendas de alquiler de la ciudad.',
        cta: 'Alquiler en Kemi y Tornio',
        image: '/images/housing-card-kemin-kirkko.webp',
        alt: 'La iglesia de Kemi en una noche nevada de invierno',
      },
      {
        slug: 'kittila-levi',
        name: 'Kittilä y Levi',
        stats: [
          { value: '6973', label: 'habitantes' },
          { value: '+2,0\u00a0%', label: 'población en 2025' },
        ],
        body: 'El segundo municipio de Laponia que más crece. En invierno, miles de trabajadores de temporada compiten por las mismas viviendas.',
        cta: 'Alquiler en Kittilä y Levi',
        image: '/images/housing-levi-uudet-talot.webp',
        alt: 'Casas nuevas en construcción en Levi, con el fjäll de Levi al fondo',
      },
      {
        slug: 'ivalo-inari',
        name: 'Ivalo, Inari y Saariselkä',
        stats: [
          { value: '7244', label: 'habitantes' },
          { value: 'más de 500', label: 'viviendas municipales' },
        ],
        body: 'La empresa municipal Inarin Vuokra-asunnot Oy alquila viviendas en Ivalo, Inari y Saariselkä. Presente la solicitud directamente a la empresa.',
        cta: 'Alquiler en Ivalo e Inari',
        image: '/images/housing-card-inari-juutuanjoki.webp',
        alt: 'Casas a orillas del río Juutuanjoki, helado en parte, en el pueblo de Inari en marzo',
      },
    ],
    more: 'Los 21 municipios de Laponia',
  },
  paths: {
    kicker: 'Según su caso',
    h2: '¿Por dónde empieza?',
    lead: '¿Viene a trabajar una temporada, se muda para quedarse o necesita un techo para unas semanas?',
    cards: [
      { key: 'seasonal', title: 'Vivienda de temporada', body: 'Alojamiento del empleador, apartamento vacacional con contrato de temporada o alquiler municipal. Qué preguntar antes de firmar.', image: '/images/housing-seasonal-card-yllasjarvi.webp', alt: 'Ylläs y bosques nevados vistos desde el aire en un atardecer de invierno' },
      { key: 'moving', title: 'Mudarse a Laponia', body: 'Cambio de domicilio, neumáticos de invierno, guardería, contrato de electricidad y noche polar. La lista para el primer mes.', image: '/images/housing-moving-card-talvitie.webp', alt: 'Carretera nevada a través de un bosque de píceas, con balizas de nieve en el arcén' },
      { key: 'cost', title: 'Coste de vida', body: 'Alquiler, electricidad, combustible y ayuda a la vivienda en cifras. Qué es más barato aquí y qué no.', image: '/images/housing-cost-card-polttopuut.webp', alt: 'Pila de leña y banco junto a la pared de una casa de troncos en un día de nieve' },
      { key: 'longStays', title: 'Estancias largas', body: 'De un mes a todo un invierno. Apartamento de alquiler amueblado, cabaña por semanas o alojamiento del empleador, y qué cubre la ley de arrendamientos.', image: '/images/housing-longstay-card-mokki.webp', alt: 'Cabaña roja entre abedules cubiertos de escarcha' },
    ],
  },
  work: {
    kicker: 'Sitio hermano LaplandWork.com',
    h2a: 'Primero el empleo,',
    h2b: 'la vivienda viene después.',
    body: 'LaplandWork.com publica los empleos abiertos en Laponia, en estaciones de esquí, hoteles, empresas de actividades y sanidad. Los empleos de temporada suelen incluir vivienda, así que mire las ofertas antes de buscar apartamento.',
    stripText: 'En LaplandWork.com están los empleos abiertos en las estaciones de esquí, los hoteles y la sanidad de Laponia.',
    cta: 'Ver empleos',
    image: '/images/housing-yllas-hiihtokeskus.webp',
    alt: 'El alquiler de esquís y la escuela de esquí de la estación de Ylläs en verano, con los cañones de nieve guardados bajo el porche',
    caption: 'Ylläs en julio de 2026. Los cañones de nieve esperan la temporada.',
  },
  life: {
    kicker: 'El día a día en Laponia',
    h2: 'Cuatro estaciones, cuatro Laponias distintas.',
    lead: 'Aquí la estación del año es más que el tiempo que hace. Decide cómo se mueve la gente por la noche, qué se hace el fin de semana y cuándo se busca vivienda.',
    cards: [
      { season: 'Noviembre a enero', title: 'Noche polar', body: 'En el extremo norte de Laponia el sol no sale en absoluto. En Nuorgam la noche polar dura del 25 de noviembre al 17 de enero. Aun así, se sigue esquiando. En Ounasvaara, en Rovaniemi, hay unos 50 kilómetros de pistas de esquí de fondo iluminadas, y en las noches despejadas la aurora boreal se ve desde el patio de casa.', image: '/images/housing-arki-revontulet.webp', alt: 'Aurora boreal sobre un camino forestal nevado en una noche de invierno', href: '/moving-to-lapland#light', linkLabel: 'Luz y oscuridad' },
      { season: 'Marzo y abril', title: 'Fin del invierno', body: 'La luz vuelve deprisa, pero los lagos siguen helados. Es la época de pescar en el hielo, esquiar sobre la nieve endurecida y recorrer en moto de nieve las rutas señalizadas. Los neumáticos con clavos se permiten también después de marzo si el estado de la carretera lo exige.', image: '/images/housing-arki-pilkki.webp', alt: 'Dos personas pescan en el hielo al atardecer', href: '/moving-to-lapland#car', linkLabel: 'Coche y distancias' },
      { season: 'Junio y julio', title: 'Sol de medianoche', body: 'En Nuorgam el sol no se pone del 16 de mayo al 29 de julio, y en Rovaniemi, en el Círculo Polar Ártico, se mantiene sobre el horizonte en torno al solsticio de verano. Las tardes se pasan al aire libre, en el lago y en la cabaña. Las cortinas opacas son la compra más importante del verano.', image: '/images/housing-arki-keskiyo-hetta.webp', alt: 'El lago Ounasjärvi y el fjäll Ounastunturi bajo el sol de medianoche en Hetta en junio, con una barca de remos en primer plano', href: '/seasonal-worker-housing#summer', linkLabel: 'Verano y trabajo' },
      { season: 'Septiembre y octubre', title: 'Colores del otoño', body: 'Los abedules de montaña y los arbustos enanos se tiñen de color, y las noches cada vez más oscuras traen de vuelta la aurora boreal. El otoño es también época de mudanzas. En agosto y septiembre llegan nuevos estudiantes a Rovaniemi, y es cuando más se compite por los estudios.', image: '/images/housing-arki-ruska.webp', alt: 'Orilla de un río con los colores del otoño y un pequeño granero', href: '/rentals', linkLabel: 'Alquileres' },
    ],
    more: { label: '¿Cuándo ir a Laponia? Mes a mes', href: '/when-to-go' },
  },
  faq: {
    kicker: 'Lo más preguntado',
    h2: 'Antes de mudarse.',
    items: [
      { q: '¿Se puede vivir en Laponia todo el año sin coche?', a: 'En Rovaniemi, sí. Al centro, a la universidad y a las tiendas se llega a pie o en autobús. En los pueblos de montaña y en los municipios más pequeños el coche es en la práctica imprescindible, porque las distancias son de decenas de kilómetros y hay pocos autobuses.' },
      { q: '¿Cuánto cuesta un alquiler en Rovaniemi?', a: 'Según Statistics Finland, el alquiler medio de un estudio del mercado libre en Rovaniemi fue de 18,63\u00a0€/m² de julio a septiembre de 2026, y el de un apartamento de un dormitorio, de 14,40\u00a0€/m². Multiplique la cifra por la superficie. Un estudio de 30\u00a0m² cuesta unos 560\u00a0€ al mes y un apartamento de un dormitorio de 50\u00a0m², unos 720\u00a0€ al mes.' },
      { q: '¿Ofrece el empleador vivienda a los trabajadores de temporada?', a: 'A menudo, pero no siempre ni gratis. En las estaciones de esquí los empleadores alquilan casas adosadas y apartamentos vacacionales para el personal, y el alquiler se suele descontar del salario. Pregunte por la vivienda por escrito en cuanto reciba la oferta de trabajo.' },
      { q: '¿Es muy oscura la noche polar?', a: 'Según el Instituto Meteorológico Finlandés, la noche polar dura casi dos meses en Nuorgam (del 25 de noviembre al 17 de enero) y solo cuatro días, justo antes de Navidad, en Sodankylä. Rovaniemi no tiene una noche polar propiamente dicha, porque su límite pasa un poco al norte del Círculo Polar Ártico. En invierno el sol se mantiene bajo, pero a mediodía hay claridad, y la nieve multiplica la poca luz que hay.' },
      { q: '¿Dónde encuentro ayuda para mudarme desde el extranjero?', a: 'Nuestro sitio hermano laplandwork.com explica los permisos de residencia, el número de identificación personal, la tarjeta fiscal y la cuenta bancaria. Lo práctico sobre la vivienda y el día a día está en la página «Mudarse a Laponia».' },
    ],
  },
  holiday: {
    h2: '¿Viene de vacaciones?',
    lead: 'Si solo viene de visita, elija un iglú de cristal, una cabaña de troncos o un hotel.',
    cta: { label: 'Ver alojamientos', href: 'https://laplandstays.com/es/' },
    cards: [
      { title: 'Iglús de cristal', link: 'Ver iglús', href: 'https://laplandstays.com/es/glass-igloos/', image: '/images/loma-lasi-iglut.webp', alt: 'Iglús de cristal iluminados en un bosque nevado en Kakslauttanen' },
      { title: 'Cabañas de troncos', link: 'Ver cabañas', href: 'https://laplandstays.com/es/cabins/', image: '/images/loma-hirsimokki.webp', alt: 'Casa de troncos y granero entre la nieve en una noche de invierno en Muonio, con las lámparas encendidas' },
      { title: 'Hoteles', link: 'Ver hoteles', href: 'https://laplandstays.com/es/property-types/#mountain-chalets', image: '/images/loma-hotelli.webp', alt: 'Habitaciones de hotel en casas independientes en un bosque nevado, vistas desde el aire' },
    ],
  },
  authorNote:
    'Los importes son los alquileres medios por m² del mercado libre según Statistics Finland, de julio a septiembre de 2026, redondeados. Las cifras de población son del 31 de diciembre de 2025. Cada cifra se comprobó en noviembre de 2026 con la fuente indicada abajo, y actualizamos los alquileres cuando se publica el trimestre siguiente.',
  sources: pickSources('es', SOURCES, common.sourceLabels),
};

export default copy;
