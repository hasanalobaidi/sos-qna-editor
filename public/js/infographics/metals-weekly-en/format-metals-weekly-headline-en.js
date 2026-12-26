// v3.14.151 — «Weekly Metal Prices» (infographic-metals-weekly-en): the English headline, read back from the Arabic copy's
// headline (format-metals-weekly-headline.js wording — the editor may have typed it): «ارتفاع/انخفاض سعر الذهب في (بـ)السوق
// القطرية بنسبة 0.19 %» → «Gold Price in the Qatari Market Rises/Falls by 0.19%», «استقرار سعر الذهب في السوق القطرية» →
// «Gold Price in the Qatari Market Holds Steady». Arabic / Persian digits, «٪» and hidden direction marks are read too.
// It must AGREE with gold's change (goldPct, «0.19-» = down), the way the Arabic headline is made from it: same direction,
// same number (2 decimals), «steady» only when the change rounds to 0.00. Anything else → '' (the English copy is skipped
// and the editor is told — never a guessed headline, Rule C6; Carbon review v3.14.151). One function per file (Rule A1).

function formatMetalsWeeklyHeadlineEn(headlineAr, goldPct) {
  const latin = value => String(value == null ? '' : value).replace(/[‎‏؜​-‍﻿‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.').replace(/٪/g, '%').replace(/−/g, '-').replace(/\s+/g, ' ').trim();
  const text = latin(headlineAr);
  const pct = latin(goldPct);
  const digits = pct.match(/\d+(?:\.\d+)?/);
  if (!digits) return '';
  const value = Number(Number(digits[0]).toFixed(2));
  const down = /-/.test(pct);
  const subject = 'Gold Price in the Qatari Market';
  if (/^استقرار سعر الذهب (?:في السوق|بالسوق) القطرية$/.test(text)) return value === 0 ? subject + ' Holds Steady' : '';
  const m = /^(ارتفاع|انخفاض) سعر الذهب (?:في السوق|بالسوق) القطرية بنسبة (\d+(?:\.\d+)?) ?%$/.exec(text);
  if (!m || value === 0) return '';
  const saysDown = m[1] === 'انخفاض';
  if (saysDown !== down || Math.abs(Number(m[2]) - value) >= 0.005) return '';
  return subject + (saysDown ? ' Falls by ' : ' Rises by ') + m[2] + '%';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatMetalsWeeklyHeadlineEn = formatMetalsWeeklyHeadlineEn;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatMetalsWeeklyHeadlineEn;
