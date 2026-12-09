// Single-function file: Opens a full-screen lightbox preview for a selected post template
window.QNA = window.QNA || {};

window.QNA.openPostTemplateFullPreview = function openPostTemplateFullPreview(item, uiLang, onSelect) {
  if (!item) return;

  const isAr = uiLang === 'ar';
  const name = isAr ? item.nameAr : item.nameEn;
  const imgSrc = item.previewImg || item.bg;

  let overlay = document.getElementById('qnaPostFullPreviewOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'qnaPostFullPreviewOverlay';
    overlay.className = 'qna-post-full-preview-overlay';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div class="qna-post-full-preview-card">
      <button type="button" class="qna-post-full-preview-close" id="btnPostFullPreviewClose" title="${isAr ? 'إغلاق المعاينة' : 'Close Preview'}">✕</button>
      <div class="qna-post-full-preview-stage">
        <img src="${imgSrc}" class="qna-post-full-preview-img" alt="${name}" />
      </div>
      <div class="qna-post-full-preview-bottom-bar">
        <span class="qna-post-full-preview-title">${item.icon || '🎨'} ${name}</span>
        <button type="button" class="qna-post-tile-select-btn" id="btnPostFullPreviewSelect" style="width: auto; padding: 10px 24px;">
          <span>✓</span>
          <span>${isAr ? 'اعتماد واختيار هذا القالب' : 'Select This Template'}</span>
        </button>
      </div>
    </div>
  `;

  overlay.classList.add('is-visible');

  function closeLightbox() {
    overlay.classList.remove('is-visible');
  }

  const closeBtn = overlay.querySelector('#btnPostFullPreviewClose');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeLightbox();
  });

  const selectBtn = overlay.querySelector('#btnPostFullPreviewSelect');
  if (selectBtn) {
    selectBtn.addEventListener('click', () => {
      closeLightbox();
      if (typeof onSelect === 'function') onSelect(item.id);
    });
  }
};
