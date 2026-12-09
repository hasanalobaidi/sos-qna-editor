// Wires the portrait picker: choose a country, choose a person, and their photo becomes the
// post's image.
//
// Placing it goes through `applyImageUrl` — the SAME path an uploaded file and a picked
// government logo take — so the portrait drags, scales, exports and archives with no code of
// its own. Hand-placing it into the template would be a second construction path, which is the
// mistake behind v2.40 and v2.50.
//
// `logoMode` is deliberately NOT set. A portrait is a photograph, not a logo: logo mode
// re-centres and re-fits the image for artwork on a white background, which would crop a face.
//
// Listeners are bound ONCE at start-up and read the selection at click time.
window.QNA = window.QNA || {};
window.QNA.installPortraitPicker = function installPortraitPicker() {
  const countrySelect = document.getElementById('portraitCountrySelect');
  const personSelect = document.getElementById('portraitPersonSelect');
  if (!countrySelect || !personSelect) return;

  countrySelect.addEventListener('change', () => {
    window.QNA.populatePortraitsForCountry(countrySelect.value);
  });

  personSelect.addEventListener('change', async () => {
    const url = personSelect.value;
    if (!url) return;
    const chosen = personSelect.options[personSelect.selectedIndex];

    // Which portrait, and from which country — a bare "image changed" line cannot answer
    // "whose picture went out on that post", which is the question anyone would ask later.
    if (typeof window.QNA.logActivity === 'function') {
      window.QNA.logActivity('portrait_selected', {
        template: (window.QNA.state && window.QNA.state.template) || '',
        portraitCountry: countrySelect.value || '',
        portraitName: chosen ? chosen.textContent : '',
        portraitUrl: url
      });
    }

    // Highlight the chosen face. Driven from the SELECT's handler, so a pick made with the
    // keyboard highlights the same tile a click would.
    if (typeof window.QNA.renderPortraitThumbnails === 'function') {
      window.QNA.renderPortraitThumbnails(countrySelect.value, url);
    }

    if (typeof window.QNA.applyImageUrl === 'function') {
      await window.QNA.applyImageUrl(url, { autoHeight: false });
    }
  });
};
