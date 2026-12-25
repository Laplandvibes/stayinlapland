// Vanhan etusivun (8 kieltä) jakokortit: sivun oma yläkuva kesällä ja talvella, otsikko lukijan kielellä. node majoitus.mjs <sivuston kansio>
import { createHash } from 'node:crypto'; import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
import { SITES, ROOT } from './config.mjs'; import { renderOne, pakkaa, rikkeet, heroUri } from './card.mjs';
const repo = path.resolve(process.argv[2]), site = SITES.find((s) => s.dir === 'stayinlapland-new'), tyo = JSON.parse(fs.readFileSync(new URL('./majoitus.json', import.meta.url), 'utf8'));
const out = path.join(repo, 'public/og'); fs.mkdirSync(out, { recursive: true }); const { chromium } = createRequire(`${ROOT}/package.json`)('playwright'); const b = await chromium.launch(); const rap = {}; let viat = 0;
for (const [kieli, line] of Object.entries(tyo.rivit)) { const slug = `majoitus-${kieli.toLowerCase()}`; rap[slug] = { route: '/', line, kieli, kaudet: {} };
  for (const kausi of ['summer', 'winter']) { const { hero, focus } = tyo[kausi], f = path.join(repo, 'public', hero); const { m, png } = await renderOne(b, { ...site, tagline: line, focus, kieli }, await heroUri(f)); const jpg = await pakkaa(png), errors = rikkeet(m, jpg.length); viat += errors.length;
    fs.writeFileSync(path.join(out, `${slug}-${kausi}.jpg`), jpg); rap[slug].kaudet[kausi] = { hero, bytes: jpg.length, sha256: createHash('sha256').update(jpg).digest('hex'), heroSha: createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16), ...m, errors }; console.log(slug, kausi, m.fit.ts, jpg.length, errors.join('; ')); } }
await b.close(); fs.writeFileSync(path.join(repo, 'public/og-pages-report.json'), JSON.stringify(rap, null, 2) + '\n'); process.exit(viat ? 1 : 0);
