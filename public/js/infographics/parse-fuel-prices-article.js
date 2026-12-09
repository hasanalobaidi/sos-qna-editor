// v3.09.75 — NLP parser for QatarEnergy fuel prices bulletins («أسعار الوقود»).
// Extracts month, price95, price91, priceDiesel, and summary.
// One function per file (QNA rule).

function parseFuelPricesArticle(text) {
  if (!text || typeof text !== 'string') {
    return { ok: false, error: 'Empty text' };
  }
  // v3.11.08 — ignore the tatweel «ـ» inside words before reading (strip-arabic-tatweel.js)
  var stripTatweel = (typeof window !== 'undefined' && window.QNA && window.QNA.stripArabicTatweel) || (typeof require === 'function' ? require('./strip-arabic-tatweel.js') : null);
  if (stripTatweel) text = stripTatweel(text);

  // Convert Arabic-Indic and Persian digits to Latin digits
  var raw = text
    .replace(/[٠-٩]/g, function(d) { return String(d.charCodeAt(0) - 0x0660); })
    .replace(/[۰-۹]/g, function(d) { return String(d.charCodeAt(0) - 0x06f0); })
    .replace(/٫/g, '.');

  var result = {
    ok: false,
    month: '',
    price95: '',
    price91: '',
    priceDiesel: '',
    summary: ''
  };

  // 1. Month
  var monthMatch = raw.match(/(?:شهر|خلال شهر)\s+(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)(?:\s+المقبل)?/);
  if (monthMatch) {
    result.month = monthMatch[1];
  } else {
    var anyMonth = raw.match(/(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)/);
    if (anyMonth) {
      result.month = anyMonth[1];
    }
  }

  // 2. Diesel Price
  var dieselMatch = raw.match(/(?:سعر\s+(?:لتر\s+)?الديزل|الديزل)\s*(?:بـ|بـ\s*|\s*:\s*|سعر لتره\s*بـ\s*)?([0-9]+(?:\.[0-9]+)?)\s*ريال/);
  if (dieselMatch) {
    var dVal = parseFloat(dieselMatch[1]);
    if (!isNaN(dVal)) result.priceDiesel = dVal.toFixed(2);
  }

  // 3. Super 95 Price
  var superMatch = raw.match(/(?:الجازولين\s*95|سوبر\s*95|95\s*[^a-zA-Z0-9\s]*\s*سوبر|الجازولين\s*[^a-zA-Z0-9\s]*\s*سوبر[^\d]*95|الجازولين\s*95[^\d]*سوبر[^\d]*)\s*(?:بـ|بـ\s*|\s*:\s*)?([0-9]+(?:\.[0-9]+)?)\s*ريال/);
  if (superMatch) {
    var sVal = parseFloat(superMatch[1]);
    if (!isNaN(sVal)) result.price95 = sVal.toFixed(2);
  }

  // 4. Premium 91 Price
  var premiumMatch = raw.match(/(?:الجازولين\s*91|ممتاز\s*91|91\s*[^a-zA-Z0-9\s]*\s*ممتاز|الجازولين\s*[^a-zA-Z0-9\s]*\s*ممتاز[^\d]*91|الجازولين\s*91[^\d]*ممتاز[^\d]*)\s*(?:بـ|بـ\s*|\s*:\s*)?([0-9]+(?:\.[0-9]+)?)\s*ريال/);
  if (premiumMatch) {
    var pVal = parseFloat(premiumMatch[1]);
    if (!isNaN(pVal)) result.price91 = pVal.toFixed(2);
  }

  // 5. Summary: captures from "شهدت الأسعار" until period or paragraph break
  var sumMatch = raw.match(/(?:حيث\s+)?شهدت\s+الأسعار\s+([^.\n\r]+)(?:\.|$)/);
  if (sumMatch) {
    var cleanSum = sumMatch[1].trim()
      .replace(/["“”]/g, '')
      .replace(/\s+/g, ' ');
    result.summary = cleanSum;
  }

  // Check if at least 2 prices or (1 price + month) were found
  var foundPrices = 0;
  if (result.price95) foundPrices++;
  if (result.price91) foundPrices++;
  if (result.priceDiesel) foundPrices++;

  if (foundPrices >= 2 || (foundPrices >= 1 && result.month)) {
    result.ok = true;
  }

  return result;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseFuelPricesArticle = parseFuelPricesArticle;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = parseFuelPricesArticle;
}
