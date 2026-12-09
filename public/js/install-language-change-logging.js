// Logs it when an editor CHOOSES a language, so the admin log shows who switched the
// interface or the post language, from what to what.
//
// Two separate actions, because they are genuinely different questions:
//   ui_language_changed      — the interface (العربية ⇄ English)
//   content_language_changed — the post's own language, including the foreign desks
//
// Bound as ONE delegated listener on the document rather than by editing the existing
// handlers in editor.js. Those handlers already do a lot; adding a log call to each of
// them would mean touching three places and missing the fourth. This also means a
// language control added later is covered as long as it carries one of these attributes.
//
// ONLY a real click is logged. Applying a language at startup, or restoring the language
// of an archived post, is not the editor choosing anything — logging those would put a
// meaningless language line in every single session, which is exactly the noise that
// makes a log stop being read.
//
// The value is read BEFORE the click and again on the next tick, and nothing is logged
// unless it actually changed. Clicking "العربية" while already in Arabic is not a switch.
(function () {
  function installLanguageChangeLogging() {
    const readUi = () => String(document.documentElement.lang || '').toLowerCase();
    const readContent = () => String((window.QNA && window.QNA.contentLang) || '').toLowerCase();

    document.addEventListener('click', (event) => {
      const target = event.target && event.target.closest
        ? event.target.closest('[data-lang-choice], [data-foreign-lang], [data-content-lang-choice]')
        : null;
      if (!target) return;

      const isUi = target.hasAttribute('data-lang-choice');
      const before = isUi ? readUi() : readContent();

      // The editor's own handler runs on this same click and changes the language
      // synchronously; reading on the next tick is what makes "from → to" possible
      // without wrapping or re-implementing any of it.
      setTimeout(() => {
        const after = isUi ? readUi() : readContent();
        if (!after || after === before) return;

        const log = window.QNA && window.QNA.logActivity;
        if (typeof log !== 'function') return;
        const name = (window.QNA && window.QNA.getLanguageDisplayName) || ((c) => c);

        log(isUi ? 'ui_language_changed' : 'content_language_changed', {
          from: before,
          to: after,
          fromName: name(before),
          toName: name(after),
          template: (window.QNA && window.QNA.state && window.QNA.state.template) || ''
        });
      }, 0);
    }, true);
  }

  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.installLanguageChangeLogging = installLanguageChangeLogging;
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', installLanguageChangeLogging);
    } else {
      installLanguageChangeLogging();
    }
  }
})();
