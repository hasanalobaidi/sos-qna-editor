// v3.09.77 — Client-side NLP parser for pasted metal prices news articles & bulletin tables.
// Extracts Gold (buy1, sell1), Platinum (buy0, sell0), and Silver (buy2, sell2).
// One function per file (QNA rule).

function parseMetalPricesArticle(rawText) {
  var text = String(rawText || '');
  // v3.11.08 — ignore the tatweel «ـ» inside words before reading (strip-arabic-tatweel.js)
  var stripTatweel = (typeof window !== 'undefined' && window.QNA && window.QNA.stripArabicTatweel) || (typeof require === 'function' ? require('./strip-arabic-tatweel.js') : null);
  if (stripTatweel) text = stripTatweel(text);
  var metals = {};

  if (!text.trim()) return { metals: metals, count: 0 };

  var lines = text.split(/[\r\n]+/);

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line || line.indexOf('---') === 0 || (line.indexOf('العملة') !== -1 && line.indexOf('الشراء') !== -1)) continue;

    // Gold (الذهب) -> buy1, sell1
    if (/(?:أوقية\s*الذهب|الذهب)/i.test(line) && (!metals.buy1 || !metals.sell1)) {
      var nums = line.replace(/[^\d.\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
      if (nums.length >= 2) {
        metals.buy1 = nums[0];
        metals.sell1 = nums[1];
      }
    }

    // Platinum (البلاتين) -> buy0, sell0
    if (/(?:أوقية\s*البلاتين|البلاتين)/i.test(line) && (!metals.buy0 || !metals.sell0)) {
      var nums = line.replace(/[^\d.\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
      if (nums.length >= 2) {
        metals.buy0 = nums[0];
        metals.sell0 = nums[1];
      }
    }

    // Silver (الفضة) -> buy2, sell2
    if (/(?:أوقية\s*الفضة|الفضة)/i.test(line) && (!metals.buy2 || !metals.sell2)) {
      var nums = line.replace(/[^\d.\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
      if (nums.length >= 2) {
        metals.buy2 = nums[0];
        metals.sell2 = nums[1];
      }
    }
  }

  // Count extracted metals
  var count = 0;
  if (metals.buy1 && metals.sell1) count++;
  if (metals.buy0 && metals.sell0) count++;
  if (metals.buy2 && metals.sell2) count++;

  var dateStr = '';
  var dateMatch = text.match(/الدوحة\s+في\s+(\d{1,2})\s+([^\s/]+)/i);
  if (dateMatch) {
    dateStr = dateMatch[1] + ' ' + dateMatch[2];
  }

  return {
    metals: metals,
    count: count,
    date: dateStr
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseMetalPricesArticle = parseMetalPricesArticle;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = parseMetalPricesArticle;
}
