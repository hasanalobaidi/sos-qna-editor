// ============================================================================
// QNA Post Editor — User Total Exports Badge Display
// Single-function file: Displays total export balance badge in upper left area
// ============================================================================

(function installUserTotalExportsBadge() {
  if (window.QNA_USER_TOTAL_EXPORTS_BADGE_INSTALLED) return;
  window.QNA_USER_TOTAL_EXPORTS_BADGE_INSTALLED = true;

  function isEnglishUI() {
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    if (htmlLang === 'en') return true;
    if (htmlLang === 'ar') return false;
    if (document.body.classList.contains('ui-ar')) return false;
    return (localStorage.getItem('qnaEditorLang') || 'en') !== 'ar';
  }

  function renderExportsBadge(count) {
    const topbarMeta = document.querySelector('.topbar-meta') || document.querySelector('.brand-details');
    if (!topbarMeta) return;

    let badge = document.getElementById('userTotalExportsBadge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'userTotalExportsBadge';
      badge.className = 'user-total-exports-badge';
      const signedInBanner = document.getElementById('signedInBanner');
      if (signedInBanner && topbarMeta.contains(signedInBanner)) {
        topbarMeta.insertBefore(badge, signedInBanner);
      } else {
        topbarMeta.appendChild(badge);
      }
    }

    const isEn = isEnglishUI();
    badge.textContent = isEn
      ? `📊 Your Total Exports: ${count}`
      : `📊 إجمالي التصدير الخاص بك : ${count}`;
  }

  async function fetchAndRenderUserExports(forceFresh) {
    try {
      let data = null;
      if (window.QNA && typeof window.QNA.fetchEditorProfileCached === 'function') {
        data = await window.QNA.fetchEditorProfileCached({ force: forceFresh === true });
      } else {
        const resp = await fetch('/api/editor');
        if (resp.ok) data = await resp.json();
      }
      if (data) {
        const serverCount = (typeof data.totalExportCount === 'number') ? data.totalExportCount : 0;
        localStorage.setItem('qna_user_export_count', serverCount.toString());
        renderExportsBadge(serverCount);
      }
    } catch (_) {}
  }

  document.addEventListener('DOMContentLoaded', function () { fetchAndRenderUserExports(false); });
  document.addEventListener('qna:export-complete', function () { fetchAndRenderUserExports(true); });
  document.addEventListener('qna:archive-updated', function () { fetchAndRenderUserExports(true); });
})();
