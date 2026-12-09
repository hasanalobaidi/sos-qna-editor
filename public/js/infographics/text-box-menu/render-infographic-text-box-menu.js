// v3.10.99 — «⚙️ خيارات» drop-down menu for ONE «عام» text box (Hasan 2026-10-17: one menu per
// title / text box with show / hide, position and box size — closed by default, used only when needed).
//   toggle  (before the label)  «⚙️ خيارات ▾» + a badge while the box is hidden («🚫 مخفي») or adjusted («✎ معدّل»)
//   panel   (after the input)   show / hide · box size · horizontal · vertical · «↺ الافتراضي»
// Values: <key>Hidden ('1' / ''), <key>BoxSize (%), <key>BoxX / <key>BoxY (px) — '' = template default.
// A field that already has its own sliders (meta "textControls", e.g. the weekly quote) keeps them:
// the installer moves them into this panel's .qna-tbm__extra slot and no second size / position set is added.
// Nothing here carries data-field (the export reads every [data-field] in the panel as text).
function renderInfographicTextBoxMenu(container, meta, key) {
  const field = meta && meta.fields && meta.fields[key];
  const input = container && container.querySelector('#info_field_' + CSS.escape(key));
  const label = container && container.querySelector('label[for="info_field_' + CSS.escape(key) + '"]');
  if (!field || !input || !label) { console.warn('[QNA] text box menu: field missing', key); return; }
  if (container.querySelector('.qna-tbm[data-tbm-key="' + CSS.escape(key) + '"]')) return;
  const QNA = window.QNA || {};
  const w = QNA.getInfographicTextBoxMenuWords(meta.orientation === 'ltr');
  const v = () => window.infographicValues || {};
  const openKey = (window.state?.template || '') + ':' + key;
  QNA._textBoxMenuOpen ||= new Set();

  const head = document.createElement('div');
  head.className = 'qna-tbm';
  head.dataset.tbmKey = key;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'qna-tbm__toggle';
  const badge = document.createElement('span');
  badge.className = 'qna-tbm__badge';
  head.append(badge, toggle);

  const panel = document.createElement('div');
  panel.className = 'qna-tbm__panel';
  panel.dataset.tbmKey = key;
  panel.hidden = !QNA._textBoxMenuOpen.has(openKey);

  const visRow = document.createElement('div');
  visRow.className = 'qna-tbm__row';
  const visLabel = document.createElement('span');
  visLabel.textContent = w.visibility;
  const vis = document.createElement('button');
  vis.type = 'button';
  vis.className = 'qna-tbm__vis';
  vis.dataset.hideField = key;
  visRow.append(visLabel, vis);
  panel.append(visRow);

  const sliders = [];
  if (!field.textControls) {
    for (const s of [
      { suffix: 'BoxSize', label: w.size, min: 60, max: 150, base: 100, unit: '%' },
      { suffix: 'BoxX', label: w.x, min: -200, max: 200, base: 0, unit: 'px' },
      { suffix: 'BoxY', label: w.y, min: -200, max: 200, base: 0, unit: 'px' }
    ]) {
      const row = document.createElement('div');
      row.className = 'qna-tbm__row';
      const l = document.createElement('label');
      l.textContent = s.label;
      l.htmlFor = 'info_tbm_' + key + s.suffix;
      const r = document.createElement('input');
      r.type = 'range';
      r.id = 'info_tbm_' + key + s.suffix;
      r.dataset.tbmField = key;
      r.dataset.tbmControl = s.suffix;
      r.min = String(s.min); r.max = String(s.max); r.step = '1'; r.dir = 'ltr';
      r.title = w.dbl;
      const out = document.createElement('span');
      out.className = 'qna-tbm__out';
      const read = () => { const n = Number(v()[key + s.suffix]); return v()[key + s.suffix] === '' || v()[key + s.suffix] == null || !Number.isFinite(n) ? s.base : n; };
      const store = (n) => QNA.setInfographicTextBoxOption(key, s.suffix, n === s.base ? '' : n);
      r.addEventListener('input', () => { store(Number(r.value)); paint(); });
      r.addEventListener('dblclick', () => { r.value = String(s.base); store(s.base); paint(); });
      row.append(l, r, out);
      panel.append(row);
      sliders.push({ s, r, out, read });
    }
  }
  const extra = document.createElement('div');
  extra.className = 'qna-tbm__extra';
  const foot = document.createElement('div');
  foot.className = 'qna-tbm__foot';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'qna-tbm__reset';
  reset.textContent = w.reset;
  const hint = document.createElement('span');
  hint.className = 'qna-tbm__hint';
  hint.textContent = w.hint;
  foot.append(reset, hint);
  panel.append(extra, foot);

  const isHidden = () => v()[key + 'Hidden'] === '1' || v()[key + 'Hidden'] === true;
  const isAdjusted = () => {
    const off = (s, base) => { const x = v()[key + s]; return x !== undefined && x !== null && x !== '' && Number(x) !== base; };
    return off('BoxSize', 100) || off('BoxX', 0) || off('BoxY', 0)
      || (field.textControls ? off('Scale', 100) || off('X', 0) || off('Y', 0) : false);
  };
  const paint = () => {
    const hidden = isHidden();
    const adjusted = isAdjusted();
    toggle.textContent = w.menu + (panel.hidden ? ' ▾' : ' ▴');
    toggle.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
    badge.textContent = hidden ? w.hidden : (adjusted ? w.changed : '');
    badge.hidden = !hidden && !adjusted;
    badge.classList.toggle('is-hidden', hidden);
    vis.textContent = hidden ? w.hidden : w.shown;
    vis.classList.toggle('is-hidden', hidden);
    vis.setAttribute('aria-pressed', hidden ? 'true' : 'false');
    input.classList.toggle('qna-text-input-hidden', hidden);
    label.classList.toggle('qna-text-label-hidden', hidden);
    for (const x of sliders) {
      const n = x.read();
      x.r.value = String(n);
      x.out.textContent = x.s.unit === '%' ? n + '%' : (n > 0 ? '+' : '') + n + ' px';
    }
  };

  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    if (panel.hidden) QNA._textBoxMenuOpen.delete(openKey); else QNA._textBoxMenuOpen.add(openKey);
    paint();
  });
  vis.addEventListener('click', () => {
    QNA.setInfographicTextBoxOption(key, 'Hidden', isHidden() ? '' : '1');
    label.closest('section, div')?.querySelectorAll('.qna-export-missing').forEach((el) => el.classList.remove('qna-export-missing'));
    paint();
  });
  reset.addEventListener('click', () => {
    for (const s of ['Hidden', 'BoxSize', 'BoxX', 'BoxY']) QNA.setInfographicTextBoxOption(key, s, '');
    // The template's own sliders reset themselves on double-click (render-infographic-text-controls.js).
    extra.querySelectorAll('input[type="range"]').forEach((r) => r.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })));
    paint();
  });
  extra.addEventListener('input', () => paint());
  panel.addEventListener('qna-tbm-repaint', () => paint());

  label.before(head);
  input.after(panel);
  paint();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicTextBoxMenu = renderInfographicTextBoxMenu;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicTextBoxMenu;
