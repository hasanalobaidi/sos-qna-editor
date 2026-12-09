window.QNA = window.QNA || {};
window.QNA.installAiAssistanceButton = function installAiAssistanceButton() {
  const button = document.getElementById('postPhotoAdviceButton');
  if (!button) { console.warn('[QNA] AI Assistance button missing'); return; }
  button.addEventListener('click', window.QNA.toggleAiAssistanceButton);
};
window.QNA.installAiAssistanceButton();
