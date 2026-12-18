// ============================================================================
// QNA Post Editor — Floating Templates Window Modal (Like Chat Window)
// Single-function file: Replaces native OS drop-down popovers with a dedicated,
// floating interactive Templates Window Modal (like the chat window).
// When open, the background editor turns 100% Black & White + Blurred (grayscale 100%, blur 5px).
//
// STATUS (v1.13): DORMANT - deliberately not loaded from index.html.
// This script builds ".qna-templates-window-*" elements, but editor.css section 13
// only styles ".qna-templates-drawer-*", so the two halves do not match and the
// modal would render unstyled. Its strings are also hardcoded Arabic, predating
// the v1.12 bilingual work. Before wiring it up: align the class names with the
// stylesheet (or add the matching CSS) and route every label through the shared
// I18N table in editor.js. The shipped templates picker is the native <select>
// enhanced by install-templates-dropdown-effects.js.
// ============================================================================

(function installTemplatesWindowModal() {
  if (window.QNA_TEMPLATES_WINDOW_INSTALLED) return;
  window.QNA_TEMPLATES_WINDOW_INSTALLED = true;

  // Category Theme Mappings — Call templates use landline phone ☎️ only (No circles!)
  const EXACT_CATEGORY_COLORS = {
    annabi: { color: '#8A1538', emoji: '🔴', icon: '🔴', nameAr: 'عنابي / محلي / أميري' },
    politics: { color: '#101c42', emoji: '🔵', icon: '🔵', nameAr: 'عام' },
    culture: { color: '#817851', emoji: '🟤', icon: '🟤', nameAr: 'ثقافة' },
    economy: { color: '#0f3f48', emoji: '🔵', icon: '🔵', nameAr: 'اقتصاد' },
    misc: { color: '#a55726', emoji: '🟠', icon: '🟠', nameAr: 'منوعات' },
    sports: { color: '#43703d', emoji: '🟢', icon: '🟢', nameAr: 'رياضة' },
    tech: { color: '#6c2f7c', emoji: '🟣', icon: '🟣', nameAr: 'تكنولوجيا' },
    gray: { color: '#636363', emoji: '⚪️', icon: '⚪️', nameAr: 'القوالب الرمادية' },
    callAmir: { color: '#8A1538', emoji: '☎️', icon: '☎️', nameAr: 'اتصال سمو الأمير', isCall: true },
    callExcellency: { color: '#a0a0a0', emoji: '☎️', icon: '☎️', nameAr: 'اتصال معاليه', isCall: true },
    callGray: { color: '#636363', emoji: '☎️', icon: '☎️', nameAr: 'اتصال رمادي', isCall: true }
  };

  function getExactCategoryColorObj(optionText, optionValue) {
    const text = (optionText || '').toLowerCase();
    const val = (optionValue || '').toLowerCase();

    if (text.includes('اتصال') || text.includes('call') || val.includes('call')) {
      if (val.includes('amir') || text.includes('أمير')) return EXACT_CATEGORY_COLORS.callAmir;
      if (val.includes('excellency') || text.includes('معالي')) return EXACT_CATEGORY_COLORS.callExcellency;
      return EXACT_CATEGORY_COLORS.callGray;
    }
    if (text.includes('أمير') || text.includes('amir') || val.includes('amir')) return EXACT_CATEGORY_COLORS.annabi;
    if (text.includes('سياسة') || text.includes('عام') || text.includes('politics') || val.includes('general')) return EXACT_CATEGORY_COLORS.politics;
    if (text.includes('ثقافة') || text.includes('culture') || val.includes('culture')) return EXACT_CATEGORY_COLORS.culture;
    if (text.includes('اقتصاد') || text.includes('economy') || val.includes('economy')) return EXACT_CATEGORY_COLORS.economy;
    if (text.includes('منوع') || text.includes('misc') || val.includes('misc')) return EXACT_CATEGORY_COLORS.misc;
    if (text.includes('رياضة') || text.includes('sports') || val.includes('sports')) return EXACT_CATEGORY_COLORS.sports;
    if (text.includes('تكنولوجيا') || text.includes('tech') || val.includes('tech')) return EXACT_CATEGORY_COLORS.tech;
    if (text.includes('محلي') || text.includes('local') || val.includes('local') || text.includes('عنابي')) return EXACT_CATEGORY_COLORS.annabi;
    if (text.includes('رمادي') || text.includes('gray') || val.includes('gray')) return EXACT_CATEGORY_COLORS.gray;

    return EXACT_CATEGORY_COLORS.annabi;
  }

  function applyTemplatesWindowBlur() {
    document.body.classList.add('qna-templates-window-open');
  }

  function removeTemplatesWindowBlur() {
    document.body.classList.remove('qna-templates-window-open');
  }

  function createTemplatesWindowModal() {
    let overlay = document.getElementById('qnaTemplatesWindowOverlay');
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.id = 'qnaTemplatesWindowOverlay';
    overlay.className = 'qna-templates-window-overlay';

    overlay.innerHTML = `
      <div class="qna-templates-window-card">
        <div class="qna-templates-window-header">
          <div class="qna-templates-window-title">
            <span>🎨</span>
            <span>اختر قالب التغريدة / النشرة (51 قالب)</span>
          </div>
          <button type="button" class="qna-templates-window-close" id="btnCloseTemplatesWindow">✕</button>
        </div>
        <div class="qna-templates-window-search">
          <input type="text" id="qnaTemplatesSearchInput" class="qna-templates-search-input" placeholder="🔍 ابحث عن اسم القالب (محلي، اقتصاد، رياضة، اتصال...)" />
        </div>
        <div class="qna-templates-window-body" id="qnaTemplatesWindowBody">
          <!-- Populated dynamically -->
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    // Close listener
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.id === 'btnCloseTemplatesWindow') {
        closeTemplatesWindow();
      }
    });

    // Search input listener
    const searchInput = overlay.querySelector('#qnaTemplatesSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        filterTemplatesList(e.target.value);
      });
    }

    return overlay;
  }

  function filterTemplatesList(query) {
    const q = (query || '').trim().toLowerCase();
    const items = document.querySelectorAll('.qna-template-card-item');
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (!q || text.includes(q)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  }

  function openTemplatesWindow() {
    const selectEl = document.getElementById('templateSelect');
    if (!selectEl) return;

    const overlay = createTemplatesWindowModal();
    const bodyContainer = document.getElementById('qnaTemplatesWindowBody');
    if (!bodyContainer) return;

    bodyContainer.innerHTML = '';
    const searchInput = document.getElementById('qnaTemplatesSearchInput');
    if (searchInput) searchInput.value = '';

    // Read options from selectEl or options array
    const options = Array.from(selectEl.options);
    if (options.length > 0) {
      const grid = document.createElement('div');
      grid.className = 'qna-templates-grid';

      options.forEach(opt => {
        if (!opt.value || opt.style.display === 'none') return;
        const item = createTemplateCardItem(opt, selectEl);
        grid.appendChild(item);
      });

      bodyContainer.appendChild(grid);
    }

    // Apply Black & White + Blur filter to editor page
    applyTemplatesWindowBlur();
    overlay.classList.add('is-open');
  }

  function closeTemplatesWindow() {
    const overlay = document.getElementById('qnaTemplatesWindowOverlay');
    if (overlay) {
      overlay.classList.remove('is-open');
    }
    removeTemplatesWindowBlur();
  }

  function createTemplateCardItem(optionEl, selectEl) {
    const card = document.createElement('div');
    const isSelected = optionEl.value === selectEl.value;
    card.className = `qna-template-card-item ${isSelected ? 'is-selected' : ''}`;

    let text = optionEl.textContent.replace(/^[🔴🔵🟢🟡🟣🟤⚪️🩵🟠⚫️🔴☎️📞❤️💚💙🤍\s•●]+/, '').trim();
    text = text.replace(/[❤️💚💙🤍🩵]/g, '');

    const colorObj = getExactCategoryColorObj(text, optionEl.value);

    // Call templates get ☎️ icon ONLY (No circle dots!)
    const dotHtml = colorObj.isCall
      ? ''
      : `<span class="qna-category-color-dot" style="background-color: ${colorObj.color}; box-shadow: 0 0 10px ${colorObj.color}80;"></span>`;

    const nameHtml = colorObj.isCall
      ? `☎️  ${text}`
      : text;

    card.innerHTML = `
      ${dotHtml}
      <span class="qna-template-card-name">${nameHtml}</span>
      ${isSelected ? '<span class="qna-template-card-check">✓</span>' : ''}
    `;

    card.addEventListener('click', (e) => {
      e.stopPropagation();
      selectEl.value = optionEl.value;
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
      closeTemplatesWindow();
    });

    return card;
  }

  function setupTemplatesWindowTriggers() {
    const selectEl = document.getElementById('templateSelect');
    if (!selectEl) return;

    // Attach click listener to template-picker wrapper
    const pickerWrap = selectEl.closest('.template-picker');
    if (pickerWrap) {
      pickerWrap.addEventListener('click', (e) => {
        // Prevent native OS drop-down from opening
        if (e.target.tagName.toLowerCase() === 'select') {
          e.preventDefault();
        }
        openTemplatesWindow();
      });
    } else {
      selectEl.addEventListener('click', (e) => {
        e.preventDefault();
        openTemplatesWindow();
      });
    }

    // Expose global open window helper
    window.QNA = window.QNA || {};
    window.QNA.openTemplatesWindow = openTemplatesWindow;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupTemplatesWindowTriggers);
  } else {
    setupTemplatesWindowTriggers();
  }
})();
