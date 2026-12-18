window.QNA = window.QNA || {};

// v3.13.25: keeps the «مقاس الرئيسي» slider's lowest stop equal to the active
// template's minimum (6 pt on amir-post, 10 pt elsewhere), so the slider itself
// can reach the value the clamp allows.
window.QNA.syncMainTextSizeSliderMin = function syncMainTextSizeSliderMin(min) {
  const input = document.getElementById('textSize');
  if (!input) {
    console.warn('[text-size] #textSize slider not found');
    return;
  }
  const wanted = String(Number.isFinite(Number(min)) ? Number(min) : 10);
  if (input.min !== wanted) input.min = wanted;
};
