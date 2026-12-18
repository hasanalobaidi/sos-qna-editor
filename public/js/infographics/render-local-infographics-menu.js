function renderLocalInfographicsMenu(container, activeId, onSelect) {
  if (!container) return;
  container.replaceChildren();
  const label = document.createElement('label');
  label.textContent = 'قوالب إنفوجرافيك «المحليات»';
  label.htmlFor = 'localInfographicTemplateSelect';
  label.style.cssText = 'display:block;font-weight:bold;color:#8A1538;margin-bottom:8px';

  const select = document.createElement('select');
  select.id = 'localInfographicTemplateSelect';
  select.style.cssText = 'width:100%;padding:10px;margin-bottom:12px;border:1px solid #8A1538;border-radius:8px;background:white;color:#8A1538;font:inherit';

  const templates = [
    ['infographic-local-statement', 'تصريح مسؤول محلي (تصريح وبطاقات)'],
    ['infographic-local-report', 'تقرير وأرقام محلية (بيانات وإحصاءات)']
  ];

  for (const [id, name] of templates) {
    const option = document.createElement('option');
    option.value = id;
    option.textContent = name;
    select.appendChild(option);
  }

  select.value = activeId || 'infographic-local-statement';
  select.addEventListener('change', () => onSelect(select.value));
  container.append(label, select);
}

if (typeof window !== 'undefined') {
  window.renderLocalInfographicsMenu = renderLocalInfographicsMenu;
  if (!window.QNA) window.QNA = {};
  window.QNA.renderLocalInfographicsMenu = renderLocalInfographicsMenu;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderLocalInfographicsMenu;
}
