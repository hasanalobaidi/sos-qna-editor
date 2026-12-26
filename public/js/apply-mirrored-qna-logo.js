// Mirrors the QNA mark to the opposite top corner for English posts, on any
// template that delivers the logo as its own element rather than baked into the
// background image.
//
// The mark is mirrored by *inset*, never by copying a coordinate: an element
// whose left edge is at 890.101px has its right edge 82.499px from the canvas
// edge, and that inset is what has to be preserved on the other side. Copying
// the 890.101px would drop the logo into the middle of the post.
//
// The inset is measured rather than tabled because templates size and place
// their mark differently (and the 51 gray section overrides both at runtime).
// The measurement is taken with the mirror cleared, so it always reads the
// underlying Arabic layout instead of a previously mirrored value.
//
// Templates whose logo is part of background.png cannot be handled here at all
// — there is no element to move. Those use an English background asset instead;
// see apply-background-language.js.
function applyMirroredQnaLogo(contentLang) {
  const CANVAS_WIDTH = 1080;
  const root = document.documentElement;

  if (!window.QNA.isLtrContent(contentLang)) {
    root.style.removeProperty('--qna-logo-inline-start');
    return null;
  }

  const logo = document.querySelector('.qna-logo');
  if (!logo) return null;

  root.style.removeProperty('--qna-logo-inline-start');
  const styles = getComputedStyle(logo);
  const baseLeft = parseFloat(styles.left) || 0;
  const width = parseFloat(styles.width) || 0;
  const mirroredLeft = CANVAS_WIDTH - baseLeft - width;

  root.style.setProperty('--qna-logo-inline-start', mirroredLeft + 'px');
  return mirroredLeft;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyMirroredQnaLogo = applyMirroredQnaLogo;
}
