window.QNA = window.QNA || {};

// Dynamically injects or hides the `📞 معالجة منشور الاتصال` button below `#headlineInput` (`نص الاتصال`) only on phone-call templates.
window.QNA.applyPhoneCallCompleteButtonAvailability = function applyPhoneCallCompleteButtonAvailability(templateId) {
  const isPhoneCall = typeof window.QNA.isPhoneCallTemplate === 'function'
    ? window.QNA.isPhoneCallTemplate(templateId)
    : ['amir-call-post', 'excellency-call-post', 'phone-call-post'].includes(String(templateId || ''));
  let wrap = document.getElementById('phoneCallCompleteWrap');
  if (!isPhoneCall) {
    if (wrap) wrap.style.display = 'none';
    return;
  }
  if (!wrap) {
    const headlineInput = document.getElementById('headlineInput');
    if (!headlineInput || !headlineInput.parentNode) return;
    wrap = document.createElement('div');
    wrap.id = 'phoneCallCompleteWrap';
    wrap.className = 'row row-wrap';
    wrap.dir = 'rtl';
    wrap.style.cssText = 'display: flex; margin-top: 8px; flex-direction: column; align-items: stretch; gap: 6px;';
    wrap.innerHTML = [
      '<button type="button" id="btnCompletePhoneCallPost" class="btn btn-primary btn-block" style="background: #8A1538; border-color: #8A1538; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 8px;">',
      '  <span>📞</span>',
      '  <span>معالجة منشور الاتصال</span>',
      '</button>',
      '<div id="phoneCallCompleteStatus" class="field-hint" style="display: none; color: #ffb3c4; font-weight: 600; text-align: right;"></div>'
    ].join('\n');
    headlineInput.insertAdjacentElement('afterend', wrap);
    const btn = wrap.querySelector('#btnCompletePhoneCallPost');
    if (btn && !btn._qnaPhoneCallBound) {
      btn._qnaPhoneCallBound = true;
      btn.addEventListener('click', () => {
        if (typeof window.QNA.runManualPhoneCallCompletion === 'function') {
          window.QNA.runManualPhoneCallCompletion();
        }
      });
    }
  }
  wrap.style.display = 'flex';
  if (typeof window.QNA.applyPhoneCallVertexReadiness === 'function') window.QNA.applyPhoneCallVertexReadiness(); // v3.13.92 wiring (stable: Vertex required)
};
