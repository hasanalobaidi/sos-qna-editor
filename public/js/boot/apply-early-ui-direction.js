// Synchronously resolves and applies the section/saved UI language direction (ar/rtl or en/ltr)
// before First Paint and before editor.js initializes uiLang/contentLang.
// Delegates section matching to fixed-editor-names.js + is-english-editor.js + is-languages-editor.js (zero duplicated staff lists).
window.QNA = window.QNA || {};

window.QNA.applyEarlyUiDirection = function applyEarlyUiDirection() {
  var uiLang = 'ar';
  var contentLang = 'ar';
  var foreignLang = '';
  try {
    var ls = window.localStorage;
    var rawProfile = ls ? ls.getItem('qnaEditorProfile') : null;
    var profile = rawProfile ? JSON.parse(rawProfile) : null;
    var rawName = profile && profile.name ? String(profile.name).trim() : '';
    var rawMail = profile && profile.email ? String(profile.email).trim() : '';

    if (rawName || rawMail) {
      var isLangUnit = Boolean(window.QNA.isLanguagesEditor && window.QNA.isLanguagesEditor(rawName, rawMail));
      var isEnglishSec = !isLangUnit && Boolean(window.QNA.isEnglishEditor && window.QNA.isEnglishEditor(rawName, rawMail));

      if (isLangUnit) {
        var detectedForeign = window.QNA.getLanguagesUnitContentLang
          ? window.QNA.getLanguagesUnitContentLang(rawName, rawMail)
          : 'de';
        uiLang = 'en';
        contentLang = detectedForeign;
        foreignLang = detectedForeign;
      } else if (isEnglishSec) {
        uiLang = 'en';
        contentLang = 'en';
      } else {
        uiLang = 'ar';
        contentLang = 'ar';
      }

      if (ls) {
        ls.setItem('qnaEditorArabicDefault20260701', '1');
        ls.setItem('qnaEditorLang', uiLang);
        ls.setItem('qnaContentLang', contentLang);
      }
    } else if (ls && ls.getItem('qnaEditorArabicDefault20260701')) {
      uiLang = ls.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar';
      if (uiLang === 'en') {
        var savedContent = String(ls.getItem('qnaContentLang') || '').toLowerCase();
        if (savedContent === 'fr' || savedContent === 'de' || savedContent === 'es' || savedContent === 'ru') {
          contentLang = savedContent;
          foreignLang = savedContent;
        } else {
          contentLang = 'en';
        }
      }
    }
  } catch (_) {
    uiLang = 'ar';
    contentLang = 'ar';
    foreignLang = '';
  }

  window.QNA.__earlyBootLangState = {
    uiLang: uiLang,
    contentLang: contentLang,
    foreignLang: foreignLang
  };

  var root = document.documentElement;
  if (root) {
    root.lang = uiLang;
    root.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
  }
  var syncBody = function () {
    if (!document.body) return false;
    document.body.classList.toggle('ui-ar', uiLang === 'ar');
    document.body.classList.toggle('ui-en', uiLang === 'en');
    return true;
  };
  if (!syncBody() && typeof MutationObserver === 'function' && root) {
    var obs = new MutationObserver(function () {
      if (syncBody()) obs.disconnect();
    });
    obs.observe(root, { childList: true });
  }
  return uiLang;
};

window.QNA.applyEarlyUiDirection();
