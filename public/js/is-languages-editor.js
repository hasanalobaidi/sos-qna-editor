(function initLanguagesEditorMatchers() {
  'use strict';

  window.QNA = window.QNA || {};

  // Single email -> content language map for Languages Unit accounts.
  // Names and officeAliases are resolved directly from window.QNA.fixedEditorNameCategories ('languages_unit')
  // so staff names are never duplicated outside fixed-editor-names.js.
  var EMAIL_TO_LANG = {
    's.kamerji@qna.org.qa': 'es',
    'h.benkhalifa@qna.org.qa': 'es',
    'i.riahi@qna.org.qa': 'es',
    'm.taleb@qna.org.qa': 'es',
    'a.rhouma@qna.org.qa': 'de',
    'a.abdellaoui@qna.org.qa': 'de',
    'hasan.alwafi@qna.org.qa': 'de',
    't.hassan@qna.org.qa': 'de',
    's.bensaid@qna.org.qa': 'de',
    'm.almohammad@qna.org.qa': 'ru',
    'a.elmoustaph@qna.org.qa': 'fr',
    'abalti@qna.org.qa': 'fr',
    'a.elwafi@qna.org.qa': 'fr',
    'k.tabti@qna.org.qa': 'fr',
    'd.mannai@qna.org.qa': 'fr'
  };

  function findLanguagesCategoryEntry(cleanName) {
    if (!cleanName) return '';
    var categories = window.QNA.fixedEditorNameCategories || [];
    var languagesCategory = null;
    for (var i = 0; i < categories.length; i += 1) {
      if (categories[i] && categories[i].id === 'languages_unit') {
        languagesCategory = categories[i];
        break;
      }
    }
    if (!languagesCategory || !Array.isArray(languagesCategory.names)) return '';
    for (var j = 0; j < languagesCategory.names.length; j += 1) {
      var lName = String(languagesCategory.names[j] || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (!lName || lName === 'admin test') continue;
      var baseAlias = lName.split('/')[0].trim();
      if (lName === cleanName || (baseAlias && baseAlias === cleanName) || (cleanName.indexOf('/') >= 0 && lName.indexOf(cleanName) >= 0)) {
        return lName;
      }
    }
    return '';
  }

  function detectLangFromLabel(text) {
    if (!text) return '';
    if (text.indexOf('ألماني') >= 0 || text.indexOf('الماني') >= 0 || text.indexOf('german') >= 0) return 'de';
    if (text.indexOf('فرنسي') >= 0 || text.indexOf('french') >= 0) return 'fr';
    if (text.indexOf('إسباني') >= 0 || text.indexOf('اسباني') >= 0 || text.indexOf('spanish') >= 0) return 'es';
    if (text.indexOf('روسي') >= 0 || text.indexOf('russian') >= 0) return 'ru';
    return '';
  }

  window.QNA.isLanguagesEditor = function isLanguagesEditor(name, email) {
    var cleanName = String(name || '').replace(/\s+/g, ' ').trim().toLowerCase();
    var cleanMail = String(email || '').replace(/\s+/g, '').trim().toLowerCase();

    if (cleanMail && EMAIL_TO_LANG[cleanMail]) return true;

    if (cleanName === 'admin test' || cleanMail === 'admintest@qna.org.qa') {
      try {
        var selectedCat = String((typeof sessionStorage !== 'undefined' && sessionStorage.getItem('qnaSelectedCategoryId')) || '').toLowerCase();
        return selectedCat === 'languages_unit';
      } catch (_) {
        return false;
      }
    }

    return Boolean(findLanguagesCategoryEntry(cleanName));
  };

  window.QNA.getLanguagesUnitContentLang = function getLanguagesUnitContentLang(name, email) {
    var cleanMail = String(email || '').replace(/\s+/g, '').trim().toLowerCase();
    var cleanName = String(name || '').replace(/\s+/g, ' ').trim().toLowerCase();

    if (cleanMail && EMAIL_TO_LANG[cleanMail]) return EMAIL_TO_LANG[cleanMail];

    var fromDirectLabel = detectLangFromLabel(cleanName);
    if (fromDirectLabel) return fromDirectLabel;

    var matchedCategoryEntry = findLanguagesCategoryEntry(cleanName);
    var fromCategoryEntry = detectLangFromLabel(matchedCategoryEntry);
    if (fromCategoryEntry) return fromCategoryEntry;

    if (cleanName === 'admin test' || cleanMail === 'admintest@qna.org.qa') {
      try {
        var saved = String((typeof localStorage !== 'undefined' && localStorage.getItem('qnaContentLang')) || '').toLowerCase();
        if (saved === 'fr' || saved === 'de' || saved === 'es' || saved === 'ru') return saved;
      } catch (_) {}
    }

    return 'de';
  };
})();
