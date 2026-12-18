// Applies a content language to a template document by setting the two CSS
// custom properties that every template's stylesheet reads.
//
// This is the single point where direction reaches the rendered post. Templates
// contain no language logic of their own - they declare
// direction: var(--content-dir, rtl) and text-align: var(--content-align-edge,
// right), and the rtl/right fallbacks mean a template that never calls this
// function renders exactly as it did before English support existed.
function applyContentDirectionToDocument(contentLang) {
  const vars = window.QNA.getContentDirectionVars(contentLang);
  const root = document.documentElement;

  root.style.setProperty('--content-dir', vars.dir);
  root.style.setProperty('--content-align-edge', vars.alignEdge);
  root.setAttribute('dir', vars.dir);
  root.setAttribute('lang', vars.dir === 'ltr' ? 'en' : 'ar');
  document.body && document.body.classList.toggle('content-ltr', vars.dir === 'ltr');

  window.QNA.contentLang = vars.dir === 'ltr' ? 'en' : 'ar';
  return vars;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyContentDirectionToDocument = applyContentDirectionToDocument;
}
