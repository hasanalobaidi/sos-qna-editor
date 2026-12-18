function renderGeneralInfographicsMenu(container, activeId, onSelect) {
  if (!container) return;
  container.replaceChildren();
  const label = document.createElement('label');
  label.textContent = 'قوالب إنفوجرافيك «عام»';
  label.htmlFor = 'generalInfographicTemplateSelect';
  const select = document.createElement('select');
  select.id = 'generalInfographicTemplateSelect';
  select.style.cssText = 'width:100%;padding:10px;margin-top:10px;border:1px solid #8A1538;border-radius:8px;background:white;color:#8A1538;font:inherit';
  for (const [id, name] of [['infographic-weekly-briefing','الإحاطة الأسبوعية'],['infographic-special-interview','حوار خاص']]) {
    const option = document.createElement('option');
    option.value = id; option.textContent = name; select.appendChild(option);
  }
  select.value = activeId || 'infographic-weekly-briefing';
  select.addEventListener('change', () => onSelect(select.value));
  container.append(label, select);
}
window.renderGeneralInfographicsMenu = renderGeneralInfographicsMenu;

