// Draws the chosen country's portraits as clickable faces under the dropdown.
//
// WHY NOT IN THE DROPDOWN ITSELF: a native <select> renders its options as plain text. Browsers
// will not draw an image inside an <option>, and replacing the select with a custom widget would
// cost the keyboard behaviour, the screen-reader behaviour and the "type a letter to jump" that
// come free with it. So the select stays and the faces sit beside it, in sync both ways.
//
// Choosing an official by NAME is the hard part of this picker: several countries have two, the
// names are long, and an editor in a hurry recognises a face faster than a title. That is the
// whole reason for this.
//
// Clicking a face drives the SELECT rather than applying the picture directly — the select's
// change handler already places the portrait, logs it and keeps the selection. Two paths that
// both place a picture would drift the moment one of them is changed.
window.QNA = window.QNA || {};
window.QNA.renderPortraitThumbnails = function renderPortraitThumbnails(country, selectedUrl) {
  const strip = document.getElementById('portraitThumbnails');
  if (!strip) return;

  const people = (window.QNA.portraitLibrary || {})[country] || [];
  strip.textContent = '';
  strip.hidden = !people.length;

  for (const person of people) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'portrait-tile';
    tile.title = person.name;
    tile.setAttribute('aria-label', person.name);
    if (person.url === selectedUrl) tile.classList.add('is-selected');

    const img = document.createElement('img');
    img.src = person.url;
    img.alt = '';
    // Long ministerial titles do not fit under a thumbnail, so the label is the first three
    // words — enough for an Arabic name with its patronymic ("حمد بن عيسى"), where two words
    // cut it mid-name ("عبداللطيف بن"). The full name is on the tooltip and in the dropdown.
    const label = document.createElement('span');
    label.textContent = person.name.split(/\s+/).slice(0, 3).join(' ');

    tile.append(img, label);
    tile.addEventListener('click', () => {
      const personSelect = document.getElementById('portraitPersonSelect');
      if (!personSelect) return;
      personSelect.value = person.url;
      personSelect.dispatchEvent(new Event('change', { bubbles: true }));
    });
    strip.appendChild(tile);
  }
};
