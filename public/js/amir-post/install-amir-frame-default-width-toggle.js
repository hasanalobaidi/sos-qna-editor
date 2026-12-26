window.QNA = window.QNA || {};

// v3.14.56 — «الأمير ومعاليه والعائلة الحاكمة»: the «عرض الإطار الافتراضي» option under «مساحة الصورة».
//
// A tall picture narrows the frame so it is shown whole (v3.14.55). After the editor lowers
// «ارتفاع الإطار» there is room again, so this option puts the frame back to its default width
// (1002 × «حجم الصورة»); the picture then fills it and is cropped top/bottom as usual.
// Off by default; turned off again for every new picture (reset-amir-frame-default-width.js).
window.QNA.installAmirFrameDefaultWidthToggle = function installAmirFrameDefaultWidthToggle(state, onChange) {
  const input = document.getElementById('amirFrameDefaultWidth');
  if (!input) { console.warn('[QNA] installAmirFrameDefaultWidthToggle: #amirFrameDefaultWidth missing'); return false; }
  input.checked = Boolean(state && state.amirFrameDefaultWidth);
  input.addEventListener('change', function () {
    state.amirFrameDefaultWidth = input.checked;
    if (typeof onChange === 'function') onChange();
  });
  return true;
};
