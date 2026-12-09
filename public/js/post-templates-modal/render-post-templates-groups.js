// Single-function file: Renders categorized sections of post template tiles into container
window.QNA = window.QNA || {};

window.QNA.renderPostTemplatesGroups = function renderPostTemplatesGroups(container, catalog, activeTemplateId, uiLang, onSelect, onPreview) {
  if (!container || !Array.isArray(catalog)) return;
  container.innerHTML = '';

  const isAr = uiLang === 'ar';

  catalog.forEach(group => {
    if (!group.templates || !group.templates.length) return;

    const section = document.createElement('div');
    section.className = 'qna-post-group-section';
    section.setAttribute('data-group-key', group.key);

    const groupTitle = isAr ? group.titleAr : group.titleEn;
    const groupCount = group.templates.length;

    section.innerHTML = `
      <div class="qna-post-group-header">
        <div class="qna-post-group-title">
          <span class="qna-post-group-icon">${group.icon || '📁'}</span>
          <span>${groupTitle}</span>
        </div>
        <span class="qna-post-group-count">${groupCount} ${isAr ? 'قوالب' : 'templates'}</span>
      </div>
      <div class="qna-post-tiles-grid"></div>
    `;

    const grid = section.querySelector('.qna-post-tiles-grid');
    group.templates.forEach(tpl => {
      const tile = window.QNA.renderPostTemplateTile(tpl, activeTemplateId, uiLang, onSelect, onPreview);
      grid.appendChild(tile);
    });

    container.appendChild(section);
  });
};
