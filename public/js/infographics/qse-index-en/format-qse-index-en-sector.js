// v3.12.97 — «افتتاح البورصة» English Instagram (infographic-qse-index-en): a sector change written the English
// way — sign FIRST, then the number, a space and «%» («-0.43 %», «0.97 %»), Hasan's choice on 31 Oct 2026 (the
// artwork's «% 0.43-» is the Arabic order). Accepts the Arabic copy's value in any order («0.43- %», «-0.43%»,
// «%0.43-», Arabic-Indic digits). A zero has no sign. Anything that is not one plain number is returned as typed
// (never invented — the export already skips the English copy for such values). One function per file (Rule A1).

export default function formatQseIndexEnSector(raw) {
  const text = String(raw ?? '').replace(/[‎‏‪-‮⁦-⁩]/g, '').replace(/−/g, '-')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.').trim();
  if (!/^[-+%\s]*\d+(?:\.\d+)?[-+%\s]*$/.test(text) || (text.match(/[-+]/g) || []).length > 1) return text;
  const digits = text.match(/\d+(?:\.\d+)?/)[0];
  return (text.includes('-') && Number(digits) !== 0 ? '-' : '') + digits + ' %';
}
