// v3.10.27 — Is this exported / archived file the ENGLISH edition? (Hasan 2026-09-30)
// English when ANY of these is true:
//   1. its template id ends with "-en"                          (infographic-fuel-prices-en)
//   2. it is marked left-to-right                                (orientation: 'ltr')
//   3. it or its background lives in an English folder           (…/english/…, …/en/…)
//   4. its file name has "en" or "english" as a SEPARATE word    (fuel_prices_en.png, background-english.jpg)
// A word inside another word does NOT count: "…_energy…", "…_entry…", "…_event…" are not English.
// Hasan's convention: name LTR backgrounds with "en" / "english" (e.g. background-en.png).
// Neutral helper (used by the Post + Infographics export card and by the infographics archive).
// One function per file (QNA rule).

function isEnglishEditionFile(file) {
  if (!file || typeof file !== 'object') return false;
  const meta = (file.metadata && typeof file.metadata === 'object') ? file.metadata : {};
  const lower = v => String(v || '').trim().toLowerCase();

  const template = lower(file.template || meta.template);
  if (/-en$/.test(template)) return true;

  if (lower(file.orientation) === 'ltr' || lower(meta.orientation) === 'ltr') return true;

  const paths = [file.path, file.url, file.savedUrl, file.imageUrl, file.background, meta.path, meta.url, meta.background]
    .map(p => { try { return decodeURIComponent(lower(p)); } catch (_) { return lower(p); } })
    .filter(Boolean);
  if (paths.some(p => /(^|\/)(en|english)\//.test(p))) return true;

  const names = [file.name, file.filename, meta.filename]
    .concat(paths.map(p => p.split('/').pop()))
    .map(n => lower(n).replace(/\.[a-z0-9]{2,5}$/, ''))
    .filter(Boolean);
  return names.some(n => /(^|[^a-z])(en|english)([^a-z]|$)/.test(n));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isEnglishEditionFile = isEnglishEditionFile;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = isEnglishEditionFile;
}
