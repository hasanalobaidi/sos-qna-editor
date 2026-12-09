// v3.11.75 — wiring for «أخرى / رسومات أخرى» (ensure-ai-background-custom-pattern-input.js). Originals unchanged:
//   - after the generator window opens and after any click in its «زخرفة خفيفة» chips → show / hide the text box;
//   - wraps QNA.requestAiBackgroundJson: a generate request with «custompattern» gets the typed text as `patternText`;
//     nothing typed → answered here with the same error shape, no request is sent (nothing generated, nothing paid).
//     Every other request is passed through untouched.
function installAiBackgroundCustomPattern() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.aiBackgroundCustomPatternInstalled) return;
  if (typeof QNA.requestAiBackgroundJson !== 'function' || typeof QNA.openAiBackgroundGenerator !== 'function') {
    console.warn('[QNA] custom pattern: generator helpers missing');
    return;
  }
  QNA.aiBackgroundCustomPatternInstalled = true;
  const sync = () => { try { QNA.ensureAiBackgroundCustomPatternInput?.(); } catch (error) { console.warn('[QNA] custom pattern input failed', error); } };
  const open = QNA.openAiBackgroundGenerator;
  QNA.openAiBackgroundGenerator = function openAiBackgroundGeneratorWithCustomPattern() {
    const result = open.apply(this, arguments);
    Promise.resolve(result).then(sync, () => {});
    return result;
  };
  document.addEventListener('click', (event) => {
    if (event.target && event.target.closest && event.target.closest('#aiBgPatterns')) setTimeout(sync, 0);
  }, true);
  const request = QNA.requestAiBackgroundJson;
  QNA.requestAiBackgroundJson = function requestAiBackgroundJsonWithCustomPattern(url, body) {
    const wantsCustom = /\/ai-background\/generate$/.test(String(url || '')) && body && Array.isArray(body.styles) && body.styles.includes('custompattern');
    if (!wantsCustom) return request.apply(this, arguments);
    const text = String(document.getElementById('aiBgPatternText')?.value || '').trim();
    if (text.length < 2) {
      document.getElementById('aiBgPatternText')?.focus();
      return Promise.resolve({ ok: false, status: 400, data: { success: false, error: 'اكتب ما تريد رسمه في «أخرى / رسومات أخرى» (مثل: نخيل، سفن شراعية).' } });
    }
    return request.call(this, url, { ...body, patternText: text });
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundCustomPattern = installAiBackgroundCustomPattern;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installAiBackgroundCustomPattern, { once: true });
  else installAiBackgroundCustomPattern();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundCustomPattern;
