// Turns the existing «قائمة قوالب الإنفوجرافيك» box (rendered by
// render-infographics-templates-submenu.js, left untouched) into a collapsible submenu
// «القوالب الجاهزة ▸». Only the template list folds away; the active template's own options
// (e.g. «نمط التوزيع والخلفية السفلية») stay visible. Open/closed is kept in the builder state.
function collapseInfographicsTemplatesSubmenu() {
  const box = document.getElementById('infographicsTemplatesSubmenuBox');
  if (!box) { console.warn('[QNA] ready-made submenu: box missing'); return; }
  if (box.dataset.collapsible === '1') return;
  const header = box.children[0];
  const list = box.children[1];
  if (!header || !list) { console.warn('[QNA] ready-made submenu: unexpected structure'); return; }
  const QNA = window.QNA || {};
  const state = typeof QNA.getInfographicBuilderState === 'function' ? QNA.getInfographicBuilderState() : { readyMadeOpen: false };

  box.dataset.collapsible = '1';
  box.classList.add('infographic-ready-made');
  const title = header.children[0];
  const active = list.querySelector('.infographic-template-submenu-btn.is-active > div > span:last-child');
  if (title) {
    title.textContent = '';
    const caret = document.createElement('span');
    caret.className = 'infographic-ready-made__caret';
    caret.textContent = '◂';
    const label = document.createElement('span');
    label.textContent = '📋 القوالب الجاهزة';
    title.classList.add('infographic-ready-made__title');
    title.appendChild(label);
    if (active && active.textContent) {
      const current = document.createElement('span');
      current.className = 'infographic-ready-made__current';
      current.textContent = active.textContent;
      title.appendChild(current);
    }
    title.appendChild(caret);
  }
  header.classList.add('infographic-ready-made__toggle');
  header.setAttribute('role', 'button');
  header.setAttribute('tabindex', '0');

  const apply = () => {
    box.classList.toggle('is-open', !!state.readyMadeOpen);
    list.hidden = !state.readyMadeOpen;
    // The list carries an inline display:flex, which beats the [hidden] attribute, so hide it inline too.
    list.style.display = state.readyMadeOpen ? 'flex' : 'none';
    header.setAttribute('aria-expanded', state.readyMadeOpen ? 'true' : 'false');
  };
  const toggle = () => { state.readyMadeOpen = !state.readyMadeOpen; apply(); };
  header.addEventListener('click', toggle);
  header.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
  });
  apply();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.collapseInfographicsTemplatesSubmenu = collapseInfographicsTemplatesSubmenu;
}
if (typeof module !== 'undefined' && module.exports) module.exports = collapseInfographicsTemplatesSubmenu;
