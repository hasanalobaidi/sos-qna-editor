// Renders the manual Arabic edit tools panel for «موجز الأخبار» (infographic-mojaz-daily):
// - Fixed reference font sizes everywhere (0 font-size reduction); dynamic box height from 2 to 10 lines max.
// - Full-justified Arabic paragraphs with right-aligned last line (normalizes pasted line breaks automatically).
// - Enforces the bottom ships protection area on both 1080×1350 and 1080×1920 Story during typing, adding boxes, and moving.
// One function per file (Rule A1).

function renderMojazDailyPanel(container, meta) {
  if (!container) {
    console.warn('[QNA] renderMojazDailyPanel: container missing');
    return;
  }
  container.replaceChildren();
  window.infographicValues = window.infographicValues || {};

  var sync = function (patch) {
    if (window.QNA && typeof window.QNA.syncMojazValuesToPreview === 'function') {
      window.QNA.syncMojazValuesToPreview(patch);
    }
  };
  var bindLimit = function (el, kind, onAccept, statusNode, layoutCheckFn) {
    if (window.QNA && typeof window.QNA.bindMojazBoxLimitGuard === 'function') {
      window.QNA.bindMojazBoxLimitGuard(el, kind, onAccept, statusNode, layoutCheckFn);
    } else {
      el.addEventListener('input', function () { onAccept(el.value); });
    }
  };
  var countLines = function (txt) {
    if (window.QNA && typeof window.QNA.measureMojazCardHeight === 'function') {
      return window.QNA.measureMojazCardHeight(txt).lines;
    }
    return 2;
  };
  var previewSampleText = (window.QNA && typeof window.QNA.getMojazPreviewText === 'function')
    ? window.QNA.getMojazPreviewText()
    : 'استضافت دولة قطر بالشراكة مع المملكة الأردنية الهاشمية والمملكة المتحدة، اجتماع "الدعوة إلى العمل" بشأن الأوضاع الإنسانية في قطاع غزة على هامش الدورة الـ81.';
  var formatLinesBadge = function (txt) {
    var hasUser = Boolean(txt && String(txt).trim() !== '');
    var eff = hasUser ? txt : previewSampleText;
    return countLines(eff) + ' / 10 أسطر' + (hasUser ? '' : ' · معاينة');
  };

  var parseFn = (window.QNA && window.QNA.parseMojazItems) || function () { return []; };
  var items = parseFn(window.infographicValues.itemsJson !== undefined ? window.infographicValues.itemsJson : '__DEFAULT__');
  if (!items.length && window.infographicValues.itemsJson === undefined && window.QNA && typeof window.QNA.getDefaultMojazItems === 'function') {
    items = window.QNA.getDefaultMojazItems();
  }

  var curAlignMode = window.infographicValues.alignMode || 'top';
  var curGridSnap = window.infographicValues.gridSnap === '0' ? '0' : '1';
  var curBorder = window.infographicValues.cardBorder === 'none' ? 'none' : 'gold';

  var panelWrap = document.createElement('div');
  panelWrap.className = 'infographic-mojaz-panel';
  panelWrap.dir = 'rtl';
  panelWrap.style.cssText = 'display:flex;flex-direction:column;gap:14px;margin-top:8px';

  // 1. Header & Style Settings Box
  var topBox = document.createElement('div');
  topBox.style.cssText = 'border:1px solid rgba(138,21,56,0.25);border-radius:10px;padding:12px;background:#fffafb';

  var secTitle = document.createElement('div');
  secTitle.textContent = '📰 إعدادات موجز الأخبار (حجم خط ثابت · حماية السفن بالأسفل)';
  secTitle.style.cssText = 'font-weight:700;color:#8A1538;font-size:13px;margin-bottom:10px';
  topBox.appendChild(secTitle);

  var headLabel = document.createElement('label');
  headLabel.textContent = 'العنوان الرئيسي';
  headLabel.htmlFor = 'mojazHeadlineInput';
  headLabel.style.cssText = 'display:block;font-weight:600;font-size:12.5px;margin-bottom:5px;color:#333';

  var headInput = document.createElement('input');
  headInput.type = 'text';
  headInput.id = 'mojazHeadlineInput';
  headInput.dir = 'rtl';
  headInput.dataset.origBorder = '#d0c4c8';
  headInput.value = window.infographicValues.headline !== undefined ? window.infographicValues.headline : (meta && meta.fields && meta.fields.headline ? meta.fields.headline.default : 'موجز لأهم أخبار أمس');
  headInput.style.cssText = 'width:100%;padding:8px 10px;border:1px solid #d0c4c8;border-radius:8px;font:inherit;box-sizing:border-box';

  var headStatus = document.createElement('div');
  headStatus.className = 'mojaz-box-limit-status';
  headStatus.style.cssText = 'display:none;margin-top:4px;font-size:11.5px;color:#8A1538;font-weight:600';
  bindLimit(headInput, 'headline', function (val) { sync({ headline: val }); }, headStatus);

  var headPresets = document.createElement('div');
  headPresets.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;margin-bottom:12px';
  [
    { label: 'موجز لأهم أخبار أمس', val: 'موجز لأهم أخبار أمس' },
    { label: 'مـــوجـــز الأخبار (ممدود)', val: 'مـــوجـــز الأخبـــــــــــــــــــــــار' },
    { label: 'موجز الأخبار', val: 'موجز الأخبار' }
  ].forEach(function (preset) {
    var pBtn = document.createElement('button');
    pBtn.type = 'button';
    pBtn.textContent = preset.label;
    pBtn.style.cssText = 'padding:4px 9px;font-size:11.5px;border-radius:6px;border:1px solid #8A1538;background:#ffffff;color:#8A1538;font:inherit;cursor:pointer';
    pBtn.addEventListener('click', function () {
      if (typeof headInput.__setMojazAcceptedValue === 'function') headInput.__setMojazAcceptedValue(preset.val);
      else headInput.value = preset.val;
      sync({ headline: preset.val });
    });
    headPresets.appendChild(pBtn);
  });

  var dateLabel = document.createElement('label');
  dateLabel.textContent = 'نص التاريخ على التصميم';
  dateLabel.htmlFor = 'mojazDateInput';
  dateLabel.style.cssText = 'display:block;font-weight:600;font-size:12.5px;margin-bottom:5px;color:#333';

  var dateInput = document.createElement('input');
  dateInput.type = 'text';
  dateInput.id = 'mojazDateInput';
  dateInput.dir = 'rtl';
  dateInput.dataset.origBorder = '#d0c4c8';
  dateInput.placeholder = 'مثال: الثلاثاء 24 نوفمبر 2026';
  var lockTemplateDate = function () {
    if (window.state) {
      window.state.archivedInfographicDateSelection = {
        template: 'infographic-mojaz-daily',
        pickedDate: window.state.pickedDate || null,
        dateOffset: Number(window.state.dateOffset || 0)
      };
    }
  };
  if (!window.infographicValues.__mojazDateInit) {
    window.infographicValues.__mojazDateInit = '1';
    var preserveArchived = Boolean(window.QNA && typeof window.QNA.shouldPreserveArchivedInfographicDate === 'function'
      && window.QNA.shouldPreserveArchivedInfographicDate(window.state, 'infographic-mojaz-daily'));
    if (!preserveArchived && window.QNA && typeof window.QNA.formatMojazRelativeDate === 'function') {
      window.infographicValues.date = window.QNA.formatMojazRelativeDate(-1);
      lockTemplateDate();
    }
  } else if (!window.infographicValues.date && window.QNA && typeof window.QNA.formatMojazRelativeDate === 'function') {
    window.infographicValues.date = window.QNA.formatMojazRelativeDate(-1);
    lockTemplateDate();
  }
  dateInput.value = window.infographicValues.date || '';
  dateInput.style.cssText = 'width:100%;padding:8px 10px;border:1px solid #d0c4c8;border-radius:8px;font:inherit;box-sizing:border-box';

  var dateStatus = document.createElement('div');
  dateStatus.className = 'mojaz-box-limit-status';
  dateStatus.style.cssText = 'display:none;margin-top:4px;font-size:11.5px;color:#8A1538;font-weight:600';
  bindLimit(dateInput, 'date', function (val) {
    lockTemplateDate();
    sync({ date: val });
  }, dateStatus);

  var dateBtns = document.createElement('div');
  dateBtns.style.cssText = 'display:flex;gap:6px;margin-top:6px;margin-bottom:12px';
  [
    { label: '📅 تاريخ أمس (المعتاد للموجز)', offset: -1 },
    { label: '📅 تاريخ اليوم', offset: 0 }
  ].forEach(function (dOpt) {
    var dBtn = document.createElement('button');
    dBtn.type = 'button';
    dBtn.textContent = dOpt.label;
    dBtn.style.cssText = 'padding:4px 9px;font-size:11.5px;border-radius:6px;border:1px solid #8A1538;background:#ffffff;color:#8A1538;font:inherit;cursor:pointer';
    dBtn.addEventListener('click', function () {
      if (window.QNA && typeof window.QNA.formatMojazRelativeDate === 'function') {
        var nextD = window.QNA.formatMojazRelativeDate(dOpt.offset);
        lockTemplateDate();
        if (typeof dateInput.__setMojazAcceptedValue === 'function') dateInput.__setMojazAcceptedValue(nextD);
        else dateInput.value = nextD;
        sync({ date: nextD });
      }
    });
    dateBtns.appendChild(dBtn);
  });

  var styleLabel = document.createElement('div');
  styleLabel.textContent = 'إطار بطاقات الأخبار';
  styleLabel.style.cssText = 'font-weight:600;font-size:12.5px;margin-bottom:5px;color:#333';

  var borderRow = document.createElement('div');
  borderRow.style.cssText = 'display:flex;gap:6px';
  var btnGold = document.createElement('button');
  btnGold.type = 'button';
  btnGold.id = 'mojazBorderGoldBtn';
  btnGold.textContent = 'إطار ذهبي رفيع';
  var btnNone = document.createElement('button');
  btnNone.type = 'button';
  btnNone.id = 'mojazBorderNoneBtn';
  btnNone.textContent = 'بدون إطار خارجي (X)';

  var paintBorderBtns = function (mode) {
    var activeCss = 'flex:1;padding:6px 8px;border-radius:6px;border:1.5px solid #8A1538;background:#8A1538;color:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer';
    var idleCss = 'flex:1;padding:6px 8px;border-radius:6px;border:1px solid #d0c4c8;background:#fff;color:#333;font:inherit;font-size:12px;cursor:pointer';
    btnGold.style.cssText = mode === 'gold' ? activeCss : idleCss;
    btnNone.style.cssText = mode === 'none' ? activeCss : idleCss;
  };
  paintBorderBtns(curBorder);

  btnGold.addEventListener('click', function () {
    curBorder = 'gold';
    paintBorderBtns(curBorder);
    sync({ cardBorder: 'gold' });
  });
  btnNone.addEventListener('click', function () {
    curBorder = 'none';
    paintBorderBtns(curBorder);
    sync({ cardBorder: 'none' });
  });
  borderRow.append(btnGold, btnNone);

  topBox.append(headLabel, headInput, headStatus, headPresets, dateLabel, dateInput, dateStatus, dateBtns, styleLabel, borderRow);
  panelWrap.appendChild(topBox);

  // 2. Auto-Arrange, Manual Drag & Auto Grid Align Box
  var gridBox = document.createElement('div');
  gridBox.style.cssText = 'border:1px solid rgba(138,21,56,0.28);border-radius:10px;padding:12px;background:#f8f5f6';

  var gridTitle = document.createElement('div');
  gridTitle.textContent = '📐 ترتيب الصناديق ومحاذاة الشبكة (تلقائي ويدوي)';
  gridTitle.style.cssText = 'font-weight:700;color:#8A1538;font-size:13px;margin-bottom:6px';
  gridBox.appendChild(gridTitle);

  var dragNote = document.createElement('div');
  dragNote.textContent = '💡 توسيط تلقائي للصناديق في منتصف التصميم بمسافات متساوية أعلى وأسفل (حتى مع 2 أو 3 أو 4 صناديق)، مع إمكانية السحب اليدوي وحماية السفن بالأسفل:';
  dragNote.style.cssText = 'font-size:11.5px;color:#555;line-height:1.4;margin-bottom:9px';
  gridBox.appendChild(dragNote);

  var snapRow = document.createElement('label');
  snapRow.style.cssText = 'display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;color:#333;margin-bottom:10px;cursor:pointer';
  var snapCheck = document.createElement('input');
  snapCheck.type = 'checkbox';
  snapCheck.id = 'mojazGridSnapToggle';
  snapCheck.checked = curGridSnap !== '0';
  snapCheck.style.accentColor = '#8A1538';
  snapCheck.addEventListener('change', function () {
    curGridSnap = snapCheck.checked ? '1' : '0';
    sync({ gridSnap: curGridSnap });
  });
  var snapSpan = document.createElement('span');
  snapSpan.textContent = '🧲 جذب ومحاذاة تلقائية للشبكة والحواف أثناء التحريك اليدوي';
  snapRow.append(snapCheck, snapSpan);
  gridBox.appendChild(snapRow);

  var alignGridBtns = document.createElement('div');
  alignGridBtns.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px';

  var runAlignAction = function (actionName) {
    if (window.QNA && typeof window.QNA.applyMojazGridAlignAction === 'function') {
      var res = window.QNA.applyMojazGridAlignAction(items, actionName, curAlignMode);
      items = res.items;
      curAlignMode = res.alignMode;
      sync({ itemsJson: JSON.stringify(items), alignMode: curAlignMode });
      rebuildCardsList();
    }
  };

  [
    { id: 'mojazAutoArrangeBtn', label: '✨ ترتيب تلقائي للصفوف', action: 'auto-reset', primary: true },
    { id: 'mojazColumnsBalanceBtn', label: '⌶ موازنة العمودين (أعلى وأسفل)', action: 'columns-balance', primary: false },
    { id: 'mojazAlignTopsBtn', label: '⎺ محاذاة الحواف العلوية', action: 'align-tops', primary: false },
    { id: 'mojazAlignBottomsBtn', label: '⎽ محاذاة الحواف السفلية', action: 'align-bottoms', primary: false },
    { id: 'mojazAlignVerticalBtn', label: '⫯ محاذاة عمودية للشبكة', action: 'align-vertical', fullSpan: true }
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

  // 3. Dynamic Cards Toolbar + List + Bottom Add Button
  var cardsHeader = document.createElement('div');
  cardsHeader.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap';

  var countBadge = document.createElement('div');
  countBadge.style.cssText = 'font-weight:700;color:#8A1538;font-size:13.5px';

  var actionsWrap = document.createElement('div');
  actionsWrap.style.cssText = 'display:flex;gap:6px';

  var addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.id = 'mojazAddCardBtn';
  addBtn.textContent = '+ إضافة صندوق جديد';
  addBtn.style.cssText = 'padding:6px 12px;border-radius:7px;border:1px solid #8A1538;background:#8A1538;color:#fff;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer';

  var clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.id = 'mojazClearCardsBtn';
  clearBtn.textContent = 'تفريغ النصوص';
  clearBtn.style.cssText = 'padding:6px 10px;border-radius:7px;border:1px solid #c9b5bc;background:#fff;color:#8A1538;font:inherit;font-size:12px;cursor:pointer';

  actionsWrap.append(addBtn, clearBtn);
  cardsHeader.append(countBadge, actionsWrap);
  panelWrap.appendChild(cardsHeader);

  var addNotice = document.createElement('div');
  addNotice.id = 'mojazAddProtectionNotice';
  addNotice.style.cssText = 'display:none;padding:7px 10px;border-radius:7px;background:#fff2f5;border:1px solid #8A1538;color:#8A1538;font-size:12px;font-weight:600';
  panelWrap.appendChild(addNotice);

  var listEl = document.createElement('div');
  listEl.id = 'mojazCardsEditorList';
  listEl.style.cssText = 'display:flex;flex-direction:column;gap:10px';
  panelWrap.appendChild(listEl);

  var addBottomBtn = document.createElement('button');
  addBottomBtn.type = 'button';
  addBottomBtn.id = 'mojazAddCardBottomBtn';
  addBottomBtn.textContent = '+ إضافة صندوق خبر جديد';
  addBottomBtn.style.cssText = 'width:100%;padding:9px 12px;border-radius:8px;border:1.5px dashed #8A1538;background:#fffafb;color:#8A1538;font:inherit;font-size:13px;font-weight:700;cursor:pointer';
  panelWrap.appendChild(addBottomBtn);

  var posBadges = [];
  var addWarnTimer = null;

  var commitItems = function () {
    sync({ itemsJson: JSON.stringify(items), alignMode: curAlignMode, gridSnap: curGridSnap });
  };

  var addNewBox = function () {
    if (items.length >= 16) return;
    var candidateList = items.concat([{ city: '', text: '', fullRow: false, customX: null, customY: null }]);
    if (window.QNA && typeof window.QNA.checkMojazLayoutFitsProtection === 'function' && !window.QNA.checkMojazLayoutFitsProtection(candidateList, curAlignMode)) {
      addNotice.textContent = '⚠️ وصلت لمنطقة حماية صورة السفن بالأسفل — قلّل أسطر الصناديق الحالية أو احذف صندوقاً لإضافة صندوق جديد';
      addNotice.style.display = 'block';
      if (addWarnTimer) clearTimeout(addWarnTimer);
      addWarnTimer = setTimeout(function () { addNotice.style.display = 'none'; }, 3200);
      return;
    }
    addNotice.style.display = 'none';
    items.push({ city: '', text: '', fullRow: false, customX: null, customY: null });
    commitItems();
    rebuildCardsList();
    var allTextareas = listEl.querySelectorAll('.mojaz-card-text-input');
    var lastTa = allTextareas[allTextareas.length - 1];
    if (lastTa) {
      lastTa.focus();
    }
  };

  addBtn.addEventListener('click', addNewBox);
  addBottomBtn.addEventListener('click', addNewBox);

  clearBtn.addEventListener('click', function () {
    items = items.map(function () { return { city: '', text: '', fullRow: false, customX: null, customY: null }; });
    commitItems();
    rebuildCardsList();
  });

  var rebuildCardsList = function () {
    countBadge.textContent = 'صناديق الأخبار (' + items.length + ' / 16)';
    var maxed = items.length >= 16;
    addBtn.disabled = maxed;
    addBottomBtn.disabled = maxed;
    addBtn.style.opacity = maxed ? '0.5' : '1';
    addBottomBtn.style.opacity = maxed ? '0.5' : '1';
    listEl.replaceChildren();
    posBadges = [];

    items.forEach(function (item, idx) {
      var cardBox = document.createElement('div');
      cardBox.className = 'mojaz-editor-card-item';
      cardBox.style.cssText = 'border:1px solid #dfd5d8;border-radius:10px;padding:10px;background:#ffffff;box-shadow:0 1px 4px rgba(0,0,0,0.03)';

      var rowTop = document.createElement('div');
      rowTop.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;flex-wrap:wrap';

      var leftMeta = document.createElement('div');
      leftMeta.style.cssText = 'display:flex;align-items:center;gap:6px';

      var badge = document.createElement('span');
      badge.textContent = 'صندوق #' + (idx + 1);
      badge.style.cssText = 'font-weight:700;font-size:12.5px;color:#8A1538';

      var linesBadge = document.createElement('span');
      linesBadge.className = 'mojaz-card-lines-badge';
      linesBadge.style.cssText = 'font-size:11px;padding:2px 6px;border-radius:5px;background:#f4eef0;color:#8A1538;font-weight:600';
      linesBadge.textContent = formatLinesBadge(item.text);

      leftMeta.append(badge, linesBadge);

      var tools = document.createElement('div');
      tools.style.cssText = 'display:flex;align-items:center;gap:4px';

      var fullRowBtn = document.createElement('button');
      fullRowBtn.type = 'button';
      fullRowBtn.textContent = item.fullRow ? '✓ منفرد بالمنتصف' : 'عمودان';
      fullRowBtn.style.cssText = item.fullRow
        ? 'padding:3px 8px;font-size:11px;border-radius:5px;border:1px solid #8A1538;background:#8A1538;color:#fff;cursor:pointer;font:inherit'
        : 'padding:3px 8px;font-size:11px;border-radius:5px;border:1px solid #ccc;background:#f8f8fa;color:#444;cursor:pointer;font:inherit';
      fullRowBtn.addEventListener('click', function () {
        var nextFull = !item.fullRow;
        var testItems = items.map(function (it, k) {
          return k === idx ? Object.assign({}, it, { fullRow: nextFull, customX: null, customY: null }) : it;
        });
        if (nextFull && window.QNA && typeof window.QNA.checkMojazLayoutFitsProtection === 'function' && !window.QNA.checkMojazLayoutFitsProtection(testItems, curAlignMode)) {
          cardStatus.textContent = '⚠️ تحويل هذا الصندوق لصف منفرد يدفع الصناديق السفلية نحو منطقة حماية السفن';
          cardStatus.style.display = 'block';
          return;
        }
        item.fullRow = nextFull;
        item.customX = null;
        item.customY = null;
        commitItems();
        rebuildCardsList();
      });

      var swapNeighbor = function (otherIdx) {
        if (otherIdx < 0 || otherIdx >= items.length) return;
        var a = items[idx];
        var b = items[otherIdx];
        if ((a.customX !== null && a.customX !== undefined) || (b.customX !== null && b.customX !== undefined)
          || (a.customY !== null && a.customY !== undefined) || (b.customY !== null && b.customY !== undefined)) {
          var effSwap = items.map(function (it) {
            var hasT = Boolean(it.text && String(it.text).trim() !== '');
            var hasC = Boolean(it.city && String(it.city).trim() !== '');
            return Object.assign({}, it, {
              city: hasT ? it.city : (hasC ? it.city : 'الدوحة'),
              text: hasT ? it.text : previewSampleText
            });
          });
          var hSwap = effSwap.map(function (it) {
            return window.QNA && window.QNA.measureMojazCardHeight ? window.QNA.measureMojazCardHeight(it.text) : { cardHeight: 135.8, lines: 4 };
          });
          var lSwap = window.QNA && window.QNA.computeMojazAutoLayout ? window.QNA.computeMojazAutoLayout(effSwap, hSwap, false, curAlignMode) : [];
          var plA = lSwap.find(function (p) { return p.index === idx; });
          var plB = lSwap.find(function (p) { return p.index === otherIdx; });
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
      delBtn.title = 'حذف الصندوق';
      delBtn.style.cssText = 'padding:2px 7px;font-size:12px;border-radius:5px;border:1px solid #e0b4b4;background:#fff5f5;color:#a11;cursor:pointer';
      delBtn.addEventListener('click', function () {
        items.splice(idx, 1);
        commitItems();
        rebuildCardsList();
      });

      tools.append(fullRowBtn, upBtn, downBtn, delBtn);
      rowTop.append(leftMeta, tools);

      var cityIn = document.createElement('input');
      cityIn.type = 'text';
      cityIn.className = 'mojaz-card-city-input';
      cityIn.dir = 'rtl';
      cityIn.dataset.origBorder = '#d4cbd0';
      cityIn.placeholder = 'الدوحة  (المدينة / الموقع اختياري — اتركه فارغاً لإخفاء التبويب)';
      cityIn.value = item.city || '';
      cityIn.style.cssText = 'width:100%;padding:6px 9px;margin-bottom:6px;border:1px solid #d4cbd0;border-radius:7px;font:inherit;font-size:12.5px;box-sizing:border-box';

      var cardStatus = document.createElement('div');
      cardStatus.className = 'mojaz-card-box-status';
      cardStatus.style.cssText = 'display:none;margin-top:4px;font-size:11.5px;color:#8A1538;font-weight:600';

      bindLimit(cityIn, 'city', function (val) {
        item.city = val;
        commitItems();
      }, cardStatus, function (candCity) {
        var nextList = items.map(function (it, k) {
          return k === idx ? Object.assign({}, it, { city: candCity }) : it;
        });
        return !(window.QNA && typeof window.QNA.checkMojazLayoutFitsProtection === 'function')
          || window.QNA.checkMojazLayoutFitsProtection(nextList, curAlignMode);
      });

      var textIn = document.createElement('textarea');
      textIn.className = 'mojaz-card-text-input';
      textIn.dir = 'rtl';
      textIn.rows = 5;
      textIn.dataset.origBorder = '#b8dabc';
      textIn.placeholder = previewSampleText;
      textIn.value = item.text || '';
      textIn.style.cssText = 'width:100%;min-height:122px;padding:8px 10px;border:1px solid #b8dabc;border-radius:7px;background:#f2fff4;font:inherit;font-size:13px;line-height:1.45;resize:vertical;overflow-y:hidden;box-sizing:border-box;text-align:justify;text-align-last:right';

      bindLimit(textIn, 'body', function (val) {
        item.text = val;
        linesBadge.textContent = formatLinesBadge(val);
        commitItems();
      }, cardStatus, function (candText) {
        var curEff = (item.text && String(item.text).trim() !== '') ? item.text : previewSampleText;
        var curLines = countLines(curEff);
        var nextLines = countLines(candText);
        if (nextLines <= curLines) return true;
        var nextList = items.map(function (it, k) {
          return k === idx ? Object.assign({}, it, { text: candText }) : it;
        });
        return !(window.QNA && typeof window.QNA.checkMojazLayoutFitsProtection === 'function')
          || window.QNA.checkMojazLayoutFitsProtection(nextList, curAlignMode);
      });
      if (window.QNA && typeof window.QNA.autosizeInfographicTextInput === 'function') {
        window.QNA.autosizeInfographicTextInput(textIn);
      }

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
        var hasItemText = Boolean(item.text && String(item.text).trim() !== '');
        var hasItemCity = Boolean(item.city && String(item.city).trim() !== '');
        var effItemText = hasItemText ? item.text : previewSampleText;
        var hObj = window.QNA && window.QNA.measureMojazCardHeight ? window.QNA.measureMojazCardHeight(effItemText) : { cardHeight: 135.8, lines: 4 };
        var bounds = window.QNA && window.QNA.getMojazSafeBounds ? window.QNA.getMojazSafeBounds(false) : { minTopWithTab: 254.0, minTopNoTab: 224.0, maxBottom: 1095.0 };
        var effHasTab = hasItemText ? hasItemCity : true;
        var minTop = effHasTab ? bounds.minTopWithTab : bounds.minTopNoTab;
        var maxTop = Math.max(minTop, bounds.maxBottom - hObj.cardHeight);

        if (item.customX === null || item.customY === null) {
          var effItemsForNudge = items.map(function (it) {
            var hT = Boolean(it.text && String(it.text).trim() !== '');
            var hC = Boolean(it.city && String(it.city).trim() !== '');
            return Object.assign({}, it, {
              city: hT ? it.city : (hC ? it.city : 'الدوحة'),
              text: hT ? it.text : previewSampleText
            });
          });
          var heights = effItemsForNudge.map(function (it) {
            return window.QNA && window.QNA.measureMojazCardHeight ? window.QNA.measureMojazCardHeight(it.text) : { cardHeight: 135.8, lines: 4 };
          });
          var pls = window.QNA && window.QNA.computeMojazAutoLayout ? window.QNA.computeMojazAutoLayout(effItemsForNudge, heights, false, curAlignMode) : [];
          var foundPl = pls.find(function (p) { return p.index === idx; });
          item.customX = foundPl ? foundPl.x : 586;
          item.customY = foundPl ? foundPl.y : 318;
        }
        item.customX = Math.max(20, Math.min(652, Math.round((item.customX + dx) * 10) / 10));
        var nextY = Math.max(minTop, Math.min(maxTop, Math.round((item.customY + dy) * 10) / 10));
        if (dy > 0 && nextY === item.customY && item.customY >= maxTop - 0.5) {
          cardStatus.textContent = '⚠️ وصلت لمنطقة حماية صورة السفن بالأسفل';
          cardStatus.style.display = 'block';
        }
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
        posStateText.textContent = formatPosLabel(item);
        resetPosBtn.style.display = 'none';
        commitItems();
      });
      nudgeWrap.appendChild(resetPosBtn);

      posRow.append(posStateText, nudgeWrap);
      cardBox.append(rowTop, cityIn, textIn, cardStatus, posRow);
      listEl.appendChild(cardBox);
    });
  };

  window.QNA.__updateMojazPanelItemsFromCanvas = function (updatedItems, movedIdx) {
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
      var cardNodes = listEl.querySelectorAll('.mojaz-editor-card-item');
      var resetB = cardNodes[movedIdx] && cardNodes[movedIdx].querySelector('button:last-child');
      if (resetB) resetB.style.display = 'inline-block';
    }
    commitItems();
  };

  rebuildCardsList();
  container.appendChild(panelWrap);
  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      var badges = listEl.querySelectorAll('.mojaz-card-lines-badge');
      for (var bi = 0; bi < badges.length && bi < items.length; bi++) {
        badges[bi].textContent = formatLinesBadge(items[bi].text);
      }
    });
  }
  sync({
    headline: headInput.value,
    date: dateInput.value,
    cardBorder: curBorder,
    alignMode: curAlignMode,
    gridSnap: curGridSnap,
    itemsJson: JSON.stringify(items)
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderMojazDailyPanel = renderMojazDailyPanel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderMojazDailyPanel;
