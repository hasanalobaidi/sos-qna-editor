// v3.09.77 — Client-side NLP parser for pasted currency rate news articles & bulletin tables.
// Extracts 9 currencies: USD, EUR, GBP, SAR, TRY, EGP, INR, CNY, JPY (Buy and Sell prices).
// One function per file (QNA rule).

function parseCurrencyRatesArticle(rawText) {
  var text = String(rawText || '');
  // v3.11.08 — ignore the tatweel «ـ» inside words before reading (strip-arabic-tatweel.js)
  var stripTatweel = (typeof window !== 'undefined' && window.QNA && window.QNA.stripArabicTatweel) || (typeof require === 'function' ? require('./strip-arabic-tatweel.js') : null);
  if (stripTatweel) text = stripTatweel(text);
  var currencies = {};

  if (!text.trim()) return { currencies: currencies, count: 0 };

  var currencyDefs = [
    { key: 'usd', regex: /(?:دولار\s*أمريكي|الدولار\s*الأمريكي|ريال\s*قطري)/i },
    { key: 'eur', regex: /يورو/i },
    { key: 'gbp', regex: /جنيه\s*[إأا]?سترليني/i },
    { key: 'sar', regex: /ريال\s*سعودي/i },
    { key: 'try', regex: /(?:ليرة\s*تركية|الليرة\s*التركية)/i },
    { key: 'egp', regex: /جنيه\s*مصري/i },
    { key: 'inr', regex: /روبية\s*هندية/i },
    { key: 'cny', regex: /يوان\s*صيني/i },
    { key: 'jpy', regex: /ين\s*ياباني/i }
  ];

  var lines = text.split(/[\r\n]+/);

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line || line.indexOf('---') === 0 || (line.indexOf('العملة') !== -1 && line.indexOf('الشراء') !== -1)) continue;

    for (var d = 0; d < currencyDefs.length; d++) {
      var def = currencyDefs[d];
      if (currencies['buy_' + def.key] && currencies['sell_' + def.key]) continue;

      if (def.regex.test(line)) {
        var cleanLine = line.replace(/[^\d.\s]/g, ' ').trim();
        var nums = cleanLine.split(/\s+/).filter(Boolean);
        if (nums.length >= 2) {
          var buyVal = parseFloat(nums[0]);
          var sellVal = parseFloat(nums[1]);
          if (!isNaN(buyVal) && !isNaN(sellVal) && buyVal > 0 && sellVal > 0) {
            currencies['buy_' + def.key] = nums[0];
            currencies['sell_' + def.key] = nums[1];
          }
        }
      }
    }
  }

  // Count extracted currencies (pairs)
  var count = 0;
  var keys = ['usd', 'eur', 'gbp', 'sar', 'try', 'egp', 'inr', 'cny', 'jpy'];
  for (var k = 0; k < keys.length; k++) {
    if (currencies['buy_' + keys[k]] && currencies['sell_' + keys[k]]) {
      count++;
    }
  }

  // Extract optional date in article
  var dateStr = '';
  var dateMatch = text.match(/الدوحة\s+في\s+(\d{1,2})\s+([^\s/]+)/i);
  if (dateMatch) {
    dateStr = dateMatch[1] + ' ' + dateMatch[2];
  }

  return {
    currencies: currencies,
    count: count,
    date: dateStr
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseCurrencyRatesArticle = parseCurrencyRatesArticle;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = parseCurrencyRatesArticle;
}
