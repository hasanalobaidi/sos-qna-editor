// v3.10.99 — wiring only: after the text boxes of a «عام» infographic are drawn
// (window.renderInfographicTextFields), each gets its «⚙️ خيارات» menu; after a template's own
// sliders are drawn (window.QNA.renderInfographicTextControls, e.g. the weekly quote), they are
// moved into that box's menu so the panel stays short. الثوابت / sport / posts are untouched.
function installInfographicTextBoxMenus() {
  const QNA = (window.QNA = window.QNA || {});
  const fields = window.renderInfographicTextFields;
  if (typeof fields === 'function' && !fields.__qnaTextBoxMenus) {
    const wrappedFields = function (container, meta) {
      const result = fields.apply(this, arguments);
      if (meta && meta.section === 'عام') QNA.renderInfographicTextBoxMenus?.(container, meta);
      return result;
    };
    wrappedFields.__qnaTextBoxMenus = true;
    window.renderInfographicTextFields = wrappedFields;
  } else if (typeof fields !== 'function') console.warn('[QNA] text box menus: renderInfographicTextFields missing');
  const controls = QNA.renderInfographicTextControls;
  if (typeof controls === 'function' && !controls.__qnaTextBoxMenus) {
    const wrappedControls = function (container, meta) {
      const result = controls.apply(this, arguments);
      if (container && meta && meta.section === 'عام') {
        for (const box of container.querySelectorAll('.infographic-text-controls[id^="info_text_controls_"]')) {
          const key = box.id.slice('info_text_controls_'.length);
          const panel = container.querySelector('.qna-tbm__panel[data-tbm-key="' + CSS.escape(key) + '"]');
          if (!panel) continue;
          panel.querySelector('.qna-tbm__extra')?.append(box);
          panel.dispatchEvent(new Event('qna-tbm-repaint'));
        }
      }
      return result;
    };
    wrappedControls.__qnaTextBoxMenus = true;
    QNA.renderInfographicTextControls = wrappedControls;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicTextBoxMenus = installInfographicTextBoxMenus;
  installInfographicTextBoxMenus();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicTextBoxMenus;
