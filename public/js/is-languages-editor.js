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

  // v3.14.166 — the login section picked in this tab (editor.js keeps it in sessionStorage) is «الموقع الإلكتروني / عربي».
  function isWebsiteArabicSectionPicked(cleanName) {
    try {
      if (String((typeof sessionStorage !== 'undefined' && sessionStorage.getItem('qnaSelectedCategoryId')) || '').toLowerCase() === 'website_ar') return true;
      // v3.14.168: remembered across reloads / tabs (remember-website-ar-section-pick.js); cleared by a pick in another section.
      // v3.14.169 (Carbon review): only for the person who picked it (the remembered value is their name).
      if (!cleanName || typeof localStorage === 'undefined') return false;
      var picked = localStorage.getItem('qnaWebsiteArSectionPick');
      // v3.14.172 (Carbon after-push review): a pick saved under a renamed person's old name still counts for the new name.
      if (picked && RENAMED_FROM[picked] === cleanName) { localStorage.setItem('qnaWebsiteArSectionPick', cleanName); picked = cleanName; }
      return picked === cleanName;
    } catch (_) {
      return false;
    }
  }

  // v3.14.172 — renamed users: old name (lower-case) → current name. Dalel lost «/ فرنسي» from her name in v3.14.170.
  var RENAMED_FROM = { 'دلال مناعي / فرنسي': 'دلال عبد الله مناعي' };
  // v3.14.172 — names without a «/ language» suffix in the languages unit, for callers that have no e-mail.
  var NAME_TO_LANG = { 'دلال عبد الله مناعي': 'fr', 'دلال مناعي': 'fr', 'dalel abdullah manai': 'fr' };
  // v3.14.173 (Carbon after-push review): remember-website-ar-section-pick.js clears a pick saved under the old name too.
  window.QNA.getRenamedEditorName = function getRenamedEditorName(oldName) { return RENAMED_FROM[String(oldName || '').toLowerCase()] || ''; };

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

    // v3.14.166 (Hasan, 2026-12-12): someone listed in both the languages unit and «الموقع الإلكتروني / عربي»
    // (Dalel Manai) who signs in under the website section works in Arabic — not the languages editor.
    if (isWebsiteArabicSectionPicked(cleanName)) return false;

    if (cleanMail && EMAIL_TO_LANG[cleanMail]) return true;
    // v3.14.173 (Carbon after-push review): renamed / suffix-less languages-unit names, for profiles without an e-mail
    if (NAME_TO_LANG[cleanName] || RENAMED_FROM[cleanName]) return true;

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

    if (isWebsiteArabicSectionPicked(cleanName)) return ''; // v3.14.166: website section = Arabic content

    if (cleanMail && EMAIL_TO_LANG[cleanMail]) return EMAIL_TO_LANG[cleanMail];

    if (NAME_TO_LANG[cleanName]) return NAME_TO_LANG[cleanName]; // v3.14.172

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
