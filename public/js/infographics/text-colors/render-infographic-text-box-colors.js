// v3.12.04 — Hasan (2026-10-24): «لون النص» and «لون الخلفية» inside the «⚙️ خيارات» menu of every «عام» text that
// has its own background. Each row: 6 house colours (Anabi first), a free colour picker and «↺» (as designed).
// Values <key>TextColor / <key>BgColor ('#RRGGBB', '' = as designed) through setInfographicTextBoxOption, so the
// archive / editable copy / export keep them. The designed colours come from the meta (field.textBackground) or,
// for a part's picture background, from the preview (data-bg-default, set by apply-builder-text-colors.js).
// Nothing here carries data-field (the export reads every [data-field] in the panel as text).
function renderInfographicTextBoxColors(container, meta, key) {
  const field = meta && meta.fields && meta.fields[key];
  const panel = container && container.querySelector('.qna-tbm__panel[data-tbm-key="' + CSS.escape(key) + '"]');
  if (!field || !field.textBackground || !panel) return;
  if (panel.querySelector('.qna-tbc')) return;
  const QNA = window.QNA || {};
  const ltr = meta.orientation === 'ltr';
  const words = ltr
    ? { text: 'Text colour', bg: 'Background colour', reset: '↺', resetTitle: 'As designed', pick: 'Other colour' }
    : { text: 'لون النص', bg: 'لون الخلفية', reset: '↺', resetTitle: 'كما في التصميم', pick: 'لون آخر' };
  const colors = [
    ['#8A1538', ltr ? 'Anabi' : 'عنابي'], ['#FFFFFF', ltr ? 'White' : 'أبيض'], ['#000000', ltr ? 'Black' : 'أسود'],
    ['#4D4D4F', ltr ? 'Dark grey' : 'رمادي غامق'], ['#BEC7CE', ltr ? 'Light grey' : 'رمادي فاتح'], ['#CEA289', ltr ? 'Beige' : 'بيج']
  ];
  const v = () => window.infographicValues || {};
  const ok = (x) => (typeof x === 'string' && /^#[0-9a-f]{6}$/i.test(x) ? x.toUpperCase() : '');
  const previewDefault = () => {
    try {
      const doc = document.getElementById('previewFrame')?.contentDocument;
      return ok(doc?.querySelector('.builder-unit[data-key="' + CSS.escape(key) + '"]')?.dataset.bgDefault || '');
    } catch (error) { return ''; }
  };
  const rows = [];
  const box = document.createElement('div');
  box.className = 'qna-tbc';
  for (const r of [
    { suffix: 'TextColor', label: words.text, base: () => ok(field.textBackground.text) },
    { suffix: 'BgColor', label: words.bg, base: () => ok(field.textBackground.bg) || previewDefault() }
  ]) {
    const row = document.createElement('div');
    row.className = 'qna-tbm__row qna-tbc__row';
    const label = document.createElement('span');
    label.textContent = r.label;
    const list = document.createElement('div');
    list.className = 'qna-tbc__list';
    const store = (hex) => { QNA.setInfographicTextBoxOption(key, r.suffix, hex); paint(); };
    const swatches = colors.map(([hex, name]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'qna-tbc__swatch';
      b.style.background = hex;
      b.title = name;
      b.setAttribute('aria-label', r.label + ': ' + name);
      b.dataset.color = hex;
      b.addEventListener('click', () => store(hex));
      list.append(b);
      return b;
    });
    const pick = document.createElement('input');
    pick.type = 'color';
    pick.className = 'qna-tbc__pick';
    pick.title = words.pick;
    pick.setAttribute('aria-label', r.label + ': ' + words.pick);
    pick.addEventListener('input', () => store(pick.value.toUpperCase()));
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'qna-tbc__reset';
    reset.textContent = words.reset;
    reset.title = words.resetTitle;
    reset.addEventListener('click', () => store(''));
    list.append(pick, reset);
    row.append(label, list);
    box.append(row);
    rows.push({ r, swatches, pick, reset });
  }
  const paint = () => {
    for (const { r, swatches, pick, reset } of rows) {
      const chosen = ok(v()[key + r.suffix]);
      const shown = chosen || r.base();
      for (const s of swatches) s.classList.toggle('is-active', s.dataset.color === shown);
      pick.value = (shown || '#8A1538').toLowerCase();
      pick.classList.toggle('is-active', !!shown && !swatches.some((s) => s.dataset.color === shown));
      reset.disabled = !chosen;
    }
  };
  const extra = panel.querySelector('.qna-tbm__extra');
  if (extra) extra.before(box); else panel.append(box);
  panel.addEventListener('qna-tbm-repaint', paint);
  // a part's picture colour is known only after the preview drew it: repaint when the menu opens
  container.querySelector('.qna-tbm[data-tbm-key="' + CSS.escape(key) + '"] .qna-tbm__toggle')?.addEventListener('click', () => setTimeout(paint, 0));
  paint();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicTextBoxColors = renderInfographicTextBoxColors;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicTextBoxColors;
