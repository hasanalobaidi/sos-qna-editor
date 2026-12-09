// v3.10.98 — the export / server render / archive preview open the template from the URL and never
// call setAll(), so the hidden boxes are read from `infographicFields` here (after the page's own
// values are in place, and once more on load for templates that fill boxes late).
function installInfographicHiddenTextsFromUrl() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  let fields = null;
  try {
    const raw = new URLSearchParams(location.search).get('infographicFields');
    fields = raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn('[QNA] hidden texts: infographicFields could not be read', e);
    return;
  }
  if (!fields || typeof fields !== 'object') return;
  // v3.10.99: position / size of the «⚙️ خيارات» menu travel the same way.
  const apply = () => { window.applyInfographicHiddenTexts?.(fields); window.applyInfographicTextBoxLayout?.(fields); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, { once: true });
  else apply();
  window.addEventListener('load', apply, { once: true });
}

installInfographicHiddenTextsFromUrl();
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicHiddenTextsFromUrl;
