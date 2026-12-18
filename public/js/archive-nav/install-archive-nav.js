window.QNA = window.QNA || {};

/**
 * installArchiveNav
 * Archive buttons go in the lower row #qnaArchiveNav; editor buttons go up in the header
 * row #qnaEditorNav (without «← محرر البوستات» when the header already has #btnBack
 * «الرجوع لمحرر البوستات»). Then shows the admin-only «محرر الفيديو» button when the viewer
 * is Hasan's admin profile. The header box stays hidden while it has no visible button.
 */
function installArchiveNav() {
  const run = async () => {
    const container = document.getElementById('qnaArchiveNav');
    if (!container) { console.warn('[QNA] #qnaArchiveNav missing'); return; }
    const Q = window.QNA;
    if (typeof Q.getArchiveNavLinks !== 'function' || typeof Q.renderArchiveNav !== 'function' || typeof Q.getCurrentArchiveNavId !== 'function') {
      console.warn('[QNA] archive nav helpers missing');
      return;
    }
    // Pages whose header already has «الرجوع لمحرر البوستات» (#btnBack) must not show «← محرر البوستات» twice.
    const hasHeaderBack = !!document.getElementById('btnBack');
    // v3.14.171: labels in the interface language (localize-archive-nav-links.js)
    const allLinks = typeof Q.localizeArchiveNavLinks === 'function' ? Q.localizeArchiveNavLinks(Q.getArchiveNavLinks()) : Q.getArchiveNavLinks();
    const links = allLinks.filter((l) => !(hasHeaderBack && l.id === 'editor'));
    const currentId = Q.getCurrentArchiveNavId();
    Q.renderArchiveNav(container, links.filter((l) => l.group !== 'editor'), currentId);
    const editorBox = document.getElementById('qnaEditorNav');
    if (!editorBox) { console.warn('[QNA] #qnaEditorNav missing — editor buttons not shown'); return; }
    const editorLinks = Q.renderArchiveNav(editorBox, links.filter((l) => l.group === 'editor'), currentId);
    const syncBox = () => { editorBox.hidden = !editorLinks.some((a) => !a.hidden); };
    syncBox();
    const adminLinks = editorLinks.filter((a) => a.dataset.adminOnly === 'true');
    if (!adminLinks.length || typeof Q.isArchiveNavAdminViewer !== 'function') return;
    if (await Q.isArchiveNavAdminViewer()) adminLinks.forEach((a) => { a.hidden = false; });
    syncBox();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
}

window.QNA.installArchiveNav = installArchiveNav;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installArchiveNav;
} else {
  installArchiveNav();
}
