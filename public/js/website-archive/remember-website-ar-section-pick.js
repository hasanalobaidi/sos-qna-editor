// v3.14.168 (Hydrogen pre-push review) — Someone in BOTH «قسم وحدة اللغات» and «الموقع الإلكتروني / عربي» (Dalel Manai) who
// signs in under the website section must keep the Arabic editor after a reload or in a new tab. The editor resets the
// tab's picked section on every start, so the pick is also remembered in this browser: picking a name under
// «الموقع الإلكتروني / عربي» sets it, picking the SAME name in another section clears it (is-languages-editor.js reads it).
// v3.14.169 (Carbon review): the remembered value is that person's name, so on a shared PC it never applies to anyone else.
// One function per file (QNA rule).
(function rememberWebsiteArSectionPick() {
  'use strict';
  document.addEventListener('change', function (event) {
    var select = event.target;
    if (!select || !select.classList || !select.classList.contains('identity-name-select') || !select.value) return;
    var opt = select.options[select.selectedIndex];
    var name = String((opt && opt.textContent) || select.value || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!name) return;
    try {
      if (select.getAttribute('data-category-id') === 'website_ar') localStorage.setItem('qnaWebsiteArSectionPick', name);
      else {
        var picked = localStorage.getItem('qnaWebsiteArSectionPick');
        // v3.14.173 (Carbon after-push review): also a pick saved under this person's old name (renamed users)
        var renamed = picked && window.QNA && typeof window.QNA.getRenamedEditorName === 'function' ? window.QNA.getRenamedEditorName(picked) : '';
        if (picked === name || (renamed && renamed === name)) localStorage.removeItem('qnaWebsiteArSectionPick');
      }
    } catch (_) {}
  }, true);
})();
