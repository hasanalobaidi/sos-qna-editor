window.QNA = window.QNA || {};

window.QNA.onNewUserRegistrationSuccess = function onNewUserRegistrationSuccess(data) {
  if (!data) return;

  if (window.QNA && typeof window.QNA.hideNewUserModal === 'function') {
    window.QNA.hideNewUserModal();
  }

  const identityGate = document.getElementById('identityGate');
  if (identityGate) identityGate.hidden = true;

  const dailyConfirmationGate = document.getElementById('dailyConfirmationGate');
  if (dailyConfirmationGate) dailyConfirmationGate.hidden = true;

  if (typeof window.setEditorProfileData === 'function') {
    window.setEditorProfileData(data);
  } else if (window.QNA.editorProfile) {
    window.QNA.editorProfile.name = data.name || '';
    window.QNA.editorProfile.email = data.email || '';
    window.QNA.editorProfile.known = true;
  }

  if (typeof window.storeProfile === 'function') {
    window.storeProfile(data);
  }

  if (typeof window.markCloudDailyConfirmationDone === 'function') {
    window.markCloudDailyConfirmationDone(data);
  }

  if (typeof window.setEditorWelcome === 'function') {
    window.setEditorWelcome(data.name || '');
  }

  if (typeof window.applyAdminUi === 'function') {
    window.applyAdminUi();
  }

  const layout = document.querySelector('.layout');
  if (layout) layout.focus();
};
