// ═══════════════════════════════════════════════════════════════════════════════
// اتصال معاليه (excellency-call-post) — the single owner of this template's editor UI.
//
// Every label, panel and seeded value for this template is applied from here, so the
// shared editor.js needs one delegation call rather than a set of branches.
//
// Two hard rules, both paid for on اتصال الأمير:
//
//   1. NOTHING here may throw into the caller. The whole body is wrapped, because an
//      inline syncPreview() inside applyTemplateUi() once threw when the preview iframe
//      was not ready — silently skipping every label set after it.
//   2. The preview refresh is DEFERRED, never called inline, so this can never re-enter
//      the caller that invoked it.
//
// Idempotent and cheap: safe to call as often as you like.
// ═══════════════════════════════════════════════════════════════════════════════
window.QNA = window.QNA || {};
window.QNA.applyExcellencyEditorUi = function(state, meta, lang) {
  try {
    if (!state || !window.QNA.isExcellencyCallTemplate
      || !window.QNA.isExcellencyCallTemplate(state.template)) return false;
    const isAr = lang === 'ar';

    const setText = function(selector, text) {
      document.querySelectorAll(selector).forEach(function(el) { el.textContent = text; });
    };

    // Image section — one portrait of the other party, never a multi-image queue
    setText('[data-i18n="photo"]', isAr ? 'صورة الطرف الثاني' : 'Other party photo');
    setText('[data-i18n="dropImage"]', isAr ? 'ضع صورة الطرف الثاني' : 'Place the other party photo');
    setText('[data-i18n="dropImageHint"]',
      isAr ? 'أو اضغط للاختيار · أو الصق من الحافظة' : 'or click to choose · or paste from clipboard');

    // Call text (FileNameBox)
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
    const exTitleEl = document.getElementById('excellencyFieldsTitle');
    if (exTitleEl) exTitleEl.textContent = isAr ? 'الطرف الثاني :' : 'Other party:';

    const exT1LabelEl = document.getElementById('exT1Label');
    if (exT1LabelEl) exT1LabelEl.textContent = isAr ? 'اللقب' : 'Title';
    const exT1InputEl = document.getElementById('exT1Input');
    if (exT1InputEl) exT1InputEl.placeholder = isAr ? 'سعادة الدكتور' : 'Title';

    const exT2LabelEl = document.getElementById('exT2Label');
    if (exT2LabelEl) exT2LabelEl.textContent = isAr ? 'الاسم' : 'Name';
    const exT2InputEl = document.getElementById('exT2Input');
    if (exT2InputEl) exT2InputEl.placeholder = isAr ? 'أيمن الصفدي' : 'Full name';

    const exT3LabelEl = document.getElementById('exT3Label');
    if (exT3LabelEl) exT3LabelEl.textContent = isAr ? 'الصفة الرسمية' : 'Official capacity';
    const exT3InputEl = document.getElementById('exT3Input');
    if (exT3InputEl) exT3InputEl.placeholder = isAr ? 'نائب رئيس الوزراء ووزير الخارجية وشؤون المغتربين في المملكة الأردنية الهاشمية' : 'Official capacity';

    // One portrait only — no multi-select in the file picker
    const fileInput = document.getElementById('fileInput');
    if (fileInput) fileInput.removeAttribute('multiple');

    // The caller lines are deliberately NOT seeded with sample values. Their inputs show
    // grey placeholder hints only — exactly like نص الاتصال — so an editor cannot publish
    // "سعادة الدكتور / أيمن الصفدي" by forgetting to change it. The template renders those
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
    if (window.QNA.applyExcellencyCallPanAvailability) window.QNA.applyExcellencyCallPanAvailability(state);

    return true;
  } catch (err) {
    // A broken label must never take the rest of the editor down with it
    if (window.console && console.warn) console.warn('excellency-call editor UI:', err);
    return false;
  }
};
