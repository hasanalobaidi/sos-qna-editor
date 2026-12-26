// v3.10.99 — words of the «⚙️ خيارات» text box menu (Arabic, or English on LTR templates).
function getInfographicTextBoxMenuWords(isLtr) {
  return isLtr ? {
    menu: '⚙️ Options', shown: '👁️ Shown', hidden: '🚫 Hidden', changed: '✎ Adjusted',
    visibility: 'Show on the design', size: 'Box size', x: 'Horizontal (left / right)', y: 'Vertical (up / down)',
    reset: '↺ Default', hint: 'Only when needed — the default layout fits most posts.', dbl: 'Double-click to reset'
  } : {
    menu: '⚙️ خيارات', shown: '👁️ ظاهر', hidden: '🚫 مخفي', changed: '✎ معدّل',
    visibility: 'إظهار على التصميم', size: 'حجم المربع', x: 'الموضع الأفقي (يسار / يمين)', y: 'الموضع العمودي (أعلى / أسفل)',
    reset: '↺ الافتراضي', hint: 'عند الحاجة فقط — الإعداد الافتراضي يناسب أغلب التصاميم.', dbl: 'انقر مرتين للإرجاع'
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicTextBoxMenuWords = getInfographicTextBoxMenuWords;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicTextBoxMenuWords;
