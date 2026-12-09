function removeInfographicImage(event) {
  event.preventDefault(); event.stopPropagation();
  const key = event.currentTarget.dataset.field;
  const id = window.state.template;
  window.infographicImageVersions ||= {};
  const versionKey = id + ':' + key;
  window.infographicImageVersions[versionKey] = (window.infographicImageVersions[versionKey] || 0) + 1;
  window.infographicValues[key] = '';
  window.infographicValuesByTemplate ||= {};
  window.infographicValuesByTemplate[id] = { ...window.infographicValues };
  const input = document.getElementById('info_image_' + key); if (input) input.value = '';
  document.getElementById('info_image_status_' + key).textContent = 'تم حذف الصورة من المنشور';
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
  if (key === 'image' && api?.setImage) api.setImage('');
  window.updateInfographicImagePreview(key);
}
window.removeInfographicImage = removeInfographicImage;
