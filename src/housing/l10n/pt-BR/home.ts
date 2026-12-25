/**
 * Portugali (pt-BR) · etusivu. Käännetty englannista 25.12.2026 (Kielilokalisoija), otsikko ja kuvaus SEO-asiantuntijalta.
 * Lähde: src/housing/home.ts (`en`). Luvut, linkit, tunnisteet ja kuvat ovat samat kuin englannissa.
 */
import type { HousingHomeCopy } from '../../home';
import { pickSources } from '../../sources';
import common from './common';

const SOURCES = ['tkVaesto', 'tkVuokrat', 'kemi', 'sodankyla', 'inari', 'kesko2026', 'fmi', 'foreca', 'traficom', 'ounasvaara', 'yle2025das'] as const;

const copy: HousingHomeCopy = {
  metaTitle: 'Morar na Lapônia, Finlândia. Moradia, trabalho e dia a dia',
  metaDescription:
    'Morar na Lapônia finlandesa. Aluguel de Rovaniemi a Ivalo, moradia para trabalhadores sazonais, mudança, custo de vida e o dia a dia nas quatro estações.',
  schemaName: 'StayInLapland, morar na Lapônia finlandesa',
  hero: {
    h1a: 'Morar na Lapônia.',
    h1b: 'Da noite polar ao sol da meia-noite.',
    lead: 'Onde encontrar um apartamento para alugar, quanto custa o dia a dia e como se vive aqui o ano inteiro. Uma quitinete em Rovaniemi custa cerca de 560 euros por mês.',
    ctaPrimary: 'Aluguéis',
    ctaSecondary: 'Trabalho sazonal',
  },
  towns: {
    kicker: 'Aluguel cidade por cidade',
    h2: 'Para onde você vai se mudar?',
    lead: 'A Lapônia tem 176.215 habitantes, mais de um terço deles em Rovaniemi. Cada página traz o nível dos aluguéis, os locadores e onde fazer a inscrição.',
    items: [
      {
        slug: 'rovaniemi',
        name: 'Rovaniemi',
        stats: [
          { value: '66.191', label: 'habitantes' },
          { value: '≈\u00a0560\u00a0€', label: 'quitinete por mês' },
        ],
        body: 'O maior mercado de aluguel da Lapônia. As quitinetes ficam escassas em agosto e setembro, quando os estudantes se mudam para a cidade.',
        cta: 'Aluguel em Rovaniemi',
        image: '/images/housing-card-rovaniemi-ounasvaara.webp',
        alt: 'Rovaniemi vista do Ounasvaara em junho, com o rio Kemijoki, as pontes de Suutarinkorva e bairros residenciais',
      },
      {
        slug: 'kemi-tornio',
        name: 'Kemi e Tornio',
        stats: [
          { value: '19.339', label: 'habitantes em Kemi' },
          { value: '20.823', label: 'habitantes em Tornio' },
        ],
        body: 'Comece pelas empresas de habitação das próprias cidades. Em Kemi, a Itätuuli administra os apartamentos de aluguel da cidade.',
        cta: 'Aluguel em Kemi e Tornio',
        image: '/images/housing-card-kemin-kirkko.webp',
        alt: 'A igreja de Kemi em uma noite de inverno com neve',
      },
      {
        slug: 'kittila-levi',
        name: 'Kittilä e Levi',
        stats: [
          { value: '6.973', label: 'habitantes' },
          { value: '+2,0%', label: 'população em 2025' },
        ],
        body: 'O segundo município que mais cresce na Lapônia. No inverno, milhares de trabalhadores sazonais disputam os mesmos apartamentos.',
        cta: 'Aluguel em Kittilä e Levi',
        image: '/images/housing-levi-uudet-talot.webp',
        alt: 'Casas novas em construção em Levi, com o monte Levi ao fundo',
      },
      {
        slug: 'ivalo-inari',
        name: 'Ivalo, Inari e Saariselkä',
        stats: [
          { value: '7.244', label: 'habitantes' },
          { value: 'mais de 500', label: 'moradias municipais' },
        ],
        body: 'A empresa do município, Inarin Vuokra-asunnot Oy, aluga apartamentos em Ivalo, Inari e Saariselkä. Faça a inscrição diretamente com a empresa.',
        cta: 'Aluguel em Ivalo e Inari',
        image: '/images/housing-card-inari-juutuanjoki.webp',
        alt: 'Casas à margem do rio Juutuanjoki, parcialmente congelado, no vilarejo de Inari em março',
      },
    ],
    more: 'Os 21 municípios da Lapônia',
  },
  paths: {
    kicker: 'Para o seu caso',
    h2: 'Por onde você começa?',
    lead: 'Você vem trabalhar uma temporada, vai se mudar de vez ou precisa de um teto por algumas semanas?',
    cards: [
      { key: 'seasonal', title: 'Moradia para a temporada', body: 'Moradia do empregador, apartamento de temporada com contrato sazonal ou aluguel municipal. O que perguntar antes de assinar.', image: '/images/housing-seasonal-card-yllasjarvi.webp', alt: 'Ylläs e florestas nevadas vistas do alto em um pôr do sol de inverno' },
      { key: 'moving', title: 'Mudar para a Lapônia', body: 'Mudança de endereço, pneus de inverno, creche, contrato de eletricidade e noite polar. A lista do primeiro mês.', image: '/images/housing-moving-card-talvitie.webp', alt: 'Estrada coberta de neve em meio a uma floresta de abetos, com balizas de neve no acostamento' },
      { key: 'cost', title: 'Custo de vida', body: 'Aluguel, eletricidade, combustível e auxílio-moradia em números. O que é mais barato aqui e o que não é.', image: '/images/housing-cost-card-polttopuut.webp', alt: 'Pilha de lenha e banco junto à parede de uma casa de toras em um dia de neve' },
      { key: 'longStays', title: 'Estadias longas', body: 'De um mês a um inverno inteiro. Apartamento mobiliado para alugar, cabana por semana ou moradia do empregador, e o que a lei de locação cobre.', image: '/images/housing-longstay-card-mokki.webp', alt: 'Cabana vermelha entre bétulas cobertas de geada' },
    ],
  },
  work: {
    kicker: 'Site irmão LaplandWork.com',
    h2a: 'Primeiro o trabalho,',
    h2b: 'depois a casa.',
    body: 'O LaplandWork.com lista as vagas de emprego abertas na Lapônia, em estações de esqui, hotéis, empresas de atividades e na saúde. O trabalho sazonal costuma incluir moradia, então veja as vagas antes de sair à procura de um apartamento.',
    stripText: 'No LaplandWork.com você encontra vagas de emprego em estações de esqui, hotéis e na saúde da Lapônia.',
    cta: 'Ver vagas',
    image: '/images/housing-yllas-hiihtokeskus.webp',
    alt: 'A locação de esquis e a escola de esqui da estação de Ylläs no verão, com os canhões de neve guardados sob a cobertura',
    caption: 'Ylläs em julho de 2026. Os canhões de neve esperam a temporada.',
  },
  life: {
    kicker: 'O dia a dia na Lapônia',
    h2: 'Quatro estações, quatro Lapônias diferentes.',
    lead: 'Aqui, a estação do ano é mais do que o clima. Ela decide como as pessoas circulam à noite, o que se faz no fim de semana e quando se procura apartamento.',
    cards: [
      { season: 'Novembro a janeiro', title: 'Noite polar', body: 'No extremo norte da Lapônia, o sol não nasce em nenhum momento. Em Nuorgam, a noite polar vai de 25 de novembro a 17 de janeiro. Mesmo assim, o esqui não para. No Ounasvaara, em Rovaniemi, cerca de 50 quilômetros de pistas de esqui cross-country são iluminados, e nas noites de céu limpo a aurora boreal aparece no quintal de casa.', image: '/images/housing-arki-revontulet.webp', alt: 'Aurora boreal sobre uma estrada florestal coberta de neve em uma noite de inverno', href: '/moving-to-lapland#light', linkLabel: 'Luz e escuridão' },
      { season: 'Março e abril', title: 'Fim do inverno', body: 'A luz volta depressa, mas os lagos ainda estão congelados. É a época de pescar no gelo, esquiar sobre a neve endurecida e andar de moto de neve nas trilhas sinalizadas. Pneus com cravos podem ser usados também depois de março, se as condições da estrada exigirem.', image: '/images/housing-arki-pilkki.webp', alt: 'Duas pessoas pescam no gelo ao pôr do sol', href: '/moving-to-lapland#car', linkLabel: 'Carro e distâncias' },
      { season: 'Junho e julho', title: 'Sol da meia-noite', body: 'Em Nuorgam, o sol não se põe de 16 de maio a 29 de julho, e em Rovaniemi, no Círculo Polar Ártico, ele fica acima do horizonte por volta do solstício de verão. As pessoas passam as noites ao ar livre, no lago e na cabana. Cortinas blackout são a compra mais importante do verão.', image: '/images/housing-arki-keskiyo-hetta.webp', alt: 'O lago Ounasjärvi e o monte Ounastunturi sob o sol da meia-noite em Hetta em junho, com um barco a remo em primeiro plano', href: '/seasonal-worker-housing#summer', linkLabel: 'Verão e trabalho' },
      { season: 'Setembro e outubro', title: 'Cores do outono', body: 'As bétulas dos montes e os arbustos rasteiros mudam de cor, e as noites cada vez mais escuras trazem a aurora boreal de volta. O outono também é época de mudança. Em agosto e setembro chegam novos estudantes a Rovaniemi, e é quando a disputa pelas quitinetes é maior.', image: '/images/housing-arki-ruska.webp', alt: 'Margem de um rio com as cores do outono e um pequeno celeiro', href: '/rentals', linkLabel: 'Aluguéis' },
    ],
    more: { label: 'Quando ir à Lapônia? Mês a mês', href: '/when-to-go' },
  },
  faq: {
    kicker: 'Mais perguntados',
    h2: 'Antes de se mudar.',
    items: [
      { q: 'Dá para morar na Lapônia o ano todo sem carro?', a: 'Em Rovaniemi, sim. Dá para chegar ao centro, à universidade e às lojas a pé ou de ônibus. Nos vilarejos dos montes e nos municípios menores, o carro é praticamente indispensável, porque as distâncias são de dezenas de quilômetros e há poucos ônibus.' },
      { q: 'Quanto custa alugar um apartamento em Rovaniemi?', a: 'Segundo a Statistics Finland, o aluguel médio de uma quitinete no mercado livre em Rovaniemi foi de 18,63\u00a0€/m² de julho a setembro de 2026, e o de um apartamento de dois cômodos, de 14,40\u00a0€/m². Multiplique o valor pela área. Uma quitinete de 30\u00a0m² custa cerca de 560\u00a0€ por mês e um apartamento de dois cômodos de 50\u00a0m², cerca de 720\u00a0€ por mês.' },
      { q: 'O empregador oferece moradia a quem trabalha na temporada?', a: 'Com frequência, mas nem sempre e não de graça. Nas estações de esqui, os empregadores alugam casas em fileira e apartamentos de temporada para a equipe, e o aluguel costuma ser descontado do salário. Pergunte sobre a moradia por escrito assim que receber a oferta de emprego.' },
      { q: 'A noite polar é muito escura?', a: 'Segundo o Instituto Meteorológico da Finlândia, a noite polar dura quase dois meses em Nuorgam (de 25 de novembro a 17 de janeiro) e apenas quatro dias, pouco antes do Natal, em Sodankylä. Rovaniemi não tem uma noite polar propriamente dita, porque o limite dela passa um pouco ao norte do Círculo Polar Ártico. No inverno o sol fica baixo, mas ao meio-dia há claridade, e a neve multiplica a pouca luz que existe.' },
      { q: 'Onde consigo ajuda para me mudar do exterior?', a: 'Nosso site irmão laplandwork.com explica as autorizações de residência, o código de identificação pessoal, o cartão fiscal e a conta bancária. A parte prática da moradia e do dia a dia está na página “Mudar para a Lapônia”.' },
    ],
  },
  holiday: {
    h2: 'Vem de férias?',
    lead: 'Se você vem só a passeio, escolha um iglu de vidro, uma cabana de troncos ou um hotel.',
    cta: { label: 'Ver hospedagens', href: 'https://laplandstays.com/br/' },
    cards: [
      { title: 'Iglus de vidro', link: 'Ver iglus', href: 'https://laplandstays.com/br/glass-igloos/', image: '/images/loma-lasi-iglut.webp', alt: 'Iglus de vidro iluminados em uma floresta nevada em Kakslauttanen' },
      { title: 'Cabanas de troncos', link: 'Ver cabanas', href: 'https://laplandstays.com/br/cabins/', image: '/images/loma-hirsimokki.webp', alt: 'Casa de toras e celeiro em meio à neve em uma noite de inverno em Muonio, com as lâmpadas acesas' },
      { title: 'Hotéis', link: 'Ver hotéis', href: 'https://laplandstays.com/br/property-types/#mountain-chalets', image: '/images/loma-hotelli.webp', alt: 'Quartos de hotel em casas separadas em uma floresta nevada, vistos do alto' },
    ],
  },
  authorNote:
    'Os valores são os aluguéis médios por m² no mercado livre segundo a Statistics Finland, de julho a setembro de 2026, arredondados. Os números de habitantes são de 31 de dezembro de 2025. Cada número foi conferido em novembro de 2026 na fonte listada abaixo, e atualizamos os aluguéis quando o trimestre seguinte é publicado.',
  sources: pickSources('pt-BR', SOURCES, common.sourceLabels),
};

export default copy;
