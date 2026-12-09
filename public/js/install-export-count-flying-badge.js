// ============================================================================
// QNA Post Editor — Export Counter Badge & Bilingual Success Toast
// Single-function file: Displays a growing 1/10th screen circular badge carrying
// the running export total, plus a bilingual success toast
// ("✓ Exported Successfully · Total Exports: X" / "✓ تم التصدير بنجاح · إجمالي التصدير: X")
// moving slowly downward over 5 seconds.
//
// Driven by the "qna:export-complete" event dispatched from editor.js once files
// have actually been produced - not by button clicks, which used to inflate the
// count on every failed or cancelled export.
// ============================================================================

(function installExportCountFlyingBadge() {
  if (window.QNA_EXPORT_BADGE_INSTALLED) return;
  window.QNA_EXPORT_BADGE_INSTALLED = true;

  function getUserExportCount() {
    const stored = localStorage.getItem('qna_user_export_count');
    return stored ? parseInt(stored, 10) || 0 : 0;
  }

  function incrementUserExportCount(by) {
    const step = Number.isFinite(by) && by > 0 ? Math.floor(by) : 1;
    const current = getUserExportCount() + step;
    localStorage.setItem('qna_user_export_count', current.toString());
    return current;
  }

  function isEnglishUI() {
    // applyLanguage() in editor.js is the single source of truth: it sets
    // documentElement.lang and the ui-ar body class, and persists "qnaEditorLang".
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    if (htmlLang === 'en') return true;
    if (htmlLang === 'ar') return false;
    if (document.body.classList.contains('ui-ar')) return false;
    return (localStorage.getItem('qnaEditorLang') || 'en') !== 'ar';
  }

  function formatArabicPostCount(num) {
    const n = Math.abs(num);
    if (n === 1) {
      return `منشوراً واحداً`;
    }
    if (n === 2) {
      return `منشورين اثنان`;
    }
    const lastTwo = n % 100;
    if (lastTwo >= 3 && lastTwo <= 10) {
      return `${num} منشورات`;
    }
    if (lastTwo === 0) {
      return `${num} منشور`;
    }
    return `${num} منشوراً`;
  }

  function getToastMessage(count) {
    if (isEnglishUI()) {
      return `✓ Saved / Exported Successfully!\nYou have exported ${count} post${count === 1 ? '' : 's'}`;
    }
    return `✓ تم الحفظ بنجاح !\nلقد قمت بتصدير ${formatArabicPostCount(count)}`;
  }

  function triggerExportPageBlur() {
    document.body.classList.add('qna-export-blur-active');
    setTimeout(() => {
      document.body.classList.remove('qna-export-blur-active');
    }, 5000);
  }

  function spawnSwimmingExportBadge(exportedCount) {
    const newCount = incrementUserExportCount(exportedCount);
    const isEn = isEnglishUI();

    // Trigger 5-second black & white page blur
    triggerExportPageBlur();

    const container = document.createElement('div');
    container.className = `qna-export-badge-container ${isEn ? 'is-en' : 'is-ar'}`;

    container.innerHTML = `
      <div class="qna-export-flying-badge"></div>
      <div class="qna-export-toast-text"></div>
    `;
    // Assigned as text, never as markup, so a stored count value can never be
    // interpreted as HTML.
    container.querySelector('.qna-export-flying-badge').textContent = `+${newCount}`;
    container.querySelector('.qna-export-toast-text').textContent = getToastMessage(newCount);

    // Origin: the main export button when it is on screen, otherwise screen centre.
    let originX = window.innerWidth / 2;
    let originY = window.innerHeight / 2;

    const anchorBtn = document.getElementById('btnExportMethod1');
    if (anchorBtn && anchorBtn.getBoundingClientRect) {
      const rect = anchorBtn.getBoundingClientRect();
      if (rect.width || rect.height) {
        originX = rect.left + rect.width / 2;
        originY = rect.top + rect.height / 2;
      }
    }

    container.style.left = `${originX}px`;
    container.style.top = `${originY}px`;

    document.body.appendChild(container);

    // Remove badge container after 5 seconds animation completes
    setTimeout(() => {
      if (container && container.parentNode) {
        container.parentNode.removeChild(container);
      }
    }, 5000);
  }

  document.addEventListener('qna:export-complete', (e) => {
    if (window.QNA && typeof window.QNA.isInfographicAdminHoldActive === 'function' && window.QNA.isInfographicAdminHoldActive()) return; // v3.11.96 held «عام» export: shown on the admin's approval
    const count = e && e.detail ? e.detail.count : 1;
    spawnSwimmingExportBadge(count);
  });

  document.addEventListener('qna:archive-updated', () => {
    syncUserExportBalance(true);
  });

  // Exposed so any future export path can raise the badge without re-wiring DOM
  // listeners onto individual buttons.
  window.QNA = window.QNA || {};
  window.QNA.showExportCountBadge = spawnSwimmingExportBadge;

  // Auto-sync total user export balance from server profile (/api/editor)
  async function syncUserExportBalance(forceFresh) {
    try {
      let data = null;
      if (window.QNA && typeof window.QNA.fetchEditorProfileCached === 'function') {
        data = await window.QNA.fetchEditorProfileCached({ force: forceFresh === true });
      } else {
        const resp = await fetch('/api/editor');
        if (resp.ok) data = await resp.json();
      }
      if (data && typeof data.totalExportCount === 'number' && data.totalExportCount >= 0) {
        localStorage.setItem('qna_user_export_count', data.totalExportCount.toString());
      }
    } catch (_) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { syncUserExportBalance(false); });
  } else {
    syncUserExportBalance(false);
  }
})();
