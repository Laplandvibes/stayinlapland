import { use, useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, BedDouble, Ruler, Users } from 'lucide-react';
import type { HousingLang } from '../../housing/types';
import { isL10nLang, l10nCommon, type CabinGroupKey, type CabinTextCopy } from '../../housing/l10n';
import { useLang, type Lang } from '../../i18n/useLang';
import { sido, taustat } from '../osat/apu';
import { kirjaaPaikka, luePaikka } from '../../lib/paikka';

/**
 * Lomarenkaan mökit kuvineen pitkät jaksot -sivulle.
 *
 * Vesa 23.9.2026 vanhasta tekstimainoksesta: *"tähän tietenkin karuselli kuvineen ja kohteesta ainakin
 * useampi kuva että voi valita"*. Portattu laplandstaysin `CabinShowcase.tsx`:stä: sama Workerin
 * `/_cabins`-rajapinta (Adtraction-tuotesyöte pfid 375, KV-välimuisti, päivitys vuorokauden välein, joten
 * poistuneet mökit putoavat pois itsestään). Lomarenkaan ohjelma sallii kuvien käytön; Lomarenkaan
 * sanamerkki pysyy näkyvissä (ohjelman ehto).
 *
 * 🔴 Yksi kuva per mökki: syöte antaa vain pääkuvan. Useampi kuva vaatisi Workerin muutoksen, joka
 * koskee koko verkostoa, joten se on erillinen päätös.
 *
 * Muutokset lähteeseen: vaalea asumissivujen tyyli, ei GA-seurantaa (affiliate-klikit kirjataan
 * Workerin D1-lokiin sidillä, ei kahdesti), Ruka pois (Kuusamo ei ole Lapin maakuntaa, verkoston
 * sääntö), "Muu Lappi" -välilehti mukaan. Linkit Workerin kautta, rel ilman noreferreriä.
 */

type GroupKey = CabinGroupKey;

/** Lukujen ja päivien muoto lukijan kielellä. */
const NUM_LOCALE: Record<Lang, string> = {
  en: 'en-GB', fi: 'fi-FI', sv: 'sv-SE', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', nl: 'nl-NL',
  'pt-BR': 'pt-BR', ja: 'ja-JP', ko: 'ko-KR', 'zh-CN': 'zh-CN',
};

type ApiCabin = {
  id: string;
  name: string;
  img: string;
  slug: string;
  place: string;
  muni: string;
  p: number | null;
  pe: number;
  sqm: number | null;
  br: number | null;
  stars: number | null;
  weeklyFrom: number | null;
};

type ApiData = { updatedAt: string; totals: Record<string, number>; groups: Record<string, ApiCabin[]> };

const REDIRECT = 'https://go.laplandvibes.com';
const CABINS_API = `${REDIRECT}/_cabins`;
const TABS: GroupKey[] = ['levi', 'yllas', 'saariselka', 'lapland'];
/** Napin teksti suomeksi: "Kaikki 216 mökkiä Levillä". */
const ALUEELLA: Record<GroupKey, string> = { levi: 'Levillä', yllas: 'Ylläksellä', saariselka: 'Saariselällä', lapland: 'muualla Lapissa' };
const CARDS_SHOWN = 6;
/** Takaisin-napilla palaava lukija näkee saman alueen, jonka valitsi. */
const alkuAlue = (): GroupKey => TABS.find((k) => k === luePaikka().alue) ?? 'levi';

/** Lomarenkaan aluehaku; ei koskaan etusivu (verkoston sääntö: syvin tunnettu parametri). */
const AREA_URL: Record<GroupKey, { fi: string; intl: string }> = {
  lapland: { fi: 'https://www.lomarengas.fi/mokkihaku/lappi', intl: 'https://www.lomarengas.fi/en/cottage-search/lappi' },
  levi: { fi: 'https://www.lomarengas.fi/mokkihaku/lappi/hiihtokeskus/levi', intl: 'https://www.lomarengas.fi/en/cottage-search/lappi/ski-resort/levi' },
  yllas: { fi: 'https://www.lomarengas.fi/mokkihaku/lappi/hiihtokeskus/yllas', intl: 'https://www.lomarengas.fi/en/cottage-search/lappi/ski-resort/yllas' },
  saariselka: { fi: 'https://www.lomarengas.fi/mokkihaku/lappi/hiihtokeskus/saariselka', intl: 'https://www.lomarengas.fi/en/cottage-search/lappi/ski-resort/saariselka' },
};

const goLomarengas = (dest: string, sid: string) =>
  `${REDIRECT}/go/lomarengas?sid=${encodeURIComponent(sid)}&dest=${encodeURIComponent(dest)}`;

/** Mökin oma sivu syötteen slugista (kunta-kylä-nimi-id); fi /mokit/, muut /en/cottages/ (Lomarengas on fi + en). */
const cabinUrl = (slug: string, sid: string, hl: HousingLang) =>
  goLomarengas(hl === 'fi' ? `https://www.lomarengas.fi/mokit/${slug}` : `https://www.lomarengas.fi/en/cottages/${slug}`, sid);

/** en + fi; muut kielet `l10n/<kieli>/common.ts` `cabins` (ne kertovat, että varaussivu on englanniksi). */
export const TEXT: Record<HousingLang, CabinTextCopy> = {
  fi: {
    ad: 'Mainos',
    kicker: 'Mökki viikoiksi',
    h2: 'Vapaat mökit kuvineen',
    lead: 'Mökin voi vuokrata viikko kerrallaan, myös useaksi viikoksi. Tiedot tulevat Lomarenkaan tuotesyötteestä ja päivittyvät vuorokauden välein.',
    tabs: { levi: 'Levi', yllas: 'Ylläs', saariselka: 'Saariselkä', lapland: 'Muu Lappi' },
    weekFrom: 'viikko alkaen {price} €',
    guests: 'Hengille',
    bedrooms: 'Makuuhuoneita',
    size: 'Pinta-ala',
    view: 'Katso mökki',
    browseAll: 'Kaikki {count} mökkiä {area}',
    note: 'Nämä ovat kumppanilinkkejä. Jos varaat Lomarenkaan kautta, saamme pienen palkkion. Sinulle hinta on sama. Avaa mökki, niin näet vapaat viikot ja oman viikkosi hinnan.',
    updated: 'Syöte päivitetty',
  },
  en: {
    ad: 'Ad',
    kicker: 'A cabin by the week',
    h2: 'Available cabins with photos.',
    lead: 'Cabins are let a week at a time, also for several weeks in a row. The details come from the Lomarengas product feed and refresh every day.',
    tabs: { levi: 'Levi', yllas: 'Ylläs', saariselka: 'Saariselkä', lapland: 'Rest of Lapland' },
    weekFrom: 'week from €{price}',
    guests: 'Guests',
    bedrooms: 'Bedrooms',
    size: 'Size',
    view: 'View cabin',
    browseAll: 'All {count} cabins: {area}',
    note: 'Affiliate links: if you book through Lomarengas we earn a small commission. Your price is the same. Open a cabin to see its free weeks and the price for your week.',
    updated: 'Feed updated',
  },
};

let cache: ApiData | null = null;
let pending: Promise<ApiData | null> | null = null;
function loadCabins(): Promise<ApiData | null> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = fetch(CABINS_API)
      .then((r) => (r.ok ? (r.json() as Promise<ApiData>) : null))
      .then((d) => {
        if (d && d.groups && d.totals) cache = d;
        return cache;
      })
      .catch(() => null);
  }
  return pending;
}

export default function CabinCarousel({ sidPrefix, id }: { sidPrefix: string; id?: string }) {
  const lang = useLang();
  const l10n = isL10nLang(lang) ? lang : null;
  const common = l10n ? use(l10nCommon(l10n)) : null;
  // Varauslinkit: Lomarenkaan suomenkielinen sivu suomeksi, muuten englanninkielinen.
  const hl: HousingLang = lang === 'fi' ? 'fi' : 'en';
  const t = common?.cabins ?? TEXT[hl];
  const numLocale = NUM_LOCALE[lang];
  const [data, setData] = useState<ApiData | null>(cache);
  const [failed, setFailed] = useState(false);
  const [tab, setTab] = useState<GroupKey>(alkuAlue);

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

  const nf = useMemo(() => new Intl.NumberFormat(numLocale, { maximumFractionDigits: 0 }), [numLocale]);
  const updated = useMemo(() => {
    if (!data?.updatedAt) return '';
    const d = new Date(data.updatedAt);
    return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(numLocale, { day: 'numeric', month: 'numeric', year: 'numeric' });
  }, [data, numLocale]);

  // Syöte ei vastaa (mainosesto, verkko): osio piiloutuu, ei tyhjää laatikkoa.
  if (failed) return null;

  // 🔴 Sisarmökeillä (esim. Levi Star West A ja B) on syötteessä täsmälleen sama kuva: näytetään kuva vain kerran
  // (Vesa 23.9.2026: "käytät liikaa samoja kuvia").
  const seenImg = new Set<string>();
  const cabins = data
    ? (data.groups[tab] ?? []).filter((c) => (seenImg.has(c.img) ? false : (seenImg.add(c.img), true))).slice(0, CARDS_SHOWN)
    : [];
  const total = data?.totals[tab] ?? 0;
  const moreHref = goLomarengas(hl === 'fi' ? AREA_URL[tab].fi : AREA_URL[tab].intl, `${sidPrefix}_more_${tab}`);

  return (
    <section id={id} className="ev-osio st-osa" style={taustat('lumi', 'lumi')} aria-label={t.h2}>
      <div className="ev-sisus">
        <div className="st-mokit-otsake">
          <div>
            <h2 className="ev-h2">{sido(t.h2)}</h2>
            <p>{t.lead}</p>
          </div>
          {/* Lomarenkaan sanamerkki ja mainosmerkintä näkyvissä sijoittelussa (ohjelman ehto). */}
          <span><small>{t.ad}</small><img src="/images/partners/lomarengas.png" alt="Lomarengas" width={472} height={150} loading="lazy" decoding="async" /></span>
        </div>

        <div className="st-valilehdet" role="tablist" aria-label={t.h2}>
          {TABS.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => { setTab(key); kirjaaPaikka({ alue: key }); }}
            >
              {t.tabs[key]}
            </button>
          ))}
        </div>

        {/* Puhelin: yksi vieritettävä rivi, oikea reuna häivytetty; sm+: ruudukko. */}
        <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory [mask-image:linear-gradient(to_right,#000_calc(100%_-_44px),transparent_100%)] sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 sm:overflow-visible sm:pb-0 sm:[mask-image:none]">
          {!data
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="snap-start shrink-0 w-[78%] sm:w-auto sm:shrink rounded-2xl bg-jaa animate-pulse aspect-[4/5] border border-[#B4C7DD]" />
              ))
            : cabins.map((c) => {
                const sid = `${sidPrefix}_card_${tab}`;
                return (
                  <a
                    key={c.id}
                    href={cabinUrl(c.slug, sid, hl)}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className="st-mokki relative snap-start shrink-0 w-[78%] sm:w-auto sm:shrink group ev-kortti"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-jaa">
                      <img
                        src={c.img}
                        alt={`${c.name}, ${c.place}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-baseline justify-between gap-2 mb-0.5">
                        <h3 className="truncate min-w-0">{c.name}</h3>
                        {c.stars ? (
                          <span className="text-[#002F6C] text-[13px] shrink-0" aria-label={`${c.stars}/5`}>
                            {'★'.repeat(c.stars)}
                          </span>
                        ) : null}
                      </div>
                      <p className="st-pieni mb-3 truncate">{c.place === c.muni ? c.place : `${c.place}, ${c.muni}`}</p>
                      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[15px] text-muste mb-3.5">
                        {c.p != null && (
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-[#002F6C]" aria-hidden="true" />
                            <span className="sr-only">{t.guests}: </span>
                            {c.p}
                            {c.pe ? `+${c.pe}` : ''}
                          </span>
                        )}
                        {c.br != null && c.br > 0 && (
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="w-4 h-4 text-[#002F6C]" aria-hidden="true" />
                            <span className="sr-only">{t.bedrooms}: </span>
                            {c.br}
                          </span>
                        )}
                        {c.sqm != null && (
                          <span className="inline-flex items-center gap-1.5">
                            <Ruler className="w-4 h-4 text-[#002F6C]" aria-hidden="true" />
                            <span className="sr-only">{t.size}: </span>
                            {nf.format(Math.round(c.sqm))} m²
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-[#DCE6F1] pt-3">
                        {c.weeklyFrom ? (
                          <p className="text-[15px] text-muste">
                            {t.weekFrom.split('{price}')[0]}
                            <span className="font-semibold text-muste">
                              {nf.format(Math.round(c.weeklyFrom))}
                              {t.weekFrom.split('{price}')[1] ?? ''}
                            </span>
                          </p>
                        ) : (
                          <span />
                        )}
                        <span className="ev-linkki !m-0 !p-0">
                          {t.view}
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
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
              <span>{t.browseAll.replace('{count}', nf.format(total)).replace('{area}', lang === 'fi' ? ALUEELLA[tab] : t.tabs[tab])}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
            {updated && <p className="st-pieni">{t.updated} {updated}</p>}
          </div>
        )}
        <p className="st-pieni mt-4">{t.note}</p>
      </div>
    </section>
  );
}
