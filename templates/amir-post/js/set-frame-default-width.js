window.QNA = window.QNA || {};

// v3.14.56 — «عرض الإطار الافتراضي»: when on, a tall picture keeps the default frame width
// (1002 × «حجم الصورة») instead of the narrowed one; fitAmirFrameWidthToTallImage reads the flag.
window.QNA.setFrameDefaultWidth = function setFrameDefaultWidth(value) {
  window.QNA.frameDefaultWidth = (value === true || value === 1 || value === '1' || value === 'true');
  if (typeof window.QNA.fitAmirFrameWidthToTallImage === 'function') window.QNA.fitAmirFrameWidthToTallImage();
};
