function installInfographicsDropdown() {
  const templateSelect = document.getElementById('templateSelect');
  if (!templateSelect) return;

  const templatePicker = templateSelect.closest('.template-picker');
  if (!templatePicker) return;

  // Prevent duplicate insertion
  if (document.getElementById('infographicSectionSelect')) return;

  const infoPicker = document.createElement('label');
  infoPicker.className = 'template-picker infographics-picker';
  infoPicker.id = 'infographicsPickerWrap';
  infoPicker.style.cssText = 'display: inline-flex; align-items: center; gap: 8px;';

  const label = document.createElement('span');
  label.className = 'template-picker-label';
  label.id = 'infographicsPickerLabel';
  label.setAttribute('data-i18n', 'infographicsLabel');
  const isEn = (document.documentElement.lang === 'en' || document.body.classList.contains('ui-en'));
  label.textContent = isEn ? 'Infographics:' : 'الانفوجرافيك:';

  const select = document.createElement('select');
  select.id = 'infographicSectionSelect';
  select.setAttribute('aria-label', isEn ? 'Infographics' : 'الانفوجرافيك');

  const sections = [
    { value: 'general', emoji: '🔵', ar: 'عام', en: 'General' },
    { value: 'fixed', emoji: '⚪️', ar: 'الثوابت', en: 'Fixed' },
    { value: 'local', emoji: '🔴', ar: 'المحليات', en: 'Local' },
    { value: 'economy', emoji: '🟡', ar: 'الاقتصاد', en: 'Economy' },
    { value: 'culture', emoji: '🟤', ar: 'الثقافة', en: 'Culture' },
    { value: 'sports', emoji: '🟢', ar: 'الرياضة', en: 'Sports' }
  ];

  sections.forEach(sec => {
    const opt = document.createElement('option');
    opt.value = sec.value;
    opt.dataset.ar = sec.ar;
    opt.dataset.en = sec.en;
    opt.dataset.emoji = sec.emoji;
    opt.textContent = isEn ? `${sec.emoji}  ${sec.en}` : `${sec.emoji}  ${sec.ar}`;
    select.appendChild(opt);
  });
  select.value = 'general';

  infoPicker.appendChild(label);
  infoPicker.appendChild(select);

  // Insert next to the template picker
  templatePicker.parentNode.insertBefore(infoPicker, templatePicker.nextSibling);

  function triggerInfographicSelection(val) {
    if (!val) return;
    if (val === 'fixed') {
      if (typeof window.selectGeneralInfographic === 'function') {
        // v3.13.01: default from get-default-fixed-infographic-id.js («أسعار المعادن اليوم», new template).
        window.selectGeneralInfographic(window.QNA?.getDefaultFixedInfographicId?.() || 'infographic-prayer-times');
      }
      return;
    }

    if (val === 'general') {
      if (typeof window.selectGeneralInfographic === 'function') {
        // v3.10.83: default «عام» template from get-default-general-infographic-id.js («نموذج ١»).
        window.selectGeneralInfographic(window.QNA?.getDefaultGeneralInfographicId?.() || 'infographic-single-statement');
        return;
      }
    } else if (val === 'sports') {
      // «رياضة» -> competition -> template. Nothing is auto-loaded: no infographic is ever a
      // default preview, so the preview only changes once a template is actually chosen.
      const host = document.getElementById('generalInfographicsSection');
      if (host && typeof window.renderSportInfographicsMenu === 'function') {
        host.style.display = '';
        window.renderSportInfographicsMenu(host, window.state?.template || '', window.selectGeneralInfographic);
      }
    } else if (val === 'economy') {
      if (typeof window.selectGeneralInfographic === 'function') {
        window.selectGeneralInfographic('infographic-economy-statement');
      }
    } else if (val === 'local') {
      if (typeof window.selectGeneralInfographic === 'function') {
        window.selectGeneralInfographic('infographic-local-statement');
      }
    } else {
      const secName = select.options[select.selectedIndex]?.text || val;
      alert('قسم «' + secName + '» قيد التجهيز وسيتم إضافة قوالبه قريباً.');
      // v3.13.01: any الثوابت template (old or new), not only «مواقيت الصلاة», keeps «الثوابت» selected.
      const current = window.state?.template;
      const isFixed = current === 'infographic-prayer-times' || !!window.QNA?.findFixedNewTemplate?.(current) || !!window.QNA?.findFixedTemplate?.(current);
      select.value = isFixed ? 'fixed' : 'general';
    }
  }

  // Handle section selection
  select.addEventListener('change', () => {
    triggerInfographicSelection(select.value);
  });

  // Enable selecting the current option even when already selected (e.g. switching back to general)
  let lastInfographicVal = select.value || 'general';
  select.addEventListener('pointerdown', () => {
    lastInfographicVal = select.value || 'general';
    if (!window.state?.template?.startsWith('infographic-')) {
      select.selectedIndex = -1;
    }
  });
  select.addEventListener('blur', () => {
    if (select.selectedIndex === -1) {
      select.value = lastInfographicVal;
    }
  });

  // Ensure templateSelect also triggers smoothly if clicked while in infographic mode
  let lastTemplateVal = templateSelect.value;
  templateSelect.addEventListener('pointerdown', () => {
    lastTemplateVal = templateSelect.value;
    if (window.state?.template?.startsWith('infographic-')) {
      templateSelect.selectedIndex = -1;
    }
  });
  templateSelect.addEventListener('blur', () => {
    if (templateSelect.selectedIndex === -1) {
      templateSelect.value = lastTemplateVal;
    }
  });

  templateSelect.addEventListener('change', () => {
    if (typeof window.applyInfographicsControlsAvailability === 'function') {
      window.applyInfographicsControlsAvailability(templateSelect.value);
    }
  });
}

if (typeof window !== 'undefined') {
  window.installInfographicsDropdown = installInfographicsDropdown;
  if (!window.QNA) window.QNA = {};
  window.QNA.installInfographicsDropdown = installInfographicsDropdown;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { installInfographicsDropdown };
}
