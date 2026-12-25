/**
 * Japani (ja) · etusivu. Käännetty englannista 25.12.2026 (Kielilokalisoija), otsikko ja kuvaus SEO-asiantuntijalta.
 * Lähde: src/housing/home.ts (`en`). Luvut, linkit, tunnisteet ja kuvat ovat samat kuin englannissa.
 */
import type { HousingHomeCopy } from '../../home';
import { pickSources } from '../../sources';
import common from './common';

const SOURCES = ['tkVaesto', 'tkVuokrat', 'kemi', 'sodankyla', 'inari', 'kesko2026', 'fmi', 'foreca', 'traficom', 'ounasvaara', 'yle2025das'] as const;

const copy: HousingHomeCopy = {
  metaTitle: 'フィンランド・ラップランドの暮らし｜住まい、仕事、日常',
  metaDescription:
    'フィンランド・ラップランドで暮らす方へ。ロヴァニエミからイヴァロまでの賃貸、季節労働者の住まい、引っ越し、生活費、四季の日常をまとめました。',
  schemaName: 'StayInLapland、フィンランドのラップランドで暮らす',
  hero: {
    h1a: 'ラップランドで暮らす。',
    h1b: '極夜から白夜まで。',
    lead: '賃貸住宅の見つけ方、日々の生活にかかるお金、一年を通した暮らしぶりをご案内します。ロヴァニエミのワンルームの家賃は月額約€560です。',
    ctaPrimary: '賃貸住宅',
    ctaSecondary: '季節労働者の方へ',
  },
  towns: {
    kicker: '町ごとの賃貸',
    h2: 'どこへ引っ越しますか？',
    lead: 'ラップランドの人口は176,215人で、その三分の一を超える人がロヴァニエミに住んでいます。各ページで、その町の家賃の水準、貸主、申込み先をご案内します。',
    items: [
      {
        slug: 'rovaniemi',
        name: 'ロヴァニエミ',
        stats: [
          { value: '66,191', label: '人口' },
          { value: '約€560', label: 'ワンルームの月額家賃' },
        ],
        body: 'ラップランド最大の賃貸市場です。学生が引っ越してくる8月と9月は、ワンルームが品薄になります。',
        cta: 'ロヴァニエミの賃貸',
        image: '/images/housing-card-rovaniemi-ounasvaara.webp',
        alt: '6月にオウナスヴァーラから望むロヴァニエミ。ケミ川とスータリンコルヴァの橋、住宅街が見える',
      },
      {
        slug: 'kemi-tornio',
        name: 'ケミとトルニオ',
        stats: [
          { value: '19,339', label: 'ケミの人口' },
          { value: '20,823', label: 'トルニオの人口' },
        ],
        body: 'まずは市の住宅会社から当たってみてください。ケミでは、市の賃貸住宅をItätuuliが運営しています。',
        cta: 'ケミとトルニオの賃貸',
        image: '/images/housing-card-kemin-kirkko.webp',
        alt: '雪に包まれた冬の夕べのケミ教会',
      },
      {
        slug: 'kittila-levi',
        name: 'キッティラとレヴィ',
        stats: [
          { value: '6,973', label: '人口' },
          { value: '+2.0%', label: '2025年の人口増' },
        ],
        body: 'ラップランドで二番目に人口の伸びが大きい自治体です。冬は数千人の季節労働者が同じ住宅を取り合います。',
        cta: 'キッティラとレヴィの賃貸',
        image: '/images/housing-levi-uudet-talot.webp',
        alt: 'レヴィで建設中の新しい住宅、奥にレヴィ山',
      },
      {
        slug: 'ivalo-inari',
        name: 'イヴァロ、イナリ、サーリセルカ',
        stats: [
          { value: '7,244', label: '人口' },
          { value: '500戸超', label: '自治体の賃貸住宅' },
        ],
        body: '自治体の会社Inarin Vuokra-asunnot Oyが、イヴァロ、イナリ、サーリセルカで住宅を貸しています。会社へ直接お申し込みください。',
        cta: 'イヴァロとイナリの賃貸',
        image: '/images/housing-card-inari-juutuanjoki.webp',
        alt: '3月のイナリ村、一部が凍ったユートゥアン川の岸辺に建つ家々',
      },
    ],
    more: 'ラップランドの全21自治体',
  },
  paths: {
    kicker: '状況に合わせて',
    h2: '何から始めますか？',
    lead: 'ワンシーズン働きに来る方、移住する方、数週間だけ住まいが必要な方へ。',
    cards: [
      { key: 'seasonal', title: '季節労働者の住まい', body: '従業員用住宅、季節契約の休暇用アパートメント、自治体の賃貸住宅。署名する前に確認したいことをまとめました。', image: '/images/housing-seasonal-card-yllasjarvi.webp', alt: '冬の夕暮れ、空から見たユッラスと雪の森' },
      { key: 'moving', title: 'ラップランドへの移住', body: '住所変更、冬タイヤ、保育、電気の契約、そして極夜。最初の一か月のチェックリストです。', image: '/images/housing-moving-card-talvitie.webp', alt: 'トウヒの森を抜ける雪道、路肩に除雪用のポールが並ぶ' },
      { key: 'cost', title: '生活費', body: '家賃、電気、燃料、住宅手当を数字で紹介します。ここで安いものと、そうでないものがわかります。', image: '/images/housing-cost-card-polttopuut.webp', alt: '雪の日、ログハウスの壁際に積まれた薪とベンチ' },
      { key: 'longStays', title: '長期滞在', body: '一か月から一冬まで。家具付きの賃貸住宅、週単位のコテージ、従業員用住宅と、賃貸借法が適用される範囲をご案内します。', image: '/images/housing-longstay-card-mokki.webp', alt: '霜をまとったシラカバに囲まれた赤いコテージ' },
    ],
  },
  work: {
    kicker: '姉妹サイト LaplandWork.com',
    h2a: 'まず仕事、',
    h2b: '住まいはその次。',
    body: 'LaplandWork.comは、スキーリゾート、ホテル、アクティビティ会社、医療機関など、ラップランドの募集中の仕事を掲載しています。季節の仕事には住まいが付くことも多いので、部屋を探す前に求人を見てみてください。',
    stripText: 'LaplandWork.comには、ラップランドのスキーリゾート、ホテル、医療機関の求人が載っています。',
    cta: '求人を見る',
    image: '/images/housing-yllas-hiihtokeskus.webp',
    alt: '夏のユッラスのリゾートにあるスキーレンタルとスキースクール。屋根の下に造雪機がしまわれている',
    caption: '2026年7月のユッラス。造雪機がシーズンを待っています。',
  },
  life: {
    kicker: 'ラップランドの日常',
    h2: '四つの季節、四つのラップランド。',
    lead: 'ここでは、季節は天気だけの話ではありません。夜の移動手段も、週末の過ごし方も、部屋探しの時期も、季節で決まります。',
    cards: [
      { season: '11月から1月', title: '極夜', body: 'ラップランド最北部では、太陽がまったく昇りません。ヌオルガムの極夜は11月25日から1月17日までです。それでもスキーは続きます。ロヴァニエミのオウナスヴァーラでは約50キロのクロスカントリーコースに照明がともり、晴れた夜には自宅の庭からオーロラが見えます。', image: '/images/housing-arki-revontulet.webp', alt: '冬の夜、雪の林道の上に広がるオーロラ', href: '/moving-to-lapland#light', linkLabel: '光と闇' },
      { season: '3月と4月', title: '晩冬', body: '光は急速に戻ってきますが、湖はまだ凍っています。この時期はアイスフィッシングをしたり、固く締まった雪の上をスキーで進んだり、標識のあるルートをスノーモービルで走ったりします。スパイクタイヤは、路面の状態によって必要なら3月を過ぎても使えます。', image: '/images/housing-arki-pilkki.webp', alt: '夕日の中、氷上で釣りをする二人', href: '/moving-to-lapland#car', linkLabel: '車と距離' },
      { season: '6月と7月', title: '白夜', body: 'ヌオルガムでは5月16日から7月29日まで太陽が沈まず、北極圏の境にあるロヴァニエミでも、夏至祭のころは太陽が地平線の上にとどまります。夜は屋外や湖、コテージで過ごします。夏のいちばん大切な買い物は遮光カーテンです。', image: '/images/housing-arki-keskiyo-hetta.webp', alt: '6月のヘッタ、白夜の太陽に照らされるオウナスヤルヴィ湖とオウナストゥントゥリ、手前に手漕ぎボート', href: '/seasonal-worker-housing#summer', linkLabel: '夏の仕事' },
      { season: '9月と10月', title: '紅葉', body: 'フェルのカバノキや低木が色づき、暗くなっていく夜とともにオーロラが戻ってきます。秋は引っ越しの季節でもあります。8月と9月には新しい学生がロヴァニエミへやって来て、ワンルームの競争が最も激しくなります。', image: '/images/housing-arki-ruska.webp', alt: '紅葉に染まる川岸と小さな倉', href: '/rentals', linkLabel: '賃貸住宅' },
    ],
    more: { label: '月ごとに見る、ラップランドへ行く時期', href: '/when-to-go' },
  },
  faq: {
    kicker: 'よくある質問',
    h2: '引っ越す前に。',
    items: [
      { q: 'ラップランドで一年中、車なしで暮らせますか？', a: 'ロヴァニエミなら暮らせます。中心部、大学、店は徒歩かバスで行ける距離にあります。フェルの村や小さな自治体では、移動が数十キロに及びバスの本数も少ないため、車が事実上欠かせません。' },
      { q: 'ロヴァニエミの賃貸住宅はいくらですか？', a: 'フィンランド統計局によると、2026年7月から9月のロヴァニエミの民間賃貸住宅の平均家賃は、ワンルームがm²あたり€18.63、二部屋の住戸がm²あたり€14.40でした。この数字に床面積を掛けてください。30m²のワンルームは月額約€560、50m²の二部屋の住戸は月額約€720です。' },
      { q: '雇用主は季節労働者に住まいを用意してくれますか？', a: 'よくありますが、必ずではなく、無料でもありません。スキーリゾートでは雇用主が従業員用にテラスハウスや休暇用アパートメントを借り、家賃はたいてい給与から差し引かれます。住まいについては、仕事のオファーを受けた時点で書面で確認してください。' },
      { q: '極夜はどのくらい暗いのですか？', a: 'フィンランド気象研究所によると、極夜はヌオルガムでは二か月近く（11月25日から1月17日まで）続き、ソダンキュラではクリスマス直前の四日間だけです。極夜の境界線は北極圏よりやや北を通るため、ロヴァニエミには厳密な意味での極夜はありません。冬の太陽は低いものの、昼ごろは明るく、雪がわずかな光を何倍にも増やしてくれます。' },
      { q: '海外から移住する場合、どこで助けを得られますか？', a: '姉妹サイトのlaplandwork.comで、在留許可、個人識別番号、税カード、銀行口座について説明しています。住まいと日常生活の実務は「ラップランドへの移住」のページをご覧ください。' },
    ],
  },
  holiday: {
    h2: '休暇で来られる方へ',
    lead: 'ご旅行だけなら、ガラスイグルー、ログキャビン、ホテルからお選びください。',
    cta: { label: '宿泊先を見る', href: 'https://laplandstays.com/ja/' },
    cards: [
      { title: 'ガラスイグルー', link: 'イグルーを見る', href: 'https://laplandstays.com/ja/glass-igloos/', image: '/images/loma-lasi-iglut.webp', alt: 'カクスラウッタネンの雪の森で明かりのともるガラスイグルー' },
      { title: 'ログキャビン', link: 'キャビンを見る', href: 'https://laplandstays.com/ja/cabins/', image: '/images/loma-hirsimokki.webp', alt: '冬の夕べのムオニオ、雪に囲まれ明かりのともるログハウスと倉' },
      { title: 'ホテル', link: 'ホテルを見る', href: 'https://laplandstays.com/ja/property-types/#mountain-chalets', image: '/images/loma-hotelli.webp', alt: '雪の森に一棟ずつ建つホテルの客室を空から撮影' },
    ],
  },
  authorNote:
    '家賃はフィンランド統計局による民間賃貸住宅のm²あたり平均家賃（2026年7月から9月）を丸めた数字で、人口は2025年12月31日時点のものです。すべての数字を2026年11月に下記の出典で確認しました。次の四半期の数字が公表されたら家賃を更新します。',
  sources: pickSources('ja', SOURCES, common.sourceLabels),
};

export default copy;
