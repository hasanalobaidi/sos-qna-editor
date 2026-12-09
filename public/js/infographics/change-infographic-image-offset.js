// Handles a drag on the «موضع الصورة» slider: stores the pixel offset next to the
// image itself ('<key>OffsetY') and pushes the whole value set into the preview,
// the same path every other infographic field uses.
function changeInfographicImageOffset(event) {
  const slider = event?.currentTarget;
  if (!slider) return;
  const key = slider.dataset.field;
  if (!key) return;

  const value = Math.min(200, Math.max(-200, Math.round(Number(slider.value) || 0)));
  window.infographicValues ||= {};
  window.infographicValues[key + 'OffsetY'] = value;

  const id = window.state?.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  }

  const readout = document.getElementById('info_image_offset_value_' + key);
  if (readout) readout.textContent = value + 'px';

  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
}
window.changeInfographicImageOffset = changeInfographicImageOffset;
window.QNA ||= {};
window.QNA.changeInfographicImageOffset = changeInfographicImageOffset;
