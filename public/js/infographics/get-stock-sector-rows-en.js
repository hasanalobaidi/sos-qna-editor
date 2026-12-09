// v3.10.39 — «افتتاحية البورصة (إنجليزي) - ستوري»: Pair English sectors with values
// and sort rows from biggest change to smallest.
// One function per file (Rule A1).

const STOCK_SECTOR_NAMES_EN = [
  'Transportation',
  'Industry',
  'Real estate',
  'Service and customer goods',
  'Banking and financial services',
  'Insurance',
  'Communications'
];

export default function getStockSectorRowsEn(rawValues) {
  const rows = STOCK_SECTOR_NAMES_EN.map((name, i) => {
    const text = String((rawValues && rawValues[i] != null ? rawValues[i] : '')).trim();
    const latin = text.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
                      .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
                      .replace(/٫/g, '.');
    const digits = latin.match(/\d+(?:[.,]\d+)?/);
    const magnitude = digits ? parseFloat(digits[0].replace(',', '.')) : NaN;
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
