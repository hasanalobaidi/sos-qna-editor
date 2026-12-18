// v3.10.42 — English movement word for the stock opening companion: 'Gains', 'Loses' or ''.
// Mirrors the Arabic copy exactly:
// - Arabic «ربح» (or its forms) / a '+' change -> 'Gains'; «خسر» (or its forms) / a '-' change -> 'Loses'.
// - Empty direction and unsigned change -> 'Gains', because the Arabic copy shows its default «ربح».
// - Unknown word, or word and sign that disagree -> '' (caller skips the English copy and warns).
// One function per file (Rule A1).

function detectStockOpeningDirectionEn(direction, change) {
  var dir = String(direction == null ? '' : direction).trim();
  var chg = String(change == null ? '' : change).trim();
  var gainWord = /ربح|يربح|ارتفع|يرتفع|صعد|يصعد|مكاسب|gain|rise|up/i;
  var lossWord = /خسر|يخسر|خسار|تراجع|يتراجع|هبط|يهبط|انخفض|ينخفض|lose|loss|fall|down/i;
  var bySign = /^[-−]/.test(chg) ? 'Loses' : (/^\+/.test(chg) ? 'Gains' : '');
  var byWord = '';
  if (dir) {
    var isGain = gainWord.test(dir);
    var isLoss = lossWord.test(dir);
    if (isGain === isLoss) return '';
    byWord = isGain ? 'Gains' : 'Loses';
  }
  if (byWord && bySign && byWord !== bySign) return '';
  return byWord || bySign || 'Gains';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.detectStockOpeningDirectionEn = detectStockOpeningDirectionEn;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = detectStockOpeningDirectionEn;
}
