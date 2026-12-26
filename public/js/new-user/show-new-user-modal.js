window.QNA = window.QNA || {};

window.QNA.showNewUserModal = function showNewUserModal() {
  const identityGate = document.getElementById('identityGate');
  const newUserGate = document.getElementById('newUserGate');
  const errorEl = document.getElementById('newUserError');
  if (identityGate) identityGate.hidden = true;
  if (newUserGate) newUserGate.hidden = false;
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
  }
};
