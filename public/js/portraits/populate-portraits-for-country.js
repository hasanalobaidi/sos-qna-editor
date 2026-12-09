// Fills the person dropdown for one country, from the library already fetched.
//
// The label is the filename without its extension, which is how these files are named — so the
// picker reads "دونالد ترامب الرئيس الأمريكي" with no mapping table to maintain, and renaming a
// file is how you correct a title.
window.QNA = window.QNA || {};
window.QNA.populatePortraitsForCountry = function populatePortraitsForCountry(country, keepUrl) {
  const personSelect = document.getElementById('portraitPersonSelect');
  if (!personSelect) return;

  const people = (window.QNA.portraitLibrary || {})[country] || [];
  personSelect.length = 1;                        // keep the "choose a person" option
  personSelect.disabled = !people.length;

  for (const person of people) {
    const option = document.createElement('option');
    option.value = person.url;
    option.textContent = person.name;
    personSelect.appendChild(option);
  }
  // Used when the list is rebuilt under a selection that must survive — a background refresh
  // must not silently drop the portrait the editor just chose.
  if (keepUrl) personSelect.value = keepUrl;

  // The faces are drawn from the same list, so they cannot show a different set from the
  // dropdown above them.
  if (typeof window.QNA.renderPortraitThumbnails === 'function') {
    window.QNA.renderPortraitThumbnails(country, personSelect.value);
  }
};
