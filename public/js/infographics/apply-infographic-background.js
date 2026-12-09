function applyInfographicBackground(bgIdOrUrl) {
  if (typeof window === 'undefined') return;
  window.infographicValues ||= {};
  const finder = window.findInfographicBackground || (window.QNA && window.QNA.findInfographicBackground);
  const bg = finder ? finder(bgIdOrUrl) : null;
  if (!bg) return;

  window.infographicValues.backgroundImage = bg.url;
  window.infographicValues.backgroundId = bg.id;

  const currentTemplate = window.state?.template;
  if (window.infographicValuesByTemplate && currentTemplate) {
    window.infographicValuesByTemplate[currentTemplate] ||= {};
    window.infographicValuesByTemplate[currentTemplate].backgroundImage = bg.url;
    window.infographicValuesByTemplate[currentTemplate].backgroundId = bg.id;
  }

  const frame = document.getElementById('previewFrame');
  const api = frame?.contentWindow?.QNA;
  if (api) {
    if (typeof api.setBackground === 'function') {
      api.setBackground(bg.url, bg);
    } else if (typeof api.setAll === 'function') {
      api.setAll(window.infographicValues);
    }
  }

  // Update UI selection highlight or select element if present
  const select = document.getElementById('infographicBackgroundSelect');
  if (select && select.value !== bg.id) {
    select.value = bg.id;
  }

  // Sync mode toggle buttons if present
  const btnWith = document.getElementById('btnModeWithLowerImage');
  const btnWithout = document.getElementById('btnModeWithoutLowerImage');
  if (btnWith && btnWithout) {
    const isClean = bg.id === 'clean';
    btnWithout.classList.toggle('is-active', isClean);
    btnWithout.style.background = isClean ? '#8A1538' : '#f5f5f7';
    btnWithout.style.color = isClean ? '#ffffff' : '#333333';
    btnWith.classList.toggle('is-active', !isClean);
    btnWith.style.background = !isClean ? '#8A1538' : '#f5f5f7';
    btnWith.style.color = !isClean ? '#ffffff' : '#333333';
  }
}

if (typeof window !== 'undefined') {
  window.applyInfographicBackground = applyInfographicBackground;
  if (!window.QNA) window.QNA = {};
  window.QNA.applyInfographicBackground = applyInfographicBackground;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyInfographicBackground;
}
