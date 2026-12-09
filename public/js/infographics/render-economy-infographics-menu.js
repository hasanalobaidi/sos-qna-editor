function renderEconomyInfographicsMenu(container, activeId, onSelect) {
  if (!container) return;
  container.replaceChildren();
  const label = document.createElement('label');
  label.textContent = 'قوالب إنفوجرافيك «الاقتصاد»';
  label.htmlFor = 'economyInfographicTemplateSelect';
  label.style.cssText = 'display:block;font-weight:bold;color:#8A1538;margin-bottom:8px';

  const select = document.createElement('select');
  select.id = 'economyInfographicTemplateSelect';
  select.style.cssText = 'width:100%;padding:10px;margin-bottom:12px;border:1px solid #8A1538;border-radius:8px;background:white;color:#8A1538;font:inherit';

  const templates = [
    ['infographic-economy-statement', 'تصريح اقتصادي (تصريح وبطاقات)'],
    ['infographic-economy-report', 'تقرير ومؤشرات اقتصادية']
  ];

  for (const [id, name] of templates) {
    const option = document.createElement('option');
    option.value = id;
    option.textContent = name;
    select.appendChild(option);
  }

  select.value = activeId || 'infographic-economy-statement';
  select.addEventListener('change', () => onSelect(select.value));
  container.append(label, select);
}

if (typeof window !== 'undefined') {
  window.renderEconomyInfographicsMenu = renderEconomyInfographicsMenu;
  if (!window.QNA) window.QNA = {};
  window.QNA.renderEconomyInfographicsMenu = renderEconomyInfographicsMenu;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderEconomyInfographicsMenu;
}
