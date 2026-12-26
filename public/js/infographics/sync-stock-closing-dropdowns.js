// v3.09.79 — «ختام البورصة»: synchronize mutually exclusive company options across all dropdowns.
// One function per file (QNA rule).

function syncStockClosingDropdowns(controllers, masterCompanies) {
  controllers = Array.isArray(controllers) ? controllers : [];
  masterCompanies = Array.isArray(masterCompanies) ? masterCompanies : [];
  if (controllers.length === 0) return;

  const taken = new Set();
  for (const c of controllers) {
    const val = (c.getValue ? c.getValue() : '').trim();
    if (val && !c.isCustom && masterCompanies.includes(val)) {
      taken.add(val);
    }
  }

  const createOption = (val, text) => {
    if (typeof document !== 'undefined') {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = text;
      return opt;
    }
    return { value: val, textContent: text };
  };

  for (const c of controllers) {
    const rawVal = c.getValue ? c.getValue() : '';
    const currentVal = rawVal.trim();
    const isStandard = masterCompanies.includes(currentVal);
    const select = c.select;
    if (!select) continue;

    select.replaceChildren();
    select.append(createOption('', '-- اختر الشركة --'));

    for (const company of masterCompanies) {
      if ((company === currentVal && !c.isCustom) || !taken.has(company)) {
        select.append(createOption(company, company));
      }
    }

    select.append(createOption('__custom__', '✏️ اسم آخر (كتابة يدوية)...'));

    if (c.isCustom) {
      select.value = '__custom__';
      if (c.customInput) {
        if (typeof document === 'undefined' || document.activeElement !== c.customInput) {
          c.customInput.value = rawVal;
        }
        if (c.customInput.style) c.customInput.style.display = 'block';
      }
    } else if (isStandard && currentVal) {
      select.value = currentVal;
      if (c.customInput && c.customInput.style) c.customInput.style.display = 'none';
    } else if (currentVal) {
      c.isCustom = true;
      select.value = '__custom__';
      if (c.customInput) {
        if (typeof document === 'undefined' || document.activeElement !== c.customInput) {
          c.customInput.value = rawVal;
        }
        if (c.customInput.style) c.customInput.style.display = 'block';
      }
    } else {
      select.value = '';
      if (c.customInput && c.customInput.style) c.customInput.style.display = 'none';
    }
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncStockClosingDropdowns = syncStockClosingDropdowns;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = syncStockClosingDropdowns;
}
