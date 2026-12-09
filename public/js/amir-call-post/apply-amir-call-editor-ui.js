// ═══════════════════════════════════════════════════════════════════════════════
// اتصال الأمير (amir-call-post) — the single owner of this template's editor UI.
//
// Every label, panel and seeded value for this template is applied from here, so the
// shared editor.js needs one delegation call instead of a dozen scattered branches.
//
// Two hard rules learned from the bugs this replaced:
//
//   1. NOTHING here may throw into the caller. The whole body is wrapped, because in
//      v1.24 an inline syncPreview() call inside applyTemplateUi() could throw when
//      the preview iframe was not ready yet — which silently skipped every label that
//      was set after it, leaving the dropzone reading "ضع صورة واحدة أو أكثر".
//   2. The preview refresh is DEFERRED, never called inline, so this function can never
//      re-enter the caller that invoked it.
//
// It is safe to call as often as you like: it is idempotent and cheap.
// ═══════════════════════════════════════════════════════════════════════════════
window.QNA = window.QNA || {};
window.QNA.applyAmirCallEditorUi = function(state, meta, lang) {
  try {
    if (!state || !window.QNA.isCallTemplate || !window.QNA.isCallTemplate(state.template)) return false;
    const isAr = lang === 'ar';

    const setText = function(selector, text) {
      document.querySelectorAll(selector).forEach(function(el) { el.textContent = text; });
    };

    // Image section — one portrait of the other party, never a multi-image queue
    setText('[data-i18n="photo"]', isAr ? 'صورة الطرف الثاني' : 'Other party photo');
    setText('[data-i18n="dropImage"]', isAr ? 'ضع صورة الطرف الثاني' : 'Place the other party photo');
    setText('[data-i18n="dropImageHint"]',
      isAr ? 'أو اضغط للاختيار · أو الصق من الحافظة' : 'or click to choose · or paste from clipboard');

    // Main text (FileNameBox) — called نص الاتصال in this template
    setText('[data-i18n="headline"]', isAr ? 'نص الاتصال' : 'Call Text');
    setText('[data-i18n="textSize"]', isAr ? 'مقاس نص الاتصال' : 'Call text size');

    const headlineInput = document.getElementById('headlineInput');
    if (headlineInput) {
      headlineInput.placeholder = isAr
        ? 'ضع نص الاتصال هنا ،، استخدم ** ** لتلوين الكلمات بالعنابي'
        : 'Write the call text here — wrap words in ** ** to colour them anabi';
      headlineInput.rows = 6;
      headlineInput.style.minHeight = '140px';
    }

    // Caller inputs (الطرف الثاني)
    const callTitleEl = document.getElementById('callFieldsTitle');
    if (callTitleEl) callTitleEl.textContent = isAr ? 'الطرف الثاني :' : 'Other party:';

    const callT1LabelEl = document.getElementById('callT1Label');
    if (callT1LabelEl) callT1LabelEl.textContent = isAr ? 'اللقب' : 'Title';
    const callT1InputEl = document.getElementById('callT1Input');
    if (callT1InputEl) callT1InputEl.placeholder = isAr ? 'دولة السيد' : 'Title';

    const callT2LabelEl = document.getElementById('callT2Label');
    if (callT2LabelEl) callT2LabelEl.textContent = isAr ? 'الاسم' : 'Name';
    const callT2InputEl = document.getElementById('callT2Input');
    if (callT2InputEl) callT2InputEl.placeholder = isAr ? 'محمد شهباز شريف' : 'Full name';

    const callT3LabelEl = document.getElementById('callT3Label');
    if (callT3LabelEl) callT3LabelEl.textContent = isAr ? 'الصفة الرسمية' : 'Official capacity';
    const callT3InputEl = document.getElementById('callT3Input');
    if (callT3InputEl) callT3InputEl.placeholder = isAr ? 'رئيس وزراء جمهورية باكستان الإسلامية' : 'Official capacity';

    if (typeof window.QNA.applyAmirCallOfficialPositionVisibility === 'function') {
      const contentLang = typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar';
      window.QNA.applyAmirCallOfficialPositionVisibility(state.template, contentLang);
    }

    // One portrait only — no multi-select in the file picker
    const fileInput = document.getElementById('fileInput');
    if (fileInput) fileInput.removeAttribute('multiple');

    // The caller lines are deliberately NOT seeded with sample values. Their inputs show
    // grey placeholder hints only — exactly like نص الاتصال — so an editor cannot publish
    // "دولة السيد / محمد شهباز شريف" by forgetting to change it. The template renders those
    // lines empty until something is typed, so the panel and the post always agree.

    // Centred by default: with no image loaded there is nothing to disturb, so reset the
    // pan to the middle. object-position 50%/50% means the picture always starts centred
    // in its frame.
    if (!state.imageUrl) {
      state.imageX = 50;
      state.imageY = 50;
      const xInput = document.getElementById('imageX');
      const yInput = document.getElementById('imageY');
      if (xInput) xInput.value = 50;
      if (yInput) yInput.value = 50;
    }

    // Only the cropped axis gets a live pan slider
    if (window.QNA.applyAmirCallPanAvailability) window.QNA.applyAmirCallPanAvailability(state);

    return true;
  } catch (err) {
    // A broken label must never take the rest of the editor down with it
    if (window.console && console.warn) console.warn('amir-call editor UI:', err);
    return false;
  }
};
