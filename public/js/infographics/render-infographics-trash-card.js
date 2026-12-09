window.QNA = window.QNA || {};

window.QNA.renderInfographicsTrashCard = function renderInfographicsTrashCard(f, uiLang = 'ar', isAdminUser = false, t = window.QNA.infographicsArchiveText) {
  const esc = window.QNA.escapeHtml;
  if (!f || typeof esc !== 'function' || typeof t !== 'function') {
    console.warn('[QNA] Deleted infographic or rendering helper missing');
    return '';
  }

  const headlineStr = esc(f.metadata && f.metadata.headline ? f.metadata.headline : t('emptyText'));
  const templateName = esc(f.metadata && f.metadata.template ? f.metadata.template.replace(/^infographic-/, '').toUpperCase() : 'INFOGRAPHIC');
  const safeName = esc(f.name);
  const remainingStr = esc(window.QNA.formatTrashRemainingTime ? window.QNA.formatTrashRemainingTime(f.remainingMs, uiLang) : '');
  const isPurged = Boolean(f.imagePurged) || !f.url;

  const deletedByName = esc(f.deletedBy && f.deletedBy.name ? f.deletedBy.name : '');
  const deletedByEmail = esc(f.deletedBy && f.deletedBy.email ? f.deletedBy.email : '');
  const deletedInfo = [deletedByName, deletedByEmail].filter(Boolean).join(' · ');
  const storyBadge = typeof window.QNA.renderInfographicsStoryBadge === 'function'
    ? window.QNA.renderInfographicsStoryBadge(f)
    : '';
  const storyMetaTag = typeof window.QNA.renderInfographicsStoryMetaTag === 'function'
    ? window.QNA.renderInfographicsStoryMetaTag(f)
    : '';

  return `
    <div class="card card-trash" id="card-${esc(f.id)}">
      <div class="card-img-wrapper">
        <div class="trash-countdown-pill" title="${uiLang === 'ar' ? 'سيتم الحذف نهائياً عند انتهاء الوقت' : 'Will be permanently deleted when time expires'}">
          ⏱️ ${remainingStr}
        </div>
        ${storyBadge}
        ${isPurged
          ? `<div class="card-img card-img-placeholder">${esc(t('imageUnavailable'))}</div>`
          : `<img class="card-img" src="${esc((window.QNA && window.QNA.getArchiveThumbnailUrl) ? window.QNA.getArchiveThumbnailUrl(f.url, 480, f.mtime || f.createdAt) : f.url)}" alt="${safeName}" loading="lazy">`}
        <div class="card-overlay">
          ${!isPurged ? `<button class="circle-btn circle-btn-view" data-view-id="${esc(f.id)}" title="${esc(t('view'))}">👁️</button>` : ''}
          <button class="circle-btn circle-btn-restore" data-restore-id="${esc(f.id)}" title="${esc(t('restore'))}">↩️</button>
          ${isAdminUser ? `<button class="circle-btn circle-btn-delete" data-perm-delete-id="${esc(f.id)}" title="${esc(t('permanentDelete'))}">🗑️</button>` : ''}
        </div>
      </div>
      <div class="card-content">
        <div class="card-title">${headlineStr}</div>
        ${deletedInfo ? `
          <div class="card-editor" title="${deletedInfo}">
            <span class="card-editor-name">${esc(t('deletedByLabel'))} ${deletedByName || deletedByEmail}</span>
          </div>
        ` : ''}
        <div class="card-meta">
          <span>${templateName}</span>
          ${storyMetaTag}
          <span style="color: #f87171; font-weight: 600;">${remainingStr}</span>
        </div>
      </div>
    </div>
  `;
};
