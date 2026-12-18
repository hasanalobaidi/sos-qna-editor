import { composeGeneratedPostCanvas } from '../generated-template/compose-generated-post-canvas.js';
import { buildPostBuilderMetaPayload } from './build-post-builder-meta-payload.js';
import { renderPostBuilderBackgroundCanvas } from './render-post-builder-background-canvas.js';

// Renders the live 1080x1350 Post Template Builder canvas preview and interactive object/protection overlays.
export async function renderPostBuilderStage(state, dom, callbacks = {}) {
  if (!state || !dom || !dom.previewCanvas || !dom.overlayStage) return null;

  const renderSeq = (state._renderSeq || 0) + 1;
  state._renderSeq = renderSeq;

  const bgCanvas = renderPostBuilderBackgroundCanvas(state);
  state.lastBackgroundCanvas = bgCanvas;

  const { meta, previewValues } = buildPostBuilderMetaPayload(state, {
    usePreviewVisibility: true,
    defaultSamplePhotoUrl: state.defaultSamplePhotoUrl || '',
  });

  const composed = await composeGeneratedPostCanvas(meta, previewValues, {
    backgroundImage: bgCanvas,
  });

  if (state._renderSeq !== renderSeq) return composed;
  state.lastComposedCanvas = composed;

  const ctx = dom.previewCanvas.getContext('2d');
  dom.previewCanvas.width = 1080;
  dom.previewCanvas.height = 1350;
  ctx.clearRect(0, 0, 1080, 1350);
  ctx.drawImage(composed, 0, 0, 1080, 1350);

  const stage = dom.overlayStage;
  stage.textContent = '';

  const prot = (meta && meta.protection) || {};
  const footerH = Math.max(0, Number(prot.footerProtectHeight !== undefined ? prot.footerProtectHeight : 150));
  const gapH = Math.max(0, Number(prot.imageTextProtectGap !== undefined ? prot.imageTextProtectGap : 35));

  if (state.showProtectionOverlay !== false) {
    if (footerH > 0) {
      const footerZone = document.createElement('div');
      footerZone.className = 'ptb-protect-zone ptb-protect-footer';
      footerZone.style.left = '0%';
      footerZone.style.width = '100%';
      footerZone.style.top = `${((1350 - footerH) / 1350) * 100}%`;
      footerZone.style.height = `${(footerH / 1350) * 100}%`;

      const footerTag = document.createElement('span');
      footerTag.className = 'ptb-protect-label';
      footerTag.textContent = `منطقة حماية الفوتر (${footerH}px — Y: ${1350 - footerH}..1350)`;
      footerZone.appendChild(footerTag);
      stage.appendChild(footerZone);
    }

    const primaryImageObj = (state.objects || []).find((o) => o && o.kind === 'image-slot' && !o.previewHidden);
    if (primaryImageObj && gapH > 0) {
      const imgBottom = Math.round((Number(primaryImageObj.y) || 0) + (Number(primaryImageObj.height) || 0));
      if (imgBottom > 0 && imgBottom < 1350) {
        const gapZone = document.createElement('div');
        gapZone.className = 'ptb-protect-zone ptb-protect-gap';
        gapZone.style.left = '0%';
        gapZone.style.width = '100%';
        gapZone.style.top = `${(imgBottom / 1350) * 100}%`;
        gapZone.style.height = `${(gapH / 1350) * 100}%`;

        const gapTag = document.createElement('span');
        gapTag.className = 'ptb-protect-label';
        gapTag.textContent = `منطقة الحماية بين الصورة والنص (${gapH}px — Y: ${imgBottom}..${imgBottom + gapH})`;
        gapZone.appendChild(gapTag);
        stage.appendChild(gapZone);
      }
    }
  }

  if (state.showObjectHandles !== false) {
    const objects = Array.isArray(state.objects) ? state.objects : [];
    for (let i = 0; i < objects.length; i += 1) {
      const obj = objects[i];
      if (!obj) continue;

      const box = document.createElement('div');
      const isSelected = obj.id === state.selectedObjectId;
      box.className = `ptb-stage-object kind-${obj.kind || 'custom-text'}${isSelected ? ' is-selected' : ''}${obj.previewHidden ? ' is-hidden-preview' : ''}`;
      box.dataset.objectId = obj.id;
      box.style.left = `${((Number(obj.x) || 0) / 1080) * 100}%`;
      box.style.top = `${((Number(obj.y) || 0) / 1350) * 100}%`;
      box.style.width = `${(Math.max(24, Number(obj.width) || 200) / 1080) * 100}%`;
      box.style.height = `${(Math.max(24, Number(obj.height) || 80) / 1350) * 100}%`;

      const pill = document.createElement('div');
      pill.className = 'ptb-stage-object-pill';
      const fittedMap = composed && composed.qnaFittedFieldSizes ? composed.qnaFittedFieldSizes : {};
      let detailNote = '';
      if (obj.kind === 'image-slot') {
        const cType = obj.cornerType || ((Number(obj.frameRadius) || 0) > 0 ? 'curved' : 'hard');
        const cornerLabel = cType === 'circle' ? 'دائري' : (cType === 'curved' ? `منحني ${Math.round(Number(obj.frameRadius) || 24)}px` : 'زوايا حادة');
        const strokeLabel = obj.strokeEnabled && Number(obj.borderWidth) > 0 ? ` • إطار ${Math.round(Number(obj.borderWidth))}px` : '';
        detailNote = ` • ${cornerLabel}${strokeLabel}`;
      } else if (obj.kind === 'qna-logo' || obj.kind === 'qna-footer') {
        detailNote = ` • ${(obj.variant || obj.colorVariant) === 'anabi' ? 'عنابي' : 'أبيض'}`;
      } else if (obj.fieldName && fittedMap[obj.fieldName]) {
        detailNote = ` • ${Math.round(fittedMap[obj.fieldName])}px`;
      }
      const hiddenNote = obj.previewHidden ? ' (مخفي)' : '';
      pill.textContent = `${obj.labelAr || obj.labelEn || obj.fieldName || 'عنصر'}${detailNote}${hiddenNote}`;
      box.appendChild(pill);

      box.addEventListener('pointerdown', (e) => {
        if (e.target && e.target.dataset && e.target.dataset.resizeDir) return;
        if (typeof callbacks.onStartDragObject === 'function') {
          callbacks.onStartDragObject(e, obj.id, 'move');
        }
      });

      if (isSelected) {
        const dirs = ['nw', 'ne', 'sw', 'se', 'n', 's', 'e', 'w'];
        for (let d = 0; d < dirs.length; d += 1) {
          const dir = dirs[d];
          const handle = document.createElement('span');
          handle.className = `ptb-resize-handle handle-${dir}`;
          handle.dataset.resizeDir = dir;
          handle.addEventListener('pointerdown', (e) => {
            e.stopPropagation();
            if (typeof callbacks.onStartDragObject === 'function') {
              callbacks.onStartDragObject(e, obj.id, dir);
            }
          });
          box.appendChild(handle);
        }
      }

      stage.appendChild(box);
    }
  }

  return composed;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderPostBuilderStage = renderPostBuilderStage;
}
