// The meta description window shared by scripts/generate-prerender-meta.mjs and scripts/check-housing-l10n.mjs.
// Plain .mjs because a node script cannot import a .ts module.

// The prerender window, measured the same way as ensureDescriptionLength() and
// clampDescription() in scripts/_prerender_routes.mjs: a CJK character counts as two
// width units. Inside the window the prerender leaves a description untouched; under
// it the prerender extends the text with the page's own sentences, over it the text is
// cut, and the browser would show the source text instead.
const WIDE = /[\u1100-\u11FF\u2E80-\uA4CF\uA960-\uA97F\uAC00-\uD7FF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/;
const tidy = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const width = (s) => [...String(s)].reduce((n, c) => n + (WIDE.test(c) ? 2 : 1), 0);
const fits = (s) => s.length <= 160 && [...s].length <= 160 && width(s) <= 200;
const longEnough = (s) => s.length >= 70 || width(s) >= 100;

/**
 * Why a description falls outside the prerender window, or null when it is inside.
 * @param {string} d
 */
export function descriptionWindowProblem(d) {
  const s = tidy(d);
  if (!fits(s)) return `over 160 characters / 200 width units (${s.length} / ${width(s)})`;
  if (!longEnough(s)) return `under 70 characters / 100 width units (${s.length} / ${width(s)})`;
  return null;
}
