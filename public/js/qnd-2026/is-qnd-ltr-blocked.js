// QND «اليوم الوطني 2026» is Arabic only until its LTR designs are ready (Hasan, 2026-12-07: «we need to apply a block
// for ltr, before we apply to beta, stable, and till the ltr be ready»). True for a QND template in any content
// language other than Arabic — the dropdown, the gallery and the server matrix all treat it as OFF, whatever Admin set.
// v3.14.125 (Hasan, 2026-12-07: «i did the english, ltr backgrounds, for Amir, other QND templates … enable the ltr
// buttons»): the block is lifted for the QND templates that have an English design. Still Arabic only: the text-only
// «شعار QND» (its background IS the big Arabic «أنتم ذخر الوطن» art; no English version yet). To open it later, add its
// English background + language blocks and take it off this list.
// v3.14.127: wrapped in an IIFE — this file is in the fast-boot bundle, where a top-level const would share one
// scope with every other bundled script (scripts/verify-bundle-lexical-safety.js).
(function () {
  // v3.14.142 (Hasan, 2026-12-09): «شعار QND» has its English background now → no QND template is Arabic only.
  // Kept (empty) so a future QND template without an English design can be listed here again.
  const QND_LTR_ARABIC_ONLY = [];

  function isQndLtrBlocked(templateId, lang) {
    const id = String(templateId || '');
    return QND_LTR_ARABIC_ONLY.includes(id) && String(lang || 'ar').toLowerCase() !== 'ar';
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = isQndLtrBlocked;
  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.isQndLtrBlocked = isQndLtrBlocked;
  }
})();
