// v3.11.74 — an extra-logo row that came from «رفع شعار جديد» has no library entry, so its logo dropdown would show
// empty after a redraw / reopen. Adds one selected «شعار مرفوع: <name>» option so the row says what it holds.
// Also accepts rows saved by v3.11.70 (source = the raw data URL).
function restoreBuilderUploadedLogoChoice(select, value) {
  if (!select) { console.warn('[QNA] uploaded logo selector missing'); return; }
  const source = String(value?.source || '');
  if (!value?.src || !(/^upload:/.test(source) || /^data:image\//.test(source))) return;
  const name = /^upload:/.test(source) ? source.slice(7) : '';
  select.append(new Option(name ? 'شعار مرفوع: ' + name : 'شعار مرفوع', source, true, true));
  select.disabled = false;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.restoreBuilderUploadedLogoChoice = restoreBuilderUploadedLogoChoice;
}
if (typeof module !== 'undefined' && module.exports) module.exports = restoreBuilderUploadedLogoChoice;
