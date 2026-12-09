// v3.11.16 — The human name of a control in the infographics panels, for the info bot's edit log:
// its <label>, aria-label, title, placeholder, data-field or id — whichever exists first.
function getInfographicControlLabel(el) {
  if (!el) return '';
  const clean = (text) => String(text || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  const tag = el.tagName ? el.tagName.toLowerCase() : '';
  if (tag === 'button' || el.getAttribute('role') === 'button' || tag === 'a') {
    return clean(el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent);
  }
  if (el.id && typeof CSS !== 'undefined' && CSS.escape) {
    const forLabel = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
    if (forLabel && clean(forLabel.textContent)) return clean(forLabel.textContent);
  }
  const wrap = el.closest('label');
  if (wrap) {
    const copy = wrap.cloneNode(true);
    copy.querySelectorAll('input,select,textarea,option').forEach((node) => node.remove());
    if (clean(copy.textContent)) return clean(copy.textContent);
  }
  const own = clean(el.getAttribute('aria-label') || el.getAttribute('title') || el.getAttribute('placeholder'));
  if (own) return own;
  // The heading or caption just before the control (or before one of its 3 nearest wrappers).
  let node = el;
  for (let depth = 0; node && depth < 4; depth += 1, node = node.parentElement) {
    let previous = node.previousElementSibling;
    for (let steps = 0; previous && steps < 3; steps += 1, previous = previous.previousElementSibling) {
      if (/^(INPUT|SELECT|TEXTAREA|BUTTON|SCRIPT|STYLE)$/.test(previous.tagName)) break;
      const text = clean(previous.textContent);
      if (text && text.length <= 60) return text;
    }
  }
  return clean(el.getAttribute('data-field') || el.getAttribute('name') || el.id);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicControlLabel = getInfographicControlLabel;
}
