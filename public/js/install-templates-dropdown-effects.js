// ============================================================================
// QNA Post Editor — Native Dropdown Menu with Apple Circle Emojis
// Single-function file: Enhances the native <select id="templateSelect"> dropdown menu
// with Apple circle emojis (🔴, 🔵, 🟤, 🟢, 🟣, 🟠, ⚪️) and landline phone icons (☎️).
// 100% native, hyper-fast, fully responsive across all browsers!
// ============================================================================

(function installTemplatesDropdownEffects() {
  if (window.QNA_TEMPLATES_DROPDOWN_INSTALLED) return;
  window.QNA_TEMPLATES_DROPDOWN_INSTALLED = true;

  // Clean up any lingering custom popover elements if present
  const oldPopover = document.getElementById('qnaCustomTemplatePopover');
  if (oldPopover) oldPopover.remove();

  // Category Theme Mappings — Uses Apple circle emojis
  const EXACT_CATEGORY_COLORS = {
    annabi: { emoji: '🔴', nameAr: 'عنابي / محلي / أميري' },
    politics: { emoji: '🔵', nameAr: 'عام' },
    culture: { emoji: '🟤', nameAr: 'ثقافة' },
    economy: { emoji: '🔵', nameAr: 'اقتصاد' },
    misc: { emoji: '🟠', nameAr: 'منوعات' },
    sports: { emoji: '🟢', nameAr: 'رياضة' },
    tech: { emoji: '🟣', nameAr: 'تكنولوجيا' },
    gray: { emoji: '⚪️', nameAr: 'القوالب الرمادية' },
    callAmir: { emoji: '☎️', isCall: true, nameAr: 'اتصال سمو الأمير' },
    callExcellency: { emoji: '☎️', isCall: true, nameAr: 'اتصال معاليه' },
    callGray: { emoji: '☎️', isCall: true, nameAr: 'اتصال رمادي' }
  };

  function getExactCategoryColorObj(optionText, optionValue) {
    const text = (optionText || '').toLowerCase();
    const val = (optionValue || '').toLowerCase();

    if (text.includes('اتصال') || text.includes('call') || val.includes('call')) {
      if (val.includes('amir') || text.includes('أمير')) return EXACT_CATEGORY_COLORS.callAmir;
      if (val.includes('excellency') || text.includes('معالي')) return EXACT_CATEGORY_COLORS.callExcellency;
      return EXACT_CATEGORY_COLORS.callGray;
    }
    if (text.includes('أمير') || text.includes('amir') || val.includes('amir')) return EXACT_CATEGORY_COLORS.annabi;
    if (text.includes('سياسة') || text.includes('عام') || text.includes('politics') || val.includes('general')) return EXACT_CATEGORY_COLORS.politics;
    if (text.includes('ثقافة') || text.includes('culture') || val.includes('culture')) return EXACT_CATEGORY_COLORS.culture;
    if (text.includes('اقتصاد') || text.includes('economy') || val.includes('economy')) return EXACT_CATEGORY_COLORS.economy;
    if (text.includes('منوع') || text.includes('misc') || val.includes('misc')) return EXACT_CATEGORY_COLORS.misc;
    if (text.includes('رياضة') || text.includes('sports') || val.includes('sports')) return EXACT_CATEGORY_COLORS.sports;
    if (text.includes('تكنولوجيا') || text.includes('tech') || val.includes('tech')) return EXACT_CATEGORY_COLORS.tech;
    if (text.includes('محلي') || text.includes('local') || val.includes('local') || text.includes('عنابي')) return EXACT_CATEGORY_COLORS.annabi;
    if (text.includes('رمادي') || text.includes('gray') || val.includes('gray')) return EXACT_CATEGORY_COLORS.gray;

    return EXACT_CATEGORY_COLORS.annabi;
  }

  function updateNativeSelectColorIcons(selectEl) {
    if (!selectEl) return;

    Array.from(selectEl.options).forEach(opt => {
      let text = opt.textContent;
      text = text.replace(/^[🔴🔵🟢🟡🟣🟤⚪️🩵🟠⚫️🔴☎️📞❤️💚💙🤍\s•●]+/, '').trim();
      text = text.replace(/[❤️💚💙🤍🩵🔴🔵🟢🟡🟣🟤⚪️🟠⚫️]/g, '');

      const colorObj = getExactCategoryColorObj(text, opt.value);
      opt.textContent = `${colorObj.emoji}  ${text}`;
    });
  }

  function initNativeAppleCircleDropdown() {
    const selectEl = document.getElementById('templateSelect');
    if (!selectEl) return;

    // Decorate options on load
    updateNativeSelectColorIcons(selectEl);

    // Re-decorate when select changes
    selectEl.addEventListener('change', () => {
      updateNativeSelectColorIcons(selectEl);
    });

    // Observe innerHTML changes to re-decorate dynamically when templates list is loaded
    const observer = new MutationObserver(() => {
      observer.disconnect();
      updateNativeSelectColorIcons(selectEl);
      observer.observe(selectEl, { childList: true });
    });
    observer.observe(selectEl, { childList: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNativeAppleCircleDropdown);
  } else {
    initNativeAppleCircleDropdown();
  }
})();
