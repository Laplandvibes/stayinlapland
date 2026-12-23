import { BriefcaseBusiness, Bus, GraduationCap, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Nuoli, OsionOtsikko, Pari } from '../osat/osat';
import { sido, useKieliHtml, valinnat } from '../osat/apu';
import { useLang, useLocalePath, type Lang } from '../../i18n/useLang';
import { KUNNAT, KUNTA_TEKSTIT, kunnatSivulla, luku } from '../../housing/kunnat';
import { RENTAL_TOWN_LANGS, TOWN_SHORT } from '../../housing/labels';
import type { ArkiKortti, Card, FactTable, Section, TownArki } from '../../housing/types';

/** Paikkakuntasivun ja vuokrasivun omat osat: lukukortti, hakukanavat, arki ja kaikkien kuntien luettelo. */

const vali = (a: number[], tee: (n: number) => string): string => {
  const [min, max] = [Math.min(...a), Math.max(...a)];
  return min === max ? tee(min) : `${tee(min)}\u2013${tee(max)}`;
};

/** Neljä lukua ja sivun osiot samassa kortissa heti yläosan alla. Luvut ovat tiedostossa housing/kunnat.ts. */
export function Etukortti({ slug, osiot, label }: { slug?: string; osiot: readonly { href: string; nimi: string }[]; label: string }) {
  const lang = useLang();
  const t = KUNTA_TEKSTIT[lang];
  const kunnat = slug ? kunnatSivulla(slug) : [];
  const n = (x: number) => luku(x, lang);
  const d = (x: number) => luku(x, lang, 1);
  const summa = (f: (k: (typeof kunnat)[number]) => number | null) => kunnat.reduce((s, k) => s + (f(k) ?? 0), 0);
  const vuokrat = kunnat.map((k) => k.vuokra).filter((x): x is number => x !== null);
  const vapaat = kunnat.map((k) => k.vapaa).filter((x): x is number => x !== null);
  const tyhjista = kunnat.every((k) => k.tyhjat !== null);
  const luvut = kunnat.length === 0 ? [] : [
    { arvo: n(summa((k) => k.vaki)), teksti: t.asukasta, lisa: kunnat.length > 1 ? kunnat.map((k) => `${k.nimi} ${n(k.vaki)}`).join(', ') : undefined },
    ...(vuokrat.length ? [{ arvo: vali(vuokrat, d), teksti: t.vuokra }] : vapaat.length ? [{ arvo: vali(vapaat, (x) => luku(x, lang, 2)), teksti: t.vuokraVapaa }] : []),
    ...(tyhjista ? [{ arvo: n(summa((k) => k.tyhjat)), teksti: t.tyhjat(n(summa((k) => k.hakijat))) }] : []),
    { arvo: `${vali(kunnat.map((k) => k.tyot), d)}\u00a0%`, teksti: t.tyottomat },
  ] as { arvo: string; teksti: string; lisa?: string }[];
  return (
    <section className="ev-osio st-etu">
      <div className="ev-sisus">
        <div className="st-etukortti">
          {luvut.length > 0 && (
            <>
              <dl className="st-tunnusluvut">
                {luvut.map((l) => (
                  <div key={l.teksti}><dt>{l.teksti}{l.lisa && <small>{l.lisa}</small>}</dt><dd>{l.arvo}</dd></div>
                ))}
              </dl>
              <p className="st-tunnusluvut-ajat">{tyhjista ? t.ajat : (t.ajatSuppea ?? t.ajat)}</p>
            </>
          )}
          <nav aria-label={label} className={`${valinnat(osiot.map((o) => o.nimi))} st-valinnat--rivi`}>
            {osiot.map((o) => <a key={o.href} href={o.href}>{o.nimi}<Nuoli suunta="alas" /></a>)}
          </nav>
        </div>
      </div>
    </section>
  );
}

const ulos = (page: string, kohde?: string) => ({
  target: '_blank', rel: 'noopener', 'data-umami-event': 'housing_out', 'data-umami-event-page': page, 'data-umami-event-target': kohde ?? 'link',
});

/** Hakukanavat: tärkein vuokranantaja omana sinisenä korttinaan, muut luettelona vieressä. Rivit täyttävät kortin korkeuden, joten tyhjää ei jää. */
export function Kanavat({ s, page }: { s: Section; page: string }) {
  const localePath = useLocalePath();
  const html = useKieliHtml();
  const [paa, ...muut] = s.cards ?? [];
  const sisus = (c: Card) => (
    <>
      <span>
        <b>{sido(c.title)}</b>
        <span dangerouslySetInnerHTML={html(c.body)} />
      </span>
      {c.href && c.linkLabel && <span className="ev-linkki">{c.linkLabel}<Nuoli suunta={c.href.startsWith('/') ? 'oikea' : 'ulos'} /></span>}
    </>
  );
  return (
    <section id={s.id} className="ev-osio st-osa">
      <div className="ev-sisus">
        <div className="st-otsake"><OsionOtsikko otsikko={<Pari aihe={s.kicker} lause={s.h2} />} johdanto={s.lead} /></div>
        <div className="st-kanavat">
          <div className="st-paakanava">
            <h3>{sido(paa.title)}</h3>
            <p dangerouslySetInnerHTML={html(paa.body)} />
            {paa.href && (
              <a href={paa.href} className="ev-nappi ev-nappi--teko" {...ulos(page, paa.event)}>{paa.linkLabel}<Nuoli suunta="ulos" /></a>
            )}
          </div>
          <ul className="st-kanavalista">
            {muut.map((c) => (
              <li key={c.title}>
                {!c.href ? <div>{sisus(c)}</div> : c.href.startsWith('/') ? <Link to={localePath(c.href)}>{sisus(c)}</Link> : <a href={c.href} {...ulos(page, c.event)}>{sisus(c)}</a>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const KUVAKE = { tyo: BriefcaseBusiness, koulut: GraduationCap, terveys: HeartPulse, liikenne: Bus } as const;

function ArjenKortti({ k, page }: { k: ArkiKortti; page: string }) {
  const html = useKieliHtml();
  const Kuvake = KUVAKE[k.id];
  return (
    <div className="st-arki-kortti">
      <h3><Kuvake aria-hidden="true" strokeWidth={2.1} />{k.otsikko}</h3>
      <dl>
        {k.rivit.map((r) => <div key={r.n}><dt>{r.n}</dt><dd dangerouslySetInnerHTML={html(r.t)} /></div>)}
      </dl>
      {k.linkki && <a href={k.linkki.href} className="ev-linkki" {...ulos(page, k.linkki.event)}>{k.linkki.label}<Nuoli suunta="ulos" /></a>}
    </div>
  );
}

/** Työ, koulut, terveys ja liikenne neljänä samankorkuisena korttina. */
export function Arki({ a, page }: { a: TownArki; page: string }) {
  return (
    <section id={a.id} className="ev-osio st-osa">
      <div className="ev-sisus">
        <div className="st-otsake"><OsionOtsikko otsikko={<Pari aihe={a.kicker} lause={a.h2} />} johdanto={a.lead} /></div>
        <div className="st-arki">{a.kortit.map((k) => <ArjenKortti key={k.id} k={k} page={page} />)}</div>
      </div>
    </section>
  );
}

/**
 * Suurin mahdollinen asumistuki: 70 prosenttia taulukon katosta. Lasku näkyy lukijalle. Paikkakunnan sivulla luvut ovat yhdelle ja
 * kahdelle, vuokra- ja kulusivulla yhdelle Rovaniemellä ja muualla Lapissa (taulukossa on silloin kaksi lukupalstaa).
 */
export function TukiLuvut({ taulu }: { taulu: FactTable }) {
  const lang = useLang();
  const t = KUNTA_TEKSTIT[lang];
  const [yksi, kaksi] = taulu.rows;
  const kahdestiYhdelle = taulu.head.length === 3;
  const luvut = kahdestiYhdelle
    ? [1, 2].map((i) => ({ katto: Number(yksi?.[i]), nimi: t.tuki1, paikka: taulu.head[i] }))
    : [{ katto: Number(yksi?.[1]), nimi: t.tuki1, paikka: '' }, { katto: Number(kaksi?.[1]), nimi: t.tuki2, paikka: '' }];
  if (luvut.some((x) => !Number.isFinite(x.katto))) return null;
  return (
    <dl className="st-tukiluvut">
      {luvut.map((x) => (
        <div key={x.nimi + x.paikka}>
          <dt>{x.nimi}{x.paikka && <small>{x.paikka}</small>}<small>{`70\u00a0% × ${x.katto}\u00a0€`}</small></dt>
          <dd>{luku(Math.round(x.katto * 0.7), lang)}&nbsp;€</dd>
        </div>
      ))}
    </dl>
  );
}

/** Yksi kunta luettelossa: väkiluku, hakijat ja tyhjät asunnot. Ilman osoitetta rivi ei ole linkki. */
function KuntaRivi({ nimi, vaki, hakijat, tyhjat, to }: { nimi: string; vaki: number; hakijat: number | null; tyhjat: number | null; to?: string }) {
  const lang = useLang();
  const t = KUNTA_TEKSTIT[lang];
  const sisus = (
    <>
      <span><b>{nimi}</b><small>{luku(vaki, lang)} {t.asukasta}</small></span>
      <span>{hakijat === null || tyhjat === null ? t.eiTietoa : t.rivi(luku(hakijat, lang), luku(tyhjat, lang))}</span>
      {to && <Nuoli />}
    </>
  );
  return <li>{to ? <Link to={to}>{sisus}</Link> : <div>{sisus}</div>}</li>;
}

/** Kaikki 21 kuntaa. Oma sivu avautuu nimestä. Kunta, jolla ei ole omaa sivua lukijan kielellä, on luettelossa ilman linkkiä. */
export function KuntaLista({ otsikko, lause, johdanto }: { otsikko: string; lause: string; johdanto?: string }) {
  const lang = useLang();
  const localePath = useLocalePath();
  return (
    <section id="kunnat" className="ev-osio st-osa">
      <div className="ev-sisus">
        <div className="st-otsake"><OsionOtsikko otsikko={<Pari aihe={otsikko} lause={lause} />} johdanto={johdanto} /></div>
        <ul className="st-kunnat">
          {KUNNAT.map((k) => (
            <KuntaRivi key={k.nimi} nimi={k.nimi} vaki={k.vaki} hakijat={k.hakijat} tyhjat={k.tyhjat} to={k.sivu && (RENTAL_TOWN_LANGS[k.sivu]?.includes(lang) ?? true) ? localePath(`/rentals/${k.sivu}`) : undefined} />
          ))}
        </ul>
        <p className="st-pieni mt-4">{KUNTA_TEKSTIT[lang].listaAjat}</p>
      </div>
    </section>
  );
}

/** Kolme lähikuntaa sivun lopussa, koska asunto voi löytyä naapurista. Kunnat ovat rajanaapureita, Utsjoella vain Inari on. */
const LAHIKUNNAT: Record<string, readonly string[]> = {
  rovaniemi: ['kemijarvi', 'ranua', 'tervola'],
  'kemi-tornio': ['keminmaa', 'simo', 'tervola'],
  kemijarvi: ['pelkosenniemi-pyha', 'salla', 'posio'],
  sodankyla: ['pelkosenniemi-pyha', 'kittila-levi', 'ivalo-inari'],
  'kittila-levi': ['kolari-yllas', 'muonio', 'sodankyla'],
  'ivalo-inari': ['utsjoki', 'sodankyla', 'enontekio'],
  'kolari-yllas': ['muonio', 'kittila-levi', 'pello'],
  enontekio: ['muonio', 'kittila-levi', 'ivalo-inari'],
  keminmaa: ['kemi-tornio', 'tervola', 'simo'],
  muonio: ['kolari-yllas', 'kittila-levi', 'enontekio'],
  'pelkosenniemi-pyha': ['kemijarvi', 'sodankyla', 'savukoski'],
  pello: ['kolari-yllas', 'ylitornio', 'rovaniemi'],
  posio: ['ranua', 'kemijarvi', 'salla'],
  ranua: ['rovaniemi', 'posio', 'simo'],
  salla: ['kemijarvi', 'savukoski', 'posio'],
  savukoski: ['pelkosenniemi-pyha', 'salla', 'sodankyla'],
  simo: ['kemi-tornio', 'keminmaa', 'ranua'],
  tervola: ['keminmaa', 'rovaniemi', 'ylitornio'],
  utsjoki: ['ivalo-inari', 'sodankyla', 'enontekio'],
  ylitornio: ['pello', 'kemi-tornio', 'tervola'],
};
/** Vain kielillä, joilla jokaisella kunnalla on oma sivu. */
const LAHI_OTSIKKO: Partial<Record<Lang, readonly [string, string]>> = {
  fi: ['Lähikunnat', 'Asunto voi löytyä naapurista.'],
  en: ['Nearby municipalities', 'Your flat may be next door.'],
};
export function Lahikunnat({ slug }: { slug: string }) {
  const lang = useLang();
  const localePath = useLocalePath();
  const otsikko = LAHI_OTSIKKO[lang];
  const lahi = LAHIKUNNAT[slug];
  if (!otsikko || !lahi) return null;
  return (
    <section id="lahikunnat" className="ev-osio st-osa">
      <div className="ev-sisus">
        <div className="st-otsake"><OsionOtsikko otsikko={<Pari aihe={otsikko[0]} lause={otsikko[1]} />} /></div>
        <ul className="st-kunnat st-kunnat--lahi">
          {lahi.map((s) => {
            const k = kunnatSivulla(s);
            const summa = (f: (x: (typeof k)[number]) => number | null) => (k.some((x) => f(x) === null) ? null : k.reduce((a, x) => a + f(x)!, 0));
            return <KuntaRivi key={s} nimi={TOWN_SHORT[s]} vaki={summa((x) => x.vaki)!} hakijat={summa((x) => x.hakijat)} tyhjat={summa((x) => x.tyhjat)} to={localePath(`/rentals/${s}`)} />;
          })}
        </ul>
        <p className="st-pieni mt-4">{KUNTA_TEKSTIT[lang].listaAjat}</p>
      </div>
    </section>
  );
}
