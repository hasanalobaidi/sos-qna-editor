// Maps a content language to the two CSS custom properties every template uses
// for text direction. Templates never test the language themselves - they only
// consume --content-dir and --content-align-edge, so adding a third language
// later means changing this map and nothing else.
//
// alignEdge is the "start" edge of the text: right for RTL, left for LTR. It is
// used wherever a template aligns text to the reading edge (51 T2 badge, the
// last line of a justified headline, the phone-call date).
function getContentDirectionVars(contentLang) {
  const ltr = window.QNA && window.QNA.isLtrContent
    ? window.QNA.isLtrContent(contentLang)
    : String(contentLang || '').toLowerCase() === 'en';

  return ltr
    ? { dir: 'ltr', alignEdge: 'left', oppositeEdge: 'right' }
    : { dir: 'rtl', alignEdge: 'right', oppositeEdge: 'left' };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getContentDirectionVars = getContentDirectionVars;
}
