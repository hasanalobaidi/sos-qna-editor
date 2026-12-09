window.QNA = window.QNA || {};

window.QNA.loadArchivedInfographicIntoEditor = async function loadArchivedInfographicIntoEditor(metadata, state, syncPreview) {
  if (!metadata) return;

  const tpl = (typeof metadata.template === 'string' && metadata.template.endsWith('-story'))
    ? metadata.template.replace(/-story$/, '')
    : (metadata.template || 'infographic-weekly-briefing');
  if (state && (Object.hasOwn(metadata, 'pickedDate') || Object.hasOwn(metadata, 'dateOffset'))) {
    state.pickedDate = metadata.pickedDate || null;
    state.dateOffset = Number.isFinite(Number(metadata.dateOffset)) ? Number(metadata.dateOffset) : 0;
    document.querySelectorAll('.date-quick .chip').forEach(button => {
      button.classList.toggle('is-active', !state.pickedDate && Number(button.dataset.offset) === state.dateOffset);
    });
  }
  if (state && metadata.date) {
    state.archivedInfographicDateSelection = {
      template: tpl,
      pickedDate: state.pickedDate || null,
      dateOffset: Number(state.dateOffset || 0)
    };
  }

  const rawFields = metadata.infographicFields || {};
  let rawStandings = metadata.standings || rawFields.standings;
  if (typeof rawStandings === 'string' && rawStandings.trim()) {
    try {
      rawStandings = JSON.parse(rawStandings);
    } catch (_) {}
  }

  const mergedValues = {
    ...rawFields,
    headline: metadata.headline !== undefined ? metadata.headline : (rawFields.headline || ''),
    card1: metadata.card1 !== undefined ? metadata.card1 : (rawFields.card1 || ''),
    card2: metadata.card2 !== undefined ? metadata.card2 : (rawFields.card2 || ''),
    card3: metadata.card3 !== undefined ? metadata.card3 : (rawFields.card3 || ''),
    card4: metadata.card4 !== undefined ? metadata.card4 : (rawFields.card4 || ''),
    card5: metadata.card5 !== undefined ? metadata.card5 : (rawFields.card5 || ''),
    card6: metadata.card6 !== undefined ? metadata.card6 : (rawFields.card6 || ''),
    speakerCategory: metadata.speakerCategory !== undefined ? metadata.speakerCategory : (rawFields.speakerCategory || ''),
    highlightQuote: metadata.highlightQuote !== undefined ? metadata.highlightQuote : (rawFields.highlightQuote || ''),
    speakerTitle: metadata.speakerTitle !== undefined ? metadata.speakerTitle : (rawFields.speakerTitle || ''),
    speakerName: metadata.speakerName !== undefined ? metadata.speakerName : (rawFields.speakerName || ''),
    speakerRole: metadata.speakerRole !== undefined ? metadata.speakerRole : (rawFields.speakerRole || ''),
    date: metadata.date || rawFields.date || '',
    round: metadata.round !== undefined ? metadata.round : (rawFields.round || ''),
    standings: rawStandings,
    image: metadata.imageUrl || rawFields.image || rawFields.imageUrl || '',
    flagsImage: metadata.flagsImage || rawFields.flagsImage || '',
    backgroundId: metadata.backgroundId || rawFields.backgroundId || '',
    backgroundImage: metadata.backgroundImage || rawFields.backgroundImage || ''
  };

  window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
  window.infographicValuesByTemplate[tpl] = { ...mergedValues };
  window.infographicValues = { ...mergedValues };

  // Switch to the target template and build its UI panels
  if (typeof window.selectGeneralInfographic === 'function') {
    await window.selectGeneralInfographic(tpl);
  } else {
    console.warn('[QNA] Infographic template selector missing while opening archive');
    throw new Error('Infographic template selector is unavailable');
  }
  if (state && (Object.hasOwn(metadata, 'pickedDate') || Object.hasOwn(metadata, 'dateOffset'))
    && typeof window.applyDateState === 'function') window.applyDateState();

  const frame = document.getElementById('previewFrame');
  if (frame && typeof window.QNA.waitForInfographicArchivePreview === 'function') {
    // Supply saved fields to the template's own initializer as well as its live API.
    // The initializer can otherwise replace restored values after the first sync.
    const initialValues = {};
    for (const [key, value] of Object.entries(mergedValues)) {
      // Old archive records may contain large inline photos. The live sync below restores them.
      if (typeof value !== 'string' || value.length < 8000) initialValues[key] = value;
    }
    const params = new URLSearchParams({ v: String(Date.now()), infographicFields: JSON.stringify(window.QNA?.packBuilderPreviewFields?.(initialValues,tpl) || initialValues) });
    frame.src = '/sos-qna-editor/preview/' + encodeURIComponent(tpl) + '?' + params.toString();
    await window.QNA.waitForInfographicArchivePreview(frame, tpl, 8000, '?' + params.toString());
  } else if (frame) {
    console.warn('[QNA] Archived infographic preview wait helper missing');
  }

  // Populate any text input fields currently rendered in DOM
  for (const [key, val] of Object.entries(mergedValues)) {
    const el = document.getElementById('info_field_' + key);
    if (el && val !== undefined && val !== null) {
      el.value = val;
    }
    if (document.getElementById('info_image_preview_' + key)) {
      window.updateInfographicImagePreview?.(key);
    }
  }

  // Populate round input for sports standings if present
  if (mergedValues.round) {
    const roundInput = document.getElementById('standingsRound');
    if (roundInput) {
      roundInput.value = String(mergedValues.round);
    }
  }

  if (mergedValues.date) {
    const dateInput = document.getElementById('manualDateInput');
    if (dateInput) {
      dateInput.value = mergedValues.date;
      dateInput.dispatchEvent(new Event('input'));
    }
  }

  // Sync the iframe preview with the restored template and values
  if (typeof window.syncInfographicFrame === 'function') {
    await window.syncInfographicFrame();
  } else if (typeof syncPreview === 'function') {
    syncPreview();
  }
};
