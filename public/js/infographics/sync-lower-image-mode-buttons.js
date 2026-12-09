// v3.10.83 — Makes «🖼️ مع صورة أسفل» / «📄 بدون صورة أسفل» show the background that is really applied.
// The «عام» submenu draws these buttons BEFORE the background selector sets the template's default
// background, so a template whose default has a lower image («نموذج ١») opened with «بدون صورة أسفل»
// highlighted. Called right after the background selector in select-general-infographic.js.
// Same colours as toggle-infographic-lower-image-mode.js. Does nothing when the buttons are not shown.
function syncLowerImageModeButtons() {
  const withButton = document.getElementById('btnModeWithLowerImage');
  const withoutButton = document.getElementById('btnModeWithoutLowerImage');
  if (!withButton || !withoutButton) return;
  const isClean = (window.infographicValues?.backgroundId || 'clean') === 'clean';
  const paint = (button, active) => {
    button.classList.toggle('is-active', active);
    button.style.background = active ? '#8A1538' : '#f5f5f7';
    button.style.color = active ? '#ffffff' : '#333333';
    button.style.borderColor = active ? '#8A1538' : '#d0d0d8';
    button.style.fontWeight = active ? 'bold' : '';
  };
  paint(withButton, !isClean);
  paint(withoutButton, isClean);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncLowerImageModeButtons = syncLowerImageModeButtons;
}
if (typeof module !== 'undefined' && module.exports) module.exports = syncLowerImageModeButtons;
