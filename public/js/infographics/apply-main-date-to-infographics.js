function applyMainDateToInfographics(targetDate) {
  const templateId = window.state?.template;
  if (!templateId || !templateId.startsWith('infographic-') || templateId === 'infographic-prayer-times') return;
  if (window.QNA?.shouldPreserveArchivedInfographicDate?.(window.state, templateId)) return;

  const d = (targetDate instanceof Date && !isNaN(targetDate.getTime()))
    ? targetDate
    : (window.state?.pickedDate
      ? new Date(window.state.pickedDate + 'T12:00:00')
      : (typeof window.dateFromOffset === 'function' ? window.dateFromOffset(window.state?.dateOffset || 0) : new Date()));

  if (typeof window.getInfographicAutoDate !== 'function') return;
  const formatted = window.getInfographicAutoDate(templateId, d);
  if (!formatted) return;

  const key = (templateId === 'infographic-fuel-prices') ? 'month' : 'date';

  window.infographicValues = window.infographicValues || {};
  window.infographicValues[key] = formatted;

  if (window.infographicValuesByTemplate && templateId) {
    window.infographicValuesByTemplate[templateId] = window.infographicValuesByTemplate[templateId] || {};
    window.infographicValuesByTemplate[templateId][key] = formatted;
  }

  if (typeof document !== 'undefined') {
    const frame = document.getElementById('previewFrame');
    const api = frame?.contentWindow?.QNA;
    // v3.10.54 bug fix — not during export / into another template's frame
    if (typeof api?.setAll === 'function' && !(window.QNA && typeof window.QNA.canPushValuesToPreviewFrame === 'function' && !window.QNA.canPushValuesToPreviewFrame(frame))) {
      api.setAll({ [key]: formatted });
    }
  }
  return formatted;
}

if (typeof window !== 'undefined') window.applyMainDateToInfographics = applyMainDateToInfographics;
if (typeof module !== 'undefined') module.exports = applyMainDateToInfographics;
