// Preview filler text for «موجز الأخبار» shown as grey placeholder inside empty news box textareas
// and rendered with .is-preview on the live preview canvas before the editor types real text.
// Never exported on renderMode=1 (Rule C6: never invent data on official posts).
// v3.14.270 (Hasan, 2026-12-25): neutral sample «نص الخبر» repeated for about 3 lines (was a real-looking news text).
// v3.14.278 (Hasan, 2026-12-26): with a box number the sample is «نص الخبر 1 نص الخبر 1 …» (same number as «صندوق #1»).
// 9 repeats with a number = 3 lines for 1..16, the same height as 12 without: the layout helpers call it without a number.
// One function per file (Rule A1).

function getMojazPreviewText(boxNumber) {
  if (boxNumber) return Array(9).fill('نص الخبر ' + boxNumber).join(' ');
  return Array(12).fill('نص الخبر').join(' ');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getMojazPreviewText = getMojazPreviewText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getMojazPreviewText;
