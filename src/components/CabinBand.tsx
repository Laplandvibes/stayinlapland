import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BedDouble, Ruler, Users } from 'lucide-react';
import {
  buildLomarengasCabinUrl,
  buildLomarengasUrl,
  getCachedCabins,
  loadCabins,
  type CabinArea,
  type CabinsApiData,
} from '../lib/lomarengas';
import { useLang, type Lang } from '../i18n/useLang';
import { paikanNimi } from '../data/paikat';
import { kirjaaPaikka, luePaikka } from '../lib/paikka';
import { sido, taustat } from './osat/apu';

/**
 * Real, bookable cabins for one destination — the only imagery on this site
 * that is photography rather than AI generation, because the Lomarengas
 * programme explicitly permits re-hosting its product photos.
 *
 * Data comes from the affiliate Worker's /_cabins endpoint (Lomarengas product
 * feed, KV-cached, refreshed daily, delisted cabins drop out automatically).
 * If the fetch fails (adblock, offline) the whole band hides itself rather
 * than rendering an empty shell.
 */

const CARDS_SHOWN = 6;

type BandCopy = {
  eyebrow: string;
  h2: (dest: string) => string;
  lead: string;
  weekFrom: string;
  guestsLabel: string;
  bedroomsLabel: string;
  sizeLabel: string;
  viewCabin: string;
  browseAll: string;
  dataNote: string;
};

const COPY: Record<Lang, BandCopy> = {
  en: {
    eyebrow: 'Straight from the listings',
    h2: (d) => `Cabins in ${d}, shown in their own photos.`,
    lead: 'A selection of the cabins Lomarengas currently rents out around the village. They are privately owned and booked by the week, and every photo below shows the cabin itself.',
    weekFrom: 'week from €{price}',
    guestsLabel: 'guests',
    bedroomsLabel: 'bedrooms',
    sizeLabel: 'size',
    viewCabin: 'View cabin',
    browseAll: 'Browse all {count} cabins in the area',
    dataNote: 'Photos from Lomarengas, updated daily. Open a cabin to see which weeks are available and the price for your week.',
  },
  fi: {
    eyebrow: 'Suoraan valikoimasta',
    // Colon construction on purpose: Finnish would need the place name in a
    // local case ("Ylläkseltä", "Leviltä", "Saariselältä") and those cannot be
    // built from the nominative, so the name stays uninflected before the colon.
    h2: (d) => `Vuokramökkejä kuvineen, ${d}.`,
    lead: 'Poimintoja mökeistä, joita Lomarenkaalla on juuri nyt vuokralla kylän ympäristössä. Ne ovat yksityisten omistamia ja vuokrataan viikoksi kerrallaan. Jokainen kuva on kohteesta itsestään.',
    weekFrom: 'vko alkaen {price} €',
    guestsLabel: 'henkilöä',
    bedroomsLabel: 'makuuhuonetta',
    sizeLabel: 'koko',
    viewCabin: 'Katso mökki',
    browseAll: 'Selaa alueen kaikkia {count} mökkiä',
    dataNote: 'Kuvat Lomarenkaan tuotetiedoista, päivittyvät päivittäin. Avaa mökki, niin näet vapaat viikot ja oman viikkosi hinnan.',
  },
  sv: {
    eyebrow: 'Direkt ur utbudet',
    h2: (d) => `Stugor i ${d}, med bilder på varje stuga.`,
    lead: 'Ett urval av det Lomarengas hyr ut runt byn just nu. Det här är privatägda stugor som hyrs veckovis, och varje bild är på det faktiska objektet.',
    weekFrom: 'vecka från {price} €',
    guestsLabel: 'personer',
    bedroomsLabel: 'sovrum',
    sizeLabel: 'storlek',
    viewCabin: 'Se stugan',
    browseAll: 'Bläddra bland områdets alla {count} stugor',
    dataNote: 'Bilder från Lomarengas produktdata, uppdateras dagligen. Öppna en stuga för att se lediga veckor och priset för din vecka.',
  },
  de: {
    eyebrow: 'Direkt aus dem Angebot',
    h2: (d) => `Hütten in ${d} mit Fotos vom Objekt.`,
    lead: 'Eine Auswahl aus dem, was Lomarengas rund um das Dorf gerade vermietet. Die Hütten sind in Privatbesitz und werden wochenweise vermietet, und jedes Foto zeigt die Hütte selbst.',
    weekFrom: 'Woche ab {price} €',
    guestsLabel: 'Personen',
    bedroomsLabel: 'Schlafzimmer',
    sizeLabel: 'Größe',
    viewCabin: 'Hütte ansehen',
    browseAll: 'Alle {count} Hütten der Region ansehen',
    dataNote: 'Fotos aus den Lomarengas-Produktdaten, täglich aktualisiert. Öffnen Sie eine Hütte, um freie Wochen und den Preis für Ihre Woche zu sehen.',
  },
  fr: {
    eyebrow: 'Directement du catalogue',
    h2: (d) => `Des chalets à louer à ${d}, photos à l'appui.`,
    lead: 'Une sélection de ce que Lomarengas loue actuellement autour du village. Ce sont des chalets de propriétaires particuliers, loués à la semaine, et chaque photo montre le chalet en question.',
    weekFrom: 'semaine à partir de {price} €',
    guestsLabel: 'personnes',
    bedroomsLabel: 'chambres',
    sizeLabel: 'surface',
    viewCabin: 'Voir le chalet',
    browseAll: 'Voir les {count} chalets de la région',
    dataNote: 'Photos fournies par Lomarengas, actualisées chaque jour. Ouvrez un chalet pour voir les semaines libres et le prix de votre semaine.',
  },
  es: {
    eyebrow: 'Directo del catálogo',
    h2: (d) => `Cabañas en ${d}, con fotos de cada una.`,
    lead: 'Una selección de lo que Lomarengas alquila ahora mismo alrededor del pueblo. Son cabañas de propietarios particulares, alquiladas por semanas, y cada foto es del alojamiento real.',
    weekFrom: 'semana desde {price} €',
    guestsLabel: 'personas',
    bedroomsLabel: 'dormitorios',
    sizeLabel: 'tamaño',
    viewCabin: 'Ver cabaña',
    browseAll: 'Ver las {count} cabañas de la zona',
    dataNote: 'Fotos del catálogo de Lomarengas, actualizadas a diario. Abra una cabaña para ver las semanas libres y el precio de su semana.',
  },
  it: {
    eyebrow: 'Direttamente dal catalogo',
    h2: (d) => `Baite a ${d}, con foto.`,
    lead: 'Una selezione di ciò che Lomarengas affitta in questo momento intorno al villaggio. Sono baite di proprietari privati, affittate a settimana, e ogni foto ritrae la struttura reale.',
    weekFrom: 'settimana da {price} €',
    guestsLabel: 'persone',
    bedroomsLabel: 'camere',
    sizeLabel: 'superficie',
    viewCabin: 'Vedi la baita',
    browseAll: 'Sfogli tutte le {count} baite della zona',
    dataNote: 'Foto dai dati di prodotto Lomarengas, aggiornate ogni giorno. Apra una baita per vedere le settimane libere e il prezzo della Sua settimana.',
  },
  nl: {
    eyebrow: 'Rechtstreeks uit het aanbod',
    h2: (d) => `Huisjes in ${d}, met foto’s van elk huisje.`,
    lead: 'Een greep uit wat Lomarengas op dit moment rond het dorp verhuurt. Dit zijn particuliere huisjes die per week worden verhuurd, en elke foto hieronder is van het huisje zelf.',
    weekFrom: 'week vanaf {price} €',
    guestsLabel: 'personen',
    bedroomsLabel: 'slaapkamers',
    sizeLabel: 'oppervlakte',
    viewCabin: 'Bekijk huisje',
    browseAll: 'Bekijk alle {count} huisjes in de omgeving',
    dataNote: 'Foto’s van Lomarengas, dagelijks bijgewerkt. Open een huisje om de vrije weken en de prijs voor uw week te zien.',
  },
  'pt-BR': {
    eyebrow: 'Direto do catálogo',
    h2: (d) => `Chalés para alugar em ${d}, com fotos do próprio imóvel.`,
    lead: 'Uma seleção do que a Lomarengas aluga agora ao redor do vilarejo. São chalés de proprietários particulares, alugados por semana, e cada foto é do próprio imóvel.',
    weekFrom: 'semana a partir de {price} €',
    guestsLabel: 'pessoas',
    bedroomsLabel: 'quartos',
    sizeLabel: 'tamanho',
    viewCabin: 'Ver chalé',
    browseAll: 'Ver todos os {count} chalés da região',
    dataNote: 'Fotos fornecidas pela Lomarengas, atualizadas diariamente. Abra um chalé para ver as semanas livres e o preço da sua semana.',
  },
  ja: {
    eyebrow: '取扱物件から',
    h2: (d) => `${d}のコテージを、実物の写真で。`,
    lead: 'Lomarengas が今この村の周辺で貸し出している物件からのセレクションです。個人所有のコテージを1週間単位で借りるかたちで、以下の写真はすべて実際の物件のものです。',
    weekFrom: '1週間 {price} € から',
    guestsLabel: '定員',
    bedroomsLabel: '寝室',
    sizeLabel: '広さ',
    viewCabin: 'コテージを見る',
    browseAll: 'このエリアの{count}軒すべてを見る',
    dataNote: '写真は Lomarengas の商品データより、毎日更新。コテージを開くと、空いている週とご希望の週の料金を確認できます。',
  },
  ko: {
    eyebrow: 'Lomarengas의 통나무집',
    h2: (d) => `${d}의 통나무집을 사진으로 확인하세요.`,
    lead: 'Lomarengas가 지금 이 마을 주변에서 임대하는 숙소 가운데 고른 곳들입니다. 개인이 소유한 통나무집을 주 단위로 빌리는 방식이며, 아래 사진은 모두 해당 숙소의 사진입니다.',
    weekFrom: '주 {price} €부터',
    guestsLabel: '인원',
    bedroomsLabel: '침실',
    sizeLabel: '면적',
    viewCabin: '통나무집 보기',
    browseAll: '이 지역의 {count}곳 모두 보기',
    dataNote: '사진은 Lomarengas 상품 데이터 기준이며 매일 갱신됩니다. 통나무집을 열면 예약 가능한 주와 원하는 주의 요금을 확인할 수 있습니다.',
  },
  'zh-CN': {
    eyebrow: '直接来自在租房源',
    h2: (d) => `${d}的木屋，照片均为实拍。`,
    lead: 'Lomarengas 目前在村庄周边出租的房源精选。这些都是私人所有的木屋，按周出租，下面每一张照片拍的都是房源本身。',
    weekFrom: '每周 {price} € 起',
    guestsLabel: '可住人数',
    bedroomsLabel: '卧室',
    sizeLabel: '面积',
    viewCabin: '查看木屋',
    browseAll: '浏览本区域全部 {count} 处木屋',
    dataNote: '照片来自 Lomarengas 的房源数据，每日更新。点开木屋即可查看可预订的周次和您所选那一周的价格。',
  },
};

/** Template like 'week from {price} €' → text before + bolded price tail. */
function PriceLine({ tpl, price }: { tpl: string; price: string }) {
  const [before, after = ''] = tpl.split('{price}');
  return (
    <p className="text-[15px] text-muste">
      {before}
      <span className="font-semibold text-muste">{price}{after}</span>
    </p>
  );
}

/** Display names are proper nouns — never translated. */
const AREA_NAMES: Record<CabinArea, string> = {
  yllas: 'Ylläs',
  levi: 'Levi',
  saariselka: 'Saariselkä',
  lapland: 'Lapland',
};

/**
 * `area` renders one destination's cabins (destination pages).
 * `areas` renders a tab per area (home page) — the heading follows the active
 * tab, so no extra copy is needed for the tabbed variant.
 */
export default function CabinBand({
  area,
  areas,
  destName,
}: {
  area?: CabinArea;
  areas?: CabinArea[];
  destName?: string;
}) {
  const lang = useLang();
  const c = COPY[lang];
  const tabs = areas && areas.length ? areas : null;
  const [tab, setTab] = useState<CabinArea>(() => (tabs ? (tabs.find((k) => k === luePaikka().alue) ?? tabs[0]) : (area as CabinArea)));
  const active: CabinArea = tabs ? tab : (area as CabinArea);
  const activeName = destName && !tabs ? destName : paikanNimi(AREA_NAMES[active], lang);
  const [data, setData] = useState<CabinsApiData | null>(getCachedCabins());
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    loadCabins().then((d) => {
      if (!alive) return;
      if (d) setData(d);
      else setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const nf = useMemo(() => {
    try {
      return new Intl.NumberFormat(lang, { maximumFractionDigits: 0 });
    } catch {
      return new Intl.NumberFormat('en', { maximumFractionDigits: 0 });
    }
  }, [lang]);

  if (failed) return null;

  const cabins = data ? (data.groups[active] ?? []).slice(0, CARDS_SHOWN) : [];
  const total = data?.totals[active] ?? 0;
  if (data && cabins.length === 0) return null;

  const moreHref = buildLomarengasUrl(active, `cabin_more_${active}`, lang);

  return (
    <section className="ev-osio" style={taustat('jaa', 'jaa')}>
      <div className="ev-sisus">
        <div className="st-mokit-otsake">
          <div>
            <h2 className="ev-h2">{sido(c.h2(activeName))}</h2>
            <p>{c.lead}</p>
          </div>
          {/* Lomarengas wordmark stays visible at the placement (programme term) */}
          <img src="/images/partners/lomarengas.png" alt="Lomarengas" width={472} height={150} loading="lazy" decoding="async" />
        </div>

        {tabs && (
          <div className="st-valilehdet" role="tablist" aria-label={c.eyebrow}>
            {tabs.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active === key}
                onClick={() => { setTab(key); kirjaaPaikka({ alue: key }); }}
              >
                {paikanNimi(AREA_NAMES[key], lang)}
              </button>
            ))}
          </div>
        )}

        {/* Mobile: one-row swipe; sm+: grid */}
        {/* 🔴 Oikean reunan häivytys vain mobiilissa (Vesa 2026-09-06, mitattu
            scripts/mobile_wrap_audit.mjs): vieritysrivi katkesi kesken kortin
            suoraan ruudun reunaan. sm:stä ylös tämä on ruudukko joka mahtuu
            kokonaan, joten maski pois — muuten se haalistaisi oikean sarakkeen. */}
        <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory [mask-image:linear-gradient(to_right,#000_calc(100%_-_44px),transparent_100%)] sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 sm:overflow-visible sm:pb-0 sm:[mask-image:none]">
          {!data
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="snap-start shrink-0 w-[78%] sm:w-auto sm:shrink rounded-2xl bg-muste/5 animate-pulse aspect-[4/5] border border-[#B4C7DD]"
                />
              ))
            : cabins.map((cab) => {
                const sid = `cabin_card_${active}`;
                const href = buildLomarengasCabinUrl(cab.slug, sid, lang);
                // 'relative' is load-bearing: the sr-only spans below are
                // position:absolute, and with no positioned ancestor they
                // anchor to the initial containing block — inside this
                // horizontally scrolled row that widens the document and
                // mobile Chrome then inflates the layout viewport (a real
                // 375px horizontal-scroll bug on laplandstays, 2026-07-25).
                return (
                  <a
                    key={cab.id}
                    href={href}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className="st-mokki relative snap-start shrink-0 w-[78%] sm:w-auto sm:shrink group ev-kortti"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-jaa">
                      <img
                        src={cab.img}
                        alt={`${cab.name}, ${cab.place}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-baseline justify-between gap-2 mb-0.5">
                        <h3 className="truncate min-w-0">{cab.name}</h3>
                        {cab.stars ? (
                          <span className="text-[#002F6C] text-[13px] shrink-0" aria-label={`${cab.stars}/5`}>
                            {'★'.repeat(cab.stars)}
                          </span>
                        ) : null}
                      </div>
                      <p className="st-pieni mb-3 truncate">
                        {cab.place === cab.muni ? cab.place : `${cab.place}, ${cab.muni}`}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[15px] text-muste mb-3.5">
                        {cab.p != null && (
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-[#002F6C]" aria-hidden="true" />
                            <span className="sr-only">{c.guestsLabel}: </span>
                            {cab.p}
                            {cab.pe ? `+${cab.pe}` : ''}
                          </span>
                        )}
                        {cab.br != null && cab.br > 0 && (
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="w-4 h-4 text-[#002F6C]" aria-hidden="true" />
                            <span className="sr-only">{c.bedroomsLabel}: </span>
                            {cab.br}
                          </span>
                        )}
                        {cab.sqm != null && (
                          <span className="inline-flex items-center gap-1.5">
                            <Ruler className="w-4 h-4 text-[#002F6C]" aria-hidden="true" />
                            <span className="sr-only">{c.sizeLabel}: </span>
                            {nf.format(Math.round(cab.sqm))} m²
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-[#DCE6F1] pt-3">
                        {cab.weeklyFrom ? (
                          <PriceLine tpl={c.weekFrom} price={nf.format(Math.round(cab.weeklyFrom))} />
                        ) : (
                          <span />
                        )}
                        <span className="ev-linkki !m-0 !p-0">
                          {c.viewCabin}
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
        </div>

        {data && total > 0 && (
          <div className="mt-6 flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
            <a
              href={moreHref}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="ev-nappi ev-nappi--toinen max-w-full max-sm:!whitespace-normal text-center sm:shrink-0"
            >
              <span>{c.browseAll.replace('{count}', nf.format(total))}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
            <p className="st-pieni">{c.dataNote}</p>
          </div>
        )}
      </div>
    </section>
  );
}
