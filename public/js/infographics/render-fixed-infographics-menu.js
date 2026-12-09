function renderFixedInfographicsMenu(container, activeId, onSelect) {
  if (!container) return;
  container.replaceChildren();

  const categories = (window.QNA && typeof window.QNA.getFixedCategories === 'function')
    ? window.QNA.getFixedCategories()
    : ((window.QNA && window.QNA.fixedInfographicsCategories) || []);

  const found = (window.QNA && typeof window.QNA.findFixedTemplate === 'function')
    ? window.QNA.findFixedTemplate(activeId)
    : null;

  const activeCategory = found ? found.category : (categories[0] || { id: 'daily', titleAr: 'الثوابت اليومية', templates: [] });

  const categoryLabel = document.createElement('label');
  categoryLabel.textContent = 'تصنيف الثوابت';
  categoryLabel.htmlFor = 'fixedPeriodicitySelect';

  const categorySelect = document.createElement('select');
  categorySelect.id = 'fixedPeriodicitySelect';
  categorySelect.style.cssText = 'width:100%;padding:10px;margin-top:10px;border:1px solid #8A1538;border-radius:8px;background:white;color:#8A1538;font:inherit';

  for (const cat of categories) {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = `${cat.emoji || ''} ${cat.titleAr}`.trim();
    categorySelect.append(opt);
  }
  categorySelect.value = activeCategory.id;

  const templateLabel = document.createElement('label');
  templateLabel.htmlFor = 'fixedInfographicTemplateSelect';
  templateLabel.style.cssText = 'display:block;margin-top:14px';

  const templateSelect = document.createElement('select');
  templateSelect.id = 'fixedInfographicTemplateSelect';
  templateSelect.style.cssText = categorySelect.style.cssText;

  const note = document.createElement('div');
  note.id = 'fixedTemplateNote';
  note.style.cssText = 'margin-top:8px;font-size:13px;color:#8A1538;display:none';

  function fillTemplates(categoryId) {
    const cat = categories.find(c => c.id === categoryId) || categories[0];
    templateLabel.textContent = 'قوالب «' + cat.titleAr + '»';
    templateSelect.replaceChildren();

    const isCurrentCategory = (found && found.category.id === cat.id);
    if (!isCurrentCategory) {
      const blank = document.createElement('option');
      blank.value = '';
      blank.textContent = '— اختر القالب —';
      templateSelect.append(blank);
    }

    for (const tpl of (cat.templates || [])) {
      const opt = document.createElement('option');
      opt.value = tpl.id;
      opt.textContent = tpl.ready === false ? tpl.titleAr + ' (قيد التجهيز)' : tpl.titleAr;
      templateSelect.append(opt);
    }

    if (isCurrentCategory) {
      const baseId = (window.QNA && typeof window.QNA.getBaseArabicTemplateId === 'function')
        ? (window.QNA.getBaseArabicTemplateId(activeId) || activeId)
        : activeId;
      templateSelect.value = baseId;
    } else {
      templateSelect.value = '';
    }
    note.style.display = 'none';
  }

  fillTemplates(activeCategory.id);

  categorySelect.addEventListener('change', () => {
    fillTemplates(categorySelect.value);
  });

  templateSelect.addEventListener('change', () => {
    const id = templateSelect.value;
    if (!id) return;
    const item = (window.QNA && typeof window.QNA.findFixedTemplate === 'function')
      ? window.QNA.findFixedTemplate(id)
      : null;
    if (item && item.template.ready === false) {
      note.textContent = 'قالب «' + item.template.titleAr + '» قيد التجهيز وسيُضاف قريباً.';
      note.style.display = 'block';
      templateSelect.value = '';
      return;
    }
    note.style.display = 'none';
    if (typeof onSelect === 'function') onSelect(id);
  });

  container.append(categoryLabel, categorySelect, templateLabel, templateSelect, note);
}

window.renderFixedInfographicsMenu = renderFixedInfographicsMenu;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { renderFixedInfographicsMenu };
}
