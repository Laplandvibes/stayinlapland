import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { johdantoPitka } from '../../shared/uusiIlme/johdanto';
import { korttikuva, pienempi, sido, sidoLuvut, taustat } from './apu';

/**
 * Sivujen yhteiset osat hubin järjestelmästä (shared/uusiIlme/osat.css, luokat ev-*). Sivuston omat tyylit ovat st.css:ssä (st-*).
 * Taustat, sidonta ja muut apufunktiot ovat tiedostossa apu.ts.
 */
const NUOLI = { oikea: 'M5 12h14M13 6l6 6-6 6', ulos: 'M7 17 17 7M8 7h9v9', alas: 'M12 5v14M6 13l6 6 6-6' } as const;
export function Nuoli({ suunta = 'oikea' }: { suunta?: keyof typeof NUOLI }) {
  return (
    <svg className={`ev-nuoli${suunta === 'oikea' ? '' : ' st-nuoli--paikallaan'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={NUOLI[suunta]} />
    </svg>
  );
}

/** Otsikossa aihe isona ja sen lause heti alla. Molemmat ovat samassa otsikossa, joten hakusana ja väite pysyvät yhdessä. */
export function Pari({ aihe, lause }: { aihe?: string; lause: string }) {
  return aihe ? <>{sido(aihe)} <small>{sido(lause)}</small></> : <>{sido(lause)}</>;
}

export function OsionOtsikko({ otsikko, johdanto, children }: { otsikko: ReactNode; johdanto?: string; children?: ReactNode }) {
  return (
    <header className={johdantoPitka(johdanto) ? 'ev-ots ev-ots--vasen' : 'ev-ots'}>
      <div>
        <h2>{typeof otsikko === 'string' ? sido(otsikko) : otsikko}</h2>
        {johdanto && <p className="ev-ots-johdanto">{sidoLuvut(johdanto)}</p>}
      </div>
      {children && <div className="ev-ots-oikea">{children}</div>}
    </header>
  );
}

/** Yksittäinen mainos omana osionaan sisällön välissä. */
export function MainosOsio({ children }: { children: ReactNode }) {
  return <section className="ev-osio" style={taustat('lumi', 'lumi')}><div className="ev-sisus">{children}</div></section>;
}

/** Usein kysytyt: kaksi palstaa. Parittomassa määrässä ensimmäinen on koko leveä ja valmiiksi auki, joten viimeinen rivi on täysi. */
export function Kysymykset({ items }: { items: readonly { q: string; a: ReactNode }[] }) {
  const pariton = items.length % 2 === 1;
  return (
    <div className="st-ukk">
      {items.map((f, i) => (
        <details key={f.q} className={pariton && i === 0 ? 'st-ukk-leve' : undefined} open={pariton && i === 0 ? true : undefined}>
          <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
          <div>{typeof f.a === 'string' ? <p>{sidoLuvut(f.a)}</p> : f.a}</div>
        </details>
      ))}
    </div>
  );
}

// Tietokoneella kuva on noin 740 px leveä mutta 650 px korkea, joten vaakakuvasta tarvitaan noin 1 200 px, ettei se näytä pehmeältä.
const KUVAN_KOKO = '(max-width: 1023px) 100vw, 1280px';
/**
 * Sivun yläosa (Vesa 23.12.2026: edellinen oli "tosi sottainen"): iso kuva, otsikko ja yksi päänappi.
 * Puhelimella kuva häipyy vaaleaan taustaan ja teksti on sen alla ilman laatikkoa, kuten hubin etusivulla.
 * Tietokoneella etusivun kuva on koko leveä ja teksti sen päällä (`iso`). Alasivulla teksti on vasemmalla ja kuva oikealla.
 */
export function Ylaosa({ iso, sivu, kuva, pieni, suuri, puhelin, leve, leveSuuri, kuvasarja, alt, sijainti, murut, ylarivi, otsikko, johdanto, children }: {
  iso?: boolean; /** Leveä kuva alasivulla: matalampi kuin etusivulla, ja sen alareunan päälle tulee sivun etukortti. */ sivu?: boolean; /** Puhelimen oma rajaus, jossa aihe näkyy kokonaan. */ puhelin?: string; /** Ison näytön korkeampi rajaus (1920 ja 2560 px), jossa kuvan alaosa jatkuu ensimmäisen osion otsikon taakse. */ leve?: string; leveSuuri?: string;
  kuva: string; /** Kapea kopio (768 px), oletuksena <kuva>-768.webp. */ pieni?: string; /** 2560 px:n kopio koko leveään kuvaan. */ suuri?: string; kuvasarja?: { avif: string; webp: string }; alt?: string; sijainti?: string; murut?: ReactNode; ylarivi?: string; otsikko: ReactNode; johdanto?: string; children?: ReactNode;
}) {
  const koot = iso ? '100vw' : KUVAN_KOKO;
  const kuvaosa = (
    <div className="st-hero-kuva">
      <picture>
        {puhelin && <source media="(max-width: 639.98px)" srcSet={puhelin} type="image/webp" />}
        {leve && leveSuuri && <source media="(min-width: 1680px)" srcSet={`${leve} 1920w, ${leveSuuri} 2560w`} sizes="100vw" type="image/webp" />}
        {kuvasarja && <source srcSet={kuvasarja.avif} sizes={koot} type="image/avif" />}
        {kuvasarja && <source srcSet={kuvasarja.webp} sizes={koot} type="image/webp" />}
        <img src={kuva} srcSet={kuvasarja ? undefined : `${pieni ?? pienempi(kuva, 768)} 768w, ${kuva} 1920w${suuri ? `, ${suuri} 2560w` : ''}`} sizes={kuvasarja ? undefined : koot} alt={alt ?? ''} style={sijainti ? { objectPosition: sijainti } : undefined} fetchPriority="high" decoding="async" />
      </picture>
    </div>
  );
  const teksti = (
    <div className="st-levy">
      {murut && <div className="st-murut">{murut}</div>}
      <div>
        {ylarivi && <p className="st-ylarivi">{ylarivi}</p>}
        <h1>{otsikko}</h1>
      </div>
      {children && <div className="st-teko">{children}</div>}
      {johdanto && <p className="st-levy-johdanto">{sidoLuvut(johdanto)}</p>}
    </div>
  );
  return iso ? (
    <section className={`st-hero st-hero--iso${sivu ? ' st-hero--sivu' : ''}`}>
      {kuvaosa}
      <div className="ev-sisus">{teksti}</div>
    </section>
  ) : (
    <section className="st-hero">
      <div className="ev-sisus st-hero-kortti">
        {kuvaosa}
        {teksti}
      </div>
    </section>
  );
}

/** Kuvakortti, joka on kokonaan yksi linkki. Kuvasta on oltava myös 400 px:n kopio <kuva>-400.webp puhelimen riveille. `kausi` on lyhyt tieto nimen alla. Kuvien tekijät ovat sivun lopun luettelossa. */
export function KuvaLinkki({ to, kuva, alt, sijainti, nimi, kausi, teksti, luvut, linkki, linkkiPitka }: {
  to: string; kuva: string; alt: string; sijainti?: string; nimi: string; kausi?: string; teksti?: string; /** Luvut omilla riveillään samassa kohdassa joka kortissa (SAANNOT 107 ja 108). */ luvut?: readonly { value: string; label: string }[]; linkki: string; /** Koko linkkiteksti niille leveyksille, joilla se mahtuu yhdelle riville. */ linkkiPitka?: string;
}) {
  return (
    <Link to={to} className="ev-kortti">
      <div className="ev-kortti-kuva">
        <img {...korttikuva(kuva)} alt={alt} style={sijainti ? { objectPosition: sijainti } : undefined} loading="lazy" decoding="async" />
      </div>
      <div className="ev-kortti-teksti">
        <h3>{sido(nimi)}</h3>
        {kausi && <p className="st-kausi">{kausi}</p>}
        {teksti && <p>{sidoLuvut(teksti)}</p>}
        {luvut && <ul className="st-kortti-luvut">{luvut.map((l) => <li key={l.label}><b>{sidoLuvut(l.value)}</b> {l.label}</li>)}</ul>}
        <span className="ev-linkki">{linkkiPitka && <span className="st-linkki-pitka">{linkkiPitka}</span>}<span>{linkki}</span><Nuoli /></span>
      </div>
    </Link>
  );
}
