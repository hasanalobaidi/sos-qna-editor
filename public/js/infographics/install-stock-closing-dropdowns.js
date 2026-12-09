// v3.09.79 — «ختام البورصة»: install dynamic mutually exclusive company dropdowns in the sidebar.
// One function per file (QNA rule).

function installStockClosingDropdowns(container) {
  if (!container) return;

  const keys = [
    'gainer_name_0', 'gainer_name_1', 'gainer_name_2', 'gainer_name_3', 'gainer_name_4',
    'loser_name_0', 'loser_name_1', 'loser_name_2', 'loser_name_3', 'loser_name_4'
  ];

  const getCompanies = window.QNA && window.QNA.getStockClosingCompanies;
  const masterCompanies = typeof getCompanies === 'function' ? getCompanies() : [];
  const buildField = window.QNA && window.QNA.buildStockClosingCompanyField;
  const syncDropdowns = window.QNA && window.QNA.syncStockClosingDropdowns;

  if (typeof buildField !== 'function' || typeof syncDropdowns !== 'function') return;

  const controllers = [];

  const onCommit = (changedCtrl) => {
    const val = changedCtrl.getValue();
    window.infographicValues = window.infographicValues || {};
    window.infographicValues[changedCtrl.fieldKey] = val;

    const templateId = window.state && window.state.template;
    if (templateId) {
      window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
      window.infographicValuesByTemplate[templateId] = window.infographicValuesByTemplate[templateId] || {};
      window.infographicValuesByTemplate[templateId][changedCtrl.fieldKey] = val;
    }

    syncDropdowns(controllers, masterCompanies);

    const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
    if (api && typeof api.setAll === 'function') {
      api.setAll(window.infographicValues);
    }
  };

  for (const key of keys) {
    const oldInput = container.querySelector('#info_field_' + key);
    if (!oldInput) continue;

    const initialVal = (window.infographicValues && window.infographicValues[key] !== undefined)
      ? window.infographicValues[key]
      : (oldInput.value || '');

    const ctrl = buildField(key, initialVal, onCommit, masterCompanies);
    oldInput.replaceWith(ctrl.wrapper);
    controllers.push(ctrl);
  }

  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.stockClosingControllers = controllers;
  }

  if (controllers.length > 0) {
    syncDropdowns(controllers, masterCompanies);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockClosingDropdowns = installStockClosingDropdowns;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installStockClosingDropdowns;
}
