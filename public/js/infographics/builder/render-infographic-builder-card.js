// «بناء الإنفوجرافيك» card on the right panel: one button per area (الجزء العلوي / الجزء الأوسط / الجزء السفلي),
// each showing the layout chosen for it. A click opens that area's chooser window.
// Placed at the top of the container, above the «القوالب الجاهزة» submenu.
function renderInfographicBuilderCard(container) {
  if (!container) { console.warn('[QNA] infographic builder card: container missing'); return null; }
  const QNA = window.QNA || {};
  if (typeof QNA.getInfographicBuilderParts !== 'function' || typeof QNA.getInfographicBuilderState !== 'function') {
    console.warn('[QNA] infographic builder card: helpers missing');
    return null;
  }
  const old = document.getElementById('infographicBuilderCard');
  if (old) old.remove();

  const state = QNA.getInfographicBuilderState();
  const card = document.createElement('div');
  card.id = 'infographicBuilderCard';
  card.className = 'infographic-builder-card';

  const head = document.createElement('div');
  head.className = 'infographic-builder-card__head';
  const title = document.createElement('div');
  title.className = 'infographic-builder-card__title';
  title.textContent = '🧩 بناء الإنفوجرافيك';
  const badge = document.createElement('span');
  badge.className = 'infographic-builder-card__badge';
  badge.textContent = 'جديد';
  head.append(title, badge);
  card.appendChild(head);

  const list = document.createElement('div');
  list.className = 'infographic-builder-card__parts';
  QNA.getInfographicBuilderParts().forEach((part) => {
    const chosen = state.choices[part.id];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'infographic-builder-part-btn' + (chosen ? ' is-chosen' : '');
    btn.dataset.part = part.id;

    const icon = document.createElement('span');
    icon.className = 'infographic-builder-part-btn__icon';
    icon.textContent = part.icon;
    const text = document.createElement('span');
    text.className = 'infographic-builder-part-btn__text';
    const name = document.createElement('strong');
    name.textContent = part.nameAr;
    text.append(name);
    const status = document.createElement('span');
    status.className = 'infographic-builder-part-btn__status';
    status.textContent = chosen ? ('✓ ' + (chosen.nameAr || chosen.id)) : 'اختيار ▾'; // v3.11.06

    btn.append(icon, text, status);
    btn.addEventListener('click', () => {
      if (typeof QNA.openInfographicBuilderPartChooser === 'function') QNA.openInfographicBuilderPartChooser(part.id);
      else console.warn('[QNA] infographic builder: chooser missing');
    });
    list.appendChild(btn);
  });
  card.appendChild(list);
  QNA.renderBuilderAddObjects?.(card);

  container.prepend(card);
  QNA.renderGeneralInfographicGuideControls?.(container);
  return card;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderCard = renderInfographicBuilderCard;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderCard;
