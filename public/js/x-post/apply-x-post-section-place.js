// v3.14.195 (Hasan, 2026-12-18) — «رابط منشور X» moves to the BOTTOM of the right panel on the
// 51 templates (new-templates-51…) and every QND template: right BELOW «استوديو التصميم» (Hasan:
// «let it be below استوديو التصميم»). v3.14.198: also the Anabi post template (amir-post).
// Every other template keeps it at the top.
function applyXPostSectionPlace(templateId) {
  if (typeof document === 'undefined') return;
  const id = String(templateId || '').trim();
  const section = document.getElementById('xPostSection');
  if (!section) { console.warn('[QNA] X post section missing'); return; }

  // A fixed marker remembers the usual place (top of the panel), so it can always go back there.
  let home = document.getElementById('xPostSectionHome');
  if (!home) {
    home = document.createElement('span');
    home.id = 'xPostSectionHome';
    home.hidden = true;
    section.parentNode.insertBefore(home, section);
  }

  const atBottom = id.startsWith('new-templates-51')
    || id === 'amir-post' // v3.14.198 (Hasan): the Anabi post template too, like the 51 posts
    || id.startsWith('un-npt-qnd2026-')
    || id.startsWith('un-qnd-')
    || id.startsWith('qnd2026-');
  const tools = document.querySelector('.panel-image-settings .logo-editor-section');
  if (atBottom && tools && tools.parentNode === home.parentNode) {
    if (tools.nextElementSibling !== section) tools.insertAdjacentElement('afterend', section);
  } else if (home.nextElementSibling !== section) {
    home.insertAdjacentElement('afterend', section);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyXPostSectionPlace = applyXPostSectionPlace;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyXPostSectionPlace;
}
