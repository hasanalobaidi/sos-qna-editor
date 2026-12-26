// v3.10.63 — «المنصب» in الإحاطة الأسبوعية: a new line every 5 words (Hasan: two lines,
// 5 words each at most). Shared by the Arabic template and its English / LTR edition.
//
// Lines the editor typed are kept and each is split on its own. More than 10 words gives a
// third line on purpose — nothing is cut silently — and the panel shows a red warning
// (render-infographic-word-limit-warnings.js). The lines are laid out with white-space: pre
// (weekly-text-controls.css), so the browser never re-wraps them into a different count.
//
// Replaces window.QNA.setSpeakerRole, so setAll() uses it; on load it re-lays out the text the
// inline script already put there from the URL (the export path never calls setAll()).
export function setWeeklySpeakerRole(text) {
  const el = document.getElementById('speakerRole');
  if (!el) { console.warn('[QNA] setWeeklySpeakerRole: #speakerRole missing'); return; }
  const raw = text == null ? '' : String(text);
  const split = window.QNA && window.QNA.splitTextIntoWordLines;
  if (typeof split !== 'function') {
    console.warn('[QNA] setWeeklySpeakerRole: splitTextIntoWordLines missing');
    el.textContent = raw;
    return;
  }
  el.textContent = split(raw, 5).join('\n');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setSpeakerRole = setWeeklySpeakerRole;
  const fromUrl = new URLSearchParams(location.search).get('speakerRole');
  const current = document.getElementById('speakerRole');
  setWeeklySpeakerRole(fromUrl !== null ? fromUrl : (current ? current.textContent : ''));
}
