// v3.11.18 — The builder areas left blank («⬜ فارغ» or never chosen), by name, for the export check.
// parts = the three part definitions in area order [head, body, base] (null = blank). Pure.
function findInfographicBuilderBlankAreas(parts) {
  const names = ['الجزء العلوي', 'الجزء الأوسط', 'الجزء السفلي'];
  const list = Array.isArray(parts) ? parts : [];
  if (list.length !== 3) return [];
  return names.filter((name, i) => !list[i]);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findInfographicBuilderBlankAreas = findInfographicBuilderBlankAreas;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findInfographicBuilderBlankAreas;
