// v3.09.79 — «ختام البورصة»: construct a styled company picker container with dropdown and custom input.
// One function per file (QNA rule).

function buildStockClosingCompanyField(fieldKey, initialValue, onCommit, masterCompanies) {
  initialValue = initialValue || '';
  onCommit = typeof onCommit === 'function' ? onCommit : () => {};
  masterCompanies = Array.isArray(masterCompanies) ? masterCompanies : [];

  const wrapper = document.createElement('div');
  wrapper.className = 'qna-stock-company-picker';
  wrapper.style.cssText = 'margin-bottom: 8px; width: 100%;';

  const select = document.createElement('select');
  select.id = 'info_field_' + fieldKey;
  select.dataset.field = fieldKey;
  select.dir = 'rtl';
  select.style.cssText = 'width: 100%; padding: 8px 10px; border: 1.5px solid #8A1538; border-radius: 8px; background: #ffffff; color: #111; font: inherit; font-weight: bold; cursor: pointer;';

  const customInput = document.createElement('input');
  customInput.type = 'text';
  customInput.placeholder = 'اكتب اسم الشركة يدوياً...';
  customInput.dir = 'rtl';
  customInput.style.cssText = 'display: none; width: 100%; box-sizing: border-box; margin-top: 6px; padding: 7px 10px; border: 1.5px dashed #8A1538; border-radius: 6px; background: #fff8fa; font: inherit;';

  let currentValue = initialValue || '';
  let isCustom = !!(currentValue && !masterCompanies.includes(currentValue.trim()));

  const controller = {
    wrapper,
    select,
    customInput,
    fieldKey,
    get isCustom() {
      return isCustom;
    },
    set isCustom(val) {
      isCustom = !!val;
    },
    getValue: () => currentValue,
    setValue: (val) => {
      currentValue = val || '';
      if (currentValue && !masterCompanies.includes(currentValue.trim())) {
        isCustom = true;
        select.value = '__custom__';
        customInput.value = currentValue;
        customInput.style.display = 'block';
      } else if (currentValue) {
        isCustom = false;
        select.value = currentValue.trim();
        customInput.style.display = 'none';
      } else if (!isCustom) {
        select.value = '';
        customInput.style.display = 'none';
      }
    }
  };

  if (isCustom) {
    customInput.value = currentValue;
    customInput.style.display = 'block';
  }

  select.addEventListener('change', () => {
    if (select.value === '__custom__') {
      isCustom = true;
      customInput.style.display = 'block';
      customInput.focus();
      currentValue = customInput.value;
    } else if (select.value === '') {
      isCustom = false;
      customInput.style.display = 'none';
      customInput.value = '';
      currentValue = '';
    } else {
      isCustom = false;
      customInput.style.display = 'none';
      currentValue = select.value;
    }
    onCommit(controller);
  });

  customInput.addEventListener('input', () => {
    currentValue = customInput.value;
    onCommit(controller);
  });

  wrapper.append(select, customInput);
  return controller;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildStockClosingCompanyField = buildStockClosingCompanyField;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = buildStockClosingCompanyField;
}
