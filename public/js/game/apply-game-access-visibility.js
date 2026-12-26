window.QNA = window.QNA || {};

// Single-function module: Controls visibility of the Super QNA game launcher button.
// v3.10.29: games are off for every account until the admin enables them per account.
window.QNA.applyGameAccessVisibility = function applyGameAccessVisibility(profile) {
  const p = profile || window.QNA.editorProfile || {};
  const gameSection = document.getElementById('qnaGameSection');
  if (!gameSection) return;

  // v3.10.29 — games are OFF for everyone (admin included) unless the admin explicitly granted them
  // to this account in the Admin control panel. No default from role, name or e-mail.
  const hasAccess = p.gameAccess === true;

  document.body.classList.toggle('qna-game-granted', hasAccess);
  gameSection.style.display = hasAccess ? 'flex' : 'none';
  if (hasAccess && window.QNA && typeof window.QNA.ensureGameScriptsLoaded === 'function') {
    window.QNA.ensureGameScriptsLoaded();
  }
};

// Automatic listener on profile load
document.addEventListener('qna:profile-loaded', function (e) {
  if (window.QNA && typeof window.QNA.applyGameAccessVisibility === 'function') {
    window.QNA.applyGameAccessVisibility(e.detail);
  }
});
