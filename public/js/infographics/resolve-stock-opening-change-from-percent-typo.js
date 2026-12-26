// v3.14.136 (tightened v3.14.137) — «افتتاح البورصة»: QNA sometimes writes the points change with «بالمئة» instead of «نقطة»
// (9 Dec 2026: «بنسبة 0.06 بالمئة، ليفقد رصيده 6.14 بالمئة … لينزل إلى مستوى 10478 نقطة»).
// The number is taken as points ONLY when it agrees with index × percent (percent rounded to 2 decimals);
// otherwise '' is returned and the change stays empty (never invent data).
// One function per file (QNA rule).

function resolveStockOpeningChangeFromPercentTypo(raw, direction, indexText) {
  if (!raw || typeof raw !== 'string') return '';
  var index = parseFloat(String(indexText || '').replace(/,/g, ''));
  if (!(index >= 5000)) return ''; // v3.14.137: QSE index, never a year like 2026

  // v3.14.137 (Carbon review): lead sentence only — never the sector paragraph
  var leadEnd = raw.search(/وأظهرت|أظهرت|وعزت|عزت|\.\s|\.$/);
  var intro = leadEnd > 0 ? raw.slice(0, leadEnd) : raw.slice(0, 300);
  var unit = '\\s*(?:بالمئة|بالمائة|في\\s+المئة|في\\s+المائة|%)';
  // the verb must agree with the direction (loss → يفقد/يخسر, gain → يضيف/يربح/يزيد/يكسب)
  var verb = direction === 'خسر' ? '(?:ليخسر|يخسر|ليفقد|يفقد)' : '(?:ليضيف|يضيف|ليربح|يربح|ليزيد|يزيد|ليكسب|يكسب)';
  var chg = intro.match(new RegExp(verb + '\\s+(?:(?:من|إلى)\\s+)?(?:ر\\S{0,4}ده\\s+)?(?:نحو\\s+)?([0-9]+(?:\\.[0-9]+)?)' + unit));
  var pct = intro.match(new RegExp('بنسبة\\s*([0-9]+(?:\\.[0-9]+)?)' + unit));
  if (!chg || !pct || pct.index >= chg.index) return ''; // the overall percent comes first, then the points

  var points = parseFloat(chg[1]);
  var percent = parseFloat(pct[1]);
  if (!(points > 0) || !(percent > 0) || points === percent) return '';

  var prevClose = direction === 'خسر' ? index + points : index - points;
  var low = prevClose * Math.max(percent - 0.005, 0) / 100;
  var high = prevClose * (percent + 0.005) / 100;
  if (points < low - 0.01 || points > high + 0.01) return '';

  return points.toFixed(2);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveStockOpeningChangeFromPercentTypo = resolveStockOpeningChangeFromPercentTypo;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveStockOpeningChangeFromPercentTypo;
}
