// v3.11.45 — Under every portrait input of the «عام» builder (right panel): «نمط الصورة» — ⚪ دائرة (default) /
// 👤 تفريغ الأرضية; for the circle: the frame (منقّط / خط متصل / خط مزدوج / خط عريض) and its colour. The «✂️ إزالة
// الخلفية» button of that photo shows only in the cut-out style. Each choice writes <key>Style / <key>Frame /
// <key>FrameColor into window.infographicValues and redraws the preview. `portraits` = the parts' portrait specs.
// v3.11.46: also «موضع الصورة الأفقي» (render-builder-portrait-offset-x.js), circle style only.
function renderBuilderPortraitStyleControls(portraits) {
  const QNA = window.QNA || {};
  const opts = QNA.getBuilderPortraitStyleOptions();
  const v = (window.infographicValues ||= {});
  for (const im of portraits || []) {
    const status = document.getElementById('info_image_status_' + im.key);
    if (!status) { console.warn('[QNA] portrait input missing for', im.key); continue; }
    document.getElementById('info_portrait_style_' + im.key)?.remove();
    const box = document.createElement('div');
    box.id = 'info_portrait_style_' + im.key;
    box.className = 'qna-portrait-style';
    const row = (title, items, valueKey, fallback, isColor) => {
      const r = document.createElement('div');
      r.className = 'qna-portrait-style__row';
      const t = document.createElement('span');
      t.className = 'qna-portrait-style__title';
      t.textContent = title;
      r.append(t);
      for (const it of items) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'qna-portrait-style__btn' + (isColor ? ' is-color' : '');
        b.dataset.value = it.id;
        b.title = it.label;
        b.setAttribute('aria-label', `${title} ${it.label}`);
        if (isColor) b.style.setProperty('--swatch', it.id); else b.textContent = it.label;
        b.classList.toggle('is-active', (v[im.key + valueKey] || fallback) === it.id);
        b.addEventListener('click', () => {
          v[im.key + valueKey] = it.id;
          r.querySelectorAll('.qna-portrait-style__btn').forEach((x) => x.classList.toggle('is-active', x === b));
          sync();
          QNA.pushInfographicBuilderValuesToFrame?.();
        });
        r.append(b);
      }
      return r;
    };
    const styleRow = row('نمط الصورة', opts.styles, 'Style', 'circle', false);
    const frameRow = row('الإطار', opts.frames, 'Frame', 'dotted', false);
    const colorRow = row('لون الإطار', opts.colors, 'FrameColor', '#A7A9AC', true);
    box.append(styleRow, frameRow, colorRow);
    const xRow = typeof QNA.renderBuilderPortraitOffsetX === 'function' ? QNA.renderBuilderPortraitOffsetX(im.key) : null; // v3.11.46
    const sync = () => {
      const circle = (v[im.key + 'Style'] || 'circle') === 'circle';
      frameRow.hidden = !circle;
      colorRow.hidden = !circle;
      if (xRow) xRow.style.display = circle ? 'flex' : 'none'; // the cut-out figure does not move sideways
      // the ✂️ button can be (re)added at any time — hide it by a stylesheet rule, not on the element
      let css = document.getElementById('qnaPortraitStyleCutoutCss');
      if (!css) { css = document.createElement('style'); css.id = 'qnaPortraitStyleCutoutCss'; document.head.append(css); }
      const rule = `#info_cutout_btn_${CSS.escape(im.key)}{display:none!important}`;
      const rules = new Set(css.textContent.split('\n').filter(Boolean));
      if (circle) rules.add(rule); else rules.delete(rule);
      css.textContent = [...rules].join('\n');
    };
    status.after(box);
    sync();
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderBuilderPortraitStyleControls = renderBuilderPortraitStyleControls;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderBuilderPortraitStyleControls;
