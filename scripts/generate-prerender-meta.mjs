/**
 * generate-prerender-meta.mjs  (stayinlapland)
 *
 * Emits scripts/prerender-meta.json — a per-route × per-locale { title, description }
 * map consumed by ../_prerender_routes.mjs via its `--meta=` flag (READER 0, tried
 * first). It covers ONLY the routes whose first-byte meta the generic readers can't
 * express from a single copyKey:
 *
 *   1. /destinations/<slug>  — title and description are composed by
 *      src/data/destMeta.mjs (destTitle, destDescription), the same functions
 *      DestinationPage.tsx calls in the browser, from the already-localized
 *      copy.{lang}.ts (destinationsData + destinationPage.metaTitleSuffix) and the
 *      proper-noun names in src/data/properties.ts.
 *
 *   2. /privacy, /terms, /cookie-policy — meta lives in an inline
 *      `const META: Record<Lang, {title, description}>` block inside each page .tsx,
 *      keyed by lang (en/fi/…); the generic per-lang/nested readers key by section
 *      name, not by a META map, so they miss it.
 *
 *   3. The home route and /booking-guide (SECTION_ROUTES: metaTitle/metaDescription
 *      of a copy.{lang}.ts section) and the housing pages (HOUSING_META_FILES:
 *      src/housing/*.ts). The page components render the same fields.
 *
 * Idempotent. Reads source only; writes scripts/prerender-meta.json. If a source
 * string is missing for a locale it is simply omitted, so the prerenderer falls back
 * to its EN/copyKey chain rather than shipping a wrong string.
 *
 * Nothing is shortened here (2026-10-06). The browser renders the source text as it
 * is, so a text this script clipped, or one the prerender then extends or cuts, put a
 * different title or description in the HTML than the browser shows
 * (gate:meta-hydraatio in lv-ops: 83 of 144 pages). The build STOPS (exit 1) when a
 * title is over MAX_TITLE characters or a description is outside the prerender window
 * (../_prerender_routes.mjs ensureDescriptionLength + clampDescription: 70–160
 * characters, or 100–200 width units where a CJK character counts as 2). Fix the text
 * in the source, never the prerender.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { destTitle, destDescription, descriptionWindowProblem } from '../src/data/destMeta.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const LOCALES_DIR = resolve(ROOT, 'src', 'locales');
const OUT = resolve(__dirname, 'prerender-meta.json');

// lang → copy.{file}.ts filename (must mirror _prerender_routes.mjs FULL_LOCALE_LIST)
const LOCALES = [
  { lang: 'en', file: 'copy.en.ts' },
  { lang: 'fi', file: 'copy.fi.ts' },
  { lang: 'de', file: 'copy.de.ts' },
  { lang: 'ja', file: 'copy.ja.ts' },
  { lang: 'es', file: 'copy.es.ts' },
  { lang: 'pt-BR', file: 'copy.pt-BR.ts' },
  { lang: 'zh-CN', file: 'copy.zh-CN.ts' },
  { lang: 'ko', file: 'copy.ko.ts' },
  { lang: 'fr', file: 'copy.fr.ts' },
  { lang: 'it', file: 'copy.it.ts' },
  { lang: 'nl', file: 'copy.nl.ts' },
  { lang: 'sv', file: 'copy.sv.ts' },
];

// Longest title the build lets through. It used to be clipped to this on a word
// boundary ("Rentals in Ivalo and Inari: Municipal Company and Private"), while the
// browser showed the full title; now the build stops instead.
const MAX_TITLE = 62;

// ---------- shared TS-source extraction helpers (ported from _prerender_routes.mjs) ----------
function unescapeJsString(s) {
  return s
    .replace(/\\n/g, ' ')
    .replace(/\\t/g, ' ')
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\`/g, '`')
    .replace(/\\\\/g, '\\')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Walk braces from the first `{` at/after openIdx, return inner slice (exclusive of outer braces). */
function sliceBlock(src, openIdx) {
  let depth = 0, start = -1, end = -1;
  for (let i = openIdx; i < src.length; i++) {
    const c = src[i];
    if (c === '{') { if (depth === 0) start = i + 1; depth++; }
    else if (c === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  if (start < 0 || end < 0) return null;
  return src.slice(start, end);
}

/** Read a single `<key>: '…'` (or "…"/`…`) string value from a block. */
function readString(block, key) {
  if (!block) return null;
  const re = new RegExp(`(?:^|[\\s,{])${key}\\s*:\\s*(['"\`])((?:\\\\.|(?!\\1).)*)\\1`, 's');
  const m = block.match(re);
  return m ? unescapeJsString(m[2]) : null;
}

/** All `<key>: { … }` inner blocks in src (balanced-brace aware). */
function findKeyBlocks(src, key) {
  const re = new RegExp(`(?:["']${key.replace(/[-/]/g, '\\$&')}["']|\\b${key}\\b)\\s*:\\s*\\{`, 'g');
  const out = [];
  let m;
  while ((m = re.exec(src)) !== null) {
    const inner = sliceBlock(src, m.index + m[0].length - 1);
    if (inner != null) out.push(inner);
  }
  return out;
}

/** First `<key>: { … }` block that itself contains a metaTitle/metaDescription. */
function findSectionBlock(src, key) {
  const blocks = findKeyBlocks(src, key);
  for (const b of blocks) {
    if (/metaTitle\s*:/.test(b) || /metaDescription\s*:/.test(b)) return b;
  }
  return blocks[0] || null;
}

/** Read { metaTitle, metaDescription } from a named top-level copy section. */
function getSectionMeta(src, sectionKey) {
  const block = findSectionBlock(src, sectionKey);
  if (!block) return null;
  const title = readString(block, 'metaTitle');
  const description = readString(block, 'metaDescription');
  if (!title && !description) return null;
  return { title, description };
}

// ---------- source reads ----------
function readCopySource(loc) {
  const fp = resolve(LOCALES_DIR, loc.file);
  if (!existsSync(fp)) {
    console.warn(`[gen-meta] WARN: ${loc.file} missing — locale ${loc.lang} skipped`);
    return null;
  }
  return readFileSync(fp, 'utf-8');
}

/** destinationPage.metaTitleSuffix for a locale. */
function getMetaTitleSuffix(src) {
  return readString(src, 'metaTitleSuffix');
}

/**
 * destinationsData: [ { slug, pitch, longStayAngle, metaDescription? }, … ] for a locale →
 * Map(slug → { pitch, longStayAngle, metaDescription }).
 */
function getDestinationsData(src) {
  const out = new Map();
  const idx = src.indexOf('destinationsData');
  if (idx < 0) return out;
  const arrOpen = src.indexOf('[', idx);
  if (arrOpen < 0) return out;
  // Walk the array's brackets to bound it, then pull each object literal.
  let depth = 0, end = -1;
  for (let i = arrOpen; i < src.length; i++) {
    const c = src[i];
    if (c === '[') depth++;
    else if (c === ']') { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end < 0) return out;
  const arr = src.slice(arrOpen, end);
  // Each entry begins at a `{`; reuse sliceBlock to capture balanced object bodies.
  let cursor = 0;
  while (true) {
    const open = arr.indexOf('{', cursor);
    if (open < 0) break;
    const inner = sliceBlock(arr, open);
    if (inner == null) break;
    const slug = readString(inner, 'slug');
    const locName = readString(inner, 'name');
    const pitch = readString(inner, 'pitch');
    const longStayAngle = readString(inner, 'longStayAngle');
    const metaDescription = readString(inner, 'metaDescription');
    if (slug) out.set(slug, { pitch, longStayAngle, metaDescription, name: locName });
    // advance cursor past this object
    cursor = open + inner.length + 1;
  }
  return out;
}

/** destinations array in src/data/properties.ts → [ { slug, name }, … ] (proper nouns). */
function getDestinationList() {
  const fp = resolve(ROOT, 'src', 'data', 'properties.ts');
  const src = readFileSync(fp, 'utf-8');
  const idx = src.indexOf('export const destinations');
  const region = idx >= 0 ? src.slice(idx) : src;
  // Bound to the array literal that follows the `=` — NOT the `[]` inside the
  // type annotation (`: DestinationInfo[] =`), which would otherwise be picked
  // up first and bracket-walk to an empty slice.
  const eq = region.indexOf('=');
  const arrOpen = region.indexOf('[', eq >= 0 ? eq : 0);
  let depth = 0, end = -1;
  for (let i = arrOpen; i < region.length; i++) {
    const c = region[i];
    if (c === '[') depth++;
    else if (c === ']') { depth--; if (depth === 0) { end = i; break; } }
  }
  const arr = region.slice(arrOpen, end < 0 ? undefined : end);
  const out = [];
  let cursor = 0;
  while (true) {
    const open = arr.indexOf('{', cursor);
    if (open < 0) break;
    const inner = sliceBlock(arr, open);
    if (inner == null) break;
    const slug = readString(inner, 'slug');


    const name = readString(inner, 'name');
    if (slug && name) out.push({ slug, name });
    cursor = open + inner.length + 1;
  }
  return out;
}

/**
 * Legal page inline META: const META: Record<Lang, {…}> = { en: {title, description}, … }.
 * Returns Map(lang → {title, description}).
 */
function getLegalMeta(pageFile) {
  const fp = resolve(ROOT, pageFile);
  if (!existsSync(fp)) {
    console.warn(`[gen-meta] WARN: ${pageFile} missing`);
    return new Map();
  }
  const src = readFileSync(fp, 'utf-8');
  const m = src.match(/const\s+META\s*(?::[^=]+)?=\s*\{/);
  if (!m) return new Map();
  const metaBlock = sliceBlock(src, m.index + m[0].length - 1);
  if (!metaBlock) return new Map();
  const out = new Map();
  for (const loc of LOCALES) {
    // Key may be a bare ident (en, fi, de…) or a quoted compound ('pt-BR', 'zh-CN').
    const keyRe = new RegExp(`(?:["']${loc.lang}["']|\\b${loc.lang.replace(/[-]/g, '\\$&')}\\b)\\s*:\\s*\\{`);
    const km = metaBlock.match(keyRe);
    if (!km) continue;
    const inner = sliceBlock(metaBlock, km.index + km[0].length - 1);
    if (!inner) continue;
    const title = readString(inner, 'title');
    const description = readString(inner, 'description');
    if (title || description) out.set(loc.lang, { title, description });
  }
  return out;
}

// ---------- build the map ----------
const META = {}; // { "<path>": { "<lang>": { title, description } } }

// Values go in exactly as the page components render them: no clipping (see the
// header and the window check at the end).
function set(path, lang, title, description) {
  if (!title && !description) return;
  META[path] ??= {};
  const entry = {};
  if (title) entry.title = title.trim();
  if (description) entry.description = description.trim();
  META[path][lang] = entry;
}

const destList = getDestinationList();

// route path → top-level section key in copy.{lang}.ts (metaTitle/metaDescription).
const SECTION_ROUTES = {
  '/': 'home',
  // '/long-stays' poistettu 23.9.2026: sivu on nyt asumissivu (HOUSING_META_FILES, fi/en), eikä
  // muiden kielten vanha lomasivun otsikko saa jäädä englanninkielisen sisällön päälle.
  // '/hotels', '/glass-igloos' ja '/wilderness' poistettu 6.10.2026: sivut siirtyivät
  // laplandstaysille (public/_redirects 301, §23 vaihe 2), eivätkä ne ole routes.jsonissa,
  // joten esirenderöinti ei lukenut niiden riviä.
  // '/when-to-go' siirretty HOUSING_META_FILESiin 23.9.2026 (fi/en natiivi, src/housing/whentogo.ts).
  '/booking-guide': 'bookingGuide',
};

for (const loc of LOCALES) {
  const src = readCopySource(loc);
  if (!src) continue;

  // Home + section pages — localized metaTitle/metaDescription straight from the
  // copy section. Emitting them here (rather than relying on the prerenderer's
  // per-lang reader) makes prerender-meta.json the single first-byte SEO source
  // for ALL routes and is filename-agnostic — the shared reader expects
  // copy.ptBR.ts / copy.zhCN.ts, but this site ships copy.pt-BR.ts / copy.zh-CN.ts,
  // so pt-BR + zh-CN would otherwise EN-fallback on section pages.
  for (const [path, sectionKey] of Object.entries(SECTION_ROUTES)) {
    const sm = getSectionMeta(src, sectionKey);
    if (sm) set(path, loc.lang, sm.title, sm.description);
  }

  const suffix = getMetaTitleSuffix(src);
  const destData = getDestinationsData(src);

  // /destinations/<slug> — src/data/destMeta.mjs, the same composer DestinationPage.tsx
  // calls: "<Name>: <suffix>", and the pitch plus whole longStayAngle sentences that fit
  // the window (ja/zh joined without a space after 。！？, [LV-CJK-JOIN 2026-09-25]), or
  // the entry's hand-written metaDescription.
  for (const { slug, name } of destList) {
    const dd = destData.get(slug);
    const title = suffix ? destTitle((dd && dd.name) || name, suffix) : null;
    const description = dd && dd.pitch
      ? destDescription({
          pitch: dd.pitch,
          longStayAngle: dd.longStayAngle || '',
          metaDescription: dd.metaDescription || undefined,
          lang: loc.lang,
        })
      : null;
    set(`/destinations/${slug}`, loc.lang, title, description);
  }
}

// Legal pages — inline META per page.
const LEGAL = [
  { path: '/privacy', file: 'src/pages/PrivacyPolicy.tsx' },
  { path: '/terms', file: 'src/pages/Terms.tsx' },
  { path: '/cookie-policy', file: 'src/pages/CookiePolicy.tsx' },
];
for (const { path, file } of LEGAL) {
  const map = getLegalMeta(file);
  for (const [lang, { title, description }] of map) {
    set(path, lang, title, description);
  }
}

// ---------- asumissivut (rooli §23, 18.9.2026) ----------
// Meta luetaan suoraan src/housing/*.ts:n `en: {` / `fi: {` -lohkoista (etusivulla myös fr/nl).
// 15.11.2026 alkaen alasivujen muut kymmenen kieltä ovat src/housing/l10n/<kieli>/<sivu>.ts
// -tiedostoissa (HOUSING_L10N_FILES alla), joista luetaan tiedoston metaTitle/metaDescription.
const HOUSING_META_FILES = {
  '/': 'src/housing/home.ts',
  '/rentals': 'src/housing/rentals.ts',
  '/rentals/rovaniemi': 'src/housing/towns/rovaniemi.ts',
  '/rentals/kemi-tornio': 'src/housing/towns/kemi-tornio.ts',
  '/rentals/kemijarvi': 'src/housing/towns/kemijarvi.ts',
  '/rentals/sodankyla': 'src/housing/towns/sodankyla.ts',
  '/rentals/kittila-levi': 'src/housing/towns/kittila-levi.ts',
  '/rentals/ivalo-inari': 'src/housing/towns/ivalo-inari.ts',
  '/seasonal-worker-housing': 'src/housing/seasonal.ts',
  '/moving-to-lapland': 'src/housing/moving.ts',
  '/cost-of-living': 'src/housing/cost.ts',
  // 22.12.2026: vain fi ja en (routes.json locales), ei HOUSING_L10N_FILES-riviä.
  '/insurance': 'src/housing/insurance.ts',
  // 23.9.2026: pitkät jaksot lomasivusta asumissivuksi (fi/en natiivi, muut kanonisoituvat englantiin).
  '/long-stays': 'src/housing/longstays.ts',
  '/when-to-go': 'src/housing/whentogo.ts',
};
for (const [path, rel] of Object.entries(HOUSING_META_FILES)) {
  const fp = resolve(ROOT, rel);
  if (!existsSync(fp)) { console.warn(`[gen-meta] WARN: ${rel} missing — ${path} skipped`); continue; }
  const src = readFileSync(fp, 'utf-8');
  // 24.9.2026: etusivulla on myös fr ja nl (mitattu kysyntä, §25). Muissa
  // tiedostoissa niitä lohkoja ei ole, jolloin findSectionBlock palauttaa nullin
  // ja reitti jää EN-fallbackiin — juuri niin kuin pitääkin.
  for (const lang of ['en', 'fi', 'fr', 'nl']) {
    const block = findSectionBlock(src, lang);
    if (!block) continue;
    const title = readString(block, 'metaTitle');
    const description = readString(block, 'metaDescription');
    if (title) set(path, lang, title, description);
  }
}

const HOUSING_L10N_FILES = {
  '/rentals': 'rentals',
  '/rentals/rovaniemi': 'town-rovaniemi',
  '/rentals/kemi-tornio': 'town-kemi-tornio',
  '/rentals/kemijarvi': 'town-kemijarvi',
  '/rentals/sodankyla': 'town-sodankyla',
  '/rentals/kittila-levi': 'town-kittila-levi',
  '/rentals/ivalo-inari': 'town-ivalo-inari',
  '/seasonal-worker-housing': 'seasonal',
  '/moving-to-lapland': 'moving',
  '/cost-of-living': 'cost',
  '/long-stays': 'longstays',
  '/when-to-go': 'whentogo',
};
const L10N_LANGS = ['sv', 'de', 'fr', 'es', 'it', 'nl', 'pt-BR', 'ja', 'ko', 'zh-CN'];
const l10nMissing = [];
for (const [path, key] of Object.entries(HOUSING_L10N_FILES)) {
  for (const lang of L10N_LANGS) {
    const fp = resolve(ROOT, `src/housing/l10n/${lang}/${key}.ts`);
    if (!existsSync(fp)) { l10nMissing.push(`${lang}/${key}.ts`); continue; }
    const src = readFileSync(fp, 'utf-8');
    const title = readString(src, 'metaTitle');
    const description = readString(src, 'metaDescription');
    if (!title || !description) { l10nMissing.push(`${lang}/${key}.ts (metaTitle/metaDescription ei luettavissa)`); continue; }
    set(path, lang, title, description);
  }
}
if (l10nMissing.length) {
  // Puuttuva käännös = selain näyttäisi englantia oman kielen osoitteessa. Pysäytä build.
  console.error(`[gen-meta] asumissivujen käännös puuttuu: ${l10nMissing.join(', ')}`);
  process.exit(1);
}

writeFileSync(OUT, JSON.stringify(META, null, 2) + '\n', 'utf-8');

// ---------- report ----------
const routeCount = Object.keys(META).length;
const localeCounts = {};
for (const path of Object.keys(META)) {
  for (const lang of Object.keys(META[path])) localeCounts[lang] = (localeCounts[lang] || 0) + 1;
}
console.log(`[gen-meta] wrote ${OUT.replace(ROOT + '\\', '').replace(ROOT + '/', '')} — ${routeCount} routes`);
console.log(`[gen-meta] per-locale route coverage:`, localeCounts);
// Surface any locale missing the destination suffix (would mean EN-fallback titles).
const enRoutes = Object.keys(META).filter((p) => META[p].en).length;
for (const loc of LOCALES) {
  const got = localeCounts[loc.lang] || 0;
  if (got < enRoutes) console.warn(`[gen-meta] WARN: locale ${loc.lang} covers ${got}/${enRoutes} routes — some will EN-fallback`);
}

// ---------- window check (2026-10-06): stop the build instead of publishing two texts ----------
// A title over MAX_TITLE or a description outside the prerender window would reach the
// HTML in a different form than the browser renders it (gate:meta-hydraatio).
const outside = [];
for (const [path, byLang] of Object.entries(META)) {
  for (const [lang, m] of Object.entries(byLang)) {
    if (m.title && m.title.length > MAX_TITLE) {
      outside.push(`  ${lang.padEnd(5)} ${path}: title over ${MAX_TITLE} characters (${m.title.length})\n        ${m.title}`);
    }
    const problem = m.description ? descriptionWindowProblem(m.description) : null;
    if (problem) outside.push(`  ${lang.padEnd(5)} ${path}: description ${problem}\n        ${m.description}`);
  }
}
if (outside.length) {
  console.error(
    `\n[gen-meta] ${outside.length} title(s) or description(s) outside the window: the prerendered HTML ` +
      'would show a different text than the browser.',
  );
  console.error(outside.join('\n'));
  console.error(
    `[gen-meta] Write the text in the source: titles up to ${MAX_TITLE} characters, descriptions 70–160 ` +
      'characters (or 100–200 width units, a CJK character = 2). Sources: src/locales/copy.<lang>.ts ' +
      '(sections, destinationsData pitch/longStayAngle/metaDescription), src/housing/*.ts, the META ' +
      'block of src/pages/{PrivacyPolicy,Terms,CookiePolicy}.tsx.\n',
  );
  process.exit(1);
}
