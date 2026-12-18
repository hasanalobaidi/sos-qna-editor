import { getPostBuilderStarterPresets } from './get-post-builder-starter-presets.js';

// Renders the QNA Brand quick controls, object layers list, and selected object's properties (Frame/Stroke, Corner Type, QNA Logo/Footer 2 colors & positions, Text & Editor toggles).
export function renderPostBuilderInspector(state, dom, callbacks = {}) {
  if (!state || !dom) return;

  const presets = getPostBuilderStarterPresets();
  const objects = Array.isArray(state.objects) ? state.objects : [];

  if (dom.qnaBrandQuickContainer) {
    dom.qnaBrandQuickContainer.textContent = '';
    const logoObj = objects.find((o) => o && o.kind === 'qna-logo');
    const footerObj = objects.find((o) => o && o.kind === 'qna-footer');

    const brandBox = document.createElement('div');
    brandBox.className = 'ptb-brand-quick-stack';

    // 1. QNA Logo Quick Block
    const logoCard = document.createElement('div');
    logoCard.className = `ptb-brand-mini-card${logoObj && state.selectedObjectId === logoObj.id ? ' is-active' : ''}`;
    if (!logoObj) {
      logoCard.innerHTML = `
        <div class="ptb-brand-mini-head">
          <strong>🏛️ شعار قنا الرسمي (QNA Logo)</strong>
          <button type="button" class="ptb-btn ptb-btn-sm ptb-btn--primary" data-quick-add="qna-logo">＋ إضافة الشعار</button>
        </div>
      `;
    } else {
      const logoVar = (logoObj.variant || logoObj.colorVariant) === 'anabi' ? 'anabi' : 'white';
      const logoPositionsHtml = presets.qnaLogoPresets.positions.map((pos) => {
        const isCurrent = Math.abs((Number(logoObj.x) || 0) - pos.x) <= 8 && Math.abs((Number(logoObj.y) || 0) - pos.y) <= 8;
        return `<button type="button" class="ptb-chip-btn${isCurrent ? ' is-active' : ''}" data-quick-logo-pos="${pos.id}">${pos.labelAr}</button>`;
      }).join('');
      logoCard.innerHTML = `
        <div class="ptb-brand-mini-head">
          <button type="button" class="ptb-brand-select-link" data-quick-select="${logoObj.id}">
            <strong>🏛️ شعار قنا الرسمي</strong>
            <span>(${logoVar === 'anabi' ? 'عنابي' : 'أبيض'} • X:${Math.round(logoObj.x)} Y:${Math.round(logoObj.y)})</span>
          </button>
          <button type="button" class="ptb-btn ptb-btn-sm ${logoObj.previewHidden ? 'ptb-btn-outline' : 'ptb-btn-secondary'}" data-quick-toggle-vis="${logoObj.id}">
            ${logoObj.previewHidden ? '🙈 مخفي' : '👁️ ظاهر'}
          </button>
        </div>
        <div class="ptb-brand-variant-grid">
          <button type="button" class="ptb-variant-tile ${logoVar === 'anabi' ? 'is-selected' : ''}" data-quick-logo-variant="anabi">
            <span class="ptb-variant-preview is-light"><img src="/sos-qna-editor/public/qna-brand/qna-logo-anabi.png" alt="شعار عنابي"></span>
            <span>عنابي قنا (#8A1538)</span>
          </button>
          <button type="button" class="ptb-variant-tile ${logoVar !== 'anabi' ? 'is-selected' : ''}" data-quick-logo-variant="white">
            <span class="ptb-variant-preview is-maroon"><img src="/sos-qna-editor/public/qna-brand/qna-logo-white.png" alt="شعار أبيض"></span>
            <span>أبيض رسمي (#FFFFFF)</span>
          </button>
        </div>
        <div class="ptb-mini-label">موضع الشعار السريع على البوست:</div>
        <div class="ptb-chips-row">${logoPositionsHtml}</div>
      `;
    }
    brandBox.appendChild(logoCard);

    // 2. QNA Footer Quick Block
    const footerCard = document.createElement('div');
    footerCard.className = `ptb-brand-mini-card${footerObj && state.selectedObjectId === footerObj.id ? ' is-active' : ''}`;
    if (!footerObj) {
      footerCard.innerHTML = `
        <div class="ptb-brand-mini-head">
          <strong>🔻 فوتر قنا الرسمي (QNA Footer)</strong>
          <button type="button" class="ptb-btn ptb-btn-sm ptb-btn--primary" data-quick-add="qna-footer">＋ إضافة الفوتر</button>
        </div>
      `;
    } else {
      const footerVar = (footerObj.variant || footerObj.colorVariant) === 'anabi' ? 'anabi' : 'white';
      const footerPositionsHtml = presets.qnaFooterPresets.positions.map((pos) => {
        const isCurrent = Math.abs((Number(footerObj.x) || 0) - pos.x) <= 10 && Math.abs((Number(footerObj.y) || 0) - pos.y) <= 10;
        return `<button type="button" class="ptb-chip-btn${isCurrent ? ' is-active' : ''}" data-quick-footer-pos="${pos.id}">${pos.labelAr}</button>`;
      }).join('');
      const barSwatchesHtml = presets.qnaFooterPresets.barColors.map((sw) => (
        `<button type="button" class="ptb-swatch${(footerObj.barColor || '').toUpperCase() === sw.color.toUpperCase() ? ' is-selected' : ''}" data-quick-footer-bar-color="${sw.color}" style="background:${sw.color}" title="${sw.labelAr}"></button>`
      )).join('');
      footerCard.innerHTML = `
        <div class="ptb-brand-mini-head">
          <button type="button" class="ptb-brand-select-link" data-quick-select="${footerObj.id}">
            <strong>🔻 فوتر قنا الرسمي</strong>
            <span>(${footerVar === 'anabi' ? 'عنابي' : 'أبيض'} • Y:${Math.round(footerObj.y)})</span>
          </button>
          <button type="button" class="ptb-btn ptb-btn-sm ${footerObj.previewHidden ? 'ptb-btn-outline' : 'ptb-btn-secondary'}" data-quick-toggle-vis="${footerObj.id}">
            ${footerObj.previewHidden ? '🙈 مخفي' : '👁️ ظاهر'}
          </button>
        </div>
        <div class="ptb-brand-variant-grid">
          <button type="button" class="ptb-variant-tile ${footerVar === 'anabi' ? 'is-selected' : ''}" data-quick-footer-variant="anabi">
            <span class="ptb-variant-preview is-light"><img src="/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png" alt="فوتر عنابي"></span>
            <span>فوتر عنابي (#8A1538)</span>
          </button>
          <button type="button" class="ptb-variant-tile ${footerVar !== 'anabi' ? 'is-selected' : ''}" data-quick-footer-variant="white">
            <span class="ptb-variant-preview is-maroon"><img src="/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png" alt="فوتر أبيض"></span>
            <span>فوتر أبيض (#FFFFFF)</span>
          </button>
        </div>
        <div class="ptb-footer-bar-quick">
          <label class="ptb-toggle-line">
            <input type="checkbox" data-quick-footer-bar-toggle ${footerObj.barEnabled ? 'checked' : ''} />
            <span>شريط خلفية ملون تحت الفوتر</span>
          </label>
          <div class="ptb-color-swatches" ${footerObj.barEnabled ? '' : 'hidden'}>
            <input type="color" data-quick-footer-bar-picker value="${footerObj.barColor || '#8A1538'}" title="لون شريط الفوتر" />
            ${barSwatchesHtml}
          </div>
        </div>
        <div class="ptb-mini-label">موضع الفوتر السريع:</div>
        <div class="ptb-chips-row">${footerPositionsHtml}</div>
      `;
    }
    brandBox.appendChild(footerCard);

    brandBox.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof callbacks.onAddObjectKind === 'function') {
          callbacks.onAddObjectKind(btn.dataset.quickAdd);
        }
      });
    });
    brandBox.querySelectorAll('[data-quick-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof callbacks.onSelectObject === 'function') {
          callbacks.onSelectObject(btn.dataset.quickSelect);
        }
      });
    });
    brandBox.querySelectorAll('[data-quick-toggle-vis]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.quickToggleVis;
        const targetObj = objects.find((o) => o && o.id === targetId);
        if (targetObj && typeof callbacks.onUpdateObject === 'function') {
          callbacks.onUpdateObject(targetId, { previewHidden: !targetObj.previewHidden }, { rerenderInspector: true });
        }
      });
    });
    brandBox.querySelectorAll('[data-quick-logo-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!logoObj || typeof callbacks.onUpdateObject !== 'function') return;
        const v = btn.dataset.quickLogoVariant === 'anabi' ? 'anabi' : 'white';
        state.selectedObjectId = logoObj.id;
        callbacks.onUpdateObject(logoObj.id, {
          variant: v,
          colorVariant: v,
          assetUrl: v === 'anabi' ? '/sos-qna-editor/public/qna-brand/qna-logo-anabi.png' : '/sos-qna-editor/public/qna-brand/qna-logo-white.png',
        }, { rerenderInspector: true });
      });
    });
    brandBox.querySelectorAll('[data-quick-logo-pos]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!logoObj || typeof callbacks.onUpdateObject !== 'function') return;
        const pos = presets.qnaLogoPresets.positions.find((p) => p.id === btn.dataset.quickLogoPos);
        if (!pos) return;
        state.selectedObjectId = logoObj.id;
        callbacks.onUpdateObject(logoObj.id, { x: pos.x, y: pos.y, width: pos.width, height: pos.height }, { rerenderInspector: true });
      });
    });
    brandBox.querySelectorAll('[data-quick-footer-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!footerObj || typeof callbacks.onUpdateObject !== 'function') return;
        const v = btn.dataset.quickFooterVariant === 'anabi' ? 'anabi' : 'white';
        state.selectedObjectId = footerObj.id;
        callbacks.onUpdateObject(footerObj.id, {
          variant: v,
          colorVariant: v,
          assetUrl: v === 'anabi' ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png' : '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png',
        }, { rerenderInspector: true });
      });
    });
    brandBox.querySelectorAll('[data-quick-footer-pos]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!footerObj || typeof callbacks.onUpdateObject !== 'function') return;
        const pos = presets.qnaFooterPresets.positions.find((p) => p.id === btn.dataset.quickFooterPos);
        if (!pos) return;
        state.selectedObjectId = footerObj.id;
        callbacks.onUpdateObject(footerObj.id, { x: pos.x, y: pos.y, width: pos.width, height: pos.height }, { rerenderInspector: true });
      });
    });
    const barToggle = brandBox.querySelector('[data-quick-footer-bar-toggle]');
    if (barToggle && footerObj) {
      barToggle.addEventListener('change', () => {
        state.selectedObjectId = footerObj.id;
        callbacks.onUpdateObject(footerObj.id, { barEnabled: Boolean(barToggle.checked) }, { rerenderInspector: true });
      });
    }
    const barPicker = brandBox.querySelector('[data-quick-footer-bar-picker]');
    if (barPicker && footerObj) {
      barPicker.addEventListener('input', () => {
        callbacks.onUpdateObject(footerObj.id, { barEnabled: true, barColor: barPicker.value }, { rerenderInspector: false });
      });
    }
    brandBox.querySelectorAll('[data-quick-footer-bar-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!footerObj || typeof callbacks.onUpdateObject !== 'function') return;
        const color = btn.dataset.quickFooterBarColor;
        const autoVariant = (color === '#FFFFFF' || color === '#F5F2EE' || color === '#E5E7EB') ? 'anabi' : 'white';
        state.selectedObjectId = footerObj.id;
        callbacks.onUpdateObject(footerObj.id, {
          barEnabled: true,
          barColor: color,
          variant: autoVariant,
          colorVariant: autoVariant,
          assetUrl: autoVariant === 'anabi' ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png' : '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png',
        }, { rerenderInspector: true });
      });
    });

    dom.qnaBrandQuickContainer.appendChild(brandBox);
  }

  if (dom.layersList) {
    dom.layersList.textContent = '';
    if (!objects.length) {
      const empty = document.createElement('div');
      empty.className = 'ptb-empty-note';
      empty.textContent = 'لا توجد عناصر بعد — أضف صورة أو عنواناً أو شعار قنا.';
      dom.layersList.appendChild(empty);
    } else {
      for (let i = 0; i < objects.length; i += 1) {
        const obj = objects[i];
        if (!obj) continue;
        const item = document.createElement('div');
        item.className = `ptb-layer-item${obj.id === state.selectedObjectId ? ' is-selected' : ''}${obj.previewHidden ? ' is-muted' : ''}`;

        const selectBtn = document.createElement('button');
        selectBtn.type = 'button';
        selectBtn.className = 'ptb-layer-select-btn';
        const kindBadge = obj.kind === 'image-slot'
          ? '🖼️ صورة'
          : (obj.kind === 'qna-logo'
            ? '🏛️ شعار قنا'
            : (obj.kind === 'qna-footer'
              ? '🔻 فوتر قنا'
              : (obj.kind === 'subtitle'
                ? '🏷️ فرعي'
                : (obj.kind === 'headline'
                  ? '📰 رئيسي'
                  : (obj.kind === 'date' || obj.kind === 'day'
                    ? '📅 تاريخ'
                    : (obj.kind === 'shape'
                      ? '⬛ شكل'
                      : (obj.kind === 'fixed-image' ? '💠 أيقونة' : '✍️ نص')))))));
        selectBtn.textContent = `${kindBadge} — ${obj.labelAr || obj.labelEn || obj.fieldName || 'عنصر'}`;
        selectBtn.addEventListener('click', () => {
          if (typeof callbacks.onSelectObject === 'function') callbacks.onSelectObject(obj.id);
        });

        const actions = document.createElement('div');
        actions.className = 'ptb-layer-actions';

        const visBtn = document.createElement('button');
        visBtn.type = 'button';
        visBtn.className = `ptb-icon-btn${obj.previewHidden ? ' is-off' : ''}`;
        visBtn.title = obj.previewHidden ? 'إظهار في المعاينة' : 'إخفاء مؤقتاً في المعاينة (لاختبار تمدد النص)';
        visBtn.textContent = obj.previewHidden ? '🙈' : '👁️';
        visBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof callbacks.onUpdateObject === 'function') {
            callbacks.onUpdateObject(obj.id, { previewHidden: !obj.previewHidden }, { rerenderInspector: true });
          }
        });

        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = 'ptb-icon-btn';
        upBtn.title = 'تقديم طبقة';
        upBtn.textContent = '▲';
        upBtn.disabled = i === objects.length - 1;
        upBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof callbacks.onMoveObjectOrder === 'function') callbacks.onMoveObjectOrder(obj.id, 1);
        });

        const downBtn = document.createElement('button');
        downBtn.type = 'button';
        downBtn.className = 'ptb-icon-btn';
        downBtn.title = 'تأخير طبقة';
        downBtn.textContent = '▼';
        downBtn.disabled = i === 0;
        downBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof callbacks.onMoveObjectOrder === 'function') callbacks.onMoveObjectOrder(obj.id, -1);
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'ptb-icon-btn is-danger';
        delBtn.title = 'حذف العنصر';
        delBtn.textContent = '✕';
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof callbacks.onDeleteObject === 'function') callbacks.onDeleteObject(obj.id);
        });

        actions.append(visBtn, upBtn, downBtn, delBtn);
        item.append(selectBtn, actions);
        dom.layersList.appendChild(item);
      }
    }
  }

  if (!dom.inspectorContainer) return;
  dom.inspectorContainer.textContent = '';

  const selected = objects.find((o) => o && o.id === state.selectedObjectId);
  if (!selected) {
    const emptyBox = document.createElement('div');
    emptyBox.className = 'ptb-empty-note';
    emptyBox.textContent = 'اختر عنصراً من اللوحة أو من قائمة الطبقات لتعديل إطار الصورة أو الزوايا أو النص أو شعار وفوتر قنا.';
    dom.inspectorContainer.appendChild(emptyBox);
    return;
  }

  const isTextLike = selected.kind === 'subtitle' || selected.kind === 'headline' || selected.kind === 'custom-text' || selected.kind === 'date' || selected.kind === 'day';
  const isImageSlot = selected.kind === 'image-slot';
  const isQnaBrand = selected.kind === 'qna-logo' || selected.kind === 'qna-footer';
  const isDynamicField = isTextLike || isImageSlot;

  const wrap = document.createElement('div');
  wrap.className = 'ptb-inspector-sections';

  const headerBar = document.createElement('div');
  headerBar.className = 'ptb-inspector-obj-header';
  const headerTitle = document.createElement('strong');
  headerTitle.textContent = `${selected.labelAr || selected.labelEn || 'عنصر'} (${selected.kind})`;
  const previewVisBtn = document.createElement('button');
  previewVisBtn.type = 'button';
  previewVisBtn.className = `ptb-btn ptb-btn-sm ${selected.previewHidden ? 'ptb-btn-outline' : 'ptb-btn-secondary'}`;
  previewVisBtn.textContent = selected.previewHidden ? '🙈 مخفي في المعاينة (اضغط للإظهار)' : '👁️ ظاهر في المعاينة (اضغط للإخفاء)';
  previewVisBtn.addEventListener('click', () => {
    if (typeof callbacks.onUpdateObject === 'function') {
      callbacks.onUpdateObject(selected.id, { previewHidden: !selected.previewHidden }, { rerenderInspector: true });
    }
  });
  headerBar.append(headerTitle, previewVisBtn);
  wrap.appendChild(headerBar);

  const identityGroup = document.createElement('div');
  identityGroup.className = 'ptb-form-grid-2';
  identityGroup.innerHTML = `
    <label class="ptb-field">
      <span>الاسم بالعربية</span>
      <input type="text" data-prop="labelAr" value="${String(selected.labelAr || '').replace(/"/g, '&quot;')}" />
    </label>
    <label class="ptb-field">
      <span>الاسم بالإنجليزية</span>
      <input type="text" dir="ltr" data-prop="labelEn" value="${String(selected.labelEn || '').replace(/"/g, '&quot;')}" />
    </label>
  `;
  wrap.appendChild(identityGroup);

  if (isDynamicField) {
    const keyRow = document.createElement('div');
    keyRow.className = 'ptb-form-grid-2';
    keyRow.innerHTML = `
      <label class="ptb-field">
        <span>مفتاح الحقل (Field Key)</span>
        <select data-prop="fieldName">
          <option value="image" ${selected.fieldName === 'image' ? 'selected' : ''}>image (الصورة الرئيسية)</option>
          <option value="portrait" ${selected.fieldName === 'portrait' ? 'selected' : ''}>portrait (صورة شخصية / متحدث)</option>
          <option value="subtitle" ${selected.fieldName === 'subtitle' ? 'selected' : ''}>subtitle (العنوان الفرعي)</option>
          <option value="headline" ${selected.fieldName === 'headline' ? 'selected' : ''}>headline (العنوان الرئيسي)</option>
          <option value="title" ${selected.fieldName === 'title' ? 'selected' : ''}>title (اللقب)</option>
          <option value="name" ${selected.fieldName === 'name' ? 'selected' : ''}>name (الاسم)</option>
          <option value="position" ${selected.fieldName === 'position' ? 'selected' : ''}>position (المنصب)</option>
          <option value="quote" ${selected.fieldName === 'quote' ? 'selected' : ''}>quote (نص التصريح / اقتباس)</option>
          <option value="badge" ${selected.fieldName === 'badge' ? 'selected' : ''}>badge (شارة نصية)</option>
          <option value="day" ${selected.fieldName === 'day' ? 'selected' : ''}>day (اليوم)</option>
          <option value="date" ${selected.fieldName === 'date' ? 'selected' : ''}>date (التاريخ)</option>
          ${!['image', 'portrait', 'subtitle', 'headline', 'title', 'name', 'position', 'quote', 'badge', 'day', 'date'].includes(selected.fieldName)
            ? `<option value="${selected.fieldName}" selected>${selected.fieldName}</option>`
            : ''}
        </select>
      </label>
      <div class="ptb-field ptb-field-QuickAlign">
        <span>محاذاة سريعة على اللوحة</span>
        <button type="button" class="ptb-btn ptb-btn-sm ptb-btn-outline" data-action="center-x">↔ توسيط أفقي (X)</button>
      </div>
    `;
    wrap.appendChild(keyRow);
  }

  const geomTitle = document.createElement('div');
  geomTitle.className = 'ptb-subhead';
  geomTitle.textContent = 'الموقع والحجم على اللوحة (1080×1350)';
  wrap.appendChild(geomTitle);

  const geomGrid = document.createElement('div');
  geomGrid.className = 'ptb-form-grid-4';
  geomGrid.innerHTML = `
    <label class="ptb-field">
      <span>أفقي X</span>
      <input type="number" data-prop-num="x" min="0" max="1080" step="1" value="${Math.round(Number(selected.x) || 0)}" />
    </label>
    <label class="ptb-field">
      <span>عمودي Y</span>
      <input type="number" data-prop-num="y" min="0" max="1350" step="1" value="${Math.round(Number(selected.y) || 0)}" />
    </label>
    <label class="ptb-field">
      <span>العرض W</span>
      <input type="number" data-prop-num="width" min="24" max="1080" step="1" value="${Math.round(Number(selected.width) || 200)}" />
    </label>
    <label class="ptb-field">
      <span>الارتفاع H</span>
      <input type="number" data-prop-num="height" min="24" max="1350" step="1" value="${Math.round(Number(selected.height) || 80)}" />
    </label>
  `;
  wrap.appendChild(geomGrid);

  // =========================================================================
  // IMAGE OBJECT: Corner Type (Hard vs Curved vs Circle) + Frame & Stroke
  // =========================================================================
  if (isImageSlot) {
    const activeCornerType = selected.cornerType || (selected.frameShape === 'circle' ? 'circle' : ((Number(selected.frameRadius) || 0) > 0 ? 'curved' : 'hard'));
    const currentRadius = Math.max(0, Math.round(Number(selected.frameRadius !== undefined ? selected.frameRadius : 24)));
    const isStrokeOn = selected.strokeEnabled !== undefined ? Boolean(selected.strokeEnabled) : (Number(selected.borderWidth) || 0) > 0;
    const currentBorderW = Math.max(0, Math.round(Number(selected.borderWidth !== undefined ? selected.borderWidth : 6)));

    const cornerCard = document.createElement('div');
    cornerCard.className = 'ptb-inspector-card';
    cornerCard.innerHTML = `
      <div class="ptb-subhead ptb-subhead-top">1. نوع زوايا إطار الصورة (Corner Type: Hard vs Curved)</div>
      <div class="ptb-segmented-3">
        <button type="button" class="ptb-seg-btn ${activeCornerType === 'hard' ? 'is-active' : ''}" data-corner-type="hard">
          <span>📐 زوايا حادة</span>
          <small>Hard Corner (0px)</small>
        </button>
        <button type="button" class="ptb-seg-btn ${activeCornerType === 'curved' ? 'is-active' : ''}" data-corner-type="curved">
          <span>╭─╮ زوايا منحنية</span>
          <small>Curved Corner</small>
        </button>
        <button type="button" class="ptb-seg-btn ${activeCornerType === 'circle' ? 'is-active' : ''}" data-corner-type="circle">
          <span>⭕ دائري</span>
          <small>Circle Frame</small>
        </button>
      </div>

      <div class="ptb-curved-options" ${activeCornerType === 'curved' ? '' : 'hidden'}>
        <div class="ptb-form-grid-2" style="align-items:center; margin-top:8px;">
          <label class="ptb-field">
            <span>درجة انحناء الزوايا (Radius px)</span>
            <input type="range" data-prop-num="frameRadius" min="2" max="220" step="2" value="${Math.max(2, currentRadius || 24)}" />
          </label>
          <label class="ptb-field">
            <span>القيمة بالبيكسل (px)</span>
            <input type="number" data-prop-num="frameRadius" min="1" max="260" step="1" value="${Math.max(1, currentRadius || 24)}" />
          </label>
        </div>
        <div class="ptb-chips-row">
          ${[8, 14, 20, 24, 32, 48, 72].map((r) => (
            `<button type="button" class="ptb-chip-btn ${currentRadius === r ? 'is-active' : ''}" data-radius-preset="${r}">${r}px</button>`
          )).join('')}
        </div>
        <label class="ptb-toggle-line" style="margin-top:6px;">
          <input type="checkbox" data-prop-bool="perCornerEnabled" ${selected.perCornerEnabled ? 'checked' : ''} />
          <span>تخصيص كل زاوية على حدة (منحنية أو حادة لكل ركن)</span>
        </label>
        <div class="ptb-corners-4-grid" ${selected.perCornerEnabled ? '' : 'hidden'}>
          <label class="ptb-toggle-line">
            <input type="checkbox" data-prop-bool="cornerTr" ${selected.cornerTr !== false ? 'checked' : ''} />
            <span>أعلى يمين (Top-Right)</span>
          </label>
          <label class="ptb-toggle-line">
            <input type="checkbox" data-prop-bool="cornerTl" ${selected.cornerTl !== false ? 'checked' : ''} />
            <span>أعلى يسار (Top-Left)</span>
          </label>
          <label class="ptb-toggle-line">
            <input type="checkbox" data-prop-bool="cornerBr" ${selected.cornerBr !== false ? 'checked' : ''} />
            <span>أسفل يمين (Bottom-Right)</span>
          </label>
          <label class="ptb-toggle-line">
            <input type="checkbox" data-prop-bool="cornerBl" ${selected.cornerBl !== false ? 'checked' : ''} />
            <span>أسفل يسار (Bottom-Left)</span>
          </label>
        </div>
      </div>
    `;
    wrap.appendChild(cornerCard);

    const strokeSwatchesHtml = (presets.frameStrokeSwatches || []).map((sw) => (
      `<button type="button" class="ptb-swatch ${(selected.borderColor || '').toUpperCase() === sw.color.toUpperCase() ? 'is-selected' : ''}" data-stroke-color-preset="${sw.color}" style="background:${sw.color}" title="${sw.labelAr}"></button>`
    )).join('');

    const strokeCard = document.createElement('div');
    strokeCard.className = 'ptb-inspector-card';
    strokeCard.innerHTML = `
      <div class="ptb-subhead ptb-subhead-top">2. إطار وحدود الصورة (Frame &amp; Stroke Options)</div>
      <label class="ptb-toggle-line">
        <input type="checkbox" data-prop-bool="strokeEnabled" ${isStrokeOn ? 'checked' : ''} />
        <span><strong>تفعيل إطار / حدود مرسومة حول الصورة (Frame Stroke)</strong></span>
      </label>

      <div class="ptb-stroke-controls" ${isStrokeOn ? '' : 'hidden'}>
        <div class="ptb-form-grid-2" style="align-items:center; margin-top:6px;">
          <label class="ptb-field">
            <span>سمك خط الإطار (Stroke Width)</span>
            <input type="range" data-prop-num="borderWidth" min="1" max="40" step="1" value="${Math.max(1, currentBorderW || 6)}" />
          </label>
          <label class="ptb-field">
            <span>السمك (px)</span>
            <input type="number" data-prop-num="borderWidth" min="1" max="40" step="1" value="${Math.max(1, currentBorderW || 6)}" />
          </label>
        </div>
        <div class="ptb-chips-row">
          <button type="button" class="ptb-chip-btn ${!isStrokeOn ? 'is-active' : ''}" data-stroke-width-preset="0">بدون إطار (0px)</button>
          <button type="button" class="ptb-chip-btn ${isStrokeOn && currentBorderW === 2 ? 'is-active' : ''}" data-stroke-width-preset="2">رفيع (2px)</button>
          <button type="button" class="ptb-chip-btn ${isStrokeOn && currentBorderW === 4 ? 'is-active' : ''}" data-stroke-width-preset="4">متوسط (4px)</button>
          <button type="button" class="ptb-chip-btn ${isStrokeOn && currentBorderW === 6 ? 'is-active' : ''}" data-stroke-width-preset="6">قياسي (6px)</button>
          <button type="button" class="ptb-chip-btn ${isStrokeOn && currentBorderW === 10 ? 'is-active' : ''}" data-stroke-width-preset="10">سميك (10px)</button>
          <button type="button" class="ptb-chip-btn ${isStrokeOn && currentBorderW === 16 ? 'is-active' : ''}" data-stroke-width-preset="16">عريض (16px)</button>
        </div>
        <div class="ptb-color-row" style="margin-top:8px;">
          <label class="ptb-field">
            <span>لون خط الإطار (Stroke Color)</span>
            <input type="color" data-prop="borderColor" value="${selected.borderColor || '#FFFFFF'}" />
          </label>
          <div class="ptb-color-swatches">${strokeSwatchesHtml}</div>
        </div>
      </div>

      <div class="ptb-form-grid-2" style="margin-top:8px;">
        <label class="ptb-toggle-line">
          <input type="checkbox" data-prop-bool="shadowEnabled" ${selected.shadowEnabled ? 'checked' : ''} />
          <span>ظل خارجي خلف الإطار (Shadow)</span>
        </label>
        <label class="ptb-field">
          <span>تلاشي الحافة السفلية (Feather px)</span>
          <input type="number" data-prop-num="featherBottom" min="0" max="120" step="4" value="${Math.round(Number(selected.featherBottom) || 0)}" />
        </label>
      </div>
    `;
    wrap.appendChild(strokeCard);

    const rangeGrid = document.createElement('div');
    rangeGrid.className = 'ptb-form-grid-2';
    rangeGrid.innerHTML = `
      <label class="ptb-field">
        <span>أدنى ارتفاع بشريط المحرر (px)</span>
        <input type="number" data-prop-num="heightMin" min="150" max="1000" step="10" value="${Math.round(Number(selected.heightMin) || 460)}" />
      </label>
      <label class="ptb-field">
        <span>أقصى ارتفاع بشريط المحرر (px)</span>
        <input type="number" data-prop-num="heightMax" min="250" max="1250" step="10" value="${Math.round(Number(selected.heightMax) || 920)}" />
      </label>
    `;
    wrap.appendChild(rangeGrid);

    const sampleImgRow = document.createElement('div');
    sampleImgRow.className = 'ptb-sample-upload-row';
    const uploadLabel = document.createElement('label');
    uploadLabel.className = 'ptb-btn ptb-btn-sm ptb-btn-secondary';
    uploadLabel.textContent = '📷 رفع صورة تجريبية لمعاينة الإطار والزوايا';
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.hidden = true;
    fileInput.addEventListener('change', () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof callbacks.onUpdateObject === 'function') {
          callbacks.onUpdateObject(selected.id, { sampleImageUrl: String(reader.result || '') }, { rerenderInspector: true });
        }
      };
      reader.readAsDataURL(f);
    });
    uploadLabel.appendChild(fileInput);
    sampleImgRow.appendChild(uploadLabel);
    if (selected.sampleImageUrl) {
      const clearSampleBtn = document.createElement('button');
      clearSampleBtn.type = 'button';
      clearSampleBtn.className = 'ptb-btn ptb-btn-sm ptb-btn-outline';
      clearSampleBtn.textContent = 'استعادة الصورة الافتراضية';
      clearSampleBtn.addEventListener('click', () => {
        if (typeof callbacks.onUpdateObject === 'function') {
          callbacks.onUpdateObject(selected.id, { sampleImageUrl: '' }, { rerenderInspector: true });
        }
      });
      sampleImgRow.appendChild(clearSampleBtn);
    }
    wrap.appendChild(sampleImgRow);
  }

  // =========================================================================
  // QNA LOGO & QNA FOOTER: 2 Official Colors + Position Presets + Footer Bar
  // =========================================================================
  if (isQnaBrand) {
    const isFooter = selected.kind === 'qna-footer';
    const selectedVar = (selected.variant || selected.colorVariant) === 'anabi' ? 'anabi' : 'white';
    const posList = isFooter ? presets.qnaFooterPresets.positions : presets.qnaLogoPresets.positions;
    const posButtonsHtml = posList.map((pos) => {
      const isCurr = Math.abs((Number(selected.x) || 0) - pos.x) <= 8 && Math.abs((Number(selected.y) || 0) - pos.y) <= 8;
      return `<button type="button" class="ptb-chip-btn ${isCurr ? 'is-active' : ''}" data-brand-pos-id="${pos.id}">${pos.labelAr}</button>`;
    }).join('');

    const brandInspectorCard = document.createElement('div');
    brandInspectorCard.className = 'ptb-inspector-card';
    brandInspectorCard.innerHTML = `
      <div class="ptb-subhead ptb-subhead-top">${isFooter ? '1. لون فوتر قنا (عنابي أو أبيض)' : '1. لون شعار قنا (عنابي أو أبيض)'}</div>
      <div class="ptb-brand-variant-grid">
        <button type="button" class="ptb-variant-tile ${selectedVar === 'anabi' ? 'is-selected' : ''}" data-brand-variant="anabi">
          <span class="ptb-variant-preview is-light">
            <img src="${isFooter ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png' : '/sos-qna-editor/public/qna-brand/qna-logo-anabi.png'}" alt="عنابي">
          </span>
          <span><strong>عنابي قنا (#8A1538)</strong></span>
        </button>
        <button type="button" class="ptb-variant-tile ${selectedVar !== 'anabi' ? 'is-selected' : ''}" data-brand-variant="white">
          <span class="ptb-variant-preview is-maroon">
            <img src="${isFooter ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png' : '/sos-qna-editor/public/qna-brand/qna-logo-white.png'}" alt="أبيض">
          </span>
          <span><strong>أبيض رسمي (#FFFFFF)</strong></span>
        </button>
      </div>

      <div class="ptb-subhead" style="margin-top:8px;">2. المواضع السريعة الجاهزة (Position Options)</div>
      <div class="ptb-chips-row">${posButtonsHtml}</div>

      ${isFooter ? `
        <div class="ptb-subhead" style="margin-top:8px;">3. شريط خلفية الفوتر الملون (Footer Bar Colors)</div>
        <label class="ptb-toggle-line">
          <input type="checkbox" data-prop-bool="barEnabled" ${selected.barEnabled ? 'checked' : ''} />
          <span><strong>إظهار شريط خلفية ملون تحت الفوتر بعرض البوست (1080px)</strong></span>
        </label>
        <div class="ptb-footer-bar-details" ${selected.barEnabled ? '' : 'hidden'}>
          <div class="ptb-form-grid-2" style="margin-top:6px;">
            <label class="ptb-field">
              <span>لون شريط الفوتر</span>
              <input type="color" data-prop="barColor" value="${selected.barColor || '#8A1538'}" />
            </label>
            <label class="ptb-field">
              <span>ارتفاع الشريط (px)</span>
              <input type="number" data-prop-num="barHeight" min="36" max="200" step="2" value="${Math.round(Number(selected.barHeight) || 72)}" />
            </label>
          </div>
          <div class="ptb-color-swatches" style="margin-top:4px;">
            ${presets.qnaFooterPresets.barColors.map((sw) => (
              `<button type="button" class="ptb-swatch ${(selected.barColor || '').toUpperCase() === sw.color.toUpperCase() ? 'is-selected' : ''}" data-footer-bar-swatch="${sw.color}" style="background:${sw.color}" title="${sw.labelAr}"></button>`
            )).join('')}
          </div>
        </div>
      ` : ''}

      <div class="ptb-subhead ptb-subhead-accent" style="margin-top:8px;">خيارات التحكم في محرر المنشورات</div>
      <div class="ptb-editor-toggles-box">
        <label class="ptb-toggle-line">
          <input type="checkbox" data-prop-bool="allowEditorVariantToggle" ${selected.allowEditorVariantToggle !== false ? 'checked' : ''} />
          <span><strong>إتاحة تبديل اللون (عنابي / أبيض)</strong> للمحررين داخل محرر المنشورات</span>
        </label>
        <label class="ptb-toggle-line">
          <input type="checkbox" data-prop-bool="showHideToggle" ${selected.showHideToggle ? 'checked' : ''} />
          <span><strong>إتاحة زر إظهار / إخفاء</strong> ${isFooter ? 'الفوتر' : 'الشعار'} في محرر المنشورات</span>
        </label>
      </div>
    `;
    wrap.appendChild(brandInspectorCard);
  }

  // =========================================================================
  // TEXT OBJECTS
  // =========================================================================
  if (isTextLike) {
    const textHead = document.createElement('div');
    textHead.className = 'ptb-subhead';
    textHead.textContent = 'النص والخط وحجم الخط (الافتراضي والحد الأدنى)';
    wrap.appendChild(textHead);

    const sampleWrap = document.createElement('label');
    sampleWrap.className = 'ptb-field';
    sampleWrap.innerHTML = `<span>النص التجريبي / الافتراضي (للمعاينة واختبار التصغير التلقائي)</span>`;
    const sampleTa = document.createElement('textarea');
    sampleTa.rows = selected.kind === 'headline' ? 3 : 2;
    sampleTa.value = selected.sampleText || '';
    sampleTa.addEventListener('input', () => {
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, { sampleText: sampleTa.value }, { rerenderInspector: false });
      }
    });
    sampleWrap.appendChild(sampleTa);
    wrap.appendChild(sampleWrap);

    const fontOptionsHtml = presets.fonts.map((f) => (
      `<option value="${f.id}" ${selected.fontFamily === f.id ? 'selected' : ''}>${f.label}</option>`
    )).join('');

    const typoGrid = document.createElement('div');
    typoGrid.className = 'ptb-form-grid-2';
    typoGrid.innerHTML = `
      <label class="ptb-field">
        <span>نوع الخط (Font)</span>
        <select data-prop="fontFamily">${fontOptionsHtml}</select>
      </label>
      <label class="ptb-field">
        <span>محاذاة النص</span>
        <select data-prop="align">
          <option value="right" ${selected.align === 'right' ? 'selected' : ''}>يمين (Right)</option>
          <option value="center" ${selected.align === 'center' ? 'selected' : ''}>وسط (Center)</option>
          <option value="left" ${selected.align === 'left' ? 'selected' : ''}>يسار (Left)</option>
          <option value="justify" ${selected.align === 'justify' ? 'selected' : ''}>ضبط كشيدة (Justify)</option>
        </select>
      </label>
    `;
    wrap.appendChild(typoGrid);

    const sizeGrid = document.createElement('div');
    sizeGrid.className = 'ptb-form-grid-4';
    sizeGrid.innerHTML = `
      <label class="ptb-field">
        <span>حجم الخط الافتراضي</span>
        <input type="number" data-prop-num="fontSize" min="14" max="140" step="1" value="${Math.round(Number(selected.fontSize) || 42)}" />
      </label>
      <label class="ptb-field">
        <span>الحد الأدنى (تلقائي)</span>
        <input type="number" data-prop-num="minFontSize" min="12" max="120" step="1" value="${Math.round(Number(selected.minFontSize) || 20)}" />
      </label>
      <label class="ptb-field">
        <span>أقصى حجم بالشريط</span>
        <input type="number" data-prop-num="sliderMax" min="18" max="160" step="1" value="${Math.round(Number(selected.sliderMax) || 76)}" />
      </label>
      <label class="ptb-field">
        <span>تباعد الأسطر</span>
        <input type="number" data-prop-num="lineHeight" min="0.9" max="2.2" step="0.02" value="${Number(selected.lineHeight) || 1.22}" />
      </label>
    `;
    wrap.appendChild(sizeGrid);

    const colorRow = document.createElement('div');
    colorRow.className = 'ptb-color-row';
    colorRow.innerHTML = `
      <label class="ptb-field">
        <span>لون النص</span>
        <input type="color" data-prop="color" value="${selected.color || '#FFFFFF'}" />
      </label>
      <div class="ptb-color-swatches">
        <button type="button" class="ptb-swatch" data-color-preset="#FFFFFF" style="background:#FFFFFF" title="أبيض"></button>
        <button type="button" class="ptb-swatch" data-color-preset="#8A1538" style="background:#8A1538" title="عنابي قنا"></button>
        <button type="button" class="ptb-swatch" data-color-preset="#1F1F1F" style="background:#1F1F1F" title="أسود داكن"></button>
        <button type="button" class="ptb-swatch" data-color-preset="#4A4A4A" style="background:#4A4A4A" title="رمادي"></button>
        <button type="button" class="ptb-swatch" data-color-preset="#D4AF37" style="background:#D4AF37" title="ذهبي"></button>
      </div>
    `;
    wrap.appendChild(colorRow);

    const boxBgRow = document.createElement('div');
    boxBgRow.className = 'ptb-box-bg-card';
    boxBgRow.innerHTML = `
      <label class="ptb-toggle-line">
        <input type="checkbox" data-prop-bool="boxBgEnabled" ${selected.boxBgEnabled ? 'checked' : ''} />
        <span>إضافة خلفية / شارة خلف مربع النص (تختفي وتتحرك تلقائياً مع النص)</span>
      </label>
      <div class="ptb-form-grid-2" ${selected.boxBgEnabled ? '' : 'hidden'}>
        <label class="ptb-field">
          <span>لون خلفية المربع</span>
          <input type="color" data-prop="boxBgColor" value="${selected.boxBgColor || '#6D0F2B'}" />
        </label>
        <label class="ptb-field">
          <span>استدارة الزوايا (px)</span>
          <input type="number" data-prop-num="boxBgRadius" min="0" max="80" step="1" value="${Math.round(Number(selected.boxBgRadius) || 14)}" />
        </label>
      </div>
    `;
    wrap.appendChild(boxBgRow);
  }

  if (selected.kind === 'shape') {
    const shapeGrid = document.createElement('div');
    shapeGrid.className = 'ptb-form-grid-2';
    shapeGrid.innerHTML = `
      <label class="ptb-field">
        <span>لون التعبئة</span>
        <input type="color" data-prop="fillColor" value="${selected.fillColor || '#8A1538'}" />
      </label>
      <label class="ptb-field">
        <span>استدارة الزوايا (px)</span>
        <input type="number" data-prop-num="cornerRadius" min="0" max="200" step="1" value="${Math.round(Number(selected.cornerRadius) || 0)}" />
      </label>
      <label class="ptb-field">
        <span>سمك الحدود (px)</span>
        <input type="number" data-prop-num="strokeWidth" min="0" max="30" step="1" value="${Math.round(Number(selected.strokeWidth) || 0)}" />
      </label>
      <label class="ptb-field">
        <span>لون الحدود</span>
        <input type="color" data-prop="strokeColor" value="${selected.strokeColor || '#FFFFFF'}" />
      </label>
    `;
    wrap.appendChild(shapeGrid);
  }

  if (selected.kind === 'fixed-image') {
    const assetOptions = presets.assetPresets.map((a) => (
      `<option value="${a.url}" ${selected.assetUrl === a.url ? 'selected' : ''}>${a.label}</option>`
    )).join('');
    const assetWrap = document.createElement('div');
    assetWrap.className = 'ptb-field';
    assetWrap.innerHTML = `
      <span>اختيار شعار / شارة جاهزة</span>
      <select data-prop="assetUrl">
        ${assetOptions}
        <option value="${selected.assetUrl || ''}" ${!presets.assetPresets.some((a) => a.url === selected.assetUrl) ? 'selected' : ''}>ملف مرفوع مخصص</option>
      </select>
    `;
    wrap.appendChild(assetWrap);
  }

  if (isDynamicField) {
    const controlsHead = document.createElement('div');
    controlsHead.className = 'ptb-subhead ptb-subhead-accent';
    controlsHead.textContent = 'خيارات المحرر لهذا العنصر (إظهار أو إخفاء في محرر المنشورات)';
    wrap.appendChild(controlsHead);

    const togglesBox = document.createElement('div');
    togglesBox.className = 'ptb-editor-toggles-box';
    togglesBox.innerHTML = `
      <label class="ptb-toggle-line">
        <input type="checkbox" data-prop-bool="showHideToggle" ${selected.showHideToggle ? 'checked' : ''} />
        <span><strong>خيار إظهار / إخفاء العنصر</strong> في المحرر (مثل إخفاء العنوان الفرعي)</span>
      </label>
      <label class="ptb-toggle-line ptb-toggle-sub" ${selected.showHideToggle ? '' : 'hidden'}>
        <input type="checkbox" data-prop-bool="defaultHidden" ${selected.defaultHidden ? 'checked' : ''} />
        <span>مخفي افتراضياً عند فتح القالب لأول مرة</span>
      </label>
      ${isTextLike ? `
      <label class="ptb-toggle-line">
        <input type="checkbox" data-prop-bool="showFontSizeSlider" ${selected.showFontSizeSlider ? 'checked' : ''} />
        <span><strong>شريط التحكم بحجم الخط</strong> في المحرر (Show / Hide Text Size Slider)</span>
      </label>
      ` : ''}
      ${isImageSlot ? `
      <label class="ptb-toggle-line">
        <input type="checkbox" data-prop-bool="showPhotoControls" ${selected.showPhotoControls !== false ? 'checked' : ''} />
        <span><strong>أشرطة تكبير وتحريك الصورة داخل الإطار</strong> (Zoom &amp; Pan Controls)</span>
      </label>
      <label class="ptb-toggle-line">
        <input type="checkbox" data-prop-bool="showFrameHeightSlider" ${selected.showFrameHeightSlider ? 'checked' : ''} />
        <span><strong>شريط تغيير ارتفاع إطار الصورة</strong> في المحرر (Image Height Slider)</span>
      </label>
      ` : ''}
      <label class="ptb-toggle-line">
        <input type="checkbox" data-prop-bool="showVerticalSlider" ${selected.showVerticalSlider ? 'checked' : ''} />
        <span><strong>شريط التحريك العمودي (أعلى / أسفل)</strong> ضمن مناطق الحماية</span>
      </label>
      <label class="ptb-toggle-line">
        <input type="checkbox" data-prop-bool="showHorizontalSlider" ${selected.showHorizontalSlider ? 'checked' : ''} />
        <span><strong>شريط التحريك الأفقي (يمين / يسار)</strong> في المحرر</span>
      </label>
    `;
    wrap.appendChild(togglesBox);
  }

  // Wire generic data-prop / data-prop-num / data-prop-bool
  wrap.querySelectorAll('[data-prop]').forEach((el) => {
    el.addEventListener('input', () => {
      const prop = el.dataset.prop;
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, { [prop]: el.value }, { rerenderInspector: false });
      }
    });
  });

  wrap.querySelectorAll('[data-prop-num]').forEach((el) => {
    el.addEventListener('input', () => {
      const prop = el.dataset.propNum;
      const val = parseFloat(el.value);
      if (Number.isFinite(val) && typeof callbacks.onUpdateObject === 'function') {
        const patch = { [prop]: val };
        if (prop === 'frameRadius' && val > 0) {
          patch.cornerType = 'curved';
          patch.frameShape = 'rect';
        }
        if (prop === 'borderWidth') {
          patch.strokeEnabled = val > 0;
        }
        callbacks.onUpdateObject(selected.id, patch, { rerenderInspector: false });
      }
    });
  });

  wrap.querySelectorAll('[data-prop-bool]').forEach((el) => {
    el.addEventListener('change', () => {
      const prop = el.dataset.propBool;
      const checked = Boolean(el.checked);
      const patch = { [prop]: checked };
      if (prop === 'strokeEnabled' && checked && (!selected.borderWidth || Number(selected.borderWidth) <= 0)) {
        patch.borderWidth = 6;
      }
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, patch, { rerenderInspector: true });
      }
    });
  });

  wrap.querySelectorAll('[data-corner-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cType = btn.dataset.cornerType;
      const patch = { cornerType: cType };
      if (cType === 'hard') {
        patch.frameShape = 'rect';
        patch.frameRadius = 0;
        patch.perCornerEnabled = false;
      } else if (cType === 'circle') {
        patch.frameShape = 'circle';
      } else {
        patch.frameShape = 'rect';
        patch.frameRadius = Math.max(8, Number(selected.frameRadius) || 24);
      }
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, patch, { rerenderInspector: true });
      }
    });
  });

  wrap.querySelectorAll('[data-radius-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = Number(btn.dataset.radiusPreset) || 24;
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, {
          cornerType: 'curved',
          frameShape: 'rect',
          frameRadius: r,
        }, { rerenderInspector: true });
      }
    });
  });

  wrap.querySelectorAll('[data-stroke-width-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const w = Number(btn.dataset.strokeWidthPreset) || 0;
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, {
          strokeEnabled: w > 0,
          borderWidth: w,
        }, { rerenderInspector: true });
      }
    });
  });

  wrap.querySelectorAll('[data-stroke-color-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const borderColor = btn.dataset.strokeColorPreset;
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, {
          strokeEnabled: true,
          borderWidth: Math.max(2, Number(selected.borderWidth) || 6),
          borderColor,
        }, { rerenderInspector: true });
      }
    });
  });

  wrap.querySelectorAll('[data-brand-variant]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.brandVariant === 'anabi' ? 'anabi' : 'white';
      const isFooter = selected.kind === 'qna-footer';
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, {
          variant: v,
          colorVariant: v,
          assetUrl: isFooter
            ? (v === 'anabi' ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png' : '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png')
            : (v === 'anabi' ? '/sos-qna-editor/public/qna-brand/qna-logo-anabi.png' : '/sos-qna-editor/public/qna-brand/qna-logo-white.png'),
        }, { rerenderInspector: true });
      }
    });
  });

  wrap.querySelectorAll('[data-brand-pos-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isFooter = selected.kind === 'qna-footer';
      const posList = isFooter ? presets.qnaFooterPresets.positions : presets.qnaLogoPresets.positions;
      const pos = posList.find((p) => p.id === btn.dataset.brandPosId);
      if (pos && typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, {
          x: pos.x,
          y: pos.y,
          width: pos.width,
          height: pos.height,
        }, { rerenderInspector: true });
      }
    });
  });

  wrap.querySelectorAll('[data-footer-bar-swatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const color = btn.dataset.footerBarSwatch;
      const autoVariant = (color === '#FFFFFF' || color === '#F5F2EE' || color === '#E5E7EB') ? 'anabi' : 'white';
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, {
          barEnabled: true,
          barColor: color,
          variant: autoVariant,
          colorVariant: autoVariant,
          assetUrl: autoVariant === 'anabi' ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png' : '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png',
        }, { rerenderInspector: true });
      }
    });
  });

  wrap.querySelectorAll('[data-color-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const color = btn.dataset.colorPreset;
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, { color }, { rerenderInspector: true });
      }
    });
  });

  const centerBtn = wrap.querySelector('[data-action="center-x"]');
  if (centerBtn) {
    centerBtn.addEventListener('click', () => {
      const w = Math.max(24, Number(selected.width) || 200);
      const centeredX = Math.round((1080 - w) / 2);
      if (typeof callbacks.onUpdateObject === 'function') {
        callbacks.onUpdateObject(selected.id, { x: centeredX }, { rerenderInspector: true });
      }
    });
  }

  dom.inspectorContainer.appendChild(wrap);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderPostBuilderInspector = renderPostBuilderInspector;
}
