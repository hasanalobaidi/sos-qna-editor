function renderAdminTemplateAvailabilityPanel(containerEl, matrix, onToggleChange) {
  if (!containerEl) return;

  const langNames = {
    ar: 'العربية (Arabic)',
    en: 'English',
    fr: 'الفرنسية (French)',
    de: 'الألمانية (German)',
    es: 'الإسبانية (Spanish)',
    ru: 'الروسية (Russian)'
  };

  const templateNames = [
    { id: 'new-templates-51-general-intl', label: '51 عام / سياسة (General / Politics)' },
    { id: 'new-templates-51-local', label: '51 محلي (Local)' },
    { id: 'new-templates-51-economy', label: '51 اقتصاد (Economy)' },
    { id: 'new-templates-51-culture', label: '51 ثقافة (Culture)' },
    { id: 'new-templates-51-sports', label: '51 رياضة (Sports)' },
    { id: 'new-templates-51-tech', label: '51 تكنولوجيا (Technology)' },
    { id: 'new-templates-51-misc', label: '51 منوع (Miscellaneous)' },
    { id: 'statements-post', label: 'في حوار/تصريح لـ قنا 51 (Statement / Interview 51)' },
    { id: 'statements-landscape-post', label: 'في حوار/تصريح لـ قنا 51 — صورة عرضية (Statement / Interview 51 Landscape)' },
    { id: 'new-templates-51-gray', label: '51 رمادي (51 Gray)' },
    { id: 'amir-post', label: 'خبر الأمير (Amir Post)' },
    { id: 'post', label: 'القالب العادي القديم (Standard Post)' },
    { id: 'amir-post-grey', label: 'خبر الأمير رمادي (Amir Gray)' },
    { id: 'phone-call-post', label: 'اتصال / رمادي (Phone Call Gray)' },
    { id: 'amir-call-post', label: 'اتصال سمو الأمير (Amir Call)' },
    { id: 'excellency-call-post', label: 'اتصال معاليه (Excellency Call)' },
    { id: 'un-ameer-post', label: 'UN — منشور الأمير (UN Amir Post)' },
    { id: 'un-news-blue', label: 'UN — أخبار عامة (UN General News)' },
    { id: 'un-statement-portrait', label: 'UN — تصريح / صورة شخصية (UN Statement Portrait)' },
    { id: 'un-statement-landscape', label: 'UN — تصريح / صورة عرضية (UN Statement Landscape)' },
    { id: 'un-npt-df2026-amir', label: 'منتدى الدوحة — منشور الأمير (Doha Forum Amir Post)' },
    { id: 'un-npt-df2026-news', label: 'منتدى الدوحة — أخبار عامة (Doha Forum News)' },
    { id: 'un-df-statement-portrait', label: 'منتدى الدوحة — تصريح / صورة شخصية (Doha Forum Statement Portrait)' },
    { id: 'un-df-statement-landscape', label: 'منتدى الدوحة — تصريح / صورة عرضية (Doha Forum Statement Landscape)' },
    { id: 'un-npt-qnd2026-amir', label: 'اليوم الوطني — منشور الأمير (QND Amir Post)' },
    { id: 'un-npt-qnd2026-news', label: 'اليوم الوطني — أخبار عامة (QND General News)' },
    { id: 'un-npt-qnd2026-slogan', label: 'اليوم الوطني — شعار QND نص فقط (QND Slogan Text Only)' },
    { id: 'un-qnd-statement-portrait', label: 'اليوم الوطني — تصريح / صورة شخصية (QND Statement Portrait)' },
    { id: 'un-qnd-statement-landscape', label: 'اليوم الوطني — تصريح / صورة عرضية (QND Statement Landscape)' },
    { id: 'qnd2026-website-news', label: 'قوالب الموقع — اليوم الوطني عام (QND Website General)' }, // v3.14.160
    { id: 'qnd2026-website-amir', label: 'قوالب الموقع — اليوم الوطني الأمير (QND Website Amir)' },
    { id: 'website-general', label: 'قوالب الموقع — صورة عامة (Website General Photo)' },
    { id: 'website-amir', label: 'قوالب الموقع — صورة سمو الأمير (Website Amir Photo)' },
    { id: 'website-amir-call', label: 'قوالب الموقع — اتصال سمو الأمير (Website Amir Phone Call)' },
    { id: 'website-pm-call', label: 'قوالب الموقع — اتصال معالي رئيس الوزراء (Website Prime Minister Phone Call)' },
    { id: 'website-flags', label: 'قوالب الموقع — أعلام الدول (Website Country Flags)' }
  ];

  const langs = ['ar', 'en', 'fr', 'de', 'es', 'ru'];
  const activeMatrix = matrix || {};

  // Templates made in Design Studio, which this hand-written list cannot know about. Appended
  // rather than merged in, so the built-in rows keep the order the admin is used to reading.
  if (typeof window.QNA.getExtraTemplateAvailabilityRows === 'function') {
    templateNames.push(...window.QNA.getExtraTemplateAvailabilityRows(
      activeMatrix, templateNames.map(t => t.id), window.QNA.generatedTemplates));
  }

  let html = `
    <div class="template-availability-card">
      <div class="template-availability-header">
        <div>
          <h3>⚙️ إدارة تفعيل القوالب حسب اللغة (Template Availability by Language)</h3>
          <p>تمكين أو تعطيل القوالب لكل لغة على حدة. التغييرات تحفظ تلقائياً على القرص الدائم.</p>
        </div>
        <div class="template-availability-actions">
          <span id="tplAvailStatus" class="template-availability-status" style="display:none;"></span>
          <button type="button" class="btn-enable-all" id="btnEnableAllTemplates">تفعيل الجميع (Enable All)</button>
        </div>
      </div>
      
      <div class="template-availability-table-wrapper">
        <table class="template-availability-table">
          <thead>
            <tr>
              <th class="col-template">القالب (Template)</th>
              ${langs.map(l => `<th class="col-lang">${langNames[l] || l}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${templateNames.map(tpl => {
              return `
                <tr>
                  <td class="tpl-title">
                    <strong>${tpl.label}</strong>
                    <span class="tpl-code">${tpl.id}</span>
                  </td>
                  ${langs.map(l => {
                    // QND 2026: Arabic only until its LTR designs are ready — locked OFF (the server ignores an «on»).
                    const ltrBlocked = Boolean(window.QNA && typeof window.QNA.isQndLtrBlocked === 'function' && window.QNA.isQndLtrBlocked(tpl.id, l));
                    const isEnabled = !ltrBlocked && activeMatrix[l] && activeMatrix[l][tpl.id] !== false;
                    return `
                      <td class="col-toggle"${ltrBlocked ? ' title="العربية فقط حتى تجهز تصاميم اللغات الأخرى (Arabic only until the LTR designs are ready)"' : ''}>
                        <label class="switch-label"${ltrBlocked ? ' style="opacity:.35;cursor:not-allowed"' : ''}>
                          <input type="checkbox" 
                                 class="tpl-lang-toggle" 
                                 data-tpl="${tpl.id}" 
                                 data-lang="${l}" 
                                 ${ltrBlocked ? 'disabled data-ltr-blocked="1"' : ''}
                                 ${isEnabled ? 'checked' : ''}>
                          <span class="switch-slider"></span>
                        </label>
                      </td>
                    `;
                  }).join('')}
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  containerEl.innerHTML = html;

  const statusEl = containerEl.querySelector('#tplAvailStatus');
  let statusTimer = null;
  const showStatus = (text, type, autoHide = true) => {
    if (!statusEl) return;
    if (statusTimer) clearTimeout(statusTimer);
    statusEl.textContent = text;
    statusEl.className = 'template-availability-status ' + (type || '');
    statusEl.style.display = 'inline-block';
    if (autoHide) {
      statusTimer = setTimeout(() => {
        statusEl.style.display = 'none';
      }, 2800);
    }
  };

  // Add click listeners to all toggle checkboxes
  const inputs = containerEl.querySelectorAll('.tpl-lang-toggle');
  inputs.forEach(input => {
    input.addEventListener('change', async (e) => {
      const tplId = e.target.dataset.tpl;
      const langCode = e.target.dataset.lang;
      const enabled = e.target.checked;
      showStatus('⏳ جاري الحفظ...', 'saving', false);
      if (typeof onToggleChange === 'function') {
        const res = await onToggleChange(tplId, langCode, enabled);
        if (res === false) {
          e.target.checked = !enabled; // rollback on failure
          showStatus('❌ فشل الحفظ في السيرفر', 'error', true);
          alert('فشل حفظ حالة القالب في السيرفر. يرجى التحقق من الاتصال.');
        } else {
          showStatus('✅ تم الحفظ بنجاح (Saved)', 'saved', true);
        }
      }
    });
  });

  const btnEnableAll = containerEl.querySelector('#btnEnableAllTemplates');
  if (btnEnableAll) {
    btnEnableAll.addEventListener('click', async () => {
      const fullMatrix = {};
      langs.forEach(l => {
        fullMatrix[l] = {};
        templateNames.forEach(tpl => {
          fullMatrix[l][tpl.id] = true;
        });
      });

      inputs.forEach(input => {
        if (!input.disabled) input.checked = true; // QND LTR stays locked OFF
      });

      showStatus('⏳ جاري تفعيل الجميع...', 'saving', false);
      if (typeof onToggleChange === 'function') {
        const res = await onToggleChange({ matrix: fullMatrix });
        if (res === false) {
          showStatus('❌ فشل التفعيل في السيرفر', 'error', true);
          alert('فشل تفعيل الجميع في السيرفر.');
        } else {
          showStatus('✅ تم تفعيل وحفظ الجميع (All enabled)', 'saved', true);
        }
      }
    });
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderAdminTemplateAvailabilityPanel = renderAdminTemplateAvailabilityPanel;
}
