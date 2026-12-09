function updateInfographicTextField(event) {
  window.markPrayerManualEdit?.(event);
  window.infographicValues[event.target.dataset.field] = event.target.value;
  const templateId = window.state?.template;
  if (templateId) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[templateId] ||= {};
    window.infographicValuesByTemplate[templateId][event.target.dataset.field] = event.target.value;
  }
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
}
window.updateInfographicTextField = updateInfographicTextField;
