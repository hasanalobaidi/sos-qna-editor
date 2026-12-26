// Single-function file: Opens and populates the full-screen post templates selector modal
window.QNA = window.QNA || {};

window.QNA.openPostTemplatesModal = function openPostTemplatesModal() {
  const uiLang = (window.QNA && window.QNA.uiLang) || (document.body.classList.contains('ui-ar') ? 'ar' : 'en');
  const isAr = uiLang === 'ar';

  let overlay = document.getElementById('qnaPostTemplatesOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'qnaPostTemplatesOverlay';
    overlay.className = 'qna-post-templates-overlay';

    overlay.innerHTML = `
      <div class="qna-post-templates-container">
        <!-- Header -->
        <div class="qna-post-templates-header">
          <div class="qna-post-templates-brand">
            <img src="/sos-qna-editor/public/qna-brand/qna-logo-white.png" alt="QNA" class="qna-post-templates-logo" />
            <div class="qna-post-templates-title-wrap">
              <h1>
                <span>${isAr ? 'اختيار قالب المنشور' : 'Choose Post Template'}</span>
                <span class="qna-post-templates-title-badge">${isAr ? 'قوالب البوست' : 'Posts'}</span>
              </h1>
              <p class="qna-post-templates-subtitle">
                ${isAr ? 'اختر قالباً لبدء تحرير المنشور في بيئة العمل المباشرة' : 'Select a template to start editing in the live editor'}
              </p>
            </div>
          </div>

          <!-- Search Box -->
          <div class="qna-post-templates-controls">
            <div class="qna-post-templates-search-box">
              <span class="qna-post-templates-search-icon">🔍</span>
              <input type="text" id="qnaPostTemplatesSearchInput" class="qna-post-templates-search-input" placeholder="${isAr ? 'ابحث عن قالب (عام، محلي، أمير، اتصال...)' : 'Search templates (general, amir, call...)'}" />
            </div>
          </div>

          <!-- Top-Left Actions: Quick Archives Links + Post Template Builder + Close Button -->
          <div class="qna-post-templates-actions">
            <a href="/post-template-builder" class="qna-post-templates-action-link qna-post-templates-link-posts" id="btnModalPostTemplateBuilder" data-admin-only="true" hidden title="Post Template Builder">
              <span class="qna-post-templates-action-icon">🧩</span>
              <span class="qna-post-templates-action-label" dir="ltr">Post Template Builder</span>
            </a>
            <a href="/archive?v=cloud_1" class="qna-post-templates-action-link qna-post-templates-link-posts" id="btnModalPostsArchive" target="_blank" rel="noopener" title="${isAr ? 'فتح أرشيف المنشورات (البوستات)' : 'Open Posts Archive'}">
              <span class="qna-post-templates-action-icon">📁</span>
              <span class="qna-post-templates-action-label">${isAr ? 'أرشيف المنشورات' : 'Posts Archive'}</span>
            </a>
            <a href="/infographics-archive?v=cloud_1" class="qna-post-templates-action-link qna-post-templates-link-infographics" id="btnModalInfographicsArchive" target="_blank" rel="noopener" title="${isAr ? 'فتح أرشيف الإنفوجرافيك' : 'Open Infographics Archive'}">
              <span class="qna-post-templates-action-icon">📊</span>
              <span class="qna-post-templates-action-label">${isAr ? 'أرشيف الإنفوجرافيك' : 'Infographics Archive'}</span>
            </a>
            <button type="button" class="qna-post-templates-close-btn" id="btnPostTemplatesModalClose" title="${isAr ? 'إغلاق ومتابعة التحرير' : 'Close and continue'}">✕</button>
          </div>
        </div>

        <!-- Category Filter Tabs -->
        <div class="qna-post-templates-tabs" id="qnaPostTemplatesTabs"></div>

        <!-- Scrollable Content Body with Tiles -->
        <div class="qna-post-templates-body" id="qnaPostTemplatesBody"></div>
      </div>
    `;

    document.body.appendChild(overlay);

    const modalBuilderBtn = overlay.querySelector('#btnModalPostTemplateBuilder');
    if (modalBuilderBtn) {
      const topBuilderLink = document.getElementById('postTemplateBuilderLink');
      if (topBuilderLink && !topBuilderLink.hidden) {
        modalBuilderBtn.hidden = false;
      } else {
        fetch('/post-template-builder', { method: 'HEAD', credentials: 'same-origin' })
          .then((res) => { if (res && res.ok) modalBuilderBtn.hidden = false; })
          .catch(() => {});
      }
    }

    // Close on overlay backdrop click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        window.QNA.closePostTemplatesModal();
      }
    });

    // Close button
    const closeBtn = overlay.querySelector('#btnPostTemplatesModalClose');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        window.QNA.closePostTemplatesModal();
      });
    }

    // Search input listener
    const searchInput = overlay.querySelector('#qnaPostTemplatesSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const activeTab = overlay.querySelector('.qna-post-templates-tab.is-active');
        const activeKey = activeTab ? activeTab.getAttribute('data-tab-key') : 'all';
        const bodyEl = document.getElementById('qnaPostTemplatesBody');
        window.QNA.filterPostTemplatesGrid(bodyEl, activeKey, e.target.value);
      });
    }
  }

  // Fetch catalog & active template
  const catalog = window.QNA.getPostTemplateCatalog(uiLang);
  // Templates made in Post Template Builder / Design Studio, derived from /api/templates rather than listed by hand —
  // see build-generated-templates-group.js. Also placed into their assigned category tab if categoryGroup matches.
  if (typeof window.QNA.buildGeneratedTemplatesGroup === 'function') {
    const generatedGroup = window.QNA.buildGeneratedTemplatesGroup(window.QNA.generatedTemplates, uiLang);
    if (generatedGroup) {
      for (let i = 0; i < generatedGroup.templates.length; i += 1) {
        const item = generatedGroup.templates[i];
        if (item.categoryGroup && item.categoryGroup !== 'generated') {
          const targetCat = catalog.find(g => g && g.key === item.categoryGroup);
          if (targetCat && Array.isArray(targetCat.templates) && !targetCat.templates.some(t => t.id === item.id)) {
            targetCat.templates.push(item);
          }
        }
      }
      catalog.push(generatedGroup);
    }
  }
  // v3.13.45 — «🆕 New Post Template» groups (e.g. «الانتخابات الأمريكية»), right after the UN group.
  if (typeof window.QNA.insertNewPostTemplateModalGroups === 'function') {
    window.QNA.insertNewPostTemplateModalGroups(catalog, window.QNA.generatedTemplates, uiLang);
  }
  // v3.13.46 — templates hidden / deleted in «Post Templates Settings» (or switched off for this language) leave the gallery too.
  if (typeof window.QNA.filterPostTemplatesCatalogByAvailability === 'function') {
    window.QNA.filterPostTemplatesCatalogByAvailability(catalog);
  }
  const selectEl = document.getElementById('templateSelect');
  const activeTemplateId = selectEl ? selectEl.value : 'new-templates-51-general-intl';

  // Build Tabs
  const tabsContainer = overlay.querySelector('#qnaPostTemplatesTabs');
  if (tabsContainer) {
    let totalCount = 0;
    catalog.forEach(g => { totalCount += (g.templates ? g.templates.length : 0); });

    tabsContainer.innerHTML = `
      <button type="button" class="qna-post-templates-tab is-active" data-tab-key="all">
        <span>✨ ${isAr ? 'جميع القوالب' : 'All Templates'}</span>
        <span class="qna-post-templates-tab-count">${totalCount}</span>
      </button>
    `;

    catalog.forEach(group => {
      if (!group.templates || !group.templates.length) return; // v3.14.275 — hidden group: no button with «0»
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'qna-post-templates-tab';
      tab.setAttribute('data-tab-key', group.key);
      const title = isAr ? group.titleAr : group.titleEn;
      const count = group.templates ? group.templates.length : 0;
      tab.innerHTML = `
        <span>${group.icon || '📁'} ${title}</span>
        <span class="qna-post-templates-tab-count">${count}</span>
      `;
      tabsContainer.appendChild(tab);
    });

    // Tab click listeners
    const allTabs = tabsContainer.querySelectorAll('.qna-post-templates-tab');
    allTabs.forEach(t => {
      t.addEventListener('click', () => {
        allTabs.forEach(x => x.classList.remove('is-active'));
        t.classList.add('is-active');
        const tabKey = t.getAttribute('data-tab-key');
        const searchInput = overlay.querySelector('#qnaPostTemplatesSearchInput');
        const bodyEl = document.getElementById('qnaPostTemplatesBody');
        window.QNA.filterPostTemplatesGrid(bodyEl, tabKey, searchInput ? searchInput.value : '');
      });
    });
  }

  // Render Groups & Tiles
  const bodyEl = overlay.querySelector('#qnaPostTemplatesBody');
  if (bodyEl) {
    window.QNA.renderPostTemplatesGroups(
      bodyEl,
      catalog,
      activeTemplateId,
      uiLang,
      (tplId) => window.QNA.selectPostTemplateFromModal(tplId),
      (tplItem) => window.QNA.openPostTemplateFullPreview(tplItem, uiLang, (tplId) => window.QNA.selectPostTemplateFromModal(tplId))
    );
  }

  // Reset search input
  const searchInput = overlay.querySelector('#qnaPostTemplatesSearchInput');
  if (searchInput) {
    searchInput.value = '';
    setTimeout(() => searchInput.focus(), 150);
  }

  // Display overlay
  document.body.classList.add('qna-post-templates-open');
  overlay.classList.add('is-visible');
};
