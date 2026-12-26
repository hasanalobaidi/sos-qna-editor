// Single-function file: Installs triggers, start page hook, and topbar integrations for post templates modal
window.QNA = window.QNA || {};

window.QNA.installPostTemplatesModal = function installPostTemplatesModal() {
  if (window.QNA_POST_TEMPLATES_MODAL_INSTALLED) return;
  window.QNA_POST_TEMPLATES_MODAL_INSTALLED = true;

  const selectEl = document.getElementById('templateSelect');
  if (!selectEl) return;

  const pickerWrap = selectEl.closest('.template-picker');
  if (pickerWrap) {
    // Intercept clicks on template picker wrapper to open tile mode
    pickerWrap.addEventListener('pointerdown', (e) => {
      // If clicking inside native select, prevent OS dropdown and open modal
      e.preventDefault();
      e.stopPropagation();
      window.QNA.openPostTemplatesModal();
    });
  }

  // Keyboard shortcut: Escape to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const fullPreviewOverlay = document.getElementById('qnaPostFullPreviewOverlay');
      if (fullPreviewOverlay && fullPreviewOverlay.classList.contains('is-visible')) {
        fullPreviewOverlay.classList.remove('is-visible');
        return;
      }
      const overlay = document.getElementById('qnaPostTemplatesOverlay');
      if (overlay && overlay.classList.contains('is-visible')) {
        window.QNA.closePostTemplatesModal();
      }
    }
  });

  // Inject Admin-only Post Template Builder link into top bar (#topbarRowTemplates or .header-nav-editors-row)
  const topbarRow = document.getElementById('topbarRowTemplates') || document.querySelector('.header-nav-editors-row') || document.querySelector('.topbar-meta');
  const adminLink = document.getElementById('adminMonitorLink') || document.getElementById('adminDashLink');
  if (topbarRow && !document.getElementById('postTemplateBuilderLink')) {
    const builderLink = document.createElement('a');
    builderLink.href = '/post-template-builder';
    builderLink.id = 'postTemplateBuilderLink';
    builderLink.className = 'template-picker btn btn-ghost btn-sm header-nav-pill header-nav-pill--studio';
    builderLink.setAttribute('data-admin-only', 'true');
    builderLink.title = 'Post Template Builder';
    builderLink.style.cssText = 'display:none;height:36px;min-height:36px;padding:0 14px;text-decoration:none;font-weight:700;cursor:pointer;white-space:nowrap;box-sizing:border-box;background:#8A1538;color:#fff;border:1px solid #8A1538;border-radius:8px;align-items:center;gap:6px;';
    builderLink.hidden = true;
    builderLink.innerHTML = '<span class="header-nav-icon" aria-hidden="true">🧩</span><span dir="ltr">Post Template Builder</span>';
    topbarRow.appendChild(builderLink);

    const syncVisibility = (allowed) => {
      builderLink.hidden = !allowed;
      builderLink.style.display = allowed ? 'inline-flex' : 'none';
    };

    const isAdminVisible = () => {
      if (adminLink && !adminLink.hidden && adminLink.style.display !== 'none') return true;
      return !!(window.QNA && window.QNA.editorProfile && window.QNA.editorProfile.role === 'admin');
    };

    if (isAdminVisible()) {
      syncVisibility(true);
    }

    if (adminLink && typeof MutationObserver === 'function') {
      const obs = new MutationObserver(() => {
        syncVisibility(isAdminVisible());
      });
      obs.observe(adminLink, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
    }
  }

  // v3.08.85: no auto-open on load — the editor page shows first; the gallery opens only from «قوالب المنشورات».
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', window.QNA.installPostTemplatesModal);
} else {
  window.QNA.installPostTemplatesModal();
}

