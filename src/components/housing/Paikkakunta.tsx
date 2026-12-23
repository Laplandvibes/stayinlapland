import { BriefcaseBusiness, Bus, GraduationCap, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Nuoli, OsionOtsikko, Pari } from '../osat/osat';
import { sido, useKieliHtml, valinnat } from '../osat/apu';
import { useLang, useLocalePath } from '../../i18n/useLang';
import { KUNNAT, KUNTA_TEKSTIT, kunnatSivulla, luku } from '../../housing/kunnat';
import { RENTAL_TOWN_LANGS } from '../../housing/labels';
import type { ArkiKortti, Card, Section, TownArki } from '../../housing/types';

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
  const luvut = kunnat.length === 0 ? [] : [
    { arvo: n(summa((k) => k.vaki)), teksti: t.asukasta, lisa: kunnat.length > 1 ? kunnat.map((k) => `${k.nimi} ${n(k.vaki)}`).join(', ') : undefined },
    ...(vuokrat.length ? [{ arvo: vali(vuokrat, d), teksti: t.vuokra }] : vapaat.length ? [{ arvo: vali(vapaat, (x) => luku(x, lang, 2)), teksti: t.vuokraVapaa }] : []),
    ...(kunnat.every((k) => k.tyhjat !== null) ? [{ arvo: n(summa((k) => k.tyhjat)), teksti: t.tyhjat(n(summa((k) => k.hakijat))) }] : []),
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
              <p className="st-tunnusluvut-ajat">{t.ajat}</p>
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

/** Suurin mahdollinen asumistuki yhdelle ja kahdelle: 70 prosenttia taulukon katosta. Lasku näkyy lukijalle. */
export function TukiLuvut({ rivit }: { rivit: readonly string[][] }) {
  const lang = useLang();
  const t = KUNTA_TEKSTIT[lang];
  const katot = rivit.slice(0, 2).map((r) => Number(r[1]));
  if (katot.length < 2 || katot.some((x) => !Number.isFinite(x))) return null;
  return (
    <dl className="st-tukiluvut">
      {katot.map((k, i) => (
        <div key={k}>
          <dt>{i === 0 ? t.tuki1 : t.tuki2}<small>{`70\u00a0% × ${k}\u00a0€`}</small></dt>
          <dd>{luku(Math.round(k * 0.7), lang)}&nbsp;€</dd>
        </div>
      ))}
    </dl>
  );
}

/** Kaikki 21 kuntaa. Oma sivu avautuu nimestä. Kunta, jolla ei ole omaa sivua lukijan kielellä, on luettelossa ilman linkkiä. */
export function KuntaLista({ otsikko, lause, johdanto }: { otsikko: string; lause: string; johdanto?: string }) {
  const lang = useLang();
  const localePath = useLocalePath();
  const t = KUNTA_TEKSTIT[lang];
  return (
    <section id="kunnat" className="ev-osio st-osa">
      <div className="ev-sisus">
        <div className="st-otsake"><OsionOtsikko otsikko={<Pari aihe={otsikko} lause={lause} />} johdanto={johdanto} /></div>
        <ul className="st-kunnat">
          {KUNNAT.map((k) => {
            const auki = k.sivu && (RENTAL_TOWN_LANGS[k.sivu]?.includes(lang) ?? true);
            const sisus = (
              <>
                <span><b>{k.nimi}</b><small>{luku(k.vaki, lang)} {t.asukasta}</small></span>
                <span>{k.hakijat === null || k.tyhjat === null ? t.eiTietoa : t.rivi(luku(k.hakijat, lang), luku(k.tyhjat, lang))}</span>
                {auki && <Nuoli />}
              </>
            );
            return <li key={k.nimi}>{auki ? <Link to={localePath(`/rentals/${k.sivu}`)}>{sisus}</Link> : <div>{sisus}</div>}</li>;
          })}
        </ul>
        <p className="st-pieni mt-4">{t.ajat}</p>
      </div>
    </section>
  );
}
