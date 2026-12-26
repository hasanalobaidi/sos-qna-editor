// v3.11.80 — Hasan (2026-10-20): a «✨ إنشاء / توليد الصورة» button above «النمط الفني» in the generator window, so
// the editor can generate right after the description / reference images without scrolling to the bottom.
// It only presses the window's own «✨ توليد» (#aiBgGenerate) — same checks, same rules, same request — and is
// disabled whenever that button is (while generating). Idempotent: added once per window. Returns the button.
function addAiBackgroundGenerateShortcut() {
  const generate = document.getElementById('aiBgGenerate');
  const styles = document.getElementById('aiBgStyles');
  if (!generate || !styles) return null;
  let button = document.getElementById('aiBgGenerateTop');
  if (button) return button;
  const field = styles.closest('.ai-bg-gen__field') || styles;
  button = document.createElement('button');
  button.type = 'button';
  button.id = 'aiBgGenerateTop';
  button.className = 'ai-bg-gen__btn ai-bg-gen__btn--primary';
  button.textContent = '✨ إنشاء / توليد الصورة';
  button.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:4px 0 14px;';
  button.disabled = generate.disabled;
  button.addEventListener('click', () => { if (!generate.disabled) generate.click(); });
  new MutationObserver(() => { button.disabled = generate.disabled; }).observe(generate, { attributes: true, attributeFilter: ['disabled'] });
  field.before(button); // outside the field's <label>, so clicks are not passed to the style chips
  return button;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.addAiBackgroundGenerateShortcut = addAiBackgroundGenerateShortcut;
}
if (typeof module !== 'undefined' && module.exports) module.exports = addAiBackgroundGenerateShortcut;
