// Converts this template's call-text markup into HTML.
// In the PSD, FileNameBox colours individual WORD RUNS anabi (#8a1538) while the
// connecting words stay black.
//
//   ** ** — anabi (applied automatically for default terms, or typed by the editor)
//   !! !! — force plain black, suppressing a default term for this post only
//   A standalone «و» right before ** ** joins the anabi run («و**وزير**» → anabi «ووزير»).
//
// Everything is escaped first, so pasted text can never inject markup into the preview.
window.QNA.formatExcellencyHighlightedText = function(text) {
  const raw = String(text == null ? '' : text);
  const escaped = raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  const html = escaped
    .replace(/\*\*([\s\S]+?)\*\*/g, '<span class="hl">$1</span>')
    .replace(/!!([\s\S]+?)!!/g, '$1');
  // Wiring only (v3.13.87): a standalone «و» before an anabi run joins it — see joinExcellencyWawToAnabiRun.
  return typeof window.QNA.joinExcellencyWawToAnabiRun === 'function' ? window.QNA.joinExcellencyWawToAnabiRun(html) : html;
};
