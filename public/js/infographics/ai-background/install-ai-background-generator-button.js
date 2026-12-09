// v3.10.70 — Wiring only: wraps window.renderInfographicBackgroundSelector. After the original
// draws «خلفية الإنفوجرافيك» (called unchanged), the AI plates get their own group and a
// «🪄 توليد صورة الخلفية» button (label renamed by Hasan, v3.10.74) is added above the dropdown (v3.10.88; under it before). The button is shown only
// when the server says this user may generate (admin only for now). Runs once on load.
function installAiBackgroundGeneratorButton() {
  const original = window.renderInfographicBackgroundSelector;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: background selector missing'); return; }
  if (original.qnaAiWrapped) return;
  const wrapped = function renderInfographicBackgroundSelectorWithAi(container, meta) {
    const result = original.apply(this, arguments);
    try {
      const section = document.getElementById('infographicBackgroundSection');
      if (!section) return result;
      const QNA = window.QNA || {};
      QNA.groupGeneratedBackgroundOptions(document.getElementById('infographicBackgroundSelect'));
      const button = document.createElement('button');
      button.type = 'button';
      button.id = 'aiBackgroundGeneratorButton';
      button.className = 'ai-bg-gen-open';
      button.textContent = '🪄 توليد صورة الخلفية';
      button.hidden = true;
      button.addEventListener('click', () => QNA.openAiBackgroundGenerator());
      // v3.10.88 (Hasan): the button sits ABOVE the backgrounds dropdown.
      const select = document.getElementById('infographicBackgroundSelect');
      if (select && section.contains(select)) section.insertBefore(button, select.closest('.infographic-image-library-box') || select);
      else section.appendChild(button);
      QNA.checkAiBackgroundAccess().then((access) => {
        if (access && access.allowed && button.isConnected) button.hidden = false;
      });
    } catch (error) {
      console.warn('[QNA] ai-background button failed; background selector left as it was', error);
    }
    return result;
  };
  wrapped.qnaAiWrapped = true;
  window.renderInfographicBackgroundSelector = wrapped;
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBackgroundSelector = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundGeneratorButton = installAiBackgroundGeneratorButton;
  installAiBackgroundGeneratorButton();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundGeneratorButton;
