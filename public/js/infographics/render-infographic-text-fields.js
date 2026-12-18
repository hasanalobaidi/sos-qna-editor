function renderInfographicTextFields(container, meta) {
  if (!container) return;
  container.replaceChildren();
  for (const [key, field] of Object.entries(meta.fields)) {
    if (field.type === 'image' || field.type === 'auto-date' || key === 'date') continue;
    const label = document.createElement('label');
    label.textContent = field.label; label.htmlFor = 'info_field_' + key;
    label.style.cssText = 'display:block;margin:12px 0 5px;font-weight:bold';
    const input = document.createElement(field.type === 'time' ? 'input' : 'textarea');
    if (field.type === 'time') { input.type = 'time'; input.step = '60'; input.lang = 'en-GB'; }
    input.id = 'info_field_' + key; input.dataset.field = key;
    const isLtrTemplate = meta.orientation === 'ltr';
    const isNumericOrSigned = /(_pct_|change|index|volume|value|trades|_count|sector\d|rate|price)/i.test(key);
    input.rows = field.multiline ? 3 : 1;
    input.dir = (isLtrTemplate || isNumericOrSigned) ? 'ltr' : 'rtl';
    input.value = window.infographicValues[key] ?? '';
    const dirStyle = (isLtrTemplate || isNumericOrSigned) ? 'direction:ltr;' : 'direction:rtl;';
    const alignStyle = (isNumericOrSigned ? 'text-align:right;' : (isLtrTemplate ? 'text-align:left;' : 'text-align:right;'));
    input.style.cssText = 'width:100%;padding:8px;border:1px solid #b8dabc;border-radius:8px;background:#f2fff4;font:inherit;resize:vertical;' + dirStyle + alignStyle;
    input.addEventListener('input', window.updateInfographicTextField);
    container.append(label,input);
    window.QNA?.autosizeInfographicTextInput?.(input);
  }
  if (meta.name === 'infographic-stock-closing' && window.QNA && typeof window.QNA.installStockClosingDropdowns === 'function') {
    window.QNA.installStockClosingDropdowns(container);
  }
}

window.renderInfographicTextFields = renderInfographicTextFields;
