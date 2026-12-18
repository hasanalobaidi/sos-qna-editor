window.QNA = window.QNA || {};
window.QNA.toggleAiAssistanceButton = function toggleAiAssistanceButton() {
  const checkbox = document.getElementById('postPhotoAdviceEnabled'), button = document.getElementById('postPhotoAdviceButton');
  if (!checkbox || !button) { console.warn('[QNA] AI Assistance button/control missing'); return; }
  checkbox.checked = !checkbox.checked;
  checkbox.dispatchEvent(new Event('change', { bubbles: true }));
  button.setAttribute('aria-pressed', String(checkbox.checked));
  button.title = checkbox.checked ? 'Turn AI Assistance off' : 'Turn AI Assistance on';
};
