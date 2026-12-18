// Parse five pasted company/percentage rows from one Al Majmoua ranking list.
function parseStockClosingRankingLines(raw, kind) {
  const lines = String(raw || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (lines.length !== 5 || (kind !== 'gainer' && kind !== 'loser')) {
    return { ok: false, error: 'ألصق خمسة أسطر بالضبط لكل قائمة.' };
  }
  const rows = [];
  const names = new Set();
  for (const line of lines) {
    const match = line.match(/^\s*(?:[1-5][.)-]?\s+)?(.+?)\s*[|\t؛:]\s*([+\-−]?\d+(?:[.,]\d+)?)\s*%?\s*$/);
    if (!match) return { ok: false, error: 'استخدم الصيغة: اسم الشركة | النسبة% في كل سطر.' };
    const name = match[1].trim();
    const value = Number(match[2].replace('−', '-').replace(',', '.'));
    if (!name || !Number.isFinite(value) || value === 0 || names.has(name)) {
      return { ok: false, error: 'اسم أو نسبة مكررة أو غير صالحة في قائمة الشركات.' };
    }
    if (kind === 'gainer' && value < 0) return { ok: false, error: 'نسبة رابح سالبة؛ تحقق من القائمة.' };
    names.add(name);
    rows.push({ name, pct: (kind === 'gainer' ? '+' : '-') + Math.abs(value).toFixed(2), value: Math.abs(value) });
  }
  rows.sort((a, b) => b.value - a.value);
  return { ok: true, rows: rows.map(({ name, pct }) => ({ name, pct })) };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseStockClosingRankingLines = parseStockClosingRankingLines;
}
if (typeof module !== 'undefined' && module.exports) module.exports = parseStockClosingRankingLines;
