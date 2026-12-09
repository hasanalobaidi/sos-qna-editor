// v3.09.44 — «افتتاحية البورصة»: pair each sector with its daily value and sort
// the seven rows from the biggest change to the smallest, exactly as the
// original artwork does. One function per file (QNA rule).

const STOCK_SECTOR_NAMES = [
  'قطاع النقل',
  'قطاع الصناعة',
  'القطاع العقاري',
  'الخدمـــــــــــــــــــــــــــــــــــات \nوالسلع الاستهلاكية',
  'قطاع البنـــــــــــــوك \nوالخدمات المالية',
  'قطاع التأمين',
  'قطاع الاتصالات'
];

export default function getStockSectorRows(rawValues) {
  const rows = STOCK_SECTOR_NAMES.map((name, i) => {
    const text = String((rawValues && rawValues[i] != null ? rawValues[i] : '')).trim();
    // Arabic-Indic digits -> Latin, then read the number wherever the sign sits
    // ("0.43- %" and "-0.43 %" are both written in QNA copy).
    const latin = text.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
                      .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
                      .replace(/٫/g, '.');
    const digits = latin.match(/\d+(?:[.,]\d+)?/);
    const magnitude = digits ? parseFloat(digits[0].replace(',', '.')) : NaN;
    const negative = /[-−]/.test(latin);
    const value = Number.isNaN(magnitude) ? null : (negative ? -magnitude : magnitude);
    return { name, text, value, negative: value != null && value < 0, order: i };
  });
  // Biggest first; rows with no readable number keep their place at the end.
  return rows.sort((a, b) => {
    if (a.value == null && b.value == null) return a.order - b.order;
    if (a.value == null) return 1;
    if (b.value == null) return -1;
    if (b.value !== a.value) return b.value - a.value;
    return a.order - b.order;
  });
}
