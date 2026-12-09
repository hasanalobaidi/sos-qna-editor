// v3.10.97 — «تصريحات / حوارات» | «موضوعات عامة» switch at the top of the builder card.
// Switching keeps the upper and lower parts; a middle part that does not belong to the new
// group is replaced by that group's starting middle part.
// v3.11.06: … goes back to «اختيار» (nothing chosen automatically).
function renderInfographicBuilderGroupSwitch(card) {
  if (!card) return null;
  const old = card.querySelector('.infographic-builder-groups');
  if (old) old.remove();
  const QNA = window.QNA || {};
  const current = QNA.getInfographicBuilderGroup();
  const row = document.createElement('div');
  row.className = 'infographic-builder-groups';
  row.setAttribute('role', 'group');
  for (const [id, label] of [['statements', '👤 تصريحات / حوارات'], ['general', '📊 موضوعات عامة']]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.group = id;
    btn.className = 'infographic-builder-groups__btn' + (id === current ? ' is-active' : '');
    btn.setAttribute('aria-pressed', id === current ? 'true' : 'false');
    btn.textContent = label;
    btn.addEventListener('click', async () => {
      if (id === QNA.getInfographicBuilderGroup() && window.state?.template === 'infographic-builder') return;
      const fetcher = QNA.fetchInfographicBuilderLayouts.unfiltered || QNA.fetchInfographicBuilderLayouts;
      const bodies = await fetcher('body');
      const saved = (window.state?.template === 'infographic-builder' ? window.infographicValues : (window.infographicValuesByTemplate || {})['infographic-builder']) || {};
      const body = bodies.find((b) => b.id === saved.builderBody);
      const fits = body && Array.isArray(body.groups) && (body.groups.includes('all') || body.groups.includes(id));
      const choices = { group: id };
      if (!fits && saved.builderBody) choices.body = ''; // v3.11.06: a middle part of the other group goes back to «اختيار»
      await QNA.activateInfographicBuilder(choices);
    });
    row.append(btn);
  }
  const head = card.querySelector('.infographic-builder-card__head');
  if (head) head.insertAdjacentElement('afterend', row);
  else card.prepend(row);
  return row;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderGroupSwitch = renderInfographicBuilderGroupSwitch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderGroupSwitch;
