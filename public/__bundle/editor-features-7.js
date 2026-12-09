;try {
// ============================================================================
// QNA Post Editor — Native Dropdown Menu with Apple Circle Emojis
// Single-function file: Enhances the native <select id="templateSelect"> dropdown menu
// with Apple circle emojis (🔴, 🔵, 🟤, 🟢, 🟣, 🟠, ⚪️) and landline phone icons (☎️).
// 100% native, hyper-fast, fully responsive across all browsers!
// ============================================================================

(function installTemplatesDropdownEffects() {
  if (window.QNA_TEMPLATES_DROPDOWN_INSTALLED) return;
  window.QNA_TEMPLATES_DROPDOWN_INSTALLED = true;

  // Clean up any lingering custom popover elements if present
  const oldPopover = document.getElementById('qnaCustomTemplatePopover');
  if (oldPopover) oldPopover.remove();

  // Category Theme Mappings — Uses Apple circle emojis
  const EXACT_CATEGORY_COLORS = {
    annabi: { emoji: '🔴', nameAr: 'عنابي / محلي / أميري' },
    politics: { emoji: '🔵', nameAr: 'عام' },
    culture: { emoji: '🟤', nameAr: 'ثقافة' },
    economy: { emoji: '🔵', nameAr: 'اقتصاد' },
    misc: { emoji: '🟠', nameAr: 'منوعات' },
    sports: { emoji: '🟢', nameAr: 'رياضة' },
    tech: { emoji: '🟣', nameAr: 'تكنولوجيا' },
    gray: { emoji: '⚪️', nameAr: 'القوالب الرمادية' },
    callAmir: { emoji: '☎️', isCall: true, nameAr: 'اتصال سمو الأمير' },
    callExcellency: { emoji: '☎️', isCall: true, nameAr: 'اتصال معاليه' },
    callGray: { emoji: '☎️', isCall: true, nameAr: 'اتصال رمادي' }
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

  function updateNativeSelectColorIcons(selectEl) {
    if (!selectEl) return;

    Array.from(selectEl.options).forEach(opt => {
      let text = opt.textContent;
      text = text.replace(/^[🔴🔵🟢🟡🟣🟤⚪️🩵🟠⚫️🔴☎️📞❤️💚💙🤍\s•●]+/, '').trim();
      text = text.replace(/[❤️💚💙🤍🩵🔴🔵🟢🟡🟣🟤⚪️🟠⚫️]/g, '');

      const colorObj = getExactCategoryColorObj(text, opt.value);
      opt.textContent = `${colorObj.emoji}  ${text}`;
    });
  }

  function initNativeAppleCircleDropdown() {
    const selectEl = document.getElementById('templateSelect');
    if (!selectEl) return;

    // Decorate options on load
    updateNativeSelectColorIcons(selectEl);

    // Re-decorate when select changes
    selectEl.addEventListener('change', () => {
      updateNativeSelectColorIcons(selectEl);
    });

    // Observe innerHTML changes to re-decorate dynamically when templates list is loaded
    const observer = new MutationObserver(() => {
      observer.disconnect();
      updateNativeSelectColorIcons(selectEl);
      observer.observe(selectEl, { childList: true });
    });
    observer.observe(selectEl, { childList: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNativeAppleCircleDropdown);
  } else {
    initNativeAppleCircleDropdown();
  }
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-templates-dropdown-effects.js:", qnaErr); }
;try {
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

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-user-total-exports-badge.js:", qnaErr); }
;try {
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

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-export-count-flying-badge.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.validateNewUserQnaEmail = function validateNewUserQnaEmail(email) {
  const cleaned = String(email || '').replace(/\s+/g, '').trim().toLowerCase();
  return /^[a-z0-9._%+-]+@qna\.org\.qa$/i.test(cleaned);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-user/validate-new-user-qna-email.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.validateNewUserArabicName = function validateNewUserArabicName(name) {
  const cleaned = String(name || '').replace(/\s+/g, ' ').trim();
  return cleaned.length >= 2;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-user/validate-new-user-arabic-name.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.showNewUserModal = function showNewUserModal() {
  const identityGate = document.getElementById('identityGate');
  const newUserGate = document.getElementById('newUserGate');
  const errorEl = document.getElementById('newUserError');
  if (identityGate) identityGate.hidden = true;
  if (newUserGate) newUserGate.hidden = false;
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-user/show-new-user-modal.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.hideNewUserModal = function hideNewUserModal() {
  const identityGate = document.getElementById('identityGate');
  const newUserGate = document.getElementById('newUserGate');
  const errorEl = document.getElementById('newUserError');
  if (newUserGate) newUserGate.hidden = true;
  if (identityGate) identityGate.hidden = false;
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-user/hide-new-user-modal.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.submitNewUserRegistrationForm = async function submitNewUserRegistrationForm(e) {
  if (e) e.preventDefault();
  const nameInput = document.getElementById('newUserNameAr');
  const emailInput = document.getElementById('newUserEmail');
  const errorEl = document.getElementById('newUserError');

  const name = String(nameInput ? nameInput.value : '').trim();
  const email = String(emailInput ? emailInput.value : '').trim();

  if (errorEl) {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
  }

  if (!window.QNA.validateNewUserArabicName(name)) {
    if (errorEl) {
      errorEl.textContent = 'يرجى كتابة الاسم الثلاثي أو الثنائي باللغة العربية بشكل صحيح.';
      errorEl.style.display = 'block';
    }
    return;
  }

  if (!window.QNA.validateNewUserQnaEmail(email)) {
    if (errorEl) {
      errorEl.textContent = 'عذراً، يُقبل فقط البريد الإلكتروني الرسمي المنتهي بـ @qna.org.qa';
      errorEl.style.display = 'block';
    }
    return;
  }

  try {
    const res = await fetch('/api/editor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name,
        email: email,
        isNewUserRegistration: true
      })
    });

    const data = await res.json();
    if (data.pending) {
      if (window.QNA && typeof window.QNA.showPendingUserApprovalModal === 'function') {
        window.QNA.showPendingUserApprovalModal(data.error);
      } else if (errorEl) {
        errorEl.textContent = data.error || 'تم إرسال طلب تسجيلك لمدير النظام بانتظار الموافقة. يرجى التواصل مع مسؤول البرنامج: h.hussein@qna.org.qa (حسن العبيدي)';
        errorEl.style.display = 'block';
      }
      return;
    }

    if (!res.ok || data.error) {
      if (errorEl) {
        errorEl.textContent = data.error || 'فشل تسجيل المستخدم الجديد. يرجى المحاولة لاحقاً.';
        errorEl.style.display = 'block';
      }
      return;
    }

    if (window.QNA && typeof window.QNA.onNewUserRegistrationSuccess === 'function') {
      window.QNA.onNewUserRegistrationSuccess(data);
    }
  } catch (err) {
    if (errorEl) {
      errorEl.textContent = 'حدث خطأ في الاتصال بالخادم. يرجى المحاولة لاحقاً.';
      errorEl.style.display = 'block';
    }
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-user/submit-new-user-registration-form.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.onNewUserRegistrationSuccess = function onNewUserRegistrationSuccess(data) {
  if (!data) return;

  if (window.QNA && typeof window.QNA.hideNewUserModal === 'function') {
    window.QNA.hideNewUserModal();
  }

  const identityGate = document.getElementById('identityGate');
  if (identityGate) identityGate.hidden = true;

  const dailyConfirmationGate = document.getElementById('dailyConfirmationGate');
  if (dailyConfirmationGate) dailyConfirmationGate.hidden = true;

  if (typeof window.setEditorProfileData === 'function') {
    window.setEditorProfileData(data);
  } else if (window.QNA.editorProfile) {
    window.QNA.editorProfile.name = data.name || '';
    window.QNA.editorProfile.email = data.email || '';
    window.QNA.editorProfile.known = true;
  }

  if (typeof window.storeProfile === 'function') {
    window.storeProfile(data);
  }

  if (typeof window.markCloudDailyConfirmationDone === 'function') {
    window.markCloudDailyConfirmationDone(data);
  }

  if (typeof window.setEditorWelcome === 'function') {
    window.setEditorWelcome(data.name || '');
  }

  if (typeof window.applyAdminUi === 'function') {
    window.applyAdminUi();
  }

  const layout = document.querySelector('.layout');
  if (layout) layout.focus();
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-user/handle-new-user-registration-success.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.showPendingUserApprovalModal = function showPendingUserApprovalModal(messageText) {
  const errorEl = document.getElementById('newUserError');
  if (!errorEl) return;

  const text = messageText || 'تم إرسال طلب تسجيلك لمدير النظام بانتظار الموافقة. يرجى التواصل مع مسؤول البرنامج: h.hussein@qna.org.qa (حسن العبيدي)';

  errorEl.innerHTML = `
    <div style="background: #fff8e1; border: 1.5px solid #ffa000; border-radius: 10px; padding: 14px 16px; margin-top: 12px; text-align: right; color: #5d4037; font-size: 13.5px; line-height: 1.6;">
      <div style="font-weight: bold; font-size: 15px; color: #b71c1c; margin-bottom: 6px; display: flex; align-items: center; justify-content: flex-end; gap: 6px;">
        ⏳ بانتظار موافقة مدير النظام
      </div>
      <div>${text}</div>
    </div>
  `;
  errorEl.style.display = 'block';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-user/show-pending-user-approval-modal.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.installNewUserRegistrationListeners = function installNewUserRegistrationListeners() {
  const btnNewUser = document.getElementById('btnNewUserRegister');
  const btnCancel = document.getElementById('btnCancelNewUser');
  const newUserForm = document.getElementById('newUserForm');

  if (btnNewUser) {
    btnNewUser.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof window.QNA.showNewUserModal === 'function') {
        window.QNA.showNewUserModal();
      }
    });
  }

  if (btnCancel) {
    btnCancel.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof window.QNA.hideNewUserModal === 'function') {
        window.QNA.hideNewUserModal();
      }
    });
  }

  if (newUserForm) {
    newUserForm.addEventListener('submit', (e) => {
      if (typeof window.QNA.submitNewUserRegistrationForm === 'function') {
        window.QNA.submitNewUserRegistrationForm(e);
      }
    });
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-user/install-new-user-registration-listeners.js:", qnaErr); }
;try {
function getForeignLanguageName(code) {
  const map = {
    fr: 'الفرنسية',
    de: 'الألمانية',
    es: 'الإسبانية',
    ru: 'الروسية'
  };
  return map[String(code || '').toLowerCase()] || '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignLanguageName = getForeignLanguageName;
}

;if (typeof getForeignLanguageName === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getForeignLanguageName')) window.getForeignLanguageName = getForeignLanguageName; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/foreign-languages/get-foreign-language-name.js:", qnaErr); }
;try {
function getForeignSubtitleDefault(langCode) {
  const code = String(langCode || '').toLowerCase();
  const map = {
    fr: 'Préliminaire',
    de: 'Vorläufig',
    es: 'Preliminar',
    ru: 'Предварительно'
  };
  return map[code] || '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignSubtitleDefault = getForeignSubtitleDefault;
}

;if (typeof getForeignSubtitleDefault === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getForeignSubtitleDefault')) window.getForeignSubtitleDefault = getForeignSubtitleDefault; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/foreign-languages/get-foreign-subtitle-default.js:", qnaErr); }
;try {
function getForeignHeadlinePreviewText(langCode) {
  const code = String(langCode || '').toLowerCase();
  const map = {
    fr: 'Texte principal',
    de: 'Haupttext',
    es: 'Texto principal',
    ru: 'Основной текст'
  };
  const word = map[code] || '';
  return word ? Array(11).fill(word).join(' ') : '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignHeadlinePreviewText = getForeignHeadlinePreviewText;
}

;if (typeof getForeignHeadlinePreviewText === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getForeignHeadlinePreviewText')) window.getForeignHeadlinePreviewText = getForeignHeadlinePreviewText; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/foreign-languages/get-foreign-headline-preview-text.js:", qnaErr); }
;try {
function getForeignHeadlineInputPlaceholder(langCode) {
  const code = String(langCode || '').toLowerCase();
  const map = {
    fr: 'Rédigez le titre principal ici...',
    de: 'Schreiben Sie hier die Hauptüberschrift...',
    es: 'Escriba el titular principal aquí...',
    ru: 'Напишите заголовок здесь...'
  };
  return map[code] || '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignHeadlineInputPlaceholder = getForeignHeadlineInputPlaceholder;
}

;if (typeof getForeignHeadlineInputPlaceholder === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getForeignHeadlineInputPlaceholder')) window.getForeignHeadlineInputPlaceholder = getForeignHeadlineInputPlaceholder; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/foreign-languages/get-foreign-headline-input-placeholder.js:", qnaErr); }
;try {
function getForeignImagePlaceholderPrompt(langCode) {
  const code = String(langCode || '').toLowerCase();
  const map = {
    fr: 'Placez une ou plusieurs images',
    de: 'Fügen Sie ein oder mehrere Bilder ein',
    es: 'Coloque una o más imágenes',
    ru: 'Поместите одно или несколько изображений'
  };
  return map[code] || '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignImagePlaceholderPrompt = getForeignImagePlaceholderPrompt;
}

;if (typeof getForeignImagePlaceholderPrompt === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getForeignImagePlaceholderPrompt')) window.getForeignImagePlaceholderPrompt = getForeignImagePlaceholderPrompt; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/foreign-languages/get-foreign-image-placeholder-prompt.js:", qnaErr); }
;try {
function updateForeignLangUiState(currentContentLang) {
  const toggle = document.getElementById('btnForeignLangToggle');
  const items = document.querySelectorAll('.foreign-lang-item');
  const lang = String(currentContentLang || '').toLowerCase();
  const getLangName = (window.QNA && window.QNA.getForeignLanguageName) || (c => c);

  let activeForeignName = '';

  items.forEach(item => {
    const itemLang = String(item.dataset.foreignLang || '').toLowerCase();
    const isActive = itemLang === lang;
    item.classList.toggle('is-active', isActive);
    if (isActive) {
      activeForeignName = getLangName(itemLang);
    }
  });

  if (toggle) {
    const labelSpan = toggle.querySelector('.foreign-lang-label');
    if (labelSpan) {
      labelSpan.textContent = activeForeignName ? `وحدة اللغات (${activeForeignName})` : 'وحدة اللغات';
    }
    toggle.classList.toggle('is-active', Boolean(activeForeignName));
  }

  if (activeForeignName) {
    document.querySelectorAll('[data-lang-choice]').forEach(btn => {
      btn.classList.remove('is-active');
    });
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.updateForeignLangUiState = updateForeignLangUiState;
}

;if (typeof updateForeignLangUiState === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'updateForeignLangUiState')) window.updateForeignLangUiState = updateForeignLangUiState; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/foreign-languages/update-foreign-lang-ui-state.js:", qnaErr); }
;try {
function setForeignContentLanguage(langCode, onChanged) {
  const code = String(langCode || '').toLowerCase();

  // Switch UI language to English LTR mode as requested by user
  if (window.QNA && typeof window.QNA.setUiLanguage === 'function') {
    window.QNA.setUiLanguage('en');
  }

  // Set content language to foreign language choice (fr, de, es, ru)
  if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
    window.QNA.setContentLanguage(code, onChanged);
  }

  // Refresh template select options for active language
  if (typeof renderTemplateOptions === 'function') {
    renderTemplateOptions();
  }

  // Update foreign language dropdown UI state
  if (window.QNA && typeof window.QNA.updateForeignLangUiState === 'function') {
    window.QNA.updateForeignLangUiState(code);
  }

  // Update headline input placeholder if localized placeholder exists
  const headlineInput = document.getElementById('headlineInput');
  if (headlineInput && window.QNA && typeof window.QNA.getForeignHeadlineInputPlaceholder === 'function') {
    const ph = window.QNA.getForeignHeadlineInputPlaceholder(code);
    if (ph) headlineInput.placeholder = ph;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setForeignContentLanguage = setForeignContentLanguage;
}

;if (typeof setForeignContentLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'setForeignContentLanguage')) window.setForeignContentLanguage = setForeignContentLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/foreign-languages/set-foreign-content-language.js:", qnaErr); }
;try {
function installForeignLanguageDropdown(onLanguageSelect) {
  const toggle = document.getElementById('btnForeignLangToggle');
  const menu = document.getElementById('foreignLangMenu');
  const items = document.querySelectorAll('.foreign-lang-item');

  if (!toggle || !menu) return;

  function closeMenu() {
    menu.style.display = 'none';
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isVisible = menu.classList.contains('is-open') || menu.style.display === 'block';
    if (isVisible) {
      closeMenu();
    } else {
      menu.style.display = 'block';
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });

  items.forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = item.dataset.foreignLang;
      closeMenu();
      if (typeof window.QNA.setForeignContentLanguage === 'function') {
        window.QNA.setForeignContentLanguage(lang, onLanguageSelect);
      }
    });
  });

  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('foreignLangDropdown');
    if (dropdown && !dropdown.contains(e.target)) {
      closeMenu();
    }
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installForeignLanguageDropdown = installForeignLanguageDropdown;

  const autoInit = () => {
    const onChange = window.QNA.onContentLanguageChanged || null;
    installForeignLanguageDropdown(onChange);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoInit);
  } else {
    autoInit();
  }
}

;if (typeof installForeignLanguageDropdown === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installForeignLanguageDropdown')) window.installForeignLanguageDropdown = installForeignLanguageDropdown; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/foreign-languages/install-foreign-language-dropdown.js:", qnaErr); }
;try {
function filterAvailableTemplatesForLang(templateId, langCode, matrix) {
  // QND 2026: Arabic only until its LTR designs are ready — OFF in every other content language, whatever Admin set.
  if (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isQndLtrBlocked === 'function'
    && window.QNA.isQndLtrBlocked(templateId, langCode)) return false;
  if (!matrix || typeof matrix !== 'object') return true;
  const lang = String(langCode || 'ar').toLowerCase();
  const tplId = String(templateId || '').trim();

  if (!matrix[lang]) return true;
  if (typeof matrix[lang][tplId] === 'boolean') {
    return matrix[lang][tplId];
  }
  return true; // Enabled by default
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.filterAvailableTemplatesForLang = filterAvailableTemplatesForLang;
}

;if (typeof filterAvailableTemplatesForLang === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'filterAvailableTemplatesForLang')) window.filterAvailableTemplatesForLang = filterAvailableTemplatesForLang; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/filter-available-templates-for-lang.js:", qnaErr); }
//# sourceMappingURL=/sos-qna-editor/public/__bundle/editor-features-7.js.map?v=92629d629666