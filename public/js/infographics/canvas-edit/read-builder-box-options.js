// v3.11.20 — The current box options of one text / unit / object key, as numbers with their defaults:
// { BoxX: px, BoxY: px, BoxSize: %, Hidden: boolean }. Same values as «⚙️ خيارات».
function readBuilderBoxOptions(key) {
  const v = window.infographicValues || {};
  const num = (s, d) => { const x = v[key + s]; const n = Number(x); return x === '' || x === null || x === undefined || !Number.isFinite(n) ? d : n; };
  return { BoxX: num('BoxX', 0), BoxY: num('BoxY', 0), BoxSize: num('BoxSize', 100), Hidden: v[key + 'Hidden'] === '1' || v[key + 'Hidden'] === true };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readBuilderBoxOptions = readBuilderBoxOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readBuilderBoxOptions;
