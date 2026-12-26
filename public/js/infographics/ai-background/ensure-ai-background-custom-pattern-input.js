// v3.11.75 — Hasan (2026-10-20): «زخرفة خفيفة للمساحة النظيفة» → «أخرى / رسومات أخرى»: a text box, right under the
// chips, where the editor types what to draw (shown only while that chip is chosen). Idempotent: creates the box once,
// then only shows / hides it. Returns the input, or null when the window / chip is not there (older server).
function ensureAiBackgroundCustomPatternInput() {
  const row = document.getElementById('aiBgPatterns');
  if (!row) return null;
  const chip = row.querySelector('[data-effect="custompattern"]');
  if (!chip) return null;
  let input = document.getElementById('aiBgPatternText');
  if (!input) {
    input = document.createElement('input');
    input.type = 'text';
    input.id = 'aiBgPatternText';
    input.className = 'ai-bg-gen__input';
    input.maxLength = 80;
    input.dir = 'auto';
    input.placeholder = 'ماذا نرسم؟ مثل: نخيل، سفن شراعية، أمواج، قهوة عربية…';
    input.style.cssText = 'margin-top:8px;width:100%;box-sizing:border-box;';
    row.after(input);
  }
  const chosen = chip.classList.contains('is-active');
  input.hidden = !chosen;
  if (chosen && document.activeElement === chip) input.focus();
  return input;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureAiBackgroundCustomPatternInput = ensureAiBackgroundCustomPatternInput;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureAiBackgroundCustomPatternInput;
