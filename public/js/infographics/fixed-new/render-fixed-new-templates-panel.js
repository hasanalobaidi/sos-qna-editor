// v3.12.08 — «القوالب الجديدة» card for الثوابت. v3.12.09: titled «القوالب الجديدة بدءًا من ١ نوفمبر» and placed BELOW the
// current card («القوالب الحالية», heading added by add-current-fixed-templates-title.js), above the date card.
// Same look and behaviour as the «تصنيف الثوابت» card: first dropdown اليومي / الأسبوعي / الشهري,
// second dropdown the templates of that group. Choosing a template opens it through the normal
// selectGeneralInfographic path. Called on every infographic selection with isFixed = the opened
// template is a الثوابت one; the card is built once and refreshed, never duplicated.
// One function per file (Rule A1).

function renderFixedNewTemplatesPanel(activeId, isFixed, onSelect) {
  const host = document.getElementById('generalInfographicsSection');
  if (!host || !host.parentNode) {
    console.warn('[QNA] «القوالب الجديدة»: #generalInfographicsSection missing');
    return;
  }
  let panel = document.getElementById('fixedNewTemplatesPanel');
  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'fixedNewTemplatesPanel';
    panel.className = 'field';
    panel.style.cssText = 'border:1px solid #8A1538;border-radius:12px;padding:16px;margin-bottom:20px';
  }
  if (!panel.parentNode) host.before(panel); // v3.13.00: above the current card
  window.QNA?.placeFixedNewPanel?.();
  panel.dataset.fixed = isFixed ? '1' : '0';
  window.QNA?.installFixedNewPanelVisibilityWatch?.();
  if (!isFixed) {
    window.QNA?.applyFixedNewPanelVisibility?.();
    return;
  }
  window.QNA?.addCurrentFixedTemplatesTitle?.();
  // v3.13.00 — «القوالب الحالية» closed by default, «لا تستخدم» (apply-current-fixed-templates-collapse.js).
  window.QNA?.applyCurrentFixedTemplatesCollapse?.();

  const categories = (window.QNA && window.QNA.fixedNewTemplatesCategories) || [];
  const found = window.QNA?.findFixedNewTemplate?.(activeId) || null;
  const selectCss = 'width:100%;padding:10px;margin-top:10px;border:1px solid #8A1538;border-radius:8px;background:white;color:#8A1538;font:inherit';

  const title = document.createElement('div');
  title.textContent = 'القوالب الجديدة بدءًا من ١ نوفمبر';
  title.style.cssText = 'font-weight:700;color:#8A1538;margin-bottom:10px';

  const categoryLabel = document.createElement('label');
  categoryLabel.textContent = 'التصنيف';
  categoryLabel.htmlFor = 'fixedNewCategorySelect';

  const categorySelect = document.createElement('select');
  categorySelect.id = 'fixedNewCategorySelect';
  categorySelect.style.cssText = selectCss;
  for (const cat of categories) {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = (cat.emoji ? cat.emoji + ' ' : '') + cat.titleAr;
    categorySelect.append(opt);
  }
  const keepCategory = panel.dataset.category && categories.some(c => c.id === panel.dataset.category);
  categorySelect.value = found ? found.category.id : (keepCategory ? panel.dataset.category : (categories[0] ? categories[0].id : ''));

  const templateLabel = document.createElement('label');
  templateLabel.htmlFor = 'fixedNewTemplateSelect';
  templateLabel.style.cssText = 'display:block;margin-top:14px';

  const templateSelect = document.createElement('select');
  templateSelect.id = 'fixedNewTemplateSelect';
  templateSelect.style.cssText = selectCss;

  const note = document.createElement('div');
  note.style.cssText = 'margin-top:8px;font-size:13px;color:#8A1538;display:none';

  const fill = () => {
    const cat = categories.find(c => c.id === categorySelect.value) || categories[0];
    panel.dataset.category = cat ? cat.id : '';
    templateSelect.replaceChildren();
    if (!cat) return;
    templateLabel.textContent = 'قوالب «' + cat.titleAr + '»';
    const list = cat.templates || [];
    const blank = document.createElement('option');
    blank.value = '';
    blank.textContent = list.length ? '— اختر القالب —' : 'لا توجد قوالب بعد';
    templateSelect.append(blank);
    for (const tpl of list) {
      const opt = document.createElement('option');
      opt.value = tpl.id;
      opt.textContent = tpl.ready === false ? tpl.titleAr + ' (قيد التجهيز)' : tpl.titleAr;
      templateSelect.append(opt);
    }
    templateSelect.disabled = !list.length;
    templateSelect.value = (found && found.category.id === cat.id) ? found.template.id : '';
    note.style.display = 'none';
  };
  fill();

  categorySelect.addEventListener('change', fill);
  templateSelect.addEventListener('change', () => {
    const id = templateSelect.value;
    if (!id) return;
    const item = window.QNA?.findFixedNewTemplate?.(id);
    if (item && item.template.ready === false) {
      note.textContent = 'قالب «' + item.template.titleAr + '» قيد التجهيز وسيُضاف قريباً.';
      note.style.display = 'block';
      templateSelect.value = '';
      return;
    }
    if (typeof onSelect === 'function') onSelect(id);
  });

  panel.replaceChildren(title, categoryLabel, categorySelect, templateLabel, templateSelect, note);
  // v3.12.13 — the title is a toggle button (apply-fixed-new-panel-collapse.js); v3.13.00: open by default.
  window.QNA?.applyFixedNewPanelCollapse?.(panel, !!found);
  window.QNA?.applyFixedNewPanelVisibility?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderFixedNewTemplatesPanel = renderFixedNewTemplatesPanel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderFixedNewTemplatesPanel;
