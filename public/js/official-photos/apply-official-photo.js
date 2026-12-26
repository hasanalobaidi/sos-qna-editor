// Applies the selected official photo to the canvas / photo frame as a full-bleed photo (logoMode = false).
async function applyOfficialPhoto(photoUrl, photoName) {
  const badge = document.getElementById('officialPhotoActiveBadge');
  const previewBox = document.getElementById('officialPhotoPreviewBox');
  const thumb = document.getElementById('officialPhotoThumbnail');
  const nameLabel = document.getElementById('officialPhotoNameLabel');

  if (!photoUrl) {
    if (previewBox) previewBox.style.display = 'none';
    if (badge) badge.style.display = 'none';
    return;
  }

  if (typeof window !== 'undefined' && window.state) {
    window.state.logoMode = false;
    window.state.photoHeightManual = false;
  }

  if (window.QNA && typeof window.QNA.applyImageUrl === 'function') {
    await window.QNA.applyImageUrl(photoUrl, { autoHeight: true, skipLogoCheck: true });
  } else if (typeof window.applyImageUrl === 'function') {
    await window.applyImageUrl(photoUrl, { autoHeight: true, skipLogoCheck: true });
  }

  if (typeof window !== 'undefined' && window.state) {
    window.state.logoMode = false;
  }

  if (typeof window.setImageX === 'function') window.setImageX(50);
  if (typeof window.setImageY === 'function') window.setImageY(0);
  if (typeof window.setPicScale === 'function') window.setPicScale(100);

  if (previewBox) previewBox.style.display = 'flex';
  if (thumb) thumb.src = photoUrl;
  if (nameLabel) nameLabel.textContent = photoName || '';
  if (badge) badge.style.display = 'inline-block';

  if (typeof window.logActivity === 'function' && window.state) {
    window.logActivity('official_photo_selected', {
      template: window.state.template,
      photoName: photoName || '',
      photoUrl
    });
  }

  if (typeof window.applyTemplateUi === 'function') {
    window.applyTemplateUi();
  }
  if (typeof window.syncPreview === 'function') {
    window.syncPreview();
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.applyOfficialPhoto = applyOfficialPhoto;
}
