// v3.09.74 — Helper for «ختام البورصة»: parses spelled-out Arabic financial numbers into formatted digits with commas.
// One function per file (QNA rule).

function parseArabicStockNumber(str) {
  if (!str) return '';
  var s = String(str).trim();

  // If already standard formatted digits (e.g. 153,210,433 or 20635 or 316,162,963.044)
  if (/^[\d,]+(\.\d+)?$/.test(s)) {
    var rawDigits = s.replace(/,/g, '');
    var parts = rawDigits.split('.');
    var intPart = parseInt(parts[0], 10);
    if (isNaN(intPart)) return s;
    var formatted = intPart.toLocaleString('en-US');
    if (parts.length > 1) {
      formatted += '.' + parts[1];
    }
    return formatted;
  }

  // Handle millions, thousands, and units spelled out
  // Example: "153 مليونا و210 آلاف و433" or "505 ملايين و835 ألفا و17.854"
  var mMatch = s.match(/(\d+)\s*(?:مليون|ملايين)[اً]?/);
  var kMatch = s.match(/(\d+)\s*(?:ألف|آلاف)[اً]?/);
  var uMatch = s.match(/(?:ألف|آلاف)[اً]?\s*و\s*([\d.]+)/);

  if (mMatch) {
    var millions = parseInt(mMatch[1], 10);
    var thousands = kMatch ? parseInt(kMatch[1], 10) : 0;
    var unitsStr = uMatch ? uMatch[1] : '0';
    var unitsInt = parseInt(unitsStr, 10);
    var decimalPart = unitsStr.indexOf('.') !== -1 ? '.' + unitsStr.split('.')[1] : '';

    var thPad = ('000' + thousands).slice(-3);
    var uPad = ('000' + unitsInt).slice(-3);
    return millions.toLocaleString('en-US') + ',' + thPad + ',' + uPad + decimalPart;
  }

  // Handle simple millions: "أكثر من 310 ملايين"
  var simpleM = s.match(/(\d+)\s*ملايين/);
  if (simpleM) {
    return parseInt(simpleM[1], 10).toLocaleString('en-US') + ',000,000';
  }

  // Fallback: extract first numeric chunk
  var numOnly = s.match(/[\d,]+(\.\d+)?/);
  return numOnly ? numOnly[0] : s;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseArabicStockNumber = parseArabicStockNumber;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = parseArabicStockNumber;
}
