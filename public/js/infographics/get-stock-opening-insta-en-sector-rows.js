// v3.10.55 — «افتتاحية البورصة (إنجليزي) — إنستغرام»: pair the seven sector values with their English
// names (wording of Hasan's insta artwork, e.g. «Services and consumer goods») and sort biggest change
// first. Field order = the Arabic post: sector0 النقل … sector6 الاتصالات. One function per file (Rule A1).

export default function getStockOpeningInstaEnSectorRows(rawValues) {
  const names = ['Transportation', 'Industry', 'Real estate', 'Services and consumer goods',
    'Banking and financial services', 'Insurance', 'Communications'];
  const rows = names.map((name, i) => {
    const text = String(rawValues && rawValues[i] != null ? rawValues[i] : '').trim();
    const latin = text.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/٫/g, '.');
    const digits = latin.match(/\d+(?:\.\d+)?/);
    const magnitude = digits ? parseFloat(digits[0]) : NaN;
    const negative = /[-−]/.test(latin);
    const value = Number.isNaN(magnitude) ? null : (negative ? -magnitude : magnitude);
    return { name, text, value, negative: value != null && value < 0, order: i };
  });
  return rows.sort((a, b) => {
    if (a.value == null && b.value == null) return a.order - b.order;
    if (a.value == null) return 1;
    if (b.value == null) return -1;
    if (b.value !== a.value) return b.value - a.value;
    return a.order - b.order;
  });
}
