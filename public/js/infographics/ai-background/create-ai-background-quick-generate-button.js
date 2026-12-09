// v3.10.84 — «✨ توليد الصورة» in the middle of the generator preview (Hasan: quick access with the
// default settings). It only presses the window's own «توليد» button, so the same checks and rules
// apply (empty description → the prompt box is focused with the usual message). The window shows it
// while there is no image yet and hides it while generating / once an image is chosen.
// options: { onClick } — returns the button element.
function createAiBackgroundQuickGenerateButton(options) {
  const opts = options || {};
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'aiBgQuickGenerate';
  button.className = 'ai-bg-gen__quick';
  button.textContent = '✨ توليد الصورة';
  button.addEventListener('click', () => { if (typeof opts.onClick === 'function') opts.onClick(); });
  return button;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createAiBackgroundQuickGenerateButton = createAiBackgroundQuickGenerateButton;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createAiBackgroundQuickGenerateButton;
