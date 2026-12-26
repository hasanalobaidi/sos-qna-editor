// v3.09.45 — clears the right-panel menu container before a menu is drawn into it.
//
// Why this exists: the «عام» submenu prepends its own box and only ever removes that
// box, while the «الثوابت» and «الرياضة» menus each call replaceChildren() on the
// container. So switching from a الثوابت template to a عام one left the الثوابت
// dropdown sitting underneath the عام list. The عام path now clears the container the
// same way the other two already do.
// One function per file (QNA rule).
function clearInfographicsMenuContainer(container) {
  if (!container) return;
  container.replaceChildren();
}
window.clearInfographicsMenuContainer = clearInfographicsMenuContainer;
