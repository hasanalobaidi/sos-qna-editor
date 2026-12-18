function installForeignLanguageDropdown(onLanguageSelect) {
  const toggle = document.getElementById('btnForeignLangToggle');
  const menu = document.getElementById('foreignLangMenu');
  const items = document.querySelectorAll('.foreign-lang-item');

  if (!toggle || !menu) return;

  function closeMenu() {
    menu.style.display = 'none';
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isVisible = menu.classList.contains('is-open') || menu.style.display === 'block';
    if (isVisible) {
      closeMenu();
    } else {
      menu.style.display = 'block';
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });

  items.forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = item.dataset.foreignLang;
      closeMenu();
      if (typeof window.QNA.setForeignContentLanguage === 'function') {
        window.QNA.setForeignContentLanguage(lang, onLanguageSelect);
      }
    });
  });

  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('foreignLangDropdown');
    if (dropdown && !dropdown.contains(e.target)) {
      closeMenu();
    }
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installForeignLanguageDropdown = installForeignLanguageDropdown;

  const autoInit = () => {
    const onChange = window.QNA.onContentLanguageChanged || null;
    installForeignLanguageDropdown(onChange);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInit);
  } else {
    autoInit();
  }
}
