// v3.13.25 (Hasan, 2 Nov 2026): replaces the fixed 10–15 pt clamp of
// /public/js/clamp-text-size.js. The active template decides the minimum
// (window.QNA.getMainTextSizeMin: amir-post 6 pt, others 10 pt); the maximum
// stays 15 pt and the 0.25 pt step is unchanged. It also moves the slider's
// lowest stop to that minimum. Loaded as a module AFTER clamp-text-size.js so
// this registration is the one editor.js finds.
export function clampMainTextSizeForTemplate(value) {
  const qna = window.QNA || {};
  const templateId = window.state ? window.state.template : '';
  const min = typeof qna.getMainTextSizeMin === 'function' ? qna.getMainTextSizeMin(templateId) : 10;
  if (typeof qna.syncMainTextSizeSliderMin === 'function') qna.syncMainTextSizeSliderMin(min);
  const raw = parseFloat(value);
  const safe = Number.isFinite(raw) ? raw : 13;
  const stepped = Math.round(safe * 4) / 4;
  return Math.max(min, Math.min(15, stepped));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.clampTextSize = clampMainTextSizeForTemplate;
}
