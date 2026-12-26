// One row per language the template can be prepared for: whether to make it, whether to mirror
// it, and which page of the design supplies its artwork.
//
// Arabic is not listed. It is the base — what the design already is — and giving it a row would
// invite someone to switch it off.
//
// The two controls are the two mechanisms the built-in templates already use, and real
// templates need different ones:
//
//   MIRROR       — the 51 templates' way. Same artwork; the QNA mark, the date and the text
//                  move to the opposite side, each keeping its distance from the edge.
//   OWN ARTWORK  — the way the other six work. A page redrawn for that language, with nothing
//                  mirrored because nothing needs to move.
//
// They are independent on purpose. A language can mirror on the same artwork, sit on its own
// artwork unmirrored, do both, or neither.
export function renderConverterLanguageRows(container, pages, onChange) {
  const LANGUAGES = [
    ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'],
    ['es', 'Español'], ['ru', 'Русский']
  ];

  container.textContent = '';

  for (const [code, label] of LANGUAGES) {
    const row = document.createElement('div');
    row.className = 'language-row';
    row.dataset.lang = code;

    const enable = document.createElement('label');
    enable.className = 'language-enable';
    const enabled = document.createElement('input');
    enabled.type = 'checkbox';
    enabled.className = 'lang-enabled';
    enable.append(enabled, document.createTextNode(` ${label}`));
    row.appendChild(enable);

    const mirrorLabel = document.createElement('label');
    mirrorLabel.className = 'language-mirror';
    const mirror = document.createElement('input');
    mirror.type = 'checkbox';
    mirror.className = 'lang-mirror';
    mirror.checked = true;
    mirrorLabel.append(mirror, document.createTextNode(' عكس المواضع'));
    row.appendChild(mirrorLabel);

    const background = document.createElement('select');
    background.className = 'lang-background';
    const same = document.createElement('option');
    same.value = '';
    same.textContent = 'نفس خلفية العربية';
    background.appendChild(same);
    // Page 1 is the main post and can never be another language's artwork.
    pages.slice(1).forEach((page, i) => {
      const opt = document.createElement('option');
      opt.value = String(i + 1);
      opt.textContent = `خلفية من ${page.name || `صفحة ${i + 2}`}`;
      background.appendChild(opt);
    });
    row.appendChild(background);

    const sync = () => {
      row.dataset.enabled = enabled.checked ? 'yes' : 'no';
      mirrorLabel.hidden = !enabled.checked;
      background.hidden = !enabled.checked;
      onChange();
    };
    enabled.addEventListener('change', sync);
    mirror.addEventListener('change', onChange);
    background.addEventListener('change', onChange);
    sync();

    container.appendChild(row);
  }
}
