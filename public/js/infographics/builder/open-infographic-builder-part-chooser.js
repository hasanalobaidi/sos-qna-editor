// Chooser window for one builder area: a grid of that area's layouts (thumbnails).
// Picking one records it in the builder state, refreshes the builder card and fires
// `qna:infographic-builder-change` so later steps (canvas, panels) can react.
// Close with ✕, Esc or a click outside the window.
async function openInfographicBuilderPartChooser(partId) {
  const QNA = window.QNA || {};
  const parts = typeof QNA.getInfographicBuilderParts === 'function' ? QNA.getInfographicBuilderParts() : [];
  const part = parts.find((p) => p.id === partId);
  if (!part) { console.warn('[QNA] infographic builder chooser: unknown area', partId); return; }
  const state = QNA.getInfographicBuilderState();

  const previous = document.getElementById('infographicBuilderChooser');
  if (previous) previous.remove();

  const overlay = document.createElement('div');
  overlay.id = 'infographicBuilderChooser';
  overlay.className = 'infographic-builder-chooser';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.dir = 'rtl';

  const box = document.createElement('div');
  box.className = 'infographic-builder-chooser__box';

  const header = document.createElement('div');
  header.className = 'infographic-builder-chooser__header';
  const title = document.createElement('div');
  title.className = 'infographic-builder-chooser__title';
  title.textContent = `${part.icon} اختر تصميم ${part.nameAr}`;
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'infographic-builder-chooser__close';
  close.setAttribute('aria-label', 'إغلاق');
  close.textContent = '✕';
  header.append(title, close);

  const hint = document.createElement('div');
  hint.className = 'infographic-builder-chooser__hint';
  hint.textContent = part.hintAr;

  const grid = document.createElement('div');
  grid.className = 'infographic-builder-chooser__grid';
  grid.textContent = 'جارٍ التحميل…';

  box.append(header, hint, grid);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  const onKey = (event) => { if (event.key === 'Escape') shut(); };
  const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  close.addEventListener('click', shut);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) shut(); });
  document.addEventListener('keydown', onKey);

  const layouts = typeof QNA.fetchInfographicBuilderLayouts === 'function'
    ? await QNA.fetchInfographicBuilderLayouts(part.id) : [];
  if (!overlay.isConnected) return;
  grid.textContent = '';

  if (!layouts.length) {
    const empty = document.createElement('div');
    empty.className = 'infographic-builder-chooser__empty';
    empty.textContent = `لا توجد تصاميم لـ«${part.nameAr}» بعد — ستُضاف من العينات الأولى.`;
    grid.appendChild(empty);
    return;
  }

  const current = state.choices[part.id];
  layouts.forEach((layout) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'infographic-builder-chooser__tile' + (current && current.id === layout.id ? ' is-active' : '');
    tile.dataset.layout = layout.id;
    if (layout.thumb) {
      const img = document.createElement('img');
      img.src = layout.thumb;
      img.alt = '';
      img.loading = 'lazy';
      tile.appendChild(img);
    }
    const label = document.createElement('span');
    label.textContent = layout.nameAr || layout.id;
    tile.appendChild(label);
    tile.addEventListener('click', () => {
      state.choices[part.id] = { id: layout.id, nameAr: layout.nameAr || layout.id };
      shut();
      const card = document.getElementById('infographicBuilderCard');
      if (card && card.parentElement && typeof QNA.renderInfographicBuilderCard === 'function') {
        QNA.renderInfographicBuilderCard(card.parentElement);
      }
      document.dispatchEvent(new CustomEvent('qna:infographic-builder-change', {
        detail: { part: part.id, layout: layout.id, choices: Object.assign({}, state.choices) }
      }));
    });
    grid.appendChild(tile);
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openInfographicBuilderPartChooser = openInfographicBuilderPartChooser;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openInfographicBuilderPartChooser;
