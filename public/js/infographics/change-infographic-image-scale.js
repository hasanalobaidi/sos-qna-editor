// Handles a drag on the «حجم الصورة» slider: stores the percentage next to the
// image itself ('<key>Scale') and pushes the whole value set into the preview
// frame, which is the same path every other infographic field uses.
function changeInfographicImageScale(event) {
  const slider = event?.currentTarget;
  if (!slider) return;
  const key = slider.dataset.field;
  if (!key) return;

  const value = Math.min(250, Math.max(50, Math.round(Number(slider.value) || 100)));
  window.infographicValues ||= {};
  window.infographicValues[key + 'Scale'] = value;

  const id = window.state?.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  }

  const readout = document.getElementById('info_image_scale_value_' + key);
  if (readout) readout.textContent = value + '%';

  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
}
window.changeInfographicImageScale = changeInfographicImageScale;
window.QNA ||= {};
window.QNA.changeInfographicImageScale = changeInfographicImageScale;
