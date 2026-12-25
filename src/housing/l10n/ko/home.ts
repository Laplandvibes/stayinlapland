/**
 * Korea (ko) · etusivu. Käännetty englannista 25.12.2026 (Kielilokalisoija), otsikko ja kuvaus SEO-asiantuntijalta.
 * Lähde: src/housing/home.ts (`en`). Luvut, linkit, tunnisteet ja kuvat ovat samat kuin englannissa.
 */
import type { HousingHomeCopy } from '../../home';
import { pickSources } from '../../sources';
import common from './common';

const SOURCES = ['tkVaesto', 'tkVuokrat', 'kemi', 'sodankyla', 'inari', 'kesko2026', 'fmi', 'foreca', 'traficom', 'ounasvaara', 'yle2025das'] as const;

const copy: HousingHomeCopy = {
  metaTitle: '핀란드 라플란드에서 살기, 집과 일자리, 사계절 일상',
  metaDescription:
    '핀란드 라플란드에서 살기. 로바니에미부터 이발로까지의 월세, 시즌 근로자 숙소, 이사, 생활비와 사계절의 일상을 정리했습니다.',
  schemaName: 'StayInLapland, 핀란드 라플란드에서 살기',
  hero: {
    h1a: '라플란드에서 살기.',
    h1b: '극야부터 백야까지.',
    lead: '임대 주택을 어디서 찾는지, 생활비는 얼마나 드는지, 이곳에서 일 년을 어떻게 지내는지 안내합니다. 로바니에미의 원룸은 월 약 €560입니다.',
    ctaPrimary: '임대 주택',
    ctaSecondary: '시즌 근로자',
  },
  towns: {
    kicker: '도시별 임대 안내',
    h2: '어디로 이사하세요?',
    lead: '라플란드에는 176,215명이 살고, 그중 3분의 1이 넘는 사람이 로바니에미에 삽니다. 각 페이지에서 지역의 월세 수준, 집주인, 신청하는 곳을 안내합니다.',
    items: [
      {
        slug: 'rovaniemi',
        name: '로바니에미',
        stats: [
          { value: '66,191', label: '인구' },
          { value: '약 €560', label: '원룸 월세' },
        ],
        body: '라플란드에서 가장 큰 임대 시장입니다. 학생들이 이사 오는 8월과 9월에는 원룸이 귀해집니다.',
        cta: '로바니에미 임대',
        image: '/images/housing-card-rovaniemi-ounasvaara.webp',
        alt: '6월 오우나스바라에서 바라본 로바니에미, 케미강과 수타린코르바 다리, 주택가',
      },
      {
        slug: 'kemi-tornio',
        name: '케미와 토르니오',
        stats: [
          { value: '19,339', label: '케미 인구' },
          { value: '20,823', label: '토르니오 인구' },
        ],
        body: '먼저 두 도시의 시 소유 주택회사부터 알아보세요. 케미에서는 Itätuuli가 시의 임대 주택을 운영합니다.',
        cta: '케미와 토르니오 임대',
        image: '/images/housing-card-kemin-kirkko.webp',
        alt: '눈 덮인 겨울 저녁의 케미 교회',
      },
      {
        slug: 'kittila-levi',
        name: '키틸래와 레비',
        stats: [
          { value: '6,973', label: '인구' },
          { value: '+2.0%', label: '2025년 인구 증가' },
        ],
        body: '라플란드에서 인구가 두 번째로 빠르게 늘고 있는 지자체입니다. 겨울에는 수천 명의 시즌 근로자가 같은 집을 두고 경쟁합니다.',
        cta: '키틸래와 레비 임대',
        image: '/images/housing-levi-uudet-talot.webp',
        alt: '레비에 짓고 있는 새 주택들, 뒤로 보이는 레비 툰투리',
      },
      {
        slug: 'ivalo-inari',
        name: '이발로, 이나리, 사리셀카',
        stats: [
          { value: '7,244', label: '인구' },
          { value: '500채 이상', label: '지자체 임대 주택' },
        ],
        body: '지자체 회사인 Inarin Vuokra-asunnot Oy가 이발로, 이나리, 사리셀카에서 주택을 임대합니다. 회사에 직접 신청하세요.',
        cta: '이발로와 이나리 임대',
        image: '/images/housing-card-inari-juutuanjoki.webp',
        alt: '3월 이나리 마을, 일부가 얼어붙은 유투안강 강가의 집들',
      },
    ],
    more: '라플란드의 21개 지방자치단체',
  },
  paths: {
    kicker: '상황에 맞게',
    h2: '어디서 시작할까요?',
    lead: '한 시즌 일하러 오시나요, 아예 이주하시나요, 아니면 몇 주 지낼 곳이 필요하신가요?',
    cards: [
      { key: 'seasonal', title: '시즌 근로자 숙소', body: '직원 숙소, 시즌 임대로 빌리는 휴가용 아파트, 지자체 임대 주택. 서명하기 전에 물어볼 내용을 정리했습니다.', image: '/images/housing-seasonal-card-yllasjarvi.webp', alt: '겨울 해 질 녘 하늘에서 본 윌래스와 눈 덮인 숲' },
      { key: 'moving', title: '라플란드로 이사하기', body: '주소 변경, 겨울 타이어, 어린이집, 전기 계약, 극야. 첫 한 달을 위한 체크리스트입니다.', image: '/images/housing-moving-card-talvitie.webp', alt: '가문비나무 숲을 지나는 눈 덮인 도로, 길가에 세워진 제설 표시봉' },
      { key: 'cost', title: '생활비', body: '월세, 전기, 연료, 주거수당을 숫자로 정리했습니다. 이곳에서 더 싼 것과 그렇지 않은 것을 확인하세요.', image: '/images/housing-cost-card-polttopuut.webp', alt: '눈 내린 날 통나무집 벽가에 쌓인 장작더미와 벤치' },
      { key: 'longStays', title: '장기 체류', body: '한 달부터 한 겨울까지. 가구가 갖춰진 임대 주택, 주 단위 캐빈, 직원 숙소, 그리고 임대차법이 적용되는 범위를 안내합니다.', image: '/images/housing-longstay-card-mokki.webp', alt: '서리 내린 자작나무 사이의 빨간 캐빈' },
    ],
  },
  work: {
    kicker: '자매 사이트 LaplandWork.com',
    h2a: '먼저 일자리,',
    h2b: '집은 그다음입니다.',
    body: 'LaplandWork.com에는 스키 리조트, 호텔, 액티비티 업체, 의료 분야 등 라플란드의 채용 공고가 올라옵니다. 시즌 일자리에는 주거가 딸려 오는 경우가 많으니, 집을 찾기 전에 먼저 채용 공고를 확인하세요.',
    stripText: 'LaplandWork.com에서 라플란드 스키 리조트, 호텔, 의료 분야의 채용 공고를 볼 수 있습니다.',
    cta: '일자리 보기',
    image: '/images/housing-yllas-hiihtokeskus.webp',
    alt: '여름의 윌래스 리조트 스키 대여점과 스키 학교, 차양 아래에 보관된 인공 눈 제조기',
    caption: '2026년 7월의 윌래스. 인공 눈 제조기가 시즌을 기다립니다.',
  },
  life: {
    kicker: '라플란드의 일상',
    h2: '사계절, 네 가지 라플란드.',
    lead: '이곳에서 계절은 날씨 이상의 의미가 있습니다. 저녁에 어떻게 다니는지, 주말에 무엇을 하는지, 언제 집을 구하는지가 계절에 따라 정해집니다.',
    cards: [
      { season: '11월부터 1월까지', title: '극야', body: '라플란드 최북단에서는 해가 아예 뜨지 않습니다. 누오르감의 극야는 11월 25일부터 1월 17일까지 이어집니다. 그래도 스키는 멈추지 않습니다. 로바니에미 오우나스바라에는 조명이 켜진 크로스컨트리 코스가 약 50킬로미터 있고, 맑은 저녁에는 집 마당에서 오로라가 보입니다.', image: '/images/housing-arki-revontulet.webp', alt: '겨울밤 눈 덮인 숲길 위의 오로라', href: '/moving-to-lapland#light', linkLabel: '빛과 어둠' },
      { season: '3월과 4월', title: '늦겨울', body: '빛은 빠르게 돌아오지만 호수는 아직 얼어 있습니다. 이때 사람들은 얼음낚시를 하고, 단단히 굳은 눈 위에서 스키를 타고, 표시된 코스를 스노우모빌로 달립니다. 스파이크 타이어는 도로 상태상 필요하면 3월이 지나도 쓸 수 있습니다.', image: '/images/housing-arki-pilkki.webp', alt: '해 질 녘 얼음 위에서 낚시하는 두 사람', href: '/moving-to-lapland#car', linkLabel: '자동차와 이동 거리' },
      { season: '6월과 7월', title: '백야', body: '누오르감에서는 5월 16일부터 7월 29일까지 해가 지지 않고, 북극권 경계에 있는 로바니에미에서도 하지 무렵에는 해가 지평선 위에 머뭅니다. 저녁은 야외와 호수, 캐빈에서 보냅니다. 여름에 장만할 가장 중요한 물건은 암막 커튼입니다.', image: '/images/housing-arki-keskiyo-hetta.webp', alt: '6월 헤타, 백야의 태양 아래 오우나스야르비 호수와 오우나스툰투리, 앞쪽에 놓인 노 젓는 배', href: '/seasonal-worker-housing#summer', linkLabel: '여름 일자리' },
      { season: '9월과 10월', title: '단풍', body: '산자작나무와 키 작은 관목이 물들고, 어두워지는 저녁과 함께 오로라가 돌아옵니다. 가을은 이사철이기도 합니다. 8월과 9월에 새 학생들이 로바니에미로 오면서 원룸 경쟁이 가장 치열해집니다.', image: '/images/housing-arki-ruska.webp', alt: '단풍으로 물든 강가와 작은 곳간', href: '/rentals', linkLabel: '임대 주택' },
    ],
    more: { label: '라플란드는 언제 갈까요? 월별 안내', href: '/when-to-go' },
  },
  faq: {
    kicker: '가장 많이 묻는 질문',
    h2: '이사하기 전에.',
    items: [
      { q: '라플란드에서 일 년 내내 차 없이 살 수 있나요?', a: '로바니에미에서는 가능합니다. 중심가, 대학, 상점이 걷거나 버스로 갈 수 있는 거리에 있습니다. 산간 리조트 마을과 작은 지자체에서는 이동 거리가 수십 킬로미터에 이르고 버스도 드물어 사실상 차가 필수입니다.' },
      { q: '로바니에미의 임대 주택은 얼마인가요?', a: '핀란드 통계청에 따르면 2026년 7월부터 9월까지 로바니에미의 자유시장 임대 주택 평균 월세는 원룸이 m²당 €18.63, 투룸이 m²당 €14.40였습니다. 이 수치에 면적을 곱하세요. 30m² 원룸은 월 약 €560, 50m² 투룸은 월 약 €720입니다.' },
      { q: '고용주가 시즌 근로자에게 숙소를 마련해 주나요?', a: '그런 경우가 많지만 항상은 아니며 무료도 아닙니다. 스키 리조트에서는 고용주가 직원용으로 연립주택과 휴가용 아파트를 빌리고, 월세는 보통 급여에서 공제합니다. 일자리 제안을 받을 때 숙소에 대해 서면으로 문의하세요.' },
      { q: '극야는 얼마나 어두운가요?', a: '핀란드 기상청에 따르면 극야는 누오르감에서 거의 두 달(11월 25일부터 1월 17일까지) 이어지고, 소단퀼래에서는 크리스마스 직전 나흘뿐입니다. 극야선이 북극권보다 약간 북쪽을 지나기 때문에 로바니에미에는 엄밀한 의미의 극야가 없습니다. 겨울 해는 낮게 뜨지만 한낮에는 밝고, 쌓인 눈이 얼마 안 되는 빛을 몇 배로 키워 줍니다.' },
      { q: '해외에서 이주할 때 어디서 도움을 받을 수 있나요?', a: '자매 사이트 laplandwork.com에서 체류 허가, 개인 식별번호, 세금 카드, 은행 계좌를 안내합니다. 집과 일상에 필요한 실용 정보는 ‘라플란드로 이사하기’ 페이지에 있습니다.' },
    ],
  },
  holiday: {
    h2: '휴가로 오시나요?',
    lead: '여행으로만 오신다면 유리 이글루, 통나무집, 호텔 중에서 골라 보세요.',
    cta: { label: '숙소 보기', href: 'https://laplandstays.com/kr/' },
    cards: [
      { title: '유리 이글루', link: '이글루 보기', href: 'https://laplandstays.com/kr/glass-igloos/', image: '/images/loma-lasi-iglut.webp', alt: '칵슬라우타넨의 눈 덮인 숲에 불을 밝힌 유리 이글루' },
      { title: '통나무집', link: '통나무집 보기', href: 'https://laplandstays.com/kr/cabins/', image: '/images/loma-hirsimokki.webp', alt: '겨울 저녁 무오니오, 눈 속에 불을 밝힌 통나무집과 곳간' },
      { title: '호텔', link: '호텔 보기', href: 'https://laplandstays.com/kr/property-types/#mountain-chalets', image: '/images/loma-hotelli.webp', alt: '눈 덮인 숲에 한 채씩 따로 지은 호텔 객실, 하늘에서 촬영' },
    ],
  },
  authorNote:
    '월세는 핀란드 통계청의 2026년 7월부터 9월까지 자유시장 임대 주택 m²당 평균 월세를 반올림한 값이며, 인구는 2025년 12월 31일 기준입니다. 모든 수치는 2026년 11월에 아래 출처에서 확인했으며, 다음 분기 수치가 발표되면 월세를 갱신합니다.',
  sources: pickSources('ko', SOURCES, common.sourceLabels),
};

export default copy;
