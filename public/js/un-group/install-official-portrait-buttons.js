// v3.14.157 — wires the «إدراج» buttons of معاليه / وزير الدفاع in the portraits box.
// (The Amir card keeps its own #btnApplyAmirOfficialPhoto, wired by installUnAmirOfficialPhotoSection.)
function installOfficialPortraitButtons() {
  document.querySelectorAll('.btn-apply-official-portrait').forEach((button) => {
    button.addEventListener('click', async () => {
      const fn = window.QNA && window.QNA.applyOfficialPortraitPhoto;
      if (typeof fn === 'function') await fn(button.dataset.portraitUrl, button.dataset.portraitName);
    });
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installOfficialPortraitButtons = installOfficialPortraitButtons;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installOfficialPortraitButtons;
}
