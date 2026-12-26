// Single-function helper to control the visibility of the Official position input (callT3Input & callT3Label)
// On amir-call-post in English content mode (contentLang === 'en'), the 3rd caller field is deleted/hidden.
window.QNA = window.QNA || {};
window.QNA.applyAmirCallOfficialPositionVisibility = function applyAmirCallOfficialPositionVisibility(templateId, contentLang) {
  const callT3Input = document.getElementById('callT3Input');
  const callT3Label = document.getElementById('callT3Label');
  if (!callT3Input || !callT3Label) return;

  const isAmirCall = templateId === 'amir-call-post';
  const isEn = contentLang === 'en';

  if (isAmirCall && isEn) {
    callT3Input.style.display = 'none';
    callT3Label.style.display = 'none';
  } else {
    callT3Input.style.display = '';
    callT3Label.style.display = '';
  }
};
