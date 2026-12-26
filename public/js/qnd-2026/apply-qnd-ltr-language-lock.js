// QND «اليوم الوطني 2026» is Arabic only until its LTR designs are ready (Hasan, 2026-12-07: «just make the ltr buttons
// un active»). While a QND template is open, every LTR language button is inactive: the «English» interface and content
// chips, «وحدة اللغات» and its French / German / Spanish / Russian items. Leaving QND gives each button back the state
// it had before (the content chips stay disabled in the Arabic interface, as always).
window.QNA = window.QNA || {};

window.QNA.applyQndLtrLanguageLock = function applyQndLtrLanguageLock(templateId) {
  const lock = typeof window.QNA.isQndLtrBlocked === 'function' && window.QNA.isQndLtrBlocked(templateId, 'en');
  const note = 'قوالب اليوم الوطني بالعربية فقط حالياً (Arabic only for now)';
  const buttons = document.querySelectorAll('[data-lang-choice="en"], [data-content-lang-choice="en"], #btnForeignLangToggle, [data-foreign-lang]');
  buttons.forEach(btn => {
    if (lock) {
      if (!btn.hasAttribute('data-qnd-ltr-lock')) {
        btn.setAttribute('data-qnd-ltr-lock', btn.disabled ? 'was-disabled' : 'was-enabled');
        btn.setAttribute('data-qnd-ltr-title', btn.getAttribute('title') || '');
      }
      btn.disabled = true;
      btn.setAttribute('aria-disabled', 'true');
      btn.title = note;
      btn.style.opacity = '0.4';
      btn.style.cursor = 'not-allowed';
    } else if (btn.hasAttribute('data-qnd-ltr-lock')) {
      // Content chips follow the CURRENT interface (disabled in the Arabic one — its field is hidden), not the state
      // saved when QND opened: the interface may have changed meanwhile (Gemini 4 Carbon review, v3.14.123).
      const contentField = btn.hasAttribute('data-content-lang-choice') ? document.querySelector('.content-language-field') : null;
      btn.disabled = contentField ? Boolean(contentField.hidden) : btn.getAttribute('data-qnd-ltr-lock') === 'was-disabled';
      btn.removeAttribute('aria-disabled');
      const title = btn.getAttribute('data-qnd-ltr-title');
      if (title) btn.title = title; else btn.removeAttribute('title');
      btn.removeAttribute('data-qnd-ltr-lock');
      btn.removeAttribute('data-qnd-ltr-title');
      btn.style.opacity = '';
      btn.style.cursor = '';
    }
  });
  const menu = document.getElementById('foreignLangMenu');
  if (lock && menu) menu.style.display = 'none';
  return lock;
};
