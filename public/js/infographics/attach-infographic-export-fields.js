function attachInfographicExportFields(item, state) {
  if (!item) return;
  const templateId = item.template || (state && state.template) || '';
  if (!templateId || !templateId.startsWith('infographic-')) return;

  const baseValues = (typeof window !== 'undefined' && window.infographicValues) ? window.infographicValues : {};
  const values = { ...baseValues, ...(item.infographicFields || {}) };

  // Read latest live values from DOM inputs if in browser environment
  if (typeof document !== 'undefined') {
    // 1. Any input or textarea with an id starting with info_field_
    const infoInputs = document.querySelectorAll('#weeklyBriefingInputsSection [id^="info_field_"], [id^="info_field_"]');
    infoInputs.forEach(el => {
      const key = el.id.replace('info_field_', '');
      if (key && el.value !== undefined) {
        const currencyRate = (templateId === 'infographic-daily-currency' || templateId === 'infographic-currency-rates')
          && /^(buy|sell)(?:_|\d)/.test(key);
        // Currency auto-fill updates state first. A stale sidebar field must not erase it.
        if (!currencyRate || baseValues[key] === undefined || String(baseValues[key]) === el.value) {
          values[key] = el.value;
        } else {
          values[key] = baseValues[key];
        }
      }
    });

    // 2. Any element with a data-field attribute
    const dataInputs = document.querySelectorAll('#weeklyBriefingInputsSection [data-field]');
    dataInputs.forEach(el => {
      const key = el.dataset.field;
      if (key && el.value !== undefined) {
        const currencyRate = (templateId === 'infographic-daily-currency' || templateId === 'infographic-currency-rates')
          && /^(buy|sell)(?:_|\d)/.test(key);
        if (!currencyRate || baseValues[key] === undefined || String(baseValues[key]) === el.value) {
          values[key] = el.value;
        } else {
          values[key] = baseValues[key];
        }
      }
    });

    // Company pickers have a visible select plus an optional text box. Their
    // selected value lives in the controller, not in select.value for custom names.
    if (templateId === 'infographic-stock-closing') {
      const controllers = window.QNA?.stockClosingControllers;
      if (Array.isArray(controllers)) {
        controllers.forEach(controller => {
          if (controller && controller.fieldKey && typeof controller.getValue === 'function') {
            values[controller.fieldKey] = controller.getValue();
          }
        });
      }
    }

    // 3. Sport standings round input
    const roundInput = document.getElementById('standingsRound');
    if (roundInput && roundInput.value !== undefined) {
      values.round = roundInput.value;
    }

    // 4. Manual date input
    const dateInput = document.getElementById('manualDateInput');
    if (dateInput && dateInput.value) {
      values.date = dateInput.value;
    }
  }

  // Preserve sports standings rows
  if (!values.standings && typeof window !== 'undefined' && window.infographicValues && window.infographicValues.standings) {
    values.standings = window.infographicValues.standings;
  }

  // Assign the complete, updated values object
  if (templateId === 'infographic-stock-closing' &&
      !window.QNA?.validateStockClosingExportRows?.(values)) {
    console.warn('[QNA] Stock closing export rows contain sample or unverified rankings.');
  }
  item.infographicFields = { ...values };

  if (typeof window !== 'undefined' && typeof window.getInfographicAutoDate === 'function') {
    if (Object.hasOwn(item.infographicFields, 'date') && !item.infographicFields.date) {
      item.infographicFields.date = window.getInfographicAutoDate(templateId);
    }
  }

  item.flagsImage = values.flagsImage || '';
  item.imageUrl = values.image || values.imageUrl || '';
  item.speakerCategory = values.speakerCategory !== undefined ? values.speakerCategory : '';
  item.headline = values.headline !== undefined ? values.headline : '';
  item.highlightQuote = values.highlightQuote !== undefined ? values.highlightQuote : '';
  item.speakerTitle = values.speakerTitle !== undefined ? values.speakerTitle : (item.speakerTitle || '');
  item.speakerName = values.speakerName !== undefined ? values.speakerName : (item.speakerName || '');
  item.speakerRole = values.speakerRole !== undefined ? values.speakerRole : (item.speakerRole || '');

  if (templateId === 'infographic-prayer-times' && typeof window !== 'undefined' && typeof window.formatPrayerSelectedDate === 'function') {
    item.speakerRole = window.formatPrayerSelectedDate(values);
  }

  for (let i = 1; i <= 6; i++) {
    const k = 'card' + i;
    if (values[k] !== undefined) item[k] = values[k];
  }

  if (typeof window !== 'undefined' && typeof window.filenameFromHeadline === 'function' && item.headline) {
    item.filename = window.filenameFromHeadline(item.headline);
  }
}

if (typeof window !== 'undefined') {
  window.attachInfographicExportFields = attachInfographicExportFields;
  if (!window.QNA) window.QNA = {};
  window.QNA.attachInfographicExportFields = attachInfographicExportFields;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { attachInfographicExportFields };
}
