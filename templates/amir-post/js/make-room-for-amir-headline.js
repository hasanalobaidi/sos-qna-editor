// v3.14.57 — «الأمير ومعاليه والعائلة الحاكمة»: the main text never goes below 8 pt.
//
// fitAmirHeadline shrinks the text until it fits between the picture and the footer. With a tall
// picture at full frame height that left ~138px and the text fell to ~28px. Hasan (17 Nov): the
// minimum is 8 pt (= 54 × 8 / 13 ≈ 33.2px), and the PICTURE FRAME gets shorter to make the room.
//
// How: fitAmirHeadline now stops at window.QNA.amirHeadlineMinFontSize (set below) and calls this
// function at its end. If the text still does not fit at 8 pt, the frame height is lowered in
// 10px steps (like lowering «ارتفاع الإطار»: the picture is cropped top/bottom, the width does not
// change) until it fits, never below the template minimum (300px × «حجم الصورة»).
// The editor's «ارتفاع الإطار» value is not changed: every preview sync / export starts again
// from it, so this never ratchets the frame smaller.
window.QNA = window.QNA || {};
window.QNA.amirHeadlineMinFontSize = 54 * 8 / 13;
window.QNA.makeRoomForAmirHeadline = function() {
  if (window.QNA.makingRoomForAmirHeadline || window.isSecondary) return;
  const headline = document.getElementById('headline');
  const wrap = document.getElementById('photoWrap');
  if (!headline || !wrap) { console.warn('[QNA] makeRoomForAmirHeadline: #headline or #photoWrap missing'); return; }
  if (headline.style.display === 'none' || !String(headline.textContent || '').trim()) return;
  const available = parseFloat(headline.style.getPropertyValue('--headline-available-height'));
  if (!isFinite(available) || headline.scrollHeight <= available) return;
  const scale = Math.max(0.1, (parseFloat(window.QNA.currentPicScale) || 100) / 100);
  let raw = Number(window.QNA.currentPhotoHeight) || (parseFloat(wrap.style.getPropertyValue('--photo-height')) / scale) || 703;
  const MIN_RAW = 300;
  window.QNA.makingRoomForAmirHeadline = true;
  try {
    let result = null;
    while (raw > MIN_RAW) {
      raw = Math.max(MIN_RAW, raw - 10);
      window.QNA.currentPhotoHeight = raw;
      wrap.style.setProperty('--photo-height', Math.round(raw * scale) + 'px');
      result = window.QNA.fitAmirHeadline();
      if (result && result.fits) break;
    }
    window.QNA.amirHeadlineRoomMadeTo = raw;
  } finally {
    window.QNA.makingRoomForAmirHeadline = false;
  }
};
