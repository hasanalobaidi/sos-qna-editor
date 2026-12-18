// v3.10.51 — Writes one linked number of an English الثوابت template in English (LTR) order, as on the
// official QNA English samples: sign BEFORE the number, % AFTER it, no space:
//   «ختام البورصة»  change_points «103.500-» → «-103.500», change_percent «%1.100-» → «-1.100%»,
//                   gainers «3.226+» → «+3.226», losers «4.706-» → «-4.706»
//   «افتتاحية البورصة» sectors «0.07- %» → «-0.07%», «0.58 %» → «0.58%»; general index «9,238» → «9238»
// Arabic-Indic digits become Latin digits. Anything that is not a plain number is returned unchanged
// (the Arabic-text checks then skip + warn). Empty stays empty.
// One function per file (Rule A1).

function formatFixedEnglishNumber(enTemplateId, key, value) {
  if (value == null) return value;
  var original = String(value);
  var s = original
    .replace(/[‎‏‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
    .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); })
    .replace(/٫/g, '.').replace(/٬/g, ',').replace(/٪/g, '%').replace(/−/g, '-')
    .trim();
  if (!s) return '';
  if (!/^[-+%\s]*\d[\d,]*(?:\.\d+)?[-+%\s]*$/.test(s)) return original;
  var digits = s.match(/\d[\d,]*(?:\.\d+)?/)[0];
  var negative = s.indexOf('-') !== -1;
  var plus = !negative && s.indexOf('+') !== -1;
  var percent = s.indexOf('%') !== -1;
  var isOpening = enTemplateId === 'infographic-stock-opening-story-en';
  var isClosing = enTemplateId === 'infographic-stock-closing-en';
  if (isOpening && /^sector\d$/.test(key)) percent = true;
  if (isClosing && key === 'change_percent') percent = true;
  if (isClosing && /^(gainer|loser)_pct_\d$/.test(key)) percent = false; // QNA samples: «+3.135» (the header says Change%)
  if (isOpening && key === 'index') digits = digits.replace(/,/g, '');  // QNA samples: «9395»
  if (isOpening && key === 'change') { negative = false; plus = false; } // the headline word carries the direction
  return (negative ? '-' : (plus ? '+' : '')) + digits + (percent ? '%' : '');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatFixedEnglishNumber = formatFixedEnglishNumber;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatFixedEnglishNumber;
