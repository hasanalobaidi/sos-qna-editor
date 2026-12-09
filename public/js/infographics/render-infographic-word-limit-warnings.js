// v3.10.63 — a red note under a text field that has a line / word limit in meta.json:
//   "wordLimit": { "maxLines": 2, "maxWordsPerLine": 5 }
// The template itself breaks the text every maxWordsPerLine words; this note appears only
// when the text needs MORE than maxLines lines, so nothing is cut silently — the editor sees
// the extra line in the preview and a warning here. Fields without maxLines get no note.
function renderInfographicWordLimitWarnings(container, meta) {
  if (!container || !meta || !meta.fields) return;
  for (const [key, field] of Object.entries(meta.fields)) {
    const limit = field && field.wordLimit;
    if (!limit || !(Number(limit.maxLines) >= 1)) continue;
    const input = container.querySelector('#info_field_' + key);
    if (!input) { console.warn('[QNA] renderInfographicWordLimitWarnings: input missing for', key); continue; }

    const old = document.getElementById('info_word_limit_' + key);
    if (old) old.remove();
    const note = document.createElement('div');
    note.id = 'info_word_limit_' + key;
    note.className = 'infographic-word-limit-warning';
    note.style.cssText = 'display:none;margin:4px 0 0;padding:6px 8px;border-radius:6px;background:#fdecef;color:#b00020;font-size:12px;font-weight:bold';
    input.after(note);

    const isLtr = meta.orientation === 'ltr';
    const check = () => window.QNA?.checkInfographicWordLimit?.(input.value, limit, note, isLtr);
    input.addEventListener('input', check);
    check();
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicWordLimitWarnings = renderInfographicWordLimitWarnings;
}
