// Preview filler text for «موجز الأخبار» shown as grey placeholder inside empty news box textareas
// and rendered with .is-preview on the live preview canvas before the editor types real text.
// Never exported on renderMode=1 (Rule C6: never invent data on official posts).
// One function per file (Rule A1).

function getMojazPreviewText() {
  return 'استضافت دولة قطر بالشراكة مع المملكة الأردنية الهاشمية والمملكة المتحدة، اجتماع "الدعوة إلى العمل" بشأن الأوضاع الإنسانية في قطاع غزة على هامش الدورة الـ81.';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getMojazPreviewText = getMojazPreviewText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getMojazPreviewText;
