window.QNA = window.QNA || {};

/**
 * renderArchiveNav
 * Fills the nav container with the shared archive buttons and marks the current page.
 * Admin-only links start hidden; installArchiveNav reveals them.
 *
 * @param {HTMLElement} container
 * @param {Array} links From getArchiveNavLinks()
 * @param {string} currentId From getCurrentArchiveNavId()
 * @returns {HTMLAnchorElement[]} The rendered links
 */
function renderArchiveNav(container, links, currentId) {
  if (!container) { console.warn('[QNA] archive nav container missing'); return []; }
  if (!Array.isArray(links)) { console.warn('[QNA] archive nav links missing'); return []; }
  container.textContent = '';
  container.classList.add('qna-archive-nav');
  if (!container.getAttribute('aria-label')) container.setAttribute('aria-label', 'التنقل بين الأرشيفات');
  return links.map((link) => {
    const a = document.createElement('a');
    a.href = link.href;
    a.className = 'qna-archive-nav__btn qna-archive-nav__btn--' + link.variant;
    a.dataset.archiveNavId = link.id;
    const icon = document.createElement('span');
    icon.className = 'qna-archive-nav__icon';
    icon.textContent = link.icon;
    const text = document.createElement('span');
    text.className = 'qna-archive-nav__text';
    text.textContent = link.label;
    a.append(icon, text);
    if (link.id === currentId) {
      a.classList.add('is-active');
      a.setAttribute('aria-current', 'page');
    }
    if (link.adminOnly) {
      a.dataset.adminOnly = 'true';
      a.hidden = true;
    }
    container.appendChild(a);
    return a;
  });
}

window.QNA.renderArchiveNav = renderArchiveNav;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderArchiveNav;
}
