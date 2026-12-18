// Renders the manual Arabic edit tools panel for «افتتاحيات الصحف» (infographic-editorials-daily):
//   - Fixed reference font sizes (45px headline, 30px date, 27px gold prefix, 22px/30px body — zero shrink).
//   - 5 official Qatari daily newspapers (الشرق، الوطن، العرب، الراية، البننسولا) + custom logo upload option.
//   - InDesign-style Arabic Naskh Kashida (كشيدة) justification + 1-click last-line alignment toggle (center / right).
//   - Dual-zone protection (Doha skyscrapers & stacked newspapers on bottom-left + mahogany desk/footer on bottom-right)
//     across auto-arrange, manual canvas drag/nudge, live typing/pasting, and adding newspapers.
// One function per file (Rule A1).

function renderEditorialsDailyPanel(container, meta) {
  if (!container) {
    console.warn('[QNA] renderEditorialsDailyPanel: container missing');
    return;
  }
  container.replaceChildren();
  window.infographicValues = window.infographicValues || {};

  var sync = function (patch) {
    if (window.QNA && typeof window.QNA.syncEditorialsValuesToPreview === 'function') {
      window.QNA.syncEditorialsValuesToPreview(patch);
    }
  };
  var bindLimit = function (el, kind, getPref, onAccept, statusNode, layoutCheckFn) {
    if (window.QNA && typeof window.QNA.bindEditorialsBoxLimitGuard === 'function') {
      window.QNA.bindEditorialsBoxLimitGuard(el, kind, getPref, onAccept, statusNode, layoutCheckFn);
    } else {
      el.addEventListener('input', function () { onAccept(el.value); });
    }
  };
  var countLines = function (pref, txt) {
    if (window.QNA && typeof window.QNA.measureEditorialsBlockHeight === 'function') {
      return window.QNA.measureEditorialsBlockHeight(pref, txt).lines;
    }
    return 5;
  };
  var previewSampleText = (window.QNA && typeof window.QNA.getEditorialsPreviewText === 'function')
    ? window.QNA.getEditorialsPreviewText()
    : 'تحت عنوان "الوساطة المشتركة.. وجهود إنهاء الحرب": ظلت قطر وبتوجيهات ومتابعة مباشرة من سمو الأمير تواصل الليل بالنهار والقيام بكل ما يمكن عمله بالتنسيق مع مصر لضمان الوصول إلى اتفاق يحقن دماء الأبرياء في غزة';
  var formatLinesBadge = function (pref, txt) {
    var hasUser = Boolean(txt && String(txt).trim() !== '');
    var eff = hasUser ? txt : previewSampleText;
    return countLines(pref, eff) + ' / 10 أسطر' + (hasUser ? '' : ' · معاينة');
  };
  var prefixPresets = (window.QNA && typeof window.QNA.getEditorialsPrefixPresets === 'function')
    ? window.QNA.getEditorialsPrefixPresets()
    : [
      { lbl: 'تحت عنوان', val: 'تحت عنوان' },
      { lbl: 'قالت', val: 'قالت الصحيفة' },
      { lbl: 'أكدت', val: 'أكدت الصحيفة' },
      { lbl: 'أشارت', val: 'أشارت الصحيفة' },
      { lbl: 'بدون', val: '' }
    ];

  var catalog = (window.QNA && typeof window.QNA.getEditorialsNewspapersCatalog === 'function')
    ? window.QNA.getEditorialsNewspapersCatalog()
    : [];
  var catalogById = {};
  catalog.forEach(function (c) { catalogById[c.id] = c; });

  var parseFn = (window.QNA && window.QNA.parseEditorialsItems) || function () { return []; };
  var items = parseFn(window.infographicValues.itemsJson !== undefined ? window.infographicValues.itemsJson : '__DEFAULT__');
  if (!items.length && window.infographicValues.itemsJson === undefined && window.QNA && typeof window.QNA.getDefaultEditorialsItems === 'function') {
    items = window.QNA.getDefaultEditorialsItems();
  }

  var curLastAlign = window.infographicValues.lastLineAlign === 'right' ? 'right' : 'center';
  var curShowDivider = window.infographicValues.showDivider === '0' ? '0' : '1';
  var curGridSnap = window.infographicValues.gridSnap === '0' ? '0' : '1';

  var panelWrap = document.createElement('div');
  panelWrap.className = 'infographic-editorials-panel';
  panelWrap.dir = 'rtl';
  panelWrap.style.cssText = 'display:flex;flex-direction:column;gap:14px;margin-top:8px';

  // 1. Header & Style Settings Box
  var topBox = document.createElement('div');
  topBox.style.cssText = 'border:1px solid rgba(138,21,56,0.25);border-radius:10px;padding:12px;background:#fffafb';

  var secTitle = document.createElement('div');
  secTitle.textContent = '🗞️ إعدادات افتتاحيات الصحف (حجم خط ثابت · كشيدة · حماية الأبراج والصحف)';
  secTitle.style.cssText = 'font-weight:700;color:#8A1538;font-size:13px;margin-bottom:10px';
  topBox.appendChild(secTitle);

  var headLabel = document.createElement('label');
  headLabel.textContent = 'العنوان الرئيسي';
  headLabel.htmlFor = 'editorialsHeadlineInput';
  headLabel.style.cssText = 'display:block;font-weight:600;font-size:12.5px;margin-bottom:5px;color:#333';

  var headInput = document.createElement('input');
  headInput.type = 'text';
  headInput.id = 'editorialsHeadlineInput';
  headInput.dir = 'rtl';
  headInput.dataset.origBorder = '#d0c4c8';
  headInput.value = window.infographicValues.headline !== undefined
    ? window.infographicValues.headline
    : (meta && meta.fields && meta.fields.headline ? meta.fields.headline.default : 'افتتاحيات الصحف القطرية');
  headInput.style.cssText = 'width:100%;padding:8px 10px;border:1px solid #d0c4c8;border-radius:8px;font:inherit;box-sizing:border-box';

  var headStatus = document.createElement('div');
  headStatus.className = 'editorials-box-limit-status';
  headStatus.style.cssText = 'display:none;margin-top:4px;font-size:11.5px;color:#8A1538;font-weight:600';
  bindLimit(headInput, 'headline', null, function (val) { sync({ headline: val }); }, headStatus);

  var headPresets = document.createElement('div');
  headPresets.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;margin-bottom:12px';
  [
    { label: 'افتتاحيات الصحف القطرية', val: 'افتتاحيات الصحف القطرية' },
    { label: 'أبرز ما جاء في افتتاحيات الصحف', val: 'أبرز ما جاء في افتتاحيات الصحف' },
    { label: 'أقوال الصحف القطرية', val: 'أقوال الصحف القطرية' }
  ].forEach(function (preset) {
    var pBtn = document.createElement('button');
    pBtn.type = 'button';
    pBtn.textContent = preset.label;
    pBtn.style.cssText = 'padding:4px 9px;font-size:11.5px;border-radius:6px;border:1px solid #8A1538;background:#ffffff;color:#8A1538;font:inherit;cursor:pointer';
    pBtn.addEventListener('click', function () {
      if (typeof headInput.__setEditorialsAcceptedValue === 'function') headInput.__setEditorialsAcceptedValue(preset.val);
      else headInput.value = preset.val;
      sync({ headline: preset.val });
    });
    headPresets.appendChild(pBtn);
  });

  var dateLabel = document.createElement('label');
  dateLabel.textContent = 'نص التاريخ على التصميم';
  dateLabel.htmlFor = 'editorialsDateInput';
  dateLabel.style.cssText = 'display:block;font-weight:600;font-size:12.5px;margin-bottom:5px;color:#333';

  var dateInput = document.createElement('input');
  dateInput.type = 'text';
  dateInput.id = 'editorialsDateInput';
  dateInput.dir = 'rtl';
  dateInput.dataset.origBorder = '#d0c4c8';
  dateInput.placeholder = 'مثال: الأربعاء 25 نوفمبر 2026';
  if (!window.infographicValues.date && window.QNA && typeof window.QNA.formatEditorialsRelativeDate === 'function') {
    window.infographicValues.date = window.QNA.formatEditorialsRelativeDate(0);
  }
  dateInput.value = window.infographicValues.date || '';
  dateInput.style.cssText = 'width:100%;padding:8px 10px;border:1px solid #d0c4c8;border-radius:8px;font:inherit;box-sizing:border-box';

  var lockEditorialsDate = function () {
    if (window.state) {
      window.state.archivedInfographicDateSelection = {
        template: 'infographic-editorials-daily',
        pickedDate: window.state.pickedDate || null,
        dateOffset: Number(window.state.dateOffset || 0)
      };
    }
  };
  var dateStatus = document.createElement('div');
  dateStatus.className = 'editorials-box-limit-status';
  dateStatus.style.cssText = 'display:none;margin-top:4px;font-size:11.5px;color:#8A1538;font-weight:600';
  bindLimit(dateInput, 'date', null, function (val) {
    lockEditorialsDate();
    sync({ date: val });
  }, dateStatus);

  var dateBtns = document.createElement('div');
  dateBtns.style.cssText = 'display:flex;gap:6px;margin-top:6px;margin-bottom:12px';
  [
    { label: '📅 تاريخ اليوم (المعتاد للصحف)', offset: 0 },
    { label: '📅 تاريخ أمس', offset: -1 }
  ].forEach(function (dOpt) {
    var dBtn = document.createElement('button');
    dBtn.type = 'button';
    dBtn.textContent = dOpt.label;
    dBtn.style.cssText = 'padding:4px 9px;font-size:11.5px;border-radius:6px;border:1px solid #8A1538;background:#ffffff;color:#8A1538;font:inherit;cursor:pointer';
    dBtn.addEventListener('click', function () {
      if (window.QNA && typeof window.QNA.formatEditorialsRelativeDate === 'function') {
        var nextD = window.QNA.formatEditorialsRelativeDate(dOpt.offset);
        lockEditorialsDate();
        if (typeof dateInput.__setEditorialsAcceptedValue === 'function') dateInput.__setEditorialsAcceptedValue(nextD);
        else dateInput.value = nextD;
        sync({ date: nextD });
      }
    });
    dateBtns.appendChild(dBtn);
  });

  var alignLastLabel = document.createElement('div');
  alignLastLabel.textContent = 'محاذاة السطر الأخير من كل فقرة';
  alignLastLabel.style.cssText = 'font-weight:600;font-size:12.5px;margin-bottom:5px;color:#333';

  var alignLastRow = document.createElement('div');
  alignLastRow.style.cssText = 'display:flex;gap:6px;margin-bottom:10px';
  var btnLastCenter = document.createElement('button');
  btnLastCenter.type = 'button';
  btnLastCenter.id = 'editorialsLastCenterBtn';
  btnLastCenter.textContent = 'توسيط (ملف التصميم)';
  var btnLastRight = document.createElement('button');
  btnLastRight.type = 'button';
  btnLastRight.id = 'editorialsLastRightBtn';
  btnLastRight.textContent = 'محاذاة لليمين';

  var paintLastAlignBtns = function (mode) {
    var activeCss = 'flex:1;padding:6px 8px;border-radius:6px;border:1.5px solid #8A1538;background:#8A1538;color:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer';
    var idleCss = 'flex:1;padding:6px 8px;border-radius:6px;border:1px solid #d0c4c8;background:#fff;color:#333;font:inherit;font-size:12px;cursor:pointer';
    btnLastCenter.style.cssText = mode === 'center' ? activeCss : idleCss;
    btnLastRight.style.cssText = mode === 'right' ? activeCss : idleCss;
  };
  paintLastAlignBtns(curLastAlign);

  btnLastCenter.addEventListener('click', function () {
    curLastAlign = 'center';
    paintLastAlignBtns(curLastAlign);
    sync({ lastLineAlign: 'center' });
  });
  btnLastRight.addEventListener('click', function () {
    curLastAlign = 'right';
    paintLastAlignBtns(curLastAlign);
    sync({ lastLineAlign: 'right' });
  });
  alignLastRow.append(btnLastCenter, btnLastRight);

  var divToggleRow = document.createElement('label');
  divToggleRow.style.cssText = 'display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;color:#333;cursor:pointer';
  var divCheck = document.createElement('input');
  divCheck.type = 'checkbox';
  divCheck.id = 'editorialsDividerToggle';
  divCheck.checked = curShowDivider !== '0';
  divCheck.style.accentColor = '#8A1538';
  divCheck.addEventListener('change', function () {
    curShowDivider = divCheck.checked ? '1' : '0';
    sync({ showDivider: curShowDivider });
  });
  var divSpan = document.createElement('span');
  divSpan.textContent = 'إظهار الخط الفاصل الذهبي بين العمودين';
  divToggleRow.append(divCheck, divSpan);

  topBox.append(headLabel, headInput, headStatus, headPresets, dateLabel, dateInput, dateStatus, dateBtns, alignLastLabel, alignLastRow, divToggleRow);
  panelWrap.appendChild(topBox);

  // 2. Auto-Arrange, Manual Drag & Auto Grid Align Box
  var gridBox = document.createElement('div');
  gridBox.style.cssText = 'border:1px solid rgba(138,21,56,0.28);border-radius:10px;padding:12px;background:#f8f5f6';

  var gridTitle = document.createElement('div');
  gridTitle.textContent = '📐 ترتيب الصحف ومحاذاة الشبكة (تلقائي ويدوي)';
  gridTitle.style.cssText = 'font-weight:700;color:#8A1538;font-size:13px;margin-bottom:6px';
  gridBox.appendChild(gridTitle);

  var dragNote = document.createElement('div');
  dragNote.textContent = '💡 يقوم «ترتيب تلقائي للشبكة» بتوسيط الصحف الحالية في منتصف التصميم بمسافات متساوية أعلى وأسفل (سواء كانت 2 أو 3 أو 4 أو 5 صحف) مع الحفاظ على الأماكن التي اخترتها:';
  dragNote.style.cssText = 'font-size:11.5px;color:#555;line-height:1.4;margin-bottom:9px';
  gridBox.appendChild(dragNote);

  var snapRow = document.createElement('label');
  snapRow.style.cssText = 'display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;color:#333;margin-bottom:10px;cursor:pointer';
  var snapCheck = document.createElement('input');
  snapCheck.type = 'checkbox';
  snapCheck.id = 'editorialsGridSnapToggle';
  snapCheck.checked = curGridSnap !== '0';
  snapCheck.style.accentColor = '#8A1538';
  snapCheck.addEventListener('change', function () {
    curGridSnap = snapCheck.checked ? '1' : '0';
    sync({ gridSnap: curGridSnap });
  });
  var snapSpan = document.createElement('span');
  snapSpan.textContent = '🧲 جذب ومحاذاة تلقائية للشبكة أثناء التحريك اليدوي';
  snapRow.append(snapCheck, snapSpan);
  gridBox.appendChild(snapRow);

  var alignGridBtns = document.createElement('div');
  alignGridBtns.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px';

  var runAlignAction = function (actionName) {
    if (window.QNA && typeof window.QNA.applyEditorialsGridAlignAction === 'function') {
      items = window.QNA.applyEditorialsGridAlignAction(items, actionName);
      sync({ itemsJson: JSON.stringify(items) });
      rebuildCardsList();
    }
  };

  [
    { id: 'editorialsAutoArrangeBtn', label: '✨ ترتيب تلقائي للشبكة', action: 'auto-reset', primary: true, fullSpan: true },
    { id: 'editorialsAlignTopsBtn', label: '⎺ محاذاة الحواف العلوية', action: 'align-tops', primary: false },
    { id: 'editorialsAlignVerticalBtn', label: '⫯ محاذاة عمودية للعمودين', action: 'align-vertical', primary: false }
  ].forEach(function (cfg) {
    var b = document.createElement('button');
    b.type = 'button';
    b.id = cfg.id;
    b.textContent = cfg.label;
    b.style.cssText = (cfg.primary
      ? 'padding:7px 8px;border-radius:7px;border:1px solid #8A1538;background:#8A1538;color:#fff;font:inherit;font-size:11.8px;font-weight:700;cursor:pointer;'
      : 'padding:7px 8px;border-radius:7px;border:1px solid #8A1538;background:#ffffff;color:#8A1538;font:inherit;font-size:11.8px;font-weight:600;cursor:pointer;')
      + (cfg.fullSpan ? 'grid-column:1 / -1;' : '');
    b.addEventListener('click', function () { runAlignAction(cfg.action); });
    alignGridBtns.appendChild(b);
  });
  gridBox.appendChild(alignGridBtns);
  panelWrap.appendChild(gridBox);

  // 3. Newspapers Toolbar + List + Bottom Add Button
  var cardsHeader = document.createElement('div');
  cardsHeader.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap';

  var countBadge = document.createElement('div');
  countBadge.style.cssText = 'font-weight:700;color:#8A1538;font-size:13.5px';

  var actionsWrap = document.createElement('div');
  actionsWrap.style.cssText = 'display:flex;gap:6px';

  var addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.id = 'editorialsAddPaperBtn';
  addBtn.textContent = '+ إضافة صحيفة';
  addBtn.style.cssText = 'padding:6px 12px;border-radius:7px;border:1px solid #8A1538;background:#8A1538;color:#fff;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer';

  var clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.id = 'editorialsClearBtn';
  clearBtn.textContent = 'تفريغ النصوص';
  clearBtn.style.cssText = 'padding:6px 10px;border-radius:7px;border:1px solid #c9b5bc;background:#fff;color:#8A1538;font:inherit;font-size:12px;cursor:pointer';

  actionsWrap.append(addBtn, clearBtn);
  cardsHeader.append(countBadge, actionsWrap);
  panelWrap.appendChild(cardsHeader);

  var addNotice = document.createElement('div');
  addNotice.id = 'editorialsAddProtectionNotice';
  addNotice.style.cssText = 'display:none;padding:7px 10px;border-radius:7px;background:#fff2f5;border:1px solid #8A1538;color:#8A1538;font-size:12px;font-weight:600';
  panelWrap.appendChild(addNotice);

  var listEl = document.createElement('div');
  listEl.id = 'editorialsEditorList';
  listEl.style.cssText = 'display:flex;flex-direction:column;gap:10px';
  panelWrap.appendChild(listEl);

  var addBottomBtn = document.createElement('button');
  addBottomBtn.type = 'button';
  addBottomBtn.id = 'editorialsAddPaperBottomBtn';
  addBottomBtn.textContent = '+ إضافة صحيفة جديدة';
  addBottomBtn.style.cssText = 'width:100%;padding:9px 12px;border-radius:8px;border:1.5px dashed #8A1538;background:#fffafb;color:#8A1538;font:inherit;font-size:13px;font-weight:700;cursor:pointer';
  panelWrap.appendChild(addBottomBtn);

  var posBadges = [];
  var addWarnTimer = null;

  var commitItems = function () {
    sync({ itemsJson: JSON.stringify(items), gridSnap: curGridSnap });
  };

  var pickNextPaperId = function () {
    var used = items.map(function (it) { return it.paperId; });
    var order = ['sharq', 'watan', 'arab', 'raya', 'peninsula'];
    for (var i = 0; i < order.length; i++) {
      if (used.indexOf(order[i]) === -1) return order[i];
    }
    return 'sharq';
  };

  var addNewPaper = function () {
    if (items.length >= 6) return;
    var nextPid = pickNextPaperId();
    var candidate = items.concat([{ paperId: nextPid, customLogoUrl: '', prefix: 'قالت الصحيفة', text: '', customX: null, customY: null }]);
    if (window.QNA && typeof window.QNA.checkEditorialsLayoutFitsProtection === 'function' && !window.QNA.checkEditorialsLayoutFitsProtection(candidate)) {
      addNotice.textContent = '⚠️ وصلت لمنطقة الحماية السفلية (الأبراج والصحف / الطاولة) — قلّل أسطر الصحف الحالية لإضافة صحيفة جديدة';
      addNotice.style.display = 'block';
      if (addWarnTimer) clearTimeout(addWarnTimer);
      addWarnTimer = setTimeout(function () { addNotice.style.display = 'none'; }, 3200);
      return;
    }
    addNotice.style.display = 'none';
    items.push({ paperId: nextPid, customLogoUrl: '', prefix: 'قالت الصحيفة', text: '', customX: null, customY: null });
    commitItems();
    rebuildCardsList();
    var allTextareas = listEl.querySelectorAll('.editorials-card-text-input');
    var lastTa = allTextareas[allTextareas.length - 1];
    if (lastTa) {
      lastTa.focus();
    }
  };

  addBtn.addEventListener('click', addNewPaper);
  addBottomBtn.addEventListener('click', addNewPaper);

  clearBtn.addEventListener('click', function () {
    items = items.map(function (it) {
      return { paperId: it.paperId, customLogoUrl: it.customLogoUrl || '', prefix: it.prefix || 'قالت الصحيفة', text: '', customX: null, customY: null };
    });
    commitItems();
    rebuildCardsList();
  });

  var rebuildCardsList = function () {
    countBadge.textContent = 'الصحف المعروضة (' + items.length + ' / 6)';
    var maxed = items.length >= 6;
    addBtn.disabled = maxed;
    addBottomBtn.disabled = maxed;
    addBtn.style.opacity = maxed ? '0.5' : '1';
    addBottomBtn.style.opacity = maxed ? '0.5' : '1';
    listEl.replaceChildren();
    posBadges = [];

    items.forEach(function (item, idx) {
      var cardBox = document.createElement('div');
      cardBox.className = 'editorials-editor-card-item';
      cardBox.style.cssText = 'border:1px solid #dfd5d8;border-radius:10px;padding:10px;background:#ffffff;box-shadow:0 1px 4px rgba(0,0,0,0.03)';

      var rowTop = document.createElement('div');
      rowTop.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;flex-wrap:wrap';

      var leftMeta = document.createElement('div');
      leftMeta.style.cssText = 'display:flex;align-items:center;gap:6px';

      var badge = document.createElement('span');
      badge.textContent = 'صحيفة #' + (idx + 1);
      badge.style.cssText = 'font-weight:700;font-size:12.5px;color:#8A1538';

      var linesBadge = document.createElement('span');
      linesBadge.className = 'editorials-card-lines-badge';
      linesBadge.style.cssText = 'font-size:11px;padding:2px 6px;border-radius:5px;background:#f4eef0;color:#8A1538;font-weight:600';
      linesBadge.textContent = formatLinesBadge(item.prefix, item.text);

      leftMeta.append(badge, linesBadge);

      var tools = document.createElement('div');
      tools.style.cssText = 'display:flex;align-items:center;gap:4px';

      var swapNeighbor = function (otherIdx) {
        if (otherIdx < 0 || otherIdx >= items.length) return;
        var a = items[idx];
        var b = items[otherIdx];
        if ((a.customX !== null && a.customX !== undefined) || (b.customX !== null && b.customX !== undefined)
          || (a.customY !== null && a.customY !== undefined) || (b.customY !== null && b.customY !== undefined)) {
          var effSwap = items.map(function (it) {
            var effT = (it.text && String(it.text).trim() !== '') ? it.text : previewSampleText;
            return Object.assign({}, it, { text: effT });
          });
          var hSwap = effSwap.map(function (it) {
            return window.QNA && window.QNA.measureEditorialsBlockHeight
              ? window.QNA.measureEditorialsBlockHeight(it.prefix, it.text)
              : { blockHeight: 228.0, textHeight: 150.0, lines: 5 };
          });
          var lSwap = window.QNA && window.QNA.computeEditorialsAutoLayout
            ? window.QNA.computeEditorialsAutoLayout(effSwap, hSwap, false)
            : { placements: [] };
          var plA = (lSwap.placements || []).find(function (p) { return p.index === idx; });
          var plB = (lSwap.placements || []).find(function (p) { return p.index === otherIdx; });
          if (plA && plB) {
            a.customX = plB.x;
            a.customY = plB.y;
            b.customX = plA.x;
            b.customY = plA.y;
          }
        }
        items[otherIdx] = a;
        items[idx] = b;
        commitItems();
        rebuildCardsList();
      };

      var upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.textContent = '↑';
      upBtn.disabled = idx === 0;
      upBtn.style.cssText = 'padding:2px 7px;font-size:12px;border-radius:5px;border:1px solid #ccc;background:#fff;cursor:pointer';
      upBtn.addEventListener('click', function () { swapNeighbor(idx - 1); });

      var downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.textContent = '↓';
      downBtn.disabled = idx === items.length - 1;
      downBtn.style.cssText = 'padding:2px 7px;font-size:12px;border-radius:5px;border:1px solid #ccc;background:#fff;cursor:pointer';
      downBtn.addEventListener('click', function () { swapNeighbor(idx + 1); });

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.textContent = '✕';
      delBtn.title = 'حذف الصحيفة';
      delBtn.style.cssText = 'padding:2px 7px;font-size:12px;border-radius:5px;border:1px solid #e0b4b4;background:#fff5f5;color:#a11;cursor:pointer';
      delBtn.addEventListener('click', function () {
        items.splice(idx, 1);
        commitItems();
        rebuildCardsList();
      });

      tools.append(upBtn, downBtn, delBtn);
      rowTop.append(leftMeta, tools);

      // Newspaper selector + masthead preview
      var paperRow = document.createElement('div');
      paperRow.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:7px';

      var paperSelect = document.createElement('select');
      paperSelect.className = 'editorials-paper-select';
      paperSelect.style.cssText = 'flex:1;padding:6px 8px;border:1px solid #d4cbd0;border-radius:7px;font:inherit;font-size:12.5px;background:#fff';
      catalog.forEach(function (c) {
        var opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = '🗞️ ' + c.labelAr;
        paperSelect.appendChild(opt);
      });
      var customOpt = document.createElement('option');
      customOpt.value = 'custom';
      customOpt.textContent = '🖼️ شعار صحيفة مخصص...';
      paperSelect.appendChild(customOpt);
      paperSelect.value = item.paperId || 'sharq';
      if (window.QNA && typeof window.QNA.markEditorialsUsedPapers === 'function') window.QNA.markEditorialsUsedPapers(paperSelect, items, idx, catalog); // v3.14.85 wiring: one logo per newspaper

      var logoThumbWrap = document.createElement('div');
      logoThumbWrap.style.cssText = 'width:86px;height:34px;border:1px solid #ebe3e6;border-radius:6px;background:#f7f3ea;display:flex;align-items:center;justify-content:center;padding:2px;box-sizing:border-box';
      var logoThumb = document.createElement('img');
      logoThumb.style.cssText = 'max-width:80px;max-height:28px;object-fit:contain';
      var refreshThumb = function () {
        var metaItem = catalogById[item.paperId];
        var src = (item.paperId === 'custom' && item.customLogoUrl) ? item.customLogoUrl : (metaItem ? metaItem.logoUrl : '');
        logoThumb.src = src || '';
        logoThumb.style.display = src ? 'block' : 'none';
      };
      refreshThumb();
      logoThumbWrap.appendChild(logoThumb);
      paperRow.append(paperSelect, logoThumbWrap);

      var customUploadRow = document.createElement('div');
      customUploadRow.style.cssText = 'margin-bottom:7px;' + (item.paperId === 'custom' ? 'display:block' : 'display:none');
      var fileIn = document.createElement('input');
      fileIn.type = 'file';
      fileIn.accept = 'image/*';
      fileIn.style.cssText = 'font-size:11.5px;width:100%';
      fileIn.addEventListener('change', function () {
        var f = fileIn.files && fileIn.files[0];
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function () {
          item.customLogoUrl = String(reader.result || '');
          refreshThumb();
          commitItems();
        };
        reader.readAsDataURL(f);
      });
      customUploadRow.appendChild(fileIn);

      paperSelect.addEventListener('change', function () {
        item.paperId = paperSelect.value;
        customUploadRow.style.display = item.paperId === 'custom' ? 'block' : 'none';
        refreshThumb();
        commitItems();
        rebuildCardsList(); // v3.14.85 wiring: refresh every box's newspaper menu (used papers greyed out)
      });

      // Gold Prefix Row ("قالت الصحيفة")
      var prefWrap = document.createElement('div');
      prefWrap.style.cssText = 'display:flex;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap';

      var prefIn = document.createElement('input');
      prefIn.type = 'text';
      prefIn.className = 'editorials-card-prefix-input';
      prefIn.dir = 'rtl';
      prefIn.dataset.origBorder = '#e2cfa8';
      prefIn.placeholder = 'البادئة الذهبية (مثال: قالت الصحيفة)';
      prefIn.value = item.prefix !== undefined ? item.prefix : 'قالت الصحيفة';
      prefIn.style.cssText = 'flex:1;min-width:130px;padding:5px 8px;border:1px solid #e2cfa8;border-radius:7px;background:#fffdf8;color:#9a6f38;font:inherit;font-weight:700;font-size:12px;box-sizing:border-box';

      var prefPills = document.createElement('div');
      prefPills.style.cssText = 'display:flex;gap:3px;flex-wrap:wrap';
      prefixPresets.forEach(function (pp) {
        var pb = document.createElement('button');
        pb.type = 'button';
        pb.textContent = pp.lbl;
        pb.style.cssText = 'padding:3px 6px;font-size:10.5px;border-radius:5px;border:1px solid #d9c39a;background:#fffaf0;color:#7a5526;cursor:pointer;font:inherit';
        pb.addEventListener('click', function () {
          item.prefix = pp.val;
          if (typeof prefIn.__setEditorialsAcceptedValue === 'function') prefIn.__setEditorialsAcceptedValue(pp.val);
          else prefIn.value = pp.val;
          linesBadge.textContent = formatLinesBadge(item.prefix, item.text);
          commitItems();
        });
        prefPills.appendChild(pb);
      });
      prefWrap.append(prefIn, prefPills);

      var cardStatus = document.createElement('div');
      cardStatus.className = 'editorials-card-box-status';
      cardStatus.style.cssText = 'display:none;margin-top:4px;font-size:11.5px;color:#8A1538;font-weight:600';

      bindLimit(prefIn, 'prefix', null, function (val) {
        item.prefix = val;
        linesBadge.textContent = formatLinesBadge(item.prefix, item.text);
        commitItems();
      }, cardStatus);

      // Editorial Body Textarea (taller min-height + auto-grow so full preview placeholder & up to 10 lines fit without clipping)
      var textIn = document.createElement('textarea');
      textIn.className = 'editorials-card-text-input';
      textIn.dir = 'rtl';
      textIn.rows = 6;
      textIn.dataset.origBorder = '#b8dabc';
      textIn.placeholder = previewSampleText;
      textIn.value = item.text || '';
      textIn.style.cssText = 'width:100%;min-height:136px;padding:8px 10px;border:1px solid #b8dabc;border-radius:7px;background:#f2fff4;font:inherit;font-size:13px;line-height:1.45;resize:vertical;overflow-y:hidden;box-sizing:border-box;text-align:justify;text-align-last:right';

      bindLimit(textIn, 'body', function () { return item.prefix; }, function (val) {
        item.text = val;
        linesBadge.textContent = formatLinesBadge(item.prefix, val);
        commitItems();
      }, cardStatus, function (candText) {
        var curEff = (item.text && String(item.text).trim() !== '') ? item.text : previewSampleText;
        var curL = countLines(item.prefix, curEff);
        var nextL = countLines(item.prefix, candText);
        if (nextL <= curL) return true;
        var nextList = items.map(function (it, k) {
          return k === idx ? Object.assign({}, it, { text: candText }) : it;
        });
        return !(window.QNA && typeof window.QNA.checkEditorialsLayoutFitsProtection === 'function')
          || window.QNA.checkEditorialsLayoutFitsProtection(nextList);
      });
      if (window.QNA && typeof window.QNA.autosizeInfographicTextInput === 'function') {
        window.QNA.autosizeInfographicTextInput(textIn);
      }

      // Position readout + manual nudge
      var posRow = document.createElement('div');
      posRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:7px;padding-top:6px;border-top:1px dashed #ebe3e6;font-size:11.5px;color:#555;flex-wrap:wrap';

      var posStateText = document.createElement('span');
      var formatPosLabel = function (it) {
        return (it.customX !== null && it.customY !== null)
          ? ('✥ موقع يدوي: X=' + Math.round(it.customX) + ' · Y=' + Math.round(it.customY))
          : '📍 موقع تلقائي';
      };
      posStateText.textContent = formatPosLabel(item);
      posBadges.push({ el: posStateText, format: formatPosLabel });

      var nudgeWrap = document.createElement('div');
      nudgeWrap.style.cssText = 'display:flex;align-items:center;gap:3px';

      var nudgeBox = function (dx, dy) {
        var effItemText = (item.text && String(item.text).trim() !== '') ? item.text : previewSampleText;
        var hObj = window.QNA && window.QNA.measureEditorialsBlockHeight
          ? window.QNA.measureEditorialsBlockHeight(item.prefix, effItemText)
          : { blockHeight: 228.0 };
        var bounds = window.QNA && window.QNA.getEditorialsSafeBounds
          ? window.QNA.getEditorialsSafeBounds(false)
          : { minTop: 330.0, maxBottomLeft: 898.0, maxBottomRight: 1152.0, leftZoneMaxX: 530.0, blockWidth: 430.4 };

        if (item.customX === null || item.customY === null) {
          var effItemsForNudge = items.map(function (it) {
            var effT = (it.text && String(it.text).trim() !== '') ? it.text : previewSampleText;
            return Object.assign({}, it, { text: effT });
          });
          var heights = effItemsForNudge.map(function (it) {
            return window.QNA && window.QNA.measureEditorialsBlockHeight
              ? window.QNA.measureEditorialsBlockHeight(it.prefix, it.text)
              : { blockHeight: 228.0, textHeight: 150.0, lines: 5 };
          });
          var layoutObj = window.QNA && window.QNA.computeEditorialsAutoLayout
            ? window.QNA.computeEditorialsAutoLayout(effItemsForNudge, heights, false)
            : { placements: [] };
          var foundPl = (layoutObj.placements || []).find(function (p) { return p.index === idx; });
          item.customX = foundPl ? foundPl.x : 597.28;
          item.customY = foundPl ? foundPl.y : 344.0;
        }

        var nextX = Math.max(20.0, Math.min(1080.0 - bounds.blockWidth - 20.0, Math.round((item.customX + dx) * 10) / 10));
        var activeMaxBot = nextX < bounds.leftZoneMaxX ? bounds.maxBottomLeft : bounds.maxBottomRight;
        var maxTop = Math.max(bounds.minTop, activeMaxBot - hObj.blockHeight);
        var nextY = Math.max(bounds.minTop, Math.min(maxTop, Math.round((item.customY + dy) * 10) / 10));
        if (dy > 0 && nextY === item.customY && item.customY >= maxTop - 0.5) {
          cardStatus.textContent = nextX < bounds.leftZoneMaxX
            ? '⚠️ وصلت لمنطقة حماية الأبراج والصحف بأسفل اليسار'
            : '⚠️ وصلت لمنطقة حماية الطاولة والفوتر بالأسفل';
          cardStatus.style.display = 'block';
        }
        item.customX = nextX;
        item.customY = nextY;
        posStateText.textContent = formatPosLabel(item);
        resetPosBtn.style.display = 'inline-block';
        commitItems();
      };

      [
        { lbl: '→', dx: 8, dy: 0, title: 'تحريك لليمين' },
        { lbl: '←', dx: -8, dy: 0, title: 'تحريك لليسار' },
        { lbl: '↑', dx: 0, dy: -8, title: 'تحريك لأعلى' },
        { lbl: '↓', dx: 0, dy: 8, title: 'تحريك لأسفل' }
      ].forEach(function (nb) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = nb.lbl;
        b.title = nb.title;
        b.style.cssText = 'padding:1px 6px;font-size:11.5px;border-radius:4px;border:1px solid #ccc;background:#fff;cursor:pointer';
        b.addEventListener('click', function () { nudgeBox(nb.dx, nb.dy); });
        nudgeWrap.appendChild(b);
      });

      var resetPosBtn = document.createElement('button');
      resetPosBtn.type = 'button';
      resetPosBtn.textContent = '↺ تلقائي';
      resetPosBtn.style.cssText = 'padding:1px 7px;font-size:11px;border-radius:4px;border:1px solid #8A1538;background:#fff;color:#8A1538;cursor:pointer;'
        + ((item.customX !== null && item.customY !== null) ? 'display:inline-block' : 'display:none');
      resetPosBtn.addEventListener('click', function () {
        item.customX = null;
        item.customY = null;
        item.colSide = null;
        posStateText.textContent = formatPosLabel(item);
        resetPosBtn.style.display = 'none';
        commitItems();
      });
      nudgeWrap.appendChild(resetPosBtn);

      posRow.append(posStateText, nudgeWrap);
      cardBox.append(rowTop, paperRow, customUploadRow, prefWrap, textIn, cardStatus, posRow);
      listEl.appendChild(cardBox);
    });
  };

  window.QNA.__updateEditorialsPanelItemsFromCanvas = function (updatedItems, movedIdx) {
    // v3.14.82 bug fix (Hasan, 27 Nov 2026: «trying to edit a text in the input box, the preview is not updating»):
    // replacing the array left every text box / field / button of the panel writing into the OLD box objects, so
    // after dragging a box nothing typed was saved. Copy only the new position into the same objects instead.
    if (Array.isArray(updatedItems) && updatedItems.length === items.length) {
      updatedItems.forEach(function (u, i) {
        if (!u || !items[i]) return;
        items[i].customX = u.customX;
        items[i].customY = u.customY;
        if (Object.prototype.hasOwnProperty.call(u, 'colSide')) items[i].colSide = u.colSide;
      });
    } else {
      items = updatedItems;
    }
    if (posBadges[movedIdx] && items[movedIdx]) {
      posBadges[movedIdx].el.textContent = posBadges[movedIdx].format(items[movedIdx]);
      var cardNodes = listEl.querySelectorAll('.editorials-editor-card-item');
      var resetB = cardNodes[movedIdx] && cardNodes[movedIdx].querySelector('button:last-child');
      if (resetB) resetB.style.display = 'inline-block';
    }
    commitItems();
  };

  rebuildCardsList();
  container.appendChild(panelWrap);
  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      var badges = listEl.querySelectorAll('.editorials-card-lines-badge');
      for (var bi = 0; bi < badges.length && bi < items.length; bi++) {
        badges[bi].textContent = formatLinesBadge(items[bi].prefix, items[bi].text);
      }
    });
  }
  sync({
    headline: headInput.value,
    date: dateInput.value,
    lastLineAlign: curLastAlign,
    showDivider: curShowDivider,
    gridSnap: curGridSnap,
    itemsJson: JSON.stringify(items)
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderEditorialsDailyPanel = renderEditorialsDailyPanel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderEditorialsDailyPanel;
