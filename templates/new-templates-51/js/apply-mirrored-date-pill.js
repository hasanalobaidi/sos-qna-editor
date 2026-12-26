// Mirrors the 51 date pill to the bottom right for English posts.
//
// The QNA mark is handled by the shared applyMirroredQnaLogo, since several
// templates carry a logo element. The date pill is 51-specific, so it lives
// here.
//
// The secondary page is deliberately NOT mirrored: its pill is already on the
// right and its footer occupies the left, so mirroring would drop the pill on
// top of the footer. That is why only --date-box-left is ever set.
window.QNA.applyMirroredDatePill = function applyMirroredDatePill(contentLang) {
  const CANVAS_WIDTH = 1080;
  const DATE_LEFT = 111;
  const DATE_WIDTH = 186;
  const root = document.documentElement;

  if (!window.QNA.isLtrContent(contentLang)) {
    root.style.removeProperty('--date-box-left');
    return;
  }

  root.style.setProperty('--date-box-left',
    (CANVAS_WIDTH - DATE_LEFT - DATE_WIDTH) + 'px');
};
