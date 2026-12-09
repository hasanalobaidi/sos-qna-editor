// v3.10.63 — card text in الإحاطة الأسبوعية. «البطاقة 5» (التصريح السادس) runs up to 8 words
// on a line (Hasan: "8 words at one line as max, not 5"); its box is widened to fit them in
// weekly-text-controls.css. Cards 1–4 are unchanged (plain text, wrapped by the browser).
// Shared by the Arabic template and its English / LTR edition.
//
// Replaces window.QNA.setCard, so setAll() uses it; on load it re-lays out card 5 from the URL
// (the export path never calls setAll()).
export function setWeeklyCard(index, text) {
  const el = document.getElementById('card' + index);
  if (!el) return;
  const raw = text == null ? '' : String(text);
  const split = window.QNA && window.QNA.splitTextIntoWordLines;
  if (Number(index) !== 5) { el.textContent = raw; return; }
  if (typeof split !== 'function') {
    console.warn('[QNA] setWeeklyCard: splitTextIntoWordLines missing');
    el.textContent = raw;
    return;
  }
  el.textContent = split(raw, 8).join('\n');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setCard = setWeeklyCard;
  const fromUrl = new URLSearchParams(location.search).get('card5');
  const current = document.getElementById('card5');
  setWeeklyCard(5, fromUrl !== null ? fromUrl : (current ? current.textContent : ''));
}
