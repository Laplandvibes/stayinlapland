/**
 * Kiina (zh-CN) · etusivu. Käännetty englannista 25.12.2026 (Kielilokalisoija), otsikko ja kuvaus SEO-asiantuntijalta.
 * Lähde: src/housing/home.ts (`en`). Luvut, linkit, tunnisteet ja kuvat ovat samat kuin englannissa.
 */
import type { HousingHomeCopy } from '../../home';
import { pickSources } from '../../sources';
import common from './common';

const SOURCES = ['tkVaesto', 'tkVuokrat', 'kemi', 'sodankyla', 'inari', 'kesko2026', 'fmi', 'foreca', 'traficom', 'ounasvaara', 'yle2025das'] as const;

const copy: HousingHomeCopy = {
  metaTitle: '在芬兰拉普兰生活，住房、工作与四季日常',
  metaDescription:
    '在芬兰拉普兰生活。从罗瓦涅米到伊瓦洛的租房信息、季节工住房、搬家手续、生活成本，以及一年四季的日常生活，都在这里。',
  schemaName: 'StayInLapland，在芬兰拉普兰生活',
  hero: {
    h1a: '在拉普兰生活。',
    h1b: '从极夜到极昼。',
    lead: '去哪里租房，日常开销要多少，这里的人一年四季怎么过。罗瓦涅米的单间公寓每月约560欧元。',
    ctaPrimary: '租房',
    ctaSecondary: '季节工住房',
  },
  towns: {
    kicker: '按城镇看租房',
    h2: '您要搬到哪里？',
    lead: '拉普兰有176,215位居民，其中三分之一以上住在罗瓦涅米。每个页面都列出当地的租金水平、房东和申请渠道。',
    items: [
      {
        slug: 'rovaniemi',
        name: '罗瓦涅米',
        stats: [
          { value: '66,191', label: '人口' },
          { value: '约560欧元', label: '单间公寓月租' },
        ],
        body: '拉普兰最大的租房市场。8月和9月学生搬进城里，单间公寓就变得紧俏。',
        cta: '罗瓦涅米租房',
        image: '/images/housing-card-rovaniemi-ounasvaara.webp',
        alt: '6月从奥纳斯瓦拉眺望罗瓦涅米，可见凯米河、Suutarinkorva 桥和住宅区',
      },
      {
        slug: 'kemi-tornio',
        name: '凯米与托尔尼奥',
        stats: [
          { value: '19,339', label: '凯米人口' },
          { value: '20,823', label: '托尔尼奥人口' },
        ],
        body: '先从两座城市自己的住房公司入手。在凯米，市属出租住房由 Itätuuli 经营。',
        cta: '凯米与托尔尼奥租房',
        image: '/images/housing-card-kemin-kirkko.webp',
        alt: '冬日傍晚，雪中的凯米教堂',
      },
      {
        slug: 'kittila-levi',
        name: '基蒂莱与莱维',
        stats: [
          { value: '6,973', label: '人口' },
          { value: '+2.0%', label: '2025年人口增长' },
        ],
        body: '拉普兰人口增长第二快的市镇。到了冬天，数千名季节工争抢同一批住房。',
        cta: '基蒂莱与莱维租房',
        image: '/images/housing-levi-uudet-talot.webp',
        alt: '莱维正在建造的新房，背后是莱维山',
      },
      {
        slug: 'ivalo-inari',
        name: '伊瓦洛、伊纳里、萨利色尔卡',
        stats: [
          { value: '7,244', label: '人口' },
          { value: '500多套', label: '市政出租住房' },
        ],
        body: '市镇自己的公司 Inarin Vuokra-asunnot Oy 在伊瓦洛、伊纳里和萨利色尔卡出租住房。请直接向该公司申请。',
        cta: '伊瓦洛与伊纳里租房',
        image: '/images/housing-card-inari-juutuanjoki.webp',
        alt: '3月的伊纳里村，部分结冰的 Juutuanjoki 河畔的房屋',
      },
    ],
    more: '拉普兰全部21个市镇',
  },
  paths: {
    kicker: '按您的情况',
    h2: '从哪里开始？',
    lead: '您是来工作一季、打算长住，还是只需要一个落脚处住几周？',
    cards: [
      { key: 'seasonal', title: '季节工住房', body: '员工住房、按季节租约出租的度假公寓，或市政出租房。签字之前该问些什么。', image: '/images/housing-seasonal-card-yllasjarvi.webp', alt: '冬日夕阳下，从空中俯瞰于拉斯和积雪的森林' },
      { key: 'moving', title: '搬到拉普兰', body: '迁居登记、冬季轮胎、日托、电力合同和极夜。第一个月的办事清单。', image: '/images/housing-moving-card-talvitie.webp', alt: '穿过云杉林的积雪公路，路边立着除雪标杆' },
      { key: 'cost', title: '生活成本', body: '用数字看房租、电费、燃油和住房补贴。这里什么更便宜，什么并不便宜。', image: '/images/housing-cost-card-polttopuut.webp', alt: '雪天里，原木房屋墙边的柴垛和长椅' },
      { key: 'longStays', title: '长期居住', body: '从一个月到整个冬天。带家具的出租公寓、按周出租的木屋或员工住房，以及租赁法涵盖哪些情况。', image: '/images/housing-longstay-card-mokki.webp', alt: '挂满白霜的桦树间的红色木屋' },
    ],
  },
  work: {
    kicker: '姐妹站点 LaplandWork.com',
    h2a: '先有工作，',
    h2b: '再有住处。',
    body: 'LaplandWork.com 列出拉普兰滑雪场、酒店、活动公司和医疗机构的在招职位。季节性工作往往包住宿，所以在四处找房之前，不妨先看看职位空缺。',
    stripText: 'LaplandWork.com 列出拉普兰滑雪场、酒店和医疗机构的在招职位。',
    cta: '浏览职位',
    image: '/images/housing-yllas-hiihtokeskus.webp',
    alt: '夏季的于拉斯滑雪场，滑雪装备租赁店和滑雪学校，造雪机存放在雨棚下',
    caption: '2026年7月的于拉斯，造雪机在等待雪季。',
  },
  life: {
    kicker: '拉普兰的日常生活',
    h2: '四个季节，四个不同的拉普兰。',
    lead: '在这里，季节不只是天气。晚上怎么出行、周末做什么、什么时候找房，都由季节决定。',
    cards: [
      { season: '11月至1月', title: '极夜', body: '在拉普兰最北边，太阳完全不升起。努奥尔加姆的极夜从11月25日持续到1月17日。滑雪却不会停。罗瓦涅米的奥纳斯瓦拉约有50公里越野雪道亮着灯，晴朗的夜晚，在自家院子里就能看到极光。', image: '/images/housing-arki-revontulet.webp', alt: '冬夜，积雪林间小路上空的极光', href: '/moving-to-lapland#light', linkLabel: '光明与黑暗' },
      { season: '3月和4月', title: '晚冬', body: '光线很快回来了，湖面却还结着冰。这时人们冰钓，在冻硬的雪面上滑雪，沿着有标记的路线骑雪地摩托。如果路况需要，3月之后仍可使用钉胎。', image: '/images/housing-arki-pilkki.webp', alt: '夕阳下，两个人在冰上垂钓', href: '/moving-to-lapland#car', linkLabel: '汽车与路程' },
      { season: '6月和7月', title: '极昼', body: '努奥尔加姆的太阳从5月16日到7月29日都不落下，在北极圈上的罗瓦涅米，仲夏节前后太阳也一直留在地平线以上。晚上的时光在户外、湖上和木屋里度过。遮光窗帘是夏天最要紧的一件东西。', image: '/images/housing-arki-keskiyo-hetta.webp', alt: '6月的赫塔，午夜阳光下的奥纳斯湖和奥纳斯山，前景是一条划艇', href: '/seasonal-worker-housing#summer', linkLabel: '夏季工作' },
      { season: '9月和10月', title: '秋色', body: '山桦和矮灌木染上秋色，越来越暗的夜晚又带回了极光。秋天也是搬家的季节。8月和9月，新生来到罗瓦涅米，这时单间公寓的竞争最激烈。', image: '/images/housing-arki-ruska.webp', alt: '秋色中的河岸和一座小仓房', href: '/rentals', linkLabel: '租房' },
    ],
    more: { label: '什么时候去拉普兰？逐月说明', href: '/when-to-go' },
  },
  faq: {
    kicker: '最常见的问题',
    h2: '搬家之前。',
    items: [
      { q: '在拉普兰，全年没有车能生活吗？', a: '在罗瓦涅米可以。市中心、大学和商店步行或坐公交就能到。在山区村庄和较小的市镇，车实际上必不可少，因为距离动辄几十公里，公交班次又很少。' },
      { q: '在罗瓦涅米租房要多少钱？', a: '据芬兰统计局，2026年7月至9月，罗瓦涅米自由市场单间公寓的平均租金为每平方米18.63欧元，两室公寓为每平方米14.40欧元。用这个数字乘以住房面积即可。30平方米的单间公寓每月约560欧元，50平方米的两室公寓每月约720欧元。' },
      { q: '雇主会给季节工安排住房吗？', a: '经常会，但不一定，也不是免费的。在滑雪度假村，雇主为员工租下联排住宅和度假公寓，房租通常从工资里扣。收到工作邀约时，就请以书面形式问清住宿安排。' },
      { q: '极夜有多暗？', a: '据芬兰气象研究所，努奥尔加姆的极夜持续近两个月（11月25日至1月17日），索丹屈莱则只有圣诞节前的四天。严格来说，罗瓦涅米没有极夜，因为极夜线稍稍位于北极圈以北。冬天太阳很低，但中午天是亮的，积雪又把仅有的一点光放大许多倍。' },
      { q: '从国外搬来，去哪里找帮助？', a: '我们的姐妹站点 laplandwork.com 介绍居留许可、个人身份编码、税卡和银行账户。住房和日常生活的实用信息请看“搬到拉普兰”页面。' },
    ],
  },
  holiday: {
    h2: '来拉普兰度假？',
    lead: '如果只是来游玩，可以选择玻璃冰屋、原木小屋或酒店。',
    cta: { label: '查看住宿', href: 'https://laplandstays.com/cn/' },
    cards: [
      { title: '玻璃冰屋', link: '查看冰屋', href: 'https://laplandstays.com/cn/glass-igloos/', image: '/images/loma-lasi-iglut.webp', alt: '卡克斯劳塔宁积雪森林中亮着灯的玻璃冰屋' },
      { title: '原木小屋', link: '查看小屋', href: 'https://laplandstays.com/cn/cabins/', image: '/images/loma-hirsimokki.webp', alt: '冬日傍晚的穆奥尼奥，雪中的原木房屋和仓房亮着灯' },
      { title: '酒店', link: '查看酒店', href: 'https://laplandstays.com/cn/property-types/#mountain-chalets', image: '/images/loma-hotelli.webp', alt: '积雪森林中独栋的酒店客房，从空中拍摄' },
    ],
  },
  authorNote:
    '租金为芬兰统计局2026年7月至9月自由市场每平方米平均租金，已取整。人口数字截至2025年12月31日。每个数字都在2026年11月按下方列出的来源核对过，下一季度的数据公布后，我们会更新租金。',
  sources: pickSources('zh-CN', SOURCES, common.sourceLabels),
};

export default copy;
