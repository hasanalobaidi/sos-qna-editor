// «تحرير الصورة AI» and «تحرير النص AI» — minimized (only the title, the default) or maximized (v3.14.228, Hasan). Only hides the content: photos,
// chat and running edits stay as they are.
function setLogoRemoverMinimized(section, minimized) {
  const text = window.QNA.getLogoRemoverText;
  section.classList.toggle('is-minimized', minimized);
  const button = section.querySelector('.logo-remover__toggle');
  button.setAttribute('aria-expanded', String(!minimized));
  button.textContent = minimized ? '▼' : '▲'; // icon only (Hasan); the word is the tooltip and for screen readers
  button.title = text(minimized ? 'maximize' : 'minimize');
  button.setAttribute('aria-label', button.title);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setLogoRemoverMinimized = setLogoRemoverMinimized;
}
if (typeof module !== 'undefined' && module.exports) module.exports = setLogoRemoverMinimized;
