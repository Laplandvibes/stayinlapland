import type { PhotoCredit as Credit } from '../data/photoCredits';

/** Kuvien tekijät ovat vain tässä, sivun lopun avattavassa rivissä. Kuvan päälle tai viereen ei tule tekijää eikä lisenssiä.
 *  Sivun lopun kuvaluettelo: jokaisesta avoimen lisenssin kuvasta tiedostosivu + lisenssi linkkeinä. */
export function PhotoCreditList({
  credits,
  heading,
  lead,
}: {
  credits: Credit[];
  heading: string;
  lead: string;
}) {
  if (!credits.length) return null;
  return (
    <div>
      <h3>{heading}</h3>
      <p>{lead}</p>
      <ul className="mt-2">
        {credits.map((c) => (
          <li key={c.sourceUrl}>
            <a href={c.sourceUrl} target="_blank" rel="noopener">{c.title}</a>, {c.author},{' '}
            <a href={c.licenseUrl} target="_blank" rel="license noopener">{c.license}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Uniikit tekijätiedot annetuista kuvapoluista, esiintymisjärjestyksessä. */
export function uniqueCredits(srcs: (string | undefined)[], lookup: (s?: string) => Credit | undefined): Credit[] {
  const seen = new Set<string>();
  const out: Credit[] = [];
  for (const s of srcs) {
    const c = lookup(s);
    if (c && !seen.has(c.sourceUrl)) {
      seen.add(c.sourceUrl);
      out.push(c);
    }
  }
  return out;
}
