window.QNA = window.QNA || {};

// v3.10.50 — «تنبيه عدم النشاط»: every button reloads the editor from the cloud (latest update),
// clearing all unsaved work (Hasan: "all should force refresh the Editor, it is too important").
//   منشور "بوست" جديد          → fresh editor
//   إنفوجرافيك جديد             → fresh editor opened on the الثوابت default (v3.13.52: «افتتاح البورصة», ?infographic=…)
//   ارشيف المنشورات / الانفوجرافيك → archive opens in a new tab as before, and this tab reloads fresh
// One capture listener on document runs before the buttons' own handlers (the modal is built later),
// so editor.js and open-infographics-from-inactivity.js stay untouched.
window.QNA.installInactivityForceRefresh = function installInactivityForceRefresh() {
  if (window.QNA.inactivityForceRefreshInstalled) return;
  window.QNA.inactivityForceRefreshInstalled = true;
  document.addEventListener('click', (event) => {
    const el = event.target && event.target.closest
      ? event.target.closest('#btnNewDesign, #btnInactivityNewInfographic, #btnInactivityArchive, #btnInactivityInfographicsArchive')
      : null;
    if (!el || !el.closest('#inactivityModal')) return;
    if (typeof window.QNA.reloadEditorFromCloud !== 'function') {
      console.warn('[QNA] reloadEditorFromCloud missing — plain reload');
      if (el.id === 'btnNewDesign' || el.id === 'btnInactivityNewInfographic') {
        event.preventDefault();
        window.location.reload();
      }
      return;
    }
    if (el.id === 'btnNewDesign') {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.QNA.reloadEditorFromCloud('/');
    } else if (el.id === 'btnInactivityNewInfographic') {
      event.preventDefault();
      event.stopImmediatePropagation();
      // v3.13.52 (Hasan, 4 Nov 2026) — the الثوابت default (get-default-fixed-infographic-id.js: «افتتاح البورصة»), was «مواقيت الصلاة».
      window.QNA.reloadEditorFromCloud('/?infographic=' + encodeURIComponent(window.QNA.getDefaultFixedInfographicId?.() || 'infographic-prayer-times'));
    } else {
      // Archive links: let the browser open the archive tab first, then refresh this tab.
      setTimeout(() => window.QNA.reloadEditorFromCloud('/'), 300);
    }
  }, true);
};
