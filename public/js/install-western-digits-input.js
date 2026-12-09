// Keeps every text box in the post editor on Western digits, whatever is pasted into it.
//
// QNA publishes 0123456789 in Arabic as in every other language, but a headline copied from a
// wire story or a Word document carries Arabic-Indic (٠١٢٣) or Persian (۰۱۲۳) characters — which
// are different code points, not a font setting, so they survive into the post and the PNG.
//
// ONE delegated listener rather than a handler on each field. The editor has the headline, the
// subtitle, three caller lines for اتصال الأمير and three more for اتصال معاليه, plus whatever is
// added later; hooking each means touching eight and missing the ninth. This also covers fields
// that do not exist yet, which is the same reasoning that put language logging on one delegated
// listener in v2.72.
//
// It runs in the CAPTURE phase, so the value is corrected before the editor's own input handlers
// read it — otherwise the state would take the pasted digits and only the box would be fixed.
//
// The substitution is one character for one, so the selection offsets stay valid and the caret
// does not jump while typing. It rewrites only when something actually changed.
function installWesternDigitsInput() {
  const convert = (value) => (window.QNA && window.QNA.toWesternDigits)
    ? window.QNA.toWesternDigits(value)
    : String(value);

  document.addEventListener('input', (event) => {
    const el = event.target;
    if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA')) return;
    if (el.type && !['text', 'search', 'textarea', ''].includes(el.type.toLowerCase())) return;

    const current = el.value;
    const western = convert(current);
    if (western === current) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    el.value = western;
    // Safe because the length is unchanged: the caret belongs exactly where it was.
    if (start != null) el.setSelectionRange(start, end);
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installWesternDigitsInput = installWesternDigitsInput;
}
