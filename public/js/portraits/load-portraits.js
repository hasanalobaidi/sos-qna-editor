// Fetches the portrait library and fills the country dropdown, keeping the current selection.
//
// Called at start-up and again when the picker is re-shown, so a portrait synced while the
// editor was open appears without a reload — the same behaviour the logo pickers have.
window.QNA = window.QNA || {};
window.QNA.loadPortraits = async function loadPortraits() {
  const countrySelect = document.getElementById('portraitCountrySelect');
  if (!countrySelect) return;

  let countries = {};
  try {
    const res = await fetch('/api/portraits');
    countries = (await res.json()).countries || {};
  } catch (err) {
    // A failed fetch must leave the picker as it was rather than emptying it: the editor may
    // already have a country chosen, and a portrait already placed is unaffected either way.
    console.error('Portraits could not be loaded:', err);
    return;
  }

  window.QNA.portraitLibrary = countries;
  const previous = countrySelect.value;
  // The chosen PERSON must survive a refresh too. This runs whenever the picker becomes visible
  // — including right after a portrait is placed — so rebuilding the list without restoring the
  // selection snapped the dropdown back to "choose the official" a moment after choosing one.
  // The photo was applied and the picker looked as though it had forgotten. Same rule the logo
  // picker follows by passing its previous value back in.
  const personSelect = document.getElementById('portraitPersonSelect');
  const previousPerson = personSelect ? personSelect.value : '';
  const names = Object.keys(countries).sort((a, b) => a.localeCompare(b, 'ar'));

  countrySelect.length = 1;                       // keep the "choose a country" option
  for (const name of names) {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = `${name} (${countries[name].length})`;
    countrySelect.appendChild(option);
  }
  if (previous && countries[previous]) countrySelect.value = previous;
  if (typeof window.QNA.populatePortraitsForCountry === 'function') {
    window.QNA.populatePortraitsForCountry(countrySelect.value, previousPerson);
  }
};
