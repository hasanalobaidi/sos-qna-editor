// Converts the main-text markup into HTML.
// In the PSD, "FileNameBox" colours individual WORD RUNS anabi (#8a1538) — e.g.
// "سمو الأمير" and "رئيس وزراء باكستان" — while the connecting words stay black.
//
// Two ways to mark a run:
//   ** ** — anabi (applied automatically for the default terms, or typed by the editor)
//   !! !! — force plain black, suppressing a default term for this post only
//   A standalone «و» right before ** ** joins the anabi run («و**وزير**» → anabi «ووزير»).
//
// Everything is escaped first, so pasted text can never inject markup into the preview.
window.QNA.formatHighlightedText = function(text) {
  const raw = String(text == null ? '' : text);
  const escaped = raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  const html = escaped
    .replace(/\*\*([\s\S]+?)\*\*/g, '<span class="hl">$1</span>')
    .replace(/!!([\s\S]+?)!!/g, '$1');
  // Wiring only (v3.13.87): a standalone «و» before an anabi run joins it — see joinWawToAnabiRun.
  return typeof window.QNA.joinWawToAnabiRun === 'function' ? window.QNA.joinWawToAnabiRun(html) : html;
};
