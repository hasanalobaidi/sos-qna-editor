window.QNA = window.QNA || {};

window.QNA.renderInfographicsActiveGrid = function renderInfographicsActiveGrid(grid, files, options = {}) {
  const { uiLang = 'ar', t = window.QNA.infographicsArchiveText, editorMetaHtml } = options;
  const esc = window.QNA.escapeHtml;
  if (!grid || typeof esc !== 'function' || typeof t !== 'function') {
    console.warn('[QNA] Active infographics grid or rendering helper missing');
    return;
  }

  if (!files || !files.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📊</div>
        <p>${t('noExports')}</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = '';
  const daySepState = { lastDayKey: '' };
  for (const f of files) {
    const card = document.createElement('div');
    card.className = 'card';
    card.id = `card-${esc(f.id)}`;

    const dateStr = f.metadata && f.metadata.date ? f.metadata.date : '';
    const headlineStr = esc(f.metadata && f.metadata.headline ? f.metadata.headline : t('emptyText'));
    const templateName = esc(f.metadata && f.metadata.template ? f.metadata.template.replace(/^infographic-/, '').toUpperCase() : 'INFOGRAPHIC');
    const itemLang = typeof window.QNA.resolveArchiveItemLang === 'function'
      ? window.QNA.resolveArchiveItemLang(f)
      : 'ar';
    const timeStr = typeof window.QNA.formatArchiveCardTime === 'function'
      ? window.QNA.formatArchiveCardTime(f.createdAt, uiLang, { itemLang })
      : '';
    const safeDate = esc(timeStr ? (dateStr ? `${dateStr} · ${timeStr}` : timeStr) : dateStr);
    const safeName = esc(f.name);
    const isPurged = Boolean(f.imagePurged) || !f.url;
    const metaHtml = typeof editorMetaHtml === 'function' ? editorMetaHtml(f.metadata) : '';
    const storyBadge = (typeof window.QNA.renderInfographicsStoryBadge === 'function'
      ? window.QNA.renderInfographicsStoryBadge(f)
      : '') + (typeof window.QNA.renderInfographicApprovalBadge === 'function'
      ? window.QNA.renderInfographicApprovalBadge(f) // v3.10.34 — «تدريب / غير معتمد»
      : '') + (typeof window.QNA.renderInfographicAdminApprovalBadge === 'function'
      ? window.QNA.renderInfographicAdminApprovalBadge(f) // v3.11.92 — «المحرر ✓ · المسؤول ✓»
      : '');
    const storyMetaTag = typeof window.QNA.renderInfographicsStoryMetaTag === 'function'
      ? window.QNA.renderInfographicsStoryMetaTag(f)
      : '';

    card.innerHTML = `
      <div class="card-img-wrapper">
        ${isPurged
          ? `<div class="card-img card-img-placeholder">${esc(t('imageUnavailable'))}</div>`
          : `<img class="card-img" src="${esc((window.QNA && window.QNA.getArchiveThumbnailUrl) ? window.QNA.getArchiveThumbnailUrl(f.url, 480, f.mtime || f.createdAt) : f.url)}" alt="${safeName}" loading="lazy">`}
        ${storyBadge}
        <div class="card-overlay">
          ${(f.metadata && !isPurged) ? `
            <button class="circle-btn circle-btn-edit" data-edit-id="${esc(f.id)}" title="${esc(t('edit'))}">✏️</button>
          ` : ''}
          ${!isPurged ? `<button class="circle-btn circle-btn-view" data-view-id="${esc(f.id)}" title="${esc(t('view'))}">👁️</button>` : ''}
          <button class="circle-btn circle-btn-delete" data-delete-id="${esc(f.id)}" title="${esc(t('delete'))}">🗑️</button>
        </div>
      </div>
      <div class="card-content">
        <div class="card-title">${headlineStr}</div>
        ${typeof window.QNA.renderInfographicAutoNote === 'function' ? window.QNA.renderInfographicAutoNote(f) : ''}
        ${typeof window.QNA.renderInfographicApprovalSwitch === 'function' ? window.QNA.renderInfographicApprovalSwitch(f, Boolean(window.QNA.infographicsArchiveViewState && window.QNA.infographicsArchiveViewState.isAdminUser)) : ''}
        ${metaHtml}
        <div class="card-meta">
          <span>${templateName}</span>
          ${storyMetaTag}
          <span>${safeDate}</span>
        </div>
      </div>
    `;

    if (window.QNA.appendArchiveDaySeparatorIfNeeded) {
      window.QNA.appendArchiveDaySeparatorIfNeeded(grid, f, daySepState, { uiLang });
    }
    grid.appendChild(card);
  }
  // v3.14.108 — day banner counts (total + per user), redrawn on every load / 5-minute auto refresh.
  if (window.QNA.addArchiveDayStatsToGrid) {
    window.QNA.addArchiveDayStatsToGrid(grid, files, { uiLang, grandFromList: true, totalLabel: uiLang === 'en' ? 'Infographics this day' : 'عدد الإنفوجرافيك', unknownLabel: uiLang === 'en' ? 'No name' : 'بدون اسم', autoLabel: uiLang === 'en' ? 'Automatic' : 'تنفيذ آلي' });
  }
};
