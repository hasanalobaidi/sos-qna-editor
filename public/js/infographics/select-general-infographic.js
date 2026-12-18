async function selectGeneralInfographic(id) {
  const sportEntry = window.QNA && window.QNA.findSportTemplate ? window.QNA.findSportTemplate(id) : null;
  if (!id || typeof id !== 'string' || !id.startsWith('infographic-')) return;
  if (sportEntry && sportEntry.template.ready === false) return;
  window.QNA = window.QNA || {};
  const selectionSeq = (window.QNA.infographicSelectionSeq || 0) + 1;
  window.QNA.infographicSelectionSeq = selectionSeq;
  window.infographicValuesByTemplate ||= {};
  const previous = window.state?.template;
  if (previous?.startsWith('infographic-')) {
    window.infographicValuesByTemplate[previous] = { ...window.infographicValues };
  } else if (previous && window.QNA && typeof window.QNA.savePostStateSnapshot === 'function') {
    window.QNA.savePostStateSnapshot(window.state);
  }
  let meta;
  try {
    const res = await fetch('/sos-qna-editor/templates/' + id + '/meta.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    meta = await res.json();
  } catch (err) {
    console.warn('[QNA] Failed to load infographic meta.json for ' + id + ':', err);
    if (selectionSeq === window.QNA.infographicSelectionSeq) {
      const currentTpl = window.state && window.state.template;
      if (!currentTpl || !currentTpl.startsWith('infographic-')) {
        window.QNA?.restorePostStateSnapshot?.(window.state);
        if (typeof window.syncPreview === 'function') window.syncPreview();
      }
      const isEn = document.documentElement && document.documentElement.lang === 'en';
      if (typeof window.setStatus === 'function') {
        window.setStatus(
          isEn
            ? 'Could not load infographic template — check internet connection'
            : 'تعذر تحميل قالب الإنفوجرافيك — تحقق من الاتصال بالإنترنت',
          'error'
        );
      }
    }
    return;
  }
  if (selectionSeq !== window.QNA.infographicSelectionSeq) return;
  const defaults = {};
  for (const [key, field] of Object.entries(meta.fields)) defaults[key] = field.default || '';
  if (id === 'infographic-fuel-prices' && typeof window.getInfographicAutoDate === 'function') {
    defaults.month = window.getInfographicAutoDate(id);
  }
  window.infographicValues = { ...defaults, ...window.infographicValuesByTemplate[id] };
  if (id === 'infographic-prayer-times') window.infographicValues.speakerRole = window.formatPrayerSelectedDate(window.infographicValues);
  window.state.template = id;
  window.refreshInfographicAutoDate();
  if (window.loadTemplateRules) await window.loadTemplateRules(id);
  if (selectionSeq !== window.QNA.infographicSelectionSeq) return;
  if (window.applyTemplateUi) window.applyTemplateUi();
  const fixed = meta.section === 'الثوابت';
  const rightSection = document.getElementById('generalInfographicsSection');

  if (sportEntry) {
    window.renderSportInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
  } else if (fixed) {
    window.renderFixedInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
  } else if (meta.section === 'الاقتصاد' || meta.section === 'اقتصاد') {
    window.clearInfographicsMenuContainer?.(rightSection);
    if (typeof window.renderEconomyInfographicsMenu === 'function') {
      window.renderEconomyInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
    }
  } else if (meta.section === 'المحليات' || meta.section === 'محلي') {
    window.clearInfographicsMenuContainer?.(rightSection);
    if (typeof window.renderLocalInfographicsMenu === 'function') {
      window.renderLocalInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
    }
  } else {
    // The «عام» submenu only removes its own box, so clear whatever «الثوابت» or
    // «الرياضة» left behind first - those two menus clear the container themselves.
    window.clearInfographicsMenuContainer?.(rightSection);
    if (typeof window.renderInfographicsTemplatesSubmenu === 'function') {
      window.renderInfographicsTemplatesSubmenu(rightSection, id, window.selectGeneralInfographic);
    } else if (typeof window.renderGeneralInfographicsMenu === 'function') {
      window.renderGeneralInfographicsMenu(rightSection, id, window.selectGeneralInfographic);
    }
  }

  // Render Background Selector in the right panel
  if (typeof window.renderInfographicBackgroundSelector === 'function') {
    window.renderInfographicBackgroundSelector(rightSection, meta);
  }
  // v3.10.83: the «مع / بدون صورة أسفل» buttons were drawn before the default background was set.
  window.QNA?.syncLowerImageModeButtons?.();

  // Render Image Inputs (speaker photos, ministry logo) in the right panel
  window.renderInfographicImageInputs(rightSection, meta);

  if (window.QNA && window.QNA.isMatchStateTemplate && window.QNA.isMatchStateTemplate(id) && window.QNA.renderMatchStatePanel) {
    await window.QNA.renderMatchStatePanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else if (id === 'infographic-sport-standings' && window.QNA && window.QNA.renderStandingsPanel) {
    // Its own panel: club pickers, five inputs per team, computed columns and the sync button.
    await window.QNA.renderStandingsPanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else if (id === 'infographic-gulf-cup-standings' && window.QNA && window.QNA.renderGulfStandingsPanel) {
    await window.QNA.renderGulfStandingsPanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else if (id === 'infographic-mojaz-daily' && window.QNA && window.QNA.renderMojazDailyPanel) {
    window.QNA.renderMojazDailyPanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else if (id === 'infographic-editorials-daily' && window.QNA && window.QNA.renderEditorialsDailyPanel) {
    window.QNA.renderEditorialsDailyPanel(document.getElementById('weeklyBriefingInputsSection'), meta);
  } else {
    window.renderInfographicTextFields(document.getElementById('weeklyBriefingInputsSection'), meta);
    // v3.10.63 — meta-driven size / position sliders and word-limit notes under text fields.
    window.QNA?.renderInfographicTextControls?.(document.getElementById('weeklyBriefingInputsSection'), meta);
    window.QNA?.renderInfographicWordLimitWarnings?.(document.getElementById('weeklyBriefingInputsSection'), meta);
  }
  if (id === 'infographic-prayer-times') window.refreshPrayerDate();
  const section = document.getElementById('infographicSectionSelect');
  if (section) {
    if (sportEntry) {
      section.value = 'sports';
    } else if (fixed) {
      section.value = 'fixed';
    } else if (meta.section === 'المحليات' || meta.section === 'محلي') {
      section.value = 'local';
    } else if (meta.section === 'الاقتصاد' || meta.section === 'اقتصاد') {
      section.value = 'economy';
    } else {
      section.value = 'general';
    }
  }
  window.applyInfographicsControlsAvailability(id);
  // v3.12.08 — «القوالب الجديدة» card (الثوابت, above «تصنيف الثوابت»): wiring only.
  window.QNA?.renderFixedNewTemplatesPanel?.(id, fixed && !sportEntry, window.selectGeneralInfographic);
  // Image sliders and «إظهار الصورة كاملة» only make sense on a template that takes a photo.
  window.QNA?.applyInfographicImageControls?.(meta);
  // A square template must not be letterboxed in the 1080x1350 post preview.
  window.QNA?.applyTemplateCanvasSize?.(meta);
  // Sport standings tables need the wider left panel to fit all data inputs.
  window.QNA?.applySportStandingsPanelWidth?.(id);
  const frame = document.getElementById('previewFrame');
  if (frame) frame.src = '/sos-qna-editor/preview/' + id + '?v=' + Date.now();
  window.QNA?.positionReadyMadeAboveDate?.();
}
window.selectGeneralInfographic = selectGeneralInfographic;
