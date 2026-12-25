import type { Lang } from '../i18n/useLang';

/**
 * Uutiskirjelohkon tekstit sanasta sanaan samat kuin laplandvibes.comin etusivulla (hubin src/locales/<kieli>/newsletter.json, 49a6d24c).
 * Kirje on sama kaikilla sivustoilla, joten lohkokin on (Vesa 23.12.2026: "eikö nämä uutiskirjeen jutut pitänyt olla yhtenäiset").
 */
export const KIRJETEKSTIT: Record<Lang, { otsikko: string; johdanto: string; nappi: string; odotus: string }> = {
  en: { otsikko: 'Stay in the Loop', johdanto: 'Lapland travel tips, seasonal guides and exclusive offers, straight to your inbox.', nappi: 'Subscribe', odotus: 'Subscribing…' },
  fi: { otsikko: 'Tilaa uutiskirje', johdanto: 'Matkavinkit ja tarjoukset sähköpostiisi, vain kun Lapin tarjous kannattaa nostaa esiin.', nappi: 'Tilaa', odotus: 'Tilataan…' },
  de: { otsikko: 'Newsletter abonnieren', johdanto: 'Reisetipps für Lappland, saisonale Ratgeber und exklusive Angebote direkt in Ihr Postfach.', nappi: 'Abonnieren', odotus: 'Wird abonniert…' },
  ja: { otsikko: 'ラップランドの最新情報をお届け', johdanto: '最新のラップランド旅行のヒント、季節ごとのガイド、限定オファーを直接お届けします。', nappi: '登録する', odotus: '登録中…' },
  es: { otsikko: 'Reciba lo último de Laponia', johdanto: 'Consejos de viaje, guías de temporada y ofertas exclusivas de Laponia en su correo.', nappi: 'Suscribirse', odotus: 'Suscribiendo…' },
  'pt-BR': { otsikko: 'Receba as novidades da Lapônia', johdanto: 'Dicas da Lapônia, guias sazonais e ofertas exclusivas na sua caixa de entrada.', nappi: 'Assinar', odotus: 'Inscrevendo…' },
  'zh-CN': { otsikko: '获取拉普兰最新资讯', johdanto: '将最新的拉普兰旅行小贴士、季节性指南和独家优惠直接送达您的邮箱。', nappi: '订阅', odotus: '正在订阅…' },
  ko: { otsikko: '라플란드 소식을 받아보세요', johdanto: '최신 라플란드 여행 팁, 계절별 가이드, 단독 혜택을 이메일로 보내드립니다.', nappi: '구독하기', odotus: '구독 중...' },
  fr: { otsikko: 'Recevez les dernières nouvelles de Laponie', johdanto: 'Conseils, guides de saison et offres exclusives sur la Laponie, dans votre boîte mail.', nappi: 'S\'abonner', odotus: 'Abonnement en cours…' },
  it: { otsikko: 'Riceva le ultime novità dalla Lapponia', johdanto: 'Consigli, guide stagionali e offerte esclusive sulla Lapponia nella Sua casella.', nappi: 'Si iscriva', odotus: 'Iscrizione in corso…' },
  nl: { otsikko: 'Ontvang het laatste nieuws uit Lapland', johdanto: 'Reistips, seizoensgidsen en exclusieve aanbiedingen voor Lapland, in uw inbox.', nappi: 'Abonneren', odotus: 'Bezig met abonneren…' },
  sv: { otsikko: 'Håll dig uppdaterad', johdanto: 'Få de senaste restipsen för Lappland, guider för varje säsong och exklusiva erbjudanden direkt i din inkorg.', nappi: 'Prenumerera', odotus: 'Prenumererar…' },
};
