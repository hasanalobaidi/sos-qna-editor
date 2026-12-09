// v3.11.07 — Hasan (2026-10-17): in the left panel a number and its title are ONE block — the number,
// then its title under it, in the same frame («الرقم 1» + «نص الرقم 1», then «الرقم 2» + …), never all
// numbers first and the titles after. A field whose meta says hiddenWith: '<number key>' (builder
// number groups) is moved, with its label, «⚙️ خيارات» and menu, into the frame of that number.
// Ids are unchanged, so the export, archive and export check read the fields exactly as before.
function groupInfographicTextBoxFields(container, meta) {
  if (!container || !meta || !meta.fields) return;
  for (const [key, field] of Object.entries(meta.fields)) {
    if (!field || !field.hiddenWith || field.hiddenWith === key) continue;
    const lead = container.querySelector('.qna-tbm-field[data-tbm-key="' + CSS.escape(field.hiddenWith) + '"]');
    const own = container.querySelector('.qna-tbm-field[data-tbm-key="' + CSS.escape(key) + '"]');
    if (!lead || !own || own === lead || lead.contains(own)) continue;
    const member = document.createElement('div');
    member.className = 'qna-tbm-field__member';
    member.dataset.tbmKey = key;
    while (own.firstChild) member.append(own.firstChild);
    own.remove();
    lead.append(member);
    lead.classList.add('has-members');
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.groupInfographicTextBoxFields = groupInfographicTextBoxFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = groupInfographicTextBoxFields;
