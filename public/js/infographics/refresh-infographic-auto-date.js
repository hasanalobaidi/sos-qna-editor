function refreshInfographicAutoDate() {
  const id = window.state?.template;
  if (!id?.startsWith('infographic-')) return;
  if (window.QNA?.shouldPreserveArchivedInfographicDate?.(window.state, id)) return;
  if (id === 'infographic-prayer-times') { window.refreshPrayerDate(); return; }
  const key = id === 'infographic-prayer-times' ? 'speakerRole' : 'date';
  if (!Object.hasOwn(window.infographicValues || {}, key)) return;
  const d = window.state?.pickedDate
    ? new Date(window.state.pickedDate + 'T12:00:00')
    : (typeof window.dateFromOffset === 'function' ? window.dateFromOffset(window.state?.dateOffset || 0) : new Date());
  const date = window.getInfographicAutoDate(id, d);
  window.infographicValues[key] = date;
  if (window.infographicValuesByTemplate?.[id]) window.infographicValuesByTemplate[id][key] = date;
  const frame = document.getElementById('previewFrame');
  if (window.QNA && typeof window.QNA.canPushValuesToPreviewFrame === 'function' && !window.QNA.canPushValuesToPreviewFrame(frame)) return; // v3.10.54 bug fix — not during export
  frame?.contentWindow?.QNA?.setAll({ [key]: date });
}
window.refreshInfographicAutoDate = refreshInfographicAutoDate;
setInterval(refreshInfographicAutoDate, 30000);
