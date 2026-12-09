// Flips the dir attribute on the editor's own post-text inputs so that typing
// English feels native: the caret starts on the correct side and trailing
// punctuation lands where the writer expects.
//
// Only fields whose value ends up printed on the post are touched. Interface
// inputs (search boxes, the X-post URL, email fields) keep their own direction,
// which is why the list is explicit rather than a blanket querySelectorAll.
function applyContentLanguageToInputs(contentLang) {
  const dir = window.QNA && window.QNA.isLtrContent && window.QNA.isLtrContent(contentLang)
    ? 'ltr'
    : 'rtl';

  const postTextInputIds = [
    'headlineInput',
    't2Input',
    'callT1Input',
    'callT2Input',
    'callT3Input',
    'exT1Input',
    'exT2Input',
    'exT3Input'
  ];

  postTextInputIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.dir = dir;
    el.style.textAlign = dir === 'ltr' ? 'left' : 'right';
  });

  const generatedSection = document.getElementById('generatedFieldsSection');
  if (generatedSection) {
    generatedSection.querySelectorAll('textarea, input[type="text"]').forEach(el => {
      el.dir = dir;
      el.style.textAlign = dir === 'ltr' ? 'left' : 'right';
    });
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyContentLanguageToInputs = applyContentLanguageToInputs;
}
