// Populates the #officialPhotoSelect element with official photo options,
// preserving or setting the selected photo URL if provided.
function populateOfficialPhotosDropdown(photos, selectedUrl) {
  const select = document.getElementById('officialPhotoSelect');
  if (!select) return;

  // v3.14.157: الأمير / معاليه / وزير الدفاع live in the «👑» portraits box, not in this dropdown
  // (one place, so every caller — boot, editor.js refresh — leaves them out).
  const isPortrait = typeof window !== 'undefined' && window.QNA && window.QNA.isOfficialPortraitPhoto;
  const list = (Array.isArray(photos) ? photos : []).filter(p => !(typeof isPortrait === 'function' && isPortrait(p && p.name)));
  const placeholderText = (typeof window !== 'undefined' && typeof window.t === 'function')
    ? window.t('chooseOfficialPhoto')
    : 'اختر الصورة الرسمية...';

  select.innerHTML = '';
  const defaultOpt = document.createElement('option');
  defaultOpt.value = '';
  defaultOpt.textContent = placeholderText;
  select.appendChild(defaultOpt);

  list.forEach(photo => {
    const opt = document.createElement('option');
    opt.value = photo.url;
    opt.textContent = photo.name;
    opt.dataset.fileName = photo.fileName;
    select.appendChild(opt);
  });

  if (selectedUrl) {
    select.value = selectedUrl;
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.populateOfficialPhotosDropdown = populateOfficialPhotosDropdown;
}
