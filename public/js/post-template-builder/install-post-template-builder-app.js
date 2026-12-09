import { getPostBuilderStarterPresets } from './get-post-builder-starter-presets.js';
import { createPostBuilderObject } from './create-post-builder-object.js';
import { createPostBuilderSamplePhoto } from './create-post-builder-sample-photo.js';
import { renderPostBuilderStage } from './render-post-builder-stage.js';
import { renderPostBuilderInspector } from './render-post-builder-inspector.js';
import { renderPostBuilderTemplatesList } from './render-post-builder-templates-list.js';
import { savePostBuilderTemplate } from './save-post-builder-template.js';
import { loadPostBuilderTemplateIntoState } from './load-post-builder-template-into-state.js';

// Initializes and wires the standalone /post-template-builder workspace page.
export async function installPostTemplateBuilderApp() {
  const previewCanvas = document.getElementById('builderPreviewCanvas');
  const overlayStage = document.getElementById('builderOverlayStage');
  if (!previewCanvas || !overlayStage) return null;

  const dom = {
    previewCanvas,
    overlayStage,
    nameArInput: document.getElementById('builderNameArInput'),
    nameEnInput: document.getElementById('builderNameEnInput'),
    templateIdInput: document.getElementById('builderTemplateIdInput'),
    categorySelect: document.getElementById('builderCategorySelect'),
    bgModeSelect: document.getElementById('builderBgModeSelect'),
    bgFitModeSelect: document.getElementById('builderBgFitModeSelect'),
    bgColorInput: document.getElementById('builderBgColorInput'),
    bgGradientEndInput: document.getElementById('builderBgGradientEndInput'),
    bgPresetSelect: document.getElementById('builderBgPresetSelect'),
    bgUploadInput: document.getElementById('builderBgUploadInput'),
    bgUploadDropzone: document.getElementById('builderBgUploadDropzone'),
    bgUploadPreviewBox: document.getElementById('builderBgUploadPreviewBox'),
    bgUploadThumb: document.getElementById('builderBgUploadThumb'),
    bgUploadFilename: document.getElementById('builderBgUploadFilename'),
    bgClearUploadBtn: document.getElementById('builderBgClearUploadBtn'),
    bgColorSwatchesRow: document.getElementById('builderBgColorSwatchesRow'),
    qnaBrandQuickContainer: document.getElementById('builderQnaBrandQuickContainer'),
    footerProtectInput: document.getElementById('builderFooterProtectInput'),
    footerProtectReadout: document.getElementById('builderFooterProtectReadout'),
    imageTextGapInput: document.getElementById('builderImageTextGapInput'),
    imageTextGapReadout: document.getElementById('builderImageTextGapReadout'),
    expandSubtitleToggle: document.getElementById('builderExpandSubtitleToggle'),
    showProtectOverlayToggle: document.getElementById('builderShowProtectOverlayToggle'),
    showHandlesOverlayToggle: document.getElementById('builderShowHandlesOverlayToggle'),
    archetypesList: document.getElementById('builderArchetypesList'),
    layersList: document.getElementById('builderLayersList'),
    inspectorContainer: document.getElementById('builderInspectorContainer'),
    savedTemplatesList: document.getElementById('builderSavedTemplatesList'),
    statusBanner: document.getElementById('builderStatusBanner'),
    saveDraftBtn: document.getElementById('builderSaveDraftBtn'),
    publishBtn: document.getElementById('builderPublishBtn'),
    newTemplateBtn: document.getElementById('builderNewTemplateBtn'),
  };

  const presets = getPostBuilderStarterPresets();
  const samplePhotoCanvas = createPostBuilderSamplePhoto('الصورة الرئيسية للخبر');
  const defaultSamplePhotoUrl = samplePhotoCanvas.toDataURL('image/jpeg', 0.88);

  const firstArch = presets.archetypes[0];
  const initialObjects = [];
  for (let i = 0; i < firstArch.objects.length; i += 1) {
    initialObjects.push(createPostBuilderObject(firstArch.objects[i].kind, firstArch.objects[i], initialObjects));
  }

  const state = {
    templateId: '',
    nameAr: 'قالب منشور إخباري جديد',
    nameEn: 'New QNA Post Template',
    categoryGroup: '51',
    categoryAr: 'العام والأقسام',
    categoryEn: 'General & Sections',
    status: 'draft',
    bgMode: firstArch.bgMode || 'preset',
    bgFitMode: 'cover',
    bgColor: firstArch.bgColor || '#8A1538',
    bgGradientEnd: '#5A0C23',
    bgPresetUrl: firstArch.bgPresetUrl || '/sos-qna-editor/templates/new-templates-51/assets/51_main_bg.png',
    bgImageElement: null,
    defaultSamplePhotoUrl,
    showProtectionOverlay: true,
    showObjectHandles: true,
    protection: {
      footerProtectHeight: 150,
      imageTextProtectGap: 35,
      expandMainTextWhenSubtitleHidden: true,
    },
    objects: initialObjects,
    selectedObjectId: initialObjects[0] ? initialObjects[0].id : null,
  };

  if (dom.categorySelect) {
    dom.categorySelect.innerHTML = presets.categories.map((c) => (
      `<option value="${c.id}">${c.labelAr} (${c.labelEn})</option>`
    )).join('');
    dom.categorySelect.value = state.categoryGroup;
  }

  if (dom.bgColorSwatchesRow && Array.isArray(presets.bgColorSwatches)) {
    dom.bgColorSwatchesRow.innerHTML = presets.bgColorSwatches.map((sw) => (
      `<button type="button" class="ptb-swatch" data-bg-color-swatch="${sw.color}" style="background:${sw.color}" title="${sw.labelAr}"></button>`
    )).join('');
  }

  const callbacks = {
    onSelectObject(objectId) {
      state.selectedObjectId = objectId;
      renderPostBuilderInspector(state, dom, callbacks);
      renderPostBuilderStage(state, dom, callbacks);
    },
    onAddObjectKind(kind) {
      const k = kind || 'custom-text';
      if (k === 'qna-logo' || k === 'qna-footer') {
        const existing = state.objects.find((o) => o && o.kind === k);
        if (existing) {
          existing.previewHidden = false;
          state.selectedObjectId = existing.id;
          renderPostBuilderInspector(state, dom, callbacks);
          renderPostBuilderStage(state, dom, callbacks);
          return;
        }
      }
      const newObj = createPostBuilderObject(k, {}, state.objects);
      state.objects.push(newObj);
      state.selectedObjectId = newObj.id;
      renderPostBuilderInspector(state, dom, callbacks);
      renderPostBuilderStage(state, dom, callbacks);
    },
    onUpdateObject(objectId, patch, opts = {}) {
      const idx = state.objects.findIndex((o) => o && o.id === objectId);
      if (idx === -1) return;
      state.objects[idx] = { ...state.objects[idx], ...patch };
      if (opts.rerenderInspector) {
        renderPostBuilderInspector(state, dom, callbacks);
      }
      renderPostBuilderStage(state, dom, callbacks);
    },
    onMoveObjectOrder(objectId, delta) {
      const idx = state.objects.findIndex((o) => o && o.id === objectId);
      if (idx === -1) return;
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= state.objects.length) return;
      const copy = state.objects.slice();
      const [moved] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, moved);
      state.objects = copy;
      renderPostBuilderInspector(state, dom, callbacks);
      renderPostBuilderStage(state, dom, callbacks);
    },
    onDeleteObject(objectId) {
      state.objects = state.objects.filter((o) => o && o.id !== objectId);
      if (state.selectedObjectId === objectId) {
        state.selectedObjectId = state.objects[0] ? state.objects[0].id : null;
      }
      renderPostBuilderInspector(state, dom, callbacks);
      renderPostBuilderStage(state, dom, callbacks);
    },
    onStartDragObject(event, objectId, mode = 'move') {
      const obj = state.objects.find((o) => o && o.id === objectId);
      if (!obj) return;
      state.selectedObjectId = objectId;
      renderPostBuilderInspector(state, dom, callbacks);

      const stageRect = overlayStage.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height) return;

      const startClientX = event.clientX;
      const startClientY = event.clientY;
      const startX = Number(obj.x) || 0;
      const startY = Number(obj.y) || 0;
      const startW = Math.max(24, Number(obj.width) || 200);
      const startH = Math.max(24, Number(obj.height) || 80);

      const dragSession = {
        onMove(moveEv) {
          const dxCanvas = Math.round(((moveEv.clientX - startClientX) / stageRect.width) * 1080);
          const dyCanvas = Math.round(((moveEv.clientY - startClientY) / stageRect.height) * 1350);

          let nextX = startX;
          let nextY = startY;
          let nextW = startW;
          let nextH = startH;

          if (mode === 'move') {
            nextX = Math.max(0, Math.min(1080 - startW, startX + dxCanvas));
            nextY = Math.max(0, Math.min(1350 - startH, startY + dyCanvas));
          } else {
            if (mode.includes('e')) {
              nextW = Math.max(36, Math.min(1080 - startX, startW + dxCanvas));
            }
            if (mode.includes('s')) {
              nextH = Math.max(28, Math.min(1350 - startY, startH + dyCanvas));
            }
            if (mode.includes('w')) {
              const maxDeltaX = startW - 36;
              const clampedDx = Math.max(-startX, Math.min(maxDeltaX, dxCanvas));
              nextX = startX + clampedDx;
              nextW = startW - clampedDx;
            }
            if (mode.includes('n')) {
              const maxDeltaY = startH - 28;
              const clampedDy = Math.max(-startY, Math.min(maxDeltaY, dyCanvas));
              nextY = startY + clampedDy;
              nextH = startH - clampedDy;
            }
          }

          const idx = state.objects.findIndex((o) => o && o.id === objectId);
          if (idx !== -1) {
            state.objects[idx] = {
              ...state.objects[idx],
              x: nextX,
              y: nextY,
              width: nextW,
              height: nextH,
            };
          }
          renderPostBuilderStage(state, dom, callbacks);
        },
        onUp() {
          window.removeEventListener('pointermove', dragSession.onMove);
          window.removeEventListener('pointerup', dragSession.onUp);
          renderPostBuilderInspector(state, dom, callbacks);
          renderPostBuilderStage(state, dom, callbacks);
        },
      };

      window.addEventListener('pointermove', dragSession.onMove);
      window.addEventListener('pointerup', dragSession.onUp);
    },
    async onLoadTemplate(templateId) {
      try {
        await loadPostBuilderTemplateIntoState(templateId, state, dom);
        renderPostBuilderInspector(state, dom, callbacks);
        await renderPostBuilderStage(state, dom, callbacks);
        if (dom.statusBanner) {
          dom.statusBanner.hidden = false;
          dom.statusBanner.textContent = `📂 تم تحميل القالب «${state.nameAr}» (${state.templateId}) للتعديل.`;
          dom.statusBanner.className = 'ptb-status-banner is-info';
        }
      } catch (err) {
        if (dom.statusBanner) {
          dom.statusBanner.hidden = false;
          dom.statusBanner.textContent = `⚠️ ${err.message || err}`;
          dom.statusBanner.className = 'ptb-status-banner is-error';
        }
      }
    },
    async onDeleteTemplate(templateId, label) {
      if (!window.confirm(`هل تريد حذف القالب «${label}» نهائياً؟`)) return;
      try {
        const res = await fetch(`/api/post-template-builder/templates/${encodeURIComponent(templateId)}`, {
          method: 'DELETE',
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) throw new Error((data && data.error) || 'تعذر حذف القالب');
        if (state.templateId === templateId) {
          state.templateId = '';
          if (dom.templateIdInput) dom.templateIdInput.value = '';
        }
        await callbacks.refreshSavedList();
        if (dom.statusBanner) {
          dom.statusBanner.hidden = false;
          dom.statusBanner.textContent = `🗑️ تم حذف القالب «${label}».`;
          dom.statusBanner.className = 'ptb-status-banner is-info';
        }
      } catch (err) {
        if (dom.statusBanner) {
          dom.statusBanner.hidden = false;
          dom.statusBanner.textContent = `⚠️ ${err.message || err}`;
          dom.statusBanner.className = 'ptb-status-banner is-error';
        }
      }
    },
    async refreshSavedList() {
      try {
        const res = await fetch('/api/post-template-builder/templates');
        const data = await res.json().catch(() => ({}));
        if (res.ok && data && Array.isArray(data.templates)) {
          renderPostBuilderTemplatesList(data.templates, dom, callbacks);
        }
      } catch (err) {
        console.warn('[QNA][PostTemplateBuilder] Failed to load saved templates list:', err);
      }
    },
    async loadBackgroundUrl(url) {
      if (!url) {
        state.bgImageElement = null;
        return;
      }
      await new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          state.bgImageElement = img;
          resolve();
        };
        img.onerror = () => resolve();
        img.src = url;
      });
    },
    async handleCustomBgFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = String(reader.result || '');
        state.bgMode = 'upload';
        state.bgPresetUrl = dataUrl;
        if (dom.bgModeSelect) dom.bgModeSelect.value = 'upload';
        if (dom.bgUploadPreviewBox) dom.bgUploadPreviewBox.hidden = false;
        if (dom.bgUploadThumb) dom.bgUploadThumb.src = dataUrl;
        if (dom.bgUploadFilename) dom.bgUploadFilename.textContent = file.name || 'خلفية مخصصة مرفوعة';
        await callbacks.loadBackgroundUrl(dataUrl);
        await renderPostBuilderStage(state, dom, callbacks);
      };
      reader.readAsDataURL(file);
    },
  };

  try {
    const bgRes = await fetch('/api/post-template-builder/background-presets');
    const bgData = await bgRes.json().catch(() => ({}));
    if (bgRes.ok && bgData && Array.isArray(bgData.presets) && dom.bgPresetSelect) {
      dom.bgPresetSelect.innerHTML = bgData.presets.map((p) => (
        `<option value="${p.url}">${p.labelAr || p.labelEn || p.id}</option>`
      )).join('');
      dom.bgPresetSelect.value = state.bgPresetUrl;
    }
  } catch (err) {
    console.warn('[QNA][PostTemplateBuilder] Background presets fetch warning:', err);
  }

  if (dom.archetypesList) {
    dom.archetypesList.textContent = '';
    for (let i = 0; i < presets.archetypes.length; i += 1) {
      const arch = presets.archetypes[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ptb-archetype-chip${i === 0 ? ' is-active' : ''}`;
      btn.dataset.archetypeId = arch.id;
      btn.textContent = arch.labelAr;
      btn.addEventListener('click', async () => {
        dom.archetypesList.querySelectorAll('.ptb-archetype-chip').forEach((c) => c.classList.remove('is-active'));
        btn.classList.add('is-active');
        const built = [];
        for (let j = 0; j < arch.objects.length; j += 1) {
          built.push(createPostBuilderObject(arch.objects[j].kind, arch.objects[j], built));
        }
        state.bgMode = arch.bgMode || 'preset';
        state.bgColor = arch.bgColor || '#8A1538';
        state.bgPresetUrl = arch.bgPresetUrl || '/sos-qna-editor/templates/new-templates-51/assets/51_main_bg.png';
        state.protection = {
          footerProtectHeight: arch.protection.footerProtectHeight,
          imageTextProtectGap: arch.protection.imageTextProtectGap,
          expandMainTextWhenSubtitleHidden: arch.protection.expandMainTextWhenSubtitleHidden !== false,
        };
        state.objects = built;
        state.selectedObjectId = built[0] ? built[0].id : null;

        if (dom.bgModeSelect) dom.bgModeSelect.value = state.bgMode;
        if (dom.bgColorInput) dom.bgColorInput.value = state.bgColor;
        if (dom.bgPresetSelect) dom.bgPresetSelect.value = state.bgPresetUrl;
        if (dom.bgUploadPreviewBox) dom.bgUploadPreviewBox.hidden = true;
        if (dom.footerProtectInput) dom.footerProtectInput.value = String(state.protection.footerProtectHeight);
        if (dom.footerProtectReadout) dom.footerProtectReadout.textContent = `${state.protection.footerProtectHeight}px`;
        if (dom.imageTextGapInput) dom.imageTextGapInput.value = String(state.protection.imageTextProtectGap);
        if (dom.imageTextGapReadout) dom.imageTextGapReadout.textContent = `${state.protection.imageTextProtectGap}px`;
        if (dom.expandSubtitleToggle) dom.expandSubtitleToggle.checked = Boolean(state.protection.expandMainTextWhenSubtitleHidden);

        await callbacks.loadBackgroundUrl(state.bgPresetUrl);
        renderPostBuilderInspector(state, dom, callbacks);
        await renderPostBuilderStage(state, dom, callbacks);
      });
      dom.archetypesList.appendChild(btn);
    }
  }

  document.querySelectorAll('[data-add-kind]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.onAddObjectKind(btn.dataset.addKind || 'custom-text');
    });
  });

  if (dom.categorySelect) {
    dom.categorySelect.addEventListener('change', () => {
      const found = presets.categories.find((c) => c.id === dom.categorySelect.value);
      state.categoryGroup = dom.categorySelect.value;
      if (found) {
        state.categoryAr = found.labelAr;
        state.categoryEn = found.labelEn;
      }
    });
  }

  if (dom.bgModeSelect) {
    dom.bgModeSelect.addEventListener('change', () => {
      state.bgMode = dom.bgModeSelect.value;
      renderPostBuilderStage(state, dom, callbacks);
    });
  }
  if (dom.bgFitModeSelect) {
    dom.bgFitModeSelect.addEventListener('change', () => {
      state.bgFitMode = dom.bgFitModeSelect.value || 'cover';
      renderPostBuilderStage(state, dom, callbacks);
    });
  }
  if (dom.bgColorInput) {
    dom.bgColorInput.addEventListener('input', () => {
      state.bgColor = dom.bgColorInput.value;
      if (state.bgMode !== 'gradient') {
        state.bgMode = 'solid';
        if (dom.bgModeSelect) dom.bgModeSelect.value = 'solid';
      }
      renderPostBuilderStage(state, dom, callbacks);
    });
  }
  if (dom.bgGradientEndInput) {
    dom.bgGradientEndInput.addEventListener('input', () => {
      state.bgGradientEnd = dom.bgGradientEndInput.value;
      state.bgMode = 'gradient';
      if (dom.bgModeSelect) dom.bgModeSelect.value = 'gradient';
      renderPostBuilderStage(state, dom, callbacks);
    });
  }
  if (dom.bgColorSwatchesRow) {
    dom.bgColorSwatchesRow.querySelectorAll('[data-bg-color-swatch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const color = btn.dataset.bgColorSwatch || '#8A1538';
        state.bgColor = color;
        state.bgMode = 'solid';
        if (dom.bgColorInput) dom.bgColorInput.value = color;
        if (dom.bgModeSelect) dom.bgModeSelect.value = 'solid';
        renderPostBuilderStage(state, dom, callbacks);
      });
    });
  }
  if (dom.bgPresetSelect) {
    dom.bgPresetSelect.addEventListener('change', async () => {
      state.bgMode = 'preset';
      if (dom.bgModeSelect) dom.bgModeSelect.value = 'preset';
      state.bgPresetUrl = dom.bgPresetSelect.value;
      if (dom.bgUploadPreviewBox) dom.bgUploadPreviewBox.hidden = true;
      await callbacks.loadBackgroundUrl(state.bgPresetUrl);
      await renderPostBuilderStage(state, dom, callbacks);
    });
  }
  if (dom.bgUploadInput) {
    dom.bgUploadInput.addEventListener('change', () => {
      const file = dom.bgUploadInput.files && dom.bgUploadInput.files[0];
      callbacks.handleCustomBgFile(file);
    });
  }
  if (dom.bgUploadDropzone) {
    dom.bgUploadDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dom.bgUploadDropzone.classList.add('is-dragover');
    });
    dom.bgUploadDropzone.addEventListener('dragleave', () => {
      dom.bgUploadDropzone.classList.remove('is-dragover');
    });
    dom.bgUploadDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dom.bgUploadDropzone.classList.remove('is-dragover');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) callbacks.handleCustomBgFile(file);
    });
  }
  if (dom.bgClearUploadBtn) {
    dom.bgClearUploadBtn.addEventListener('click', async () => {
      state.bgMode = 'preset';
      state.bgPresetUrl = (dom.bgPresetSelect && dom.bgPresetSelect.value) || '/sos-qna-editor/templates/new-templates-51/assets/51_main_bg.png';
      if (dom.bgModeSelect) dom.bgModeSelect.value = 'preset';
      if (dom.bgUploadPreviewBox) dom.bgUploadPreviewBox.hidden = true;
      if (dom.bgUploadInput) dom.bgUploadInput.value = '';
      await callbacks.loadBackgroundUrl(state.bgPresetUrl);
      await renderPostBuilderStage(state, dom, callbacks);
    });
  }

  if (dom.footerProtectInput) {
    dom.footerProtectInput.addEventListener('input', () => {
      const v = Math.max(0, Math.min(450, Number(dom.footerProtectInput.value) || 0));
      state.protection.footerProtectHeight = v;
      if (dom.footerProtectReadout) dom.footerProtectReadout.textContent = `${v}px`;
      renderPostBuilderStage(state, dom, callbacks);
    });
  }
  if (dom.imageTextGapInput) {
    dom.imageTextGapInput.addEventListener('input', () => {
      const v = Math.max(0, Math.min(250, Number(dom.imageTextGapInput.value) || 0));
      state.protection.imageTextProtectGap = v;
      if (dom.imageTextGapReadout) dom.imageTextGapReadout.textContent = `${v}px`;
      renderPostBuilderStage(state, dom, callbacks);
    });
  }
  if (dom.expandSubtitleToggle) {
    dom.expandSubtitleToggle.addEventListener('change', () => {
      state.protection.expandMainTextWhenSubtitleHidden = Boolean(dom.expandSubtitleToggle.checked);
      renderPostBuilderStage(state, dom, callbacks);
    });
  }
  if (dom.showProtectOverlayToggle) {
    dom.showProtectOverlayToggle.addEventListener('change', () => {
      state.showProtectionOverlay = Boolean(dom.showProtectOverlayToggle.checked);
      renderPostBuilderStage(state, dom, callbacks);
    });
  }
  if (dom.showHandlesOverlayToggle) {
    dom.showHandlesOverlayToggle.addEventListener('change', () => {
      state.showObjectHandles = Boolean(dom.showHandlesOverlayToggle.checked);
      renderPostBuilderStage(state, dom, callbacks);
    });
  }

  if (dom.saveDraftBtn) {
    dom.saveDraftBtn.addEventListener('click', async () => {
      try {
        await savePostBuilderTemplate(state, dom, 'draft');
        await callbacks.refreshSavedList();
      } catch (_) {}
    });
  }
  if (dom.publishBtn) {
    dom.publishBtn.addEventListener('click', async () => {
      try {
        await savePostBuilderTemplate(state, dom, 'published');
        await callbacks.refreshSavedList();
      } catch (_) {}
    });
  }
  if (dom.newTemplateBtn) {
    dom.newTemplateBtn.addEventListener('click', () => {
      state.templateId = '';
      state.nameAr = 'قالب منشور إخباري جديد';
      state.nameEn = 'New QNA Post Template';
      if (dom.templateIdInput) dom.templateIdInput.value = '';
      if (dom.nameArInput) dom.nameArInput.value = state.nameAr;
      if (dom.nameEnInput) dom.nameEnInput.value = state.nameEn;
      if (dom.statusBanner) {
        dom.statusBanner.hidden = false;
        dom.statusBanner.textContent = '✨ تم تجهيز قالب جديد — اختر تخطيطاً مبدئياً أو عدّل العناصر ثم احفظ.';
        dom.statusBanner.className = 'ptb-status-banner is-info';
      }
    });
  }

  await callbacks.loadBackgroundUrl(state.bgPresetUrl);
  renderPostBuilderInspector(state, dom, callbacks);
  await renderPostBuilderStage(state, dom, callbacks);
  await callbacks.refreshSavedList();

  return { state, dom, callbacks };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installPostTemplateBuilderApp = installPostTemplateBuilderApp;
}
