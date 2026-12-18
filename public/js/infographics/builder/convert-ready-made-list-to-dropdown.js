// v3.10.82 — Hasan: the 3-part builder is now the default way to make a «عام» infographic, so the
// ready-made templates shrink to ONE dropdown «📋 القوالب الجاهزة» placed directly above
// «نمط التوزيع صورة الخلفية». Works on the box drawn by render-infographics-templates-submenu.js
// (left untouched): the list of template buttons is hidden and the dropdown clicks the matching
// button, so choosing a template runs exactly the same code as before.
// Replaces collapse-infographics-templates-submenu.js in install-infographic-builder-panel.js.
function convertReadyMadeListToDropdown() {
  const box = document.getElementById('infographicsTemplatesSubmenuBox');
  if (!box) { console.warn('[QNA] ready-made dropdown: box missing'); return; }
  if (box.dataset.readyMadeDropdown === '1') return;
  const header = box.children[0];
  const list = box.children[1];
  if (!header || !list) { console.warn('[QNA] ready-made dropdown: unexpected structure'); return; }
  const buttons = Array.from(list.querySelectorAll('.infographic-template-submenu-btn'));
  box.dataset.readyMadeDropdown = '1';
  box.classList.add('infographic-ready-made', 'infographic-ready-made--dropdown');
  header.hidden = true;
  header.style.display = 'none';
  list.hidden = true;
  list.style.display = 'none';

  const wrap = document.createElement('label');
  wrap.className = 'infographic-ready-made__field';
  const title = document.createElement('span');
  title.className = 'infographic-ready-made__label';
  title.textContent = '📋 القوالب الجاهزة';
  const select = document.createElement('select');
  select.id = 'infographicReadyMadeSelect';
  select.className = 'infographic-ready-made__select';
  if (!buttons.length) {
    const empty = document.createElement('option');
    empty.value = '';
    empty.textContent = 'لا توجد قوالب في هذا القسم بعد.';
    select.appendChild(empty);
    select.disabled = true;
  }
  buttons.forEach((button, index) => {
    const parts = button.querySelectorAll(':scope > div > span');
    const icon = parts[0] ? parts[0].textContent.trim() : '';
    const name = parts[1] ? parts[1].textContent.trim() : button.textContent.trim();
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = icon ? `${icon} ${name}` : name;
    if (button.classList.contains('is-active')) option.selected = true;
    select.appendChild(option);
  });
  select.addEventListener('change', () => {
    const button = buttons[Number(select.value)];
    if (button) button.click();
  });
  wrap.append(title, select);
  list.insertAdjacentElement('afterend', wrap);
  window.QNA?.positionInfographicBackgroundBeforeReadyMade?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.convertReadyMadeListToDropdown = convertReadyMadeListToDropdown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = convertReadyMadeListToDropdown;
