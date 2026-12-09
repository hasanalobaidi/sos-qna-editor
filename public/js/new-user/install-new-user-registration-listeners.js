window.QNA = window.QNA || {};

window.QNA.installNewUserRegistrationListeners = function installNewUserRegistrationListeners() {
  const btnNewUser = document.getElementById('btnNewUserRegister');
  const btnCancel = document.getElementById('btnCancelNewUser');
  const newUserForm = document.getElementById('newUserForm');

  if (btnNewUser) {
    btnNewUser.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof window.QNA.showNewUserModal === 'function') {
        window.QNA.showNewUserModal();
      }
    });
  }

  if (btnCancel) {
    btnCancel.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof window.QNA.hideNewUserModal === 'function') {
        window.QNA.hideNewUserModal();
      }
    });
  }

  if (newUserForm) {
    newUserForm.addEventListener('submit', (e) => {
      if (typeof window.QNA.submitNewUserRegistrationForm === 'function') {
        window.QNA.submitNewUserRegistrationForm(e);
      }
    });
  }
};
