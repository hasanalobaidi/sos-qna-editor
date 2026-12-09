// v3.11.08 — «افتتاحية البورصة» (Arabic post + Arabic story): write a sector value the way the Arabic artwork
// sets it, whatever order it was typed in. On 15 Oct 2026 an editor typed telecom by hand as «-1.08%» (English
// order) and the Arabic post went out with «%-1.08» next to six rows reading «-0.75 %».
//   «-1.08%» → «1.08- %»   «1.08-%» → «1.08- %»   «+1.02%» / «1.02» → «1.02 %»   «0» → «0 %»
// Only a plain number (digits, one sign, %, spaces, direction marks) is rewritten; Arabic-Indic digits and any
// other text are returned unchanged. The English story keeps its own «-1.08%» — it never calls this.
// One function per file (Rule A1).

export default function normalizeArabicStockSectorValue(value) {
  if (value === undefined || value === null) return value;
  const original = String(value);
  const s = original.replace(/[‎‏‪-‮⁦-⁩]/g, '').replace(/−/g, '-').trim();
  if (!/^[-+%\s]*\d+(?:\.\d+)?[-+%\s]*$/.test(s)) return original;
  if ((s.match(/[-+]/g) || []).length > 1) return original;
  const digits = s.match(/\d+(?:\.\d+)?/)[0];
  return digits + (s.indexOf('-') !== -1 ? '-' : '') + ' %';
}
