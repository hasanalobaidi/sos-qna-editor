// v3.09.79 — «ختام البورصة»: parse and sort the top 5 losers from biggest drop (highest magnitude) to smallest.
// One function per file (QNA rule).

export default function getStockClosingLoserRows(items) {
  const list = Array.isArray(items) ? items : [];
  const parsed = [];
  for (let i = 0; i < 5; i++) {
    const item = list[i] || {};
    const name = String(item.name || '').trim();
    const rawPct = String(item.pct || '').trim();
    if (!name && !rawPct) {
      parsed.push({ name: '', text: '', value: null, order: i });
      continue;
    }
    const latin = rawPct.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
                        .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
                        .replace(/٫/g, '.');
    const digitsMatch = latin.match(/\d+(?:[.,]\d+)?/);
    const num = digitsMatch ? parseFloat(digitsMatch[0].replace(',', '.')) : NaN;
    const value = Number.isNaN(num) ? null : Math.abs(num);
    const decPlaces = digitsMatch && digitsMatch[0].includes('.') ? digitsMatch[0].split('.')[1].length : 2;
    const formatted = value != null ? '-' + value.toFixed(decPlaces) : rawPct;
    parsed.push({ name, text: formatted, value, order: i });
  }

  return parsed.sort((a, b) => {
    if (a.value == null && b.value == null) return a.order - b.order;
    if (a.value == null) return 1;
    if (b.value == null) return -1;
    if (b.value !== a.value) return b.value - a.value;
    return a.order - b.order;
  });
}
