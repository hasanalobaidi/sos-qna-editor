// Keep the established choice handlers while presenting one compact native menu.
function compactAiBackgroundControl(row, key) {
  if (!row || !row.parentElement) { console.warn('[QNA] Background choice row missing'); return; }
  const buttons = Array.from(row.querySelectorAll('button'));
  if (!buttons.length) { console.warn('[QNA] Background choices missing:', row.id); return; }
  const select = document.createElement('select');
  select.id = row.id + 'Select';
  select.className = 'ai-bg-gen__input ai-bg-gen__compact-select';
  buttons.forEach((button) => {
    const option = document.createElement('option');
    option.value = button.dataset[key];
    option.textContent = Array.from(button.children).length
      ? Array.from(button.children).map((part) => part.textContent.trim()).join(' — ')
      : button.textContent.trim();
    option.selected = button.classList.contains('is-active');
    select.appendChild(option);
  });
  select.addEventListener('change', () => {
    const button = buttons.find((item) => item.dataset[key] === select.value);
    if (button) button.click();
    else console.warn('[QNA] Unknown background choice:', select.value);
  });
  row.hidden = true;
  row.classList.add('ai-bg-gen__compact-source');
  row.parentElement.appendChild(select);
  row.parentElement.htmlFor = select.id;
}
window.QNA = window.QNA || {};
window.QNA.compactAiBackgroundControl = compactAiBackgroundControl;
