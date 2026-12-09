// Swaps which edge the 51 subtitle (T2) badge is pinned to.
//
// The badge is width: fit-content, so it cannot simply be re-aligned - it has
// to be re-anchored. In Arabic it hangs from right: 117.857px; in English the
// right anchor is released and the same inset is applied on the left, which
// mirrors the badge to sit above the start of the now left-aligned headline.
//
// The 117.857px inset is preserved rather than recomputed so the badge keeps
// its designed offset from the headline box edge in both directions.
window.QNA.applyT2AnchorDirection = function applyT2AnchorDirection(contentLang) {
  const ltr = window.QNA.isLtrContent(contentLang);
  const root = document.documentElement;

  root.style.setProperty('--t2-anchor-right', ltr ? 'auto' : '117.857px');
  root.style.setProperty('--t2-anchor-left', ltr ? '117.857px' : 'auto');
};
