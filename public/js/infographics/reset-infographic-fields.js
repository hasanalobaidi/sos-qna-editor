function resetInfographicFields() {
  const id = window.state?.template;
  if (!id?.startsWith('infographic-')) return;
  const empty = {};
  for (const key of Object.keys(window.infographicValues || {})) empty[key] = '';
  empty.image = ''; empty.flagsImage = '';
  window.infographicImageVersions ||= {};
  for (const key of ['image','flagsImage']) {
    const versionKey = id + ':' + key;
    window.infographicImageVersions[versionKey] = (window.infographicImageVersions[versionKey] || 0) + 1;
  }
  window.infographicValues = empty;
  window.infographicValuesByTemplate ||= {};
  window.infographicValuesByTemplate[id] = { ...empty };
  document.querySelectorAll('#weeklyBriefingInputsSection textarea, #weeklyBriefingInputsSection input[type=time]').forEach(input => { input.value = ''; });
  document.querySelectorAll('#generalInfographicsSection input[type=file]').forEach(input => { input.value = ''; });
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(empty);
  if (api?.setImage) api.setImage('');
  for (const key of ['image','flagsImage']) window.updateInfographicImagePreview?.(key);
  window.resetInfographicImageScales?.();
  window.resetInfographicImageOffsets?.();
  window.QNA?.resetInfographicTextControls?.();
  if (id === 'infographic-prayer-times') window.refreshPrayerDate();
  window.refreshInfographicAutoDate();
}
window.resetInfographicFields = resetInfographicFields;
