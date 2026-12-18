window.QNA = window.QNA || {};

window.QNA.hideNewUserModal = function hideNewUserModal() {
  const identityGate = document.getElementById('identityGate');
  const newUserGate = document.getElementById('newUserGate');
  const errorEl = document.getElementById('newUserError');
  if (newUserGate) newUserGate.hidden = true;
  if (identityGate) identityGate.hidden = false;
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
  }
};
