window.QNA = window.QNA || {};

// Puts an image URL into an infographic image slot of the active template (same steps as a normal upload).
window.QNA.setInfographicImageUrl = function setInfographicImageUrl(key, url) {
  const id = window.state.template;
  window.infographicImageVersions ||= {};
  window.infographicImageVersions[id + ':' + key] = (window.infographicImageVersions[id + ':' + key] || 0) + 1;
  window.infographicValuesByTemplate ||= {};
  window.infographicValuesByTemplate[id] ||= {};
  window.infographicValuesByTemplate[id][key] = url;
  window.infographicValues[key] = url;
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  if (api?.setAll) api.setAll(window.infographicValues);
  if (key === 'image' && api?.setImage) api.setImage(url);
  window.updateInfographicImagePreview?.(key);
};
