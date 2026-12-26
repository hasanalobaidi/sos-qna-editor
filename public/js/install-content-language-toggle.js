// Wires the English / Arabic content-language chips that sit above the post
// text inputs, and applies the starting state.
//
// The starting state comes from getDefaultContentLanguage, which reads the
// user's saved choice first and only falls back to the UI language when no
// choice has ever been made. That is what makes the toggle "default from the
// interface, then stay where the user put it".
function installContentLanguageToggle(uiLang, onChanged) {
  const chips = document.querySelectorAll('[data-content-lang-choice]');
  chips.forEach(btn => {
    btn.addEventListener('click', () => {
      window.QNA.setContentLanguage(btn.dataset.contentLangChoice, onChanged);
    });
  });

  const initial = window.QNA.getDefaultContentLanguage(localStorage, uiLang);
  window.QNA.setContentLanguage(initial, onChanged);
  return initial;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installContentLanguageToggle = installContentLanguageToggle;
}
