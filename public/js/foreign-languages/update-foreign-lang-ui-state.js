function updateForeignLangUiState(currentContentLang) {
  const toggle = document.getElementById('btnForeignLangToggle');
  const items = document.querySelectorAll('.foreign-lang-item');
  const lang = String(currentContentLang || '').toLowerCase();
  const getLangName = (window.QNA && window.QNA.getForeignLanguageName) || (c => c);

  let activeForeignName = '';

  items.forEach(item => {
    const itemLang = String(item.dataset.foreignLang || '').toLowerCase();
    const isActive = itemLang === lang;
    item.classList.toggle('is-active', isActive);
    if (isActive) {
      activeForeignName = getLangName(itemLang);
    }
  });

  if (toggle) {
    const labelSpan = toggle.querySelector('.foreign-lang-label');
    if (labelSpan) {
      labelSpan.textContent = activeForeignName ? `وحدة اللغات (${activeForeignName})` : 'وحدة اللغات';
    }
    toggle.classList.toggle('is-active', Boolean(activeForeignName));
  }

  if (activeForeignName) {
    document.querySelectorAll('[data-lang-choice]').forEach(btn => {
      btn.classList.remove('is-active');
    });
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.updateForeignLangUiState = updateForeignLangUiState;
}
