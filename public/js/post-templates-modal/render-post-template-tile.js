// Single-function file: Renders an individual template card tile
window.QNA = window.QNA || {};

window.QNA.renderPostTemplateTile = function renderPostTemplateTile(item, activeTemplateId, uiLang, onSelect, onPreview) {
  const isAr = uiLang === 'ar';
  const isSelected = item.id === activeTemplateId;
  const name = isAr ? item.nameAr : item.nameEn;
  const category = isAr ? item.categoryAr : item.categoryEn;
  const imgSrc = window.QNA.getPostTemplateThumbUrl ? window.QNA.getPostTemplateThumbUrl(item.previewImg || item.bg) : (item.previewImg || item.bg);

  const tile = document.createElement('div');
  tile.className = `qna-post-tile ${isSelected ? 'is-active-template' : ''}`;
  tile.setAttribute('data-template-id', item.id);
  tile.style.setProperty('--card-accent', item.color || '#8A1538');

  const activeBadgeHtml = isSelected
    ? `<div class="qna-post-tile-active-indicator" title="${isAr ? 'القالب الحالي' : 'Active Template'}">✓</div>`
    : '';

  tile.innerHTML = `
    <div class="qna-post-tile-preview">
      <img src="${imgSrc}" class="qna-post-tile-bg" alt="${name}" loading="lazy" />
      <div class="qna-post-tile-text-badge">${name}</div>
      ${activeBadgeHtml}
      <div class="qna-post-tile-actions-overlay">
        <button type="button" class="qna-post-tile-select-btn">
          <span>✓</span>
          <span>${isAr ? 'اختيار القالب للتحرير' : 'Open in Editor'}</span>
        </button>
      </div>
    </div>
  `;

  // Select button click handler
  const selectBtn = tile.querySelector('.qna-post-tile-select-btn');
  if (selectBtn) {
    selectBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof onSelect === 'function') onSelect(item.id);
    });
  }

  // Card click defaults to selecting and opening the template
  tile.addEventListener('click', () => {
    if (typeof onSelect === 'function') onSelect(item.id);
  });

  return tile;
};
