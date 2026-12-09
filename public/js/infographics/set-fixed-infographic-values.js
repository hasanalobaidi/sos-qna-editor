// v3.10.42 — English-template date handling lives in resolve-english-template-date.js (wiring only here).
import './resolve-english-template-date.js?v=20261001_en_nog_1';

export default function setFixedInfographicValues(values = {}) {
  const tpl = (typeof document !== 'undefined' && document.documentElement.dataset.template) || '';
  const autoDate = (typeof window !== 'undefined' && typeof window.getInfographicAutoDate === 'function')
    ? window.getInfographicAutoDate(tpl)
    : '';
  const rawDate = values.date || autoDate;
  const resolvedValues = { ...values, date: (typeof window.resolveEnglishTemplateDate === 'function') ? window.resolveEnglishTemplateDate(tpl, rawDate, autoDate) : rawDate };
  if ((tpl === 'infographic-fuel-prices' || tpl === 'infographic-fuel-prices-story') && !resolvedValues.month && autoDate) {
    resolvedValues.month = autoDate;
  }
  if (tpl === 'infographic-fuel-prices-en' && !resolvedValues.monthEn && autoDate) {
    resolvedValues.monthEn = autoDate;
  }
  for (const node of document.querySelectorAll('[data-field]')) {
    // A template-specific renderer owns the final text of managed slots.
    if (node.dataset.fieldManaged === '1') continue;
    const key = node.dataset.field;
    if (resolvedValues[key] === undefined) continue;
    let prefix = node.dataset.prefix || '';
    let suffix = node.dataset.suffix || '';
    const val = String(resolvedValues[key] ?? '');
    if (prefix && val.toLowerCase().startsWith(prefix.trim().toLowerCase())) {
      prefix = '';
    }
    if (suffix && val.toLowerCase().endsWith(suffix.trim().toLowerCase())) {
      suffix = '';
    }
    node.textContent = prefix + val + suffix;
    const size = Number(node.dataset.size || 30);
    node.style.fontSize = size + 'px';
    let current = size;
    while ((node.scrollHeight > node.clientHeight + 1 || node.scrollWidth > node.clientWidth + 1) && current > 14) {
      node.style.fontSize = (--current) + 'px';
    }
  }
}
