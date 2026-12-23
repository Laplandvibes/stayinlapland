/** Paikkakuntasivujen yläkuvat ja vuokrasivun korttikuvat. Kuitit ovat tiedostossa src/data/photoCredits.ts (STOCK_RECEIPTS). */
export const TALVI: Record<string, { kuva: string; pos?: string }> = {
  rovaniemi: { kuva: '/images/housing-rovaniemi-hero-koskikatu.webp', pos: '50% 60%' },
  'kemi-tornio': { kuva: '/images/housing-kemi-hero-kaupungintalo-talvi.webp', pos: '50% 6%' },
  kemijarvi: { kuva: '/images/housing-kemijarvi-hero-mokit.webp', pos: '50% 45%' },
  sodankyla: { kuva: '/images/housing-sodankyla-hero-kiilopaa.webp', pos: '50% 55%' },
  'kittila-levi': { kuva: '/images/housing-kittila-levi-hero-talvi.webp', pos: '50% 88%' },
  'ivalo-inari': { kuva: '/images/housing-inari-hero-hirsitalot.webp', pos: '50% 55%' },
  'kolari-yllas': { kuva: '/images/housing-kolari-hero-yllastunturi.webp', pos: '50% 62%' },
  keminmaa: { kuva: '/images/housing-keminmaa-hero-aamu.webp', pos: '50% 45%' },
  muonio: { kuva: '/images/housing-muonio-hero-jarvi.webp', pos: '50% 50%' },
  ranua: { kuva: '/images/housing-ranua-hero-kuuset.webp', pos: '50% 40%' },
  posio: { kuva: '/images/housing-posio-hero-riisitunturi.webp', pos: '50% 45%' },
  ylitornio: { kuva: '/images/housing-ylitornio-hero-jokilaakso.webp', pos: '50% 70%' },
  pello: { kuva: '/images/housing-pello-hero-talviaamu.webp', pos: '50% 50%' },
  salla: { kuva: '/images/housing-salla-hero-tie.webp', pos: '50% 50%' },
  enontekio: { kuva: '/images/housing-enontekio-hero-saana.webp', pos: '50% 60%' },
  utsjoki: { kuva: '/images/housing-utsjoki-hero-tunturi.webp', pos: '50% 45%' },
  tervola: { kuva: '/images/housing-tervola-hero-metsa.webp', pos: '50% 60%' },
  simo: { kuva: '/images/housing-simo-hero-joki.webp', pos: '50% 45%' },
  'pelkosenniemi-pyha': { kuva: '/images/housing-pelkosenniemi-hero-jarvi.webp', pos: '50% 60%' },
  savukoski: { kuva: '/images/housing-savukoski-hero-latu.webp', pos: '50% 55%' },
};
/** Kausityösivun paikkakuntakortit talvella: kesäkuvan tilalle saman paikan talvikuva (768 px:n kopio). */
export const TALVIKORTIT: Record<string, string> = {
  '/images/housing-levi-keskusta-card.webp': TALVI['kittila-levi'].kuva,
  '/images/housing-seasonal-card-yllas-tunturi.webp': TALVI['kolari-yllas'].kuva,
  '/images/housing-rovaniemi-lappia-card.webp': TALVI.rovaniemi.kuva,
  '/images/housing-ruka-kyla-card.webp': '/images/housing-ruka-talvi.webp',
};
/** Kesäkuukausina palaavat vanhat kesäkuvat niille sivuille, joille sellainen on. */
export const KESA: Record<string, string | undefined> = {
  // Oma kuva 18.7.2026 (kerrostalo ja vanha mänty Kemijärvellä), master D:/_puhelin_staging/kuvat/20260718_224029.jpg.
  kemijarvi: '/images/housing-kemijarvi-hero-kerrostalo.webp',
  // Sodankylän vanha kirkko (1689), Wikimedia Commons CC BY-SA 4.0 (EerikLehto). Vain pienennys, ei rajausta.
  sodankyla: '/images/housing-sodankyla-hero-vanha-kirkko.webp',
  'kittila-levi': '/images/housing-kittila-levi-hero-kyla.webp',
};
/** Sama kausiraja kuin etusivun yläkuvassa: touko–syyskuu. */
export const isSummerSeason = (): boolean => {
  const m = new Date().getMonth() + 1;
  return m >= 5 && m <= 9;
};
