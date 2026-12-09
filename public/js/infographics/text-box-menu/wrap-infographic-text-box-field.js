// v3.11.00 — one framed box per «عام» text field (Hasan 2026-10-17: a border around each text input
// with its «⚙️ خيارات», so the title, its buttons and its text read as one block). Moves the field's
// own elements — menu toggle, label, input, everything up to and including its menu panel (word-limit
// notes, the weekly quote's sliders) — into <div class="qna-tbm-field">. Ids are unchanged.
function wrapInfographicTextBoxField(container, key) {
  if (!container || !key) return;
  const head = container.querySelector('.qna-tbm[data-tbm-key="' + CSS.escape(key) + '"]');
  const panel = container.querySelector('.qna-tbm__panel[data-tbm-key="' + CSS.escape(key) + '"]');
  if (!head || !panel || head.parentElement !== panel.parentElement) { console.warn('[QNA] text box frame: field parts missing', key); return; }
  if (head.parentElement.classList.contains('qna-tbm-field')) return;
  const box = document.createElement('div');
  box.className = 'qna-tbm-field';
  box.dataset.tbmKey = key;
  head.before(box);
  let node = head;
  while (node) {
    const next = node.nextSibling;
    box.append(node);
    if (node === panel) break;
    node = next;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.wrapInfographicTextBoxField = wrapInfographicTextBoxField;
}
if (typeof module !== 'undefined' && module.exports) module.exports = wrapInfographicTextBoxField;
