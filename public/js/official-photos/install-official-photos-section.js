// Initializes the official photos section: loads photos, populates dropdown, attaches change listener.
function installOfficialPhotosSection() {
  const select = document.getElementById('officialPhotoSelect');
  if (!select) return;

  select.addEventListener('change', async () => {
    const photoUrl = select.value;
    const chosen = select.selectedIndex >= 0 ? select.options[select.selectedIndex] : null;
    const photoName = chosen ? chosen.textContent : '';

    if (window.QNA && typeof window.QNA.applyOfficialPhoto === 'function') {
      await window.QNA.applyOfficialPhoto(photoUrl, photoName);
    }
  });

  if (window.QNA && typeof window.QNA.fetchOfficialPhotos === 'function') {
    window.QNA.fetchOfficialPhotos().then(photos => {
      if (window.QNA && typeof window.QNA.populateOfficialPhotosDropdown === 'function') {
        const currentUrl = (typeof window !== 'undefined' && window.state) ? window.state.imageUrl : '';
        window.QNA.populateOfficialPhotosDropdown(photos, currentUrl);
      }
      if (window.QNA && typeof window.QNA.applyOfficialPhotosAvailability === 'function') {
        window.QNA.applyOfficialPhotosAvailability();
      }
    });
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.installOfficialPhotosSection = installOfficialPhotosSection;
}
