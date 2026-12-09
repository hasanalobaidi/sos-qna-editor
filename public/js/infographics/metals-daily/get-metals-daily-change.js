// v3.12.11 — «أسعار المعادن اليوم»: «نسبة التغير» of one metal, the way QNA itself computes it.
// Checked against QNA's own weekly gold reports («ارتفاع/انخفاض سعر الذهب بالسوق القطرية … خلال الأسبوع»):
//   • the price used is the SELL price of the QNB bulletin (15 Oct 2026: 4145.64110 vs 4195.08550 on 11 Oct);
//   • the percentage is TRUNCATED to two decimals, not rounded (silver 13 Aug: 2.9476 % → «2.94»).
// Here: today's sell vs the previous working day's bulletin sell. Returns the artwork form «0.56-» /
// «0.56» / «0.00», or '' when either price is not a usable number (never invented).
// Integer arithmetic on micro-percent avoids 0.29 → 28.999… → «0.28».
// One function per file (Rule A1).

function getMetalsDailyChange(todaySell, previousSell) {
  const today = Number(String(todaySell ?? '').replace(/,/g, '').trim());
  const previous = Number(String(previousSell ?? '').replace(/,/g, '').trim());
  if (!String(todaySell ?? '').trim() || !String(previousSell ?? '').trim()) return '';
  if (!Number.isFinite(today) || !Number.isFinite(previous) || today <= 0 || previous <= 0) return '';
  const percent = (today - previous) / previous * 100;
  const micro = Math.round(Math.abs(percent) * 1e6);
  const hundredths = Math.floor(micro / 1e4);
  const text = (hundredths / 100).toFixed(2);
  return percent < 0 && hundredths > 0 ? text + '-' : text;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getMetalsDailyChange = getMetalsDailyChange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getMetalsDailyChange;
