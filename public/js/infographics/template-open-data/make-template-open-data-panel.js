window.QNA = window.QNA || {};
window.QNA.makeTemplateOpenDataPanel = function makeTemplateOpenDataPanel(original) {
  return function (container, templateId) {
    const result = original(container,templateId);
    const Q = window.QNA;
    const id = templateId || window.state?.template || '';
    const config = Q.getTemplateOpenDataConfig(id);
    if (!container) { if(config) console.warn('[QNA] template data panel missing'); return result; }
    if (!config) { delete container.dataset.qnaOpenDataTemplate; return result; }
    if (container.dataset.qnaOpenDataTemplate===id) return result;
    container.dataset.qnaOpenDataTemplate=id;
    const stored = window.infographicValuesByTemplate?.[id] || {};
    // Like weather, keep already-filled/edited work when returning to its template.
    if (Object.keys(stored).some(key=>config.field.test(key) && /[1-9١-٩]/.test(String(stored[key] || '')))) return result;
    const date = Q.getSelectedInfographicIsoDate?.();
    setTimeout(() => {
      if (window.state?.template!==id || Q.getSelectedInfographicIsoDate?.()!==date || container.dataset.qnaOpenDataTemplate!==id) return;
      const button = container.querySelector('#'+config.button);
      if (!button) { console.warn('[QNA] official data button missing: '+config.button); return; }
      if (!button.disabled && button.isConnected) button.click();
    },0);
    return result;
  };
};
