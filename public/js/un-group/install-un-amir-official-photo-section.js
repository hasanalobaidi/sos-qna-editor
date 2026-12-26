// Initializes the UN Amir Official Photo section event listeners.
// Wires the button to insert His Highness the Amir official photo.
function installUnAmirOfficialPhotoSection() {
  const button = document.getElementById('btnApplyAmirOfficialPhoto');
  if (!button) return;

  button.addEventListener('click', async () => {
    const applyFn = (typeof window !== 'undefined' && window.QNA && window.QNA.applyUnAmirOfficialPhoto)
      || (typeof window !== 'undefined' && window.applyUnAmirOfficialPhoto);
    if (typeof applyFn === 'function') {
      await applyFn();
    }
  });
}

if (typeof window !== 'undefined') {
  window.installUnAmirOfficialPhotoSection = installUnAmirOfficialPhotoSection;
  window.QNA = window.QNA || {};
  window.QNA.installUnAmirOfficialPhotoSection = installUnAmirOfficialPhotoSection;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installUnAmirOfficialPhotoSection;
}
