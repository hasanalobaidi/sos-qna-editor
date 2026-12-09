function renderWeeklyBriefingInputs(container, values, onFieldChange) {
  if (!container) return;
  container.innerHTML = '';

  const currentValues = values || {};

  const fieldsConfig = [
    { key: 'speakerCategory', label: 'الصفة / الجهة العليا للمتحدث', type: 'text', rows: 1, default: 'الصفة الصفة الصفة الصفة الصفة الصفة الصفة' },
    { key: 'headline', label: 'العنوان الرئيسي', type: 'textarea', rows: 2, default: 'العنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي' },
    { key: 'highlightQuote', label: 'النص البارز (الاقتباس)', type: 'textarea', rows: 3, default: 'التصريح الأول التصريح الأول\nالتصريح الأول التصريح الأول\nالتصريح الأول' },
    { key: 'speakerTitle', label: 'اللقب', type: 'text', rows: 1, default: 'اللقب' },
    { key: 'speakerName', label: 'اسم المتحدث', type: 'text', rows: 1, default: 'الاسم الاسم الاسم' },
    { key: 'speakerRole', label: 'منصب المتحدث', type: 'textarea', rows: 2, default: 'المنصب المنصب المنصب المنصب\nالمنصب المنصب' },
    { key: 'card1', label: 'البطاقة 1 (أعلى يمين)', type: 'textarea', rows: 2, default: 'التصريح الثاني التصريح الثاني التصريح الثاني التصريح الثاني التصريح الثاني التصريح الثاني' },
    { key: 'card2', label: 'البطاقة 2 (أعلى يسار)', type: 'textarea', rows: 2, default: 'التصريح الثالث التصريح الثالث التصريح الثالث التصريح الثالث التصريح الثالث التصريح الثالث' },
    { key: 'card3', label: 'البطاقة 3 (وسط يمين)', type: 'textarea', rows: 2, default: 'التصريح الرابع التصريح الرابع التصريح الرابع التصريح الرابع التصريح الرابع' },
    { key: 'card4', label: 'البطاقة 4 (وسط يسار)', type: 'textarea', rows: 2, default: 'التصريح الخامس التصريح الخامس التصريح الخامس التصريح الخامس التصريح الخامس التصريح الخامس التصريح الخامس' },
    { key: 'card5', label: 'البطاقة 5 (أسفل وسط)', type: 'textarea', rows: 2, default: 'التصريح السادس التصريح السادس التصريح السادس التصريح السادس التصريح السادس التصريح السادس' }
  ];

  const header = document.createElement('div');
  header.style.cssText = 'padding: 8px 0 14px 0; border-bottom: 1.5px solid rgba(138, 21, 56, 0.15); margin-bottom: 16px;';
  header.innerHTML = '<span style=\"font-weight: bold; color: var(--qna-maroon, #8A1538); font-size: 14.5px;\">📝 حقول نص الإحاطة الأسبوعية</span>';
  container.appendChild(header);

  fieldsConfig.forEach(field => {
    const group = document.createElement('div');
    group.className = 'field-group-infographic';
    group.style.cssText = 'margin-bottom: 14px;';

    const lbl = document.createElement('label');
    lbl.className = 'field-label';
    lbl.style.cssText = 'font-weight: 600; font-size: 12.5px; color: #333333; margin-bottom: 5px; display: block;';
    lbl.textContent = field.label;

    let inputEl;
    const initialVal = currentValues[field.key] !== undefined ? currentValues[field.key] : field.default;

    if (field.type === 'textarea') {
      inputEl = document.createElement('textarea');
      inputEl.rows = field.rows || 2;
    } else {
      inputEl = document.createElement('input');
      inputEl.type = 'text';
    }

    inputEl.id = 'info_field_' + field.key;
    inputEl.className = 'input-infographic';
    inputEl.dir = 'rtl';
    inputEl.value = initialVal;
    inputEl.style.cssText = 'width: 100%; border: 1px solid #d0d0d8; border-radius: 8px; padding: 8px 10px; font-family: inherit; font-size: 13.5px; line-height: 1.4; box-sizing: border-box; transition: border-color 0.15s; resize: vertical;';

    inputEl.addEventListener('input', () => {
      if (typeof onFieldChange === 'function') {
        onFieldChange(field.key, inputEl.value);
      }
    });

    group.appendChild(lbl);
    group.appendChild(inputEl);
    container.appendChild(group);
  });
}

if (typeof window !== 'undefined') {
  window.renderWeeklyBriefingInputs = renderWeeklyBriefingInputs;
  if (!window.QNA) window.QNA = {};
  window.QNA.renderWeeklyBriefingInputs = renderWeeklyBriefingInputs;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { renderWeeklyBriefingInputs };
}
