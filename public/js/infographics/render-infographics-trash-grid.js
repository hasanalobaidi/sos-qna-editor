window.QNA = window.QNA || {};

window.QNA.renderInfographicsTrashGrid = function renderInfographicsTrashGrid(grid, files, options = {}) {
  const { uiLang = 'ar', isAdminUser = false, t = window.QNA.infographicsArchiveText } = options;
  if (!grid || typeof t !== 'function' || typeof window.QNA.renderInfographicsTrashCard !== 'function') {
    console.warn('[QNA] Deleted infographics grid or rendering helper missing');
    return;
  }

  if (!files || !files.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🗑️</div>
        <p>${t('noTrash')}</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = '';
  const daySepState = { lastDayKey: '' };
  for (const f of files) {
    const cardHtml = window.QNA.renderInfographicsTrashCard(f, uiLang, isAdminUser, t);
    if (!cardHtml) return;
    const temp = document.createElement('div');
    temp.innerHTML = cardHtml.trim();
    const card = temp.firstElementChild;
    if (card) {
      if (window.QNA.appendArchiveDaySeparatorIfNeeded) {
        window.QNA.appendArchiveDaySeparatorIfNeeded(grid, f, daySepState, { uiLang, preferDeletedAt: true });
      }
      grid.appendChild(card);
    }
  }
};
