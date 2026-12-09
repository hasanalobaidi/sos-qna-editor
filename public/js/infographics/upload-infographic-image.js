async function uploadInfographicImage(event) {
  const input = event.target;
  const file = input.files?.[0]; if (!file) return;
  if (window.QNA?.filterAllowedUploadTypes && !window.QNA.filterAllowedUploadTypes([file]).length) { input.value = ''; return; } // v3.14.115 (Hasan): only JPG / PNG / WEBP / PDF
  const id = window.state.template; const key = input.dataset.field;
  window.infographicImageVersions ||= {};
  const versionKey = id + ':' + key;
  const version = (window.infographicImageVersions[versionKey] || 0) + 1;
  window.infographicImageVersions[versionKey] = version;
  const status = document.getElementById('info_image_status_' + key);
  input.disabled = true; status.textContent = 'جارٍ تحميل الصورة…';
  try {
    const body = new FormData(); body.append('photo', file);
    const response = await fetch('/api/upload', { method: 'POST', body });
    if (!response.ok) throw new Error('تعذر تحميل الصورة');
    const data = await response.json();
    if (!data.url) throw new Error('رابط الصورة غير متاح');
    if (window.infographicImageVersions[versionKey] !== version) return;
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] ||= {};
    window.infographicValuesByTemplate[id][key] = data.url;
    if (window.state.template === id) {
      window.infographicValues[key] = data.url;
      const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
      if (api?.setAll) api.setAll(window.infographicValues);
      if (key === 'image' && api?.setImage) api.setImage(data.url);
      window.updateInfographicImagePreview(key);
    }
    status.textContent = 'تم استبدال الصورة';
  } catch (error) { status.textContent = error.message; }
  finally { input.disabled = false; input.value = ''; }
}
window.uploadInfographicImage = uploadInfographicImage;
