/**
 * Matkatyyppikorttien valokuvat (Home.tsx, 8 kieltä). 23.12.2026: kolme ruskeaa tekoälykuvaa (lamppu, pata ja kahvipannu, joiden
 * alt-tekstit kertoivat perheestä ja hiihtäjästä) vaihdettu sivuston omiin aitoihin kuviin. Kuitit ja tekijät: data/photoCredits.ts.
 */
export const TRIP_IMAGES = [
  { imageSrc: '/images/stay-rovaniemi-treehouse.webp', imageAlt: 'Cabins of the Arctic TreeHouse Hotel among pines in Rovaniemi', to: '/hotels' },
  { imageSrc: '/images/housing-saariselka-hirsitalot.webp', imageAlt: 'Log buildings in Saariselkä in November', to: '/long-stays' },
  { imageSrc: '/images/housing-longstay-card-mokki.webp', imageAlt: 'A red cabin between frost-covered trees', to: '/wilderness' },
] as const;
