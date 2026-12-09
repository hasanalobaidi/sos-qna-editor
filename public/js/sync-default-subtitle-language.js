// Translates the subtitle when the content language flips - but only when it is
// still the untouched default.
//
// A subtitle the editor actually typed is their words and must survive the
// switch; replacing it would silently destroy work. So the swap only happens
// when the current value is empty or is exactly the other language's default,
// which is the only case where the text is ours rather than theirs.
function syncDefaultSubtitleLanguage(nextLang) {
  const defaults = ['Preliminary', 'التمهيدي', 'Préliminaire', 'Vorläufig', 'Preliminar', 'Предварительно'];
  const input = document.getElementById('t2Input');
  const current = String((input && input.value) || '').trim();

  if (current && !defaults.includes(current)) return null;

  const next = window.QNA.getDefaultSubtitleText(nextLang);
  if (input) {
    input.placeholder = next;
    input.value = '';
  }
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncDefaultSubtitleLanguage = syncDefaultSubtitleLanguage;
}
