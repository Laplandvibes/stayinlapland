import type { Lang } from '../i18n/useLang';

/**
 * Uutiskirjelohkon tekstit sanasta sanaan samat kuin laplandvibes.comin etusivulla (hubin src/locales/<kieli>/newsletter.json, 49a6d24c).
 * Kirje on sama kaikilla sivustoilla, joten lohkokin on (Vesa 23.12.2026: "eikö nämä uutiskirjeen jutut pitänyt olla yhtenäiset").
 */
export const KIRJETEKSTIT: Record<Lang, { otsikko: string; johdanto: string; nappi: string; odotus: string }> = {
  en: { otsikko: 'Stay in the Loop', johdanto: 'Lapland travel tips and offers by email. We only send an offer when it is worth mentioning.', nappi: 'Subscribe', odotus: 'Subscribing…' },
  fi: { otsikko: 'Tilaa uutiskirje', johdanto: 'Matkavinkit ja tarjoukset sähköpostiisi, vain kun Lapin tarjous kannattaa nostaa esiin.', nappi: 'Tilaa', odotus: 'Tilataan…' },
  de: { otsikko: 'Newsletter abonnieren', johdanto: 'Reisetipps und Angebote für Lappland in Ihr Postfach. Ein Angebot schicken wir nur, wenn es erwähnenswert ist.', nappi: 'Abonnieren', odotus: 'Wird abonniert…' },
  ja: { otsikko: 'ラップランドの最新情報をお届け', johdanto: 'ラップランドの旅のヒントとオファーをメールでお届けします。オファーは、ご紹介する価値があるときだけお送りします。', nappi: '登録する', odotus: '登録中…' },
  es: { otsikko: 'Reciba lo último de Laponia', johdanto: 'Consejos de viaje y ofertas de Laponia en su correo. Solo enviamos una oferta cuando merece la pena mencionarla.', nappi: 'Suscribirse', odotus: 'Suscribiendo…' },
  'pt-BR': { otsikko: 'Receba as novidades da Lapônia', johdanto: 'Dicas de viagem e ofertas da Lapônia no seu e-mail. Só enviamos uma oferta quando vale a pena mencioná-la.', nappi: 'Assinar', odotus: 'Inscrevendo…' },
  'zh-CN': { otsikko: '获取拉普兰最新资讯', johdanto: '拉普兰旅行建议和优惠信息直达您的邮箱。只有值得介绍的优惠，我们才会发送。', nappi: '订阅', odotus: '正在订阅…' },
  ko: { otsikko: '라플란드 소식을 받아보세요', johdanto: '라플란드 여행 팁과 혜택 소식을 이메일로 보내드립니다. 혜택은 소개할 만한 것이 있을 때만 보냅니다.', nappi: '구독하기', odotus: '구독 중...' },
  fr: { otsikko: 'Recevez les dernières nouvelles de Laponie', johdanto: 'Conseils de voyage et offres sur la Laponie dans votre boîte mail. Nous n’envoyons une offre que si elle mérite d’être signalée.', nappi: 'S\'abonner', odotus: 'Abonnement en cours…' },
  it: { otsikko: 'Riceva le ultime novità dalla Lapponia', johdanto: 'Consigli di viaggio e offerte sulla Lapponia nella Sua casella. Inviamo un’offerta solo quando vale la pena segnalarla.', nappi: 'Iscriviti', odotus: 'Iscrizione in corso…' },
  nl: { otsikko: 'Ontvang het laatste nieuws uit Lapland', johdanto: 'Reistips en aanbiedingen voor Lapland in uw inbox. We sturen een aanbieding alleen als die het vermelden waard is.', nappi: 'Abonneren', odotus: 'Bezig met abonneren…' },
  sv: { otsikko: 'Håll dig uppdaterad', johdanto: 'Restips och erbjudanden för Lappland i din inkorg. Vi skickar ett erbjudande bara när det är värt att nämna.', nappi: 'Prenumerera', odotus: 'Prenumererar…' },
};
