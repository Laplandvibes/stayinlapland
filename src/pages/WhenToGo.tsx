import { use } from 'react';
import { Link } from 'react-router-dom';
import PageBreadcrumb from '../components/PageBreadcrumb';
import { Kysymykset, Nuoli, OsionOtsikko, Pari, Ylaosa } from '../components/osat/osat';
import { ruudut, sido, sidoLuvut, tavuta } from '../components/osat/apu';
import Newsletter from '../components/Newsletter';
import SourcesDisclosure from '../components/SourcesDisclosure';
import { pageUrl } from '../lib/meta';
import { useLang, useLocalePath, useLocalPageUrl } from '../i18n/useLang';
import { getCopy } from '../locales/copy';
import { WHEN_TO_GO } from '../housing/whentogo';
import { HOUSING_UI, isHomeLang } from '../housing/labels';
import type { HousingLang } from '../housing/types';
import { isL10nLang, l10nCommon, l10nWhenToGo } from '../housing/l10n';

/** Vuodenajan väri kuukaudelle: kaamos, kevättalvi, kesä ja ruska. */
const KAUSI = ['kaamos', 'kevat', 'kevat', 'kevat', 'kesa', 'kesa', 'kesa', 'kesa', 'ruska', 'ruska', 'kaamos', 'kaamos'] as const;

/**
 * Lapin vuosi kuukausittain.
 *
 * 🔴 Vesa 23.9.2026 (toinen kierros): *"tätä sivua varmasti tullaan katsomaan mutta se on aivan poor ja onko
 * faktat tarkistettu? ja miksi kesää ei ole ollenkaan mainittu?"* Sivu kattoi 8 kuukautta (syys–huhti) ja
 * neljä väitettä oli lähteiden mukaan väärin. Nyt 12 kuukautta tammikuusta joulukuuhun, koko vuoden taulukko
 * Ilmatieteen laitoksen 1991–2020 luvuista, asujan osio (vuokra-asunto, kausityö, auto, valo) ja lähteet
 * suljettuna rivinä. Sisältö `src/housing/whentogo.ts` (fi/en natiivi) ja `src/housing/l10n/<kieli>/whentogo.ts`
 * (muut kymmenen kieltä 15.11.2026, käännetty englannista natiivilukijalla); jokainen kieli kanonisoituu itseensä.
 *
 * Uusi ilme 23.12.2026: kuukausi valitaan heti yläosassa, ja kuukaudet ovat kaksi rinnakkain valkoisina kortteina.
 */
/** Päivän pituus puhelimen kapeaan soluun samassa muodossa joka rivillä: "4 h 15 min" on "4 h 15" ja "24 h (ei laske)" on "24 h". */
const lyhytKesto = (c: string): string | undefined => {
  const k = /^(\d+)\s(u|h|Std\.)(?:\s(\d+)\s[Mm]in\.?|\s\(.*\))$/.exec(c);
  return k ? `${k[1]}\u00a0${k[2] === 'u' ? 'u' : 'h'}${k[3] ? `\u00a0${k[3]}` : ''}` : undefined;
};

export default function WhenToGo() {
  const lang = useLang();
  const l10n = isL10nLang(lang) ? lang : null;
  const common = l10n ? use(l10nCommon(l10n)) : null;
  const w = (l10n ? use(l10nWhenToGo(l10n)) : null) ?? WHEN_TO_GO[l10n ? 'en' : (lang as HousingLang)];
  const ui = isHomeLang(lang) ? HOUSING_UI[lang] : (common?.ui ?? HOUSING_UI.en);
  const t = getCopy(lang);
  const localUrl = useLocalPageUrl();
  const localePath = useLocalePath();
  const canonical = localUrl('/when-to-go');
  const checked = ui.updated;

  return (
    <>
      <title>{w.metaTitle}</title>
      <meta name="description" content={w.metaDescription} />
      <link rel="canonical" href={canonical} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Article',
                headline: w.metaTitle,
                description: w.metaDescription,
                publisher: { '@id': `${pageUrl('/')}#organization` },
                mainEntityOfPage: canonical,
                inLanguage: lang,
                dateModified: '2026-11-15',
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: t.home.breadcrumbHome, item: localUrl('/') },
                  { '@type': 'ListItem', position: 2, name: w.breadcrumb, item: localUrl('/when-to-go') },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: w.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
              },
            ],
          }),
        }}
      />

      <div className="st-sivu">
        <Ylaosa kuva="/images/whentogo-hero-tykky.webp" murut={<PageBreadcrumb />} ylarivi={w.hero.eyebrow} otsikko={sido(w.hero.title)} johdanto={w.hero.subtitle}>
          <nav className="st-valinnat st-valinnat--kolme" aria-label={w.monthsNav}>
            {w.months.map((m, i) => <a key={m.name} href={`#kk-${i + 1}`}>{m.name}</a>)}
          </nav>
        </Ylaosa>

        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-paneeli st-ingressi">
              {w.intro.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </section>

        {/* Koko vuosi yhdessä taulukossa (Ilmatieteen laitos 1991–2020 + päivän pituus). */}
        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-otsake"><OsionOtsikko otsikko={w.tableH2} /></div>
            <div className="st-taulu st-taulu--leve">
              <p className="st-taulu-nimi">{w.table.caption}</p>
              <div className="st-taulu-vieritys">
                <table>
                  <thead>
                    <tr>
                      {w.table.head.map((h) => {
                        // Sulkeissa oleva paikka lukee myös taulukon nimessä, joten puhelimella se jää otsikosta pois.
                        const [, nimi = h, paikka] = /^(.*?)\s*([(（].*)$/.exec(h) ?? [];
                        return <th key={h} scope="col">{tavuta(nimi)}{paikka && <small> {paikka}</small>}</th>;
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {w.table.rows.map((r, ri) => (
                      <tr key={r[0]}>
                        {r.map((c, ci) => (ci === 0 ? <td key={ci}><a href={`#kk-${ri + 1}`}>{c}</a></td> : <td key={ci}>{ci === 1 && lyhytKesto(c) ? <span className="st-kesto" data-lyhyt={lyhytKesto(c)}><span>{sidoLuvut(c)}</span></span> : sidoLuvut(c).replace(' / ', '\u00a0/ ').replace(/\([^)]{1,12}\)/, (s) => s.replace(/ /g, '\u00a0'))}</td>))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {w.table.foot && <p className="st-taulu-ala">{w.table.foot}</p>}
            </div>
          </div>
        </section>

        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-otsake"><OsionOtsikko otsikko={w.monthsNav} /></div>
            <div className="st-kuukaudet">
              {w.months.map((m, i) => (
                <article key={m.name} id={`kk-${i + 1}`} className={`st-paneeli st-osa st-kausi--${KAUSI[i]}`}>
                  <div>
                    <h3>{m.name}</h3>
                    <p className="st-kuukausi-tiivis">{m.pitch}</p>
                    <p>{sidoLuvut(m.body)}</p>
                  </div>
                  <div className="st-kuukausi-listat">
                    <div>
                      <b>{w.goodLabel}</b>
                      <ul className="st-pallot">{m.good.map((g) => <li key={g}>{sidoLuvut(g)}</li>)}</ul>
                    </div>
                    <div>
                      <b>{w.noteLabel}</b>
                      <ul className="st-pallot st-pallot--sini">{m.note.map((n) => <li key={n}>{sidoLuvut(n)}</li>)}</ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Asujalle: mitä vuosi tarkoittaa asumiselle (sivuston rooli §23). */}
        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-paneeli">
              <div className="st-paneeli-otsake"><h2><Pari aihe={w.living.kicker} lause={w.living.h2} /></h2></div>
              <ul className="st-pallot st-palstat">
                {w.living.items.map((it, i) => <li key={i} dangerouslySetInnerHTML={{ __html: sidoLuvut(it) }} />)}
              </ul>
              <div className={`${ruudut(w.links.map((l) => l.label))} st-ruudut--rivi mt-6`}>
                {w.links.map((l) => <Link key={l.href} to={localePath(l.href)}><span>{l.label}</span><Nuoli /></Link>)}
              </div>
            </div>
          </div>
        </section>

        <section className="ev-osio">
          <div className="ev-sisus">
            <div className="st-otsake"><OsionOtsikko otsikko={<Pari aihe={w.faqKicker} lause={w.faqH2} />} /></div>
            <Kysymykset items={w.faqs} />
          </div>
        </section>

        <SourcesDisclosure
        summary={ui.sources}
        updated={checked}
        note={w.authorNote}
        sourcesLead={ui.sourcesLead}
        sources={w.sources}
        page="when_to_go"
      />

        <Newsletter />
      </div>
    </>
  );
}
