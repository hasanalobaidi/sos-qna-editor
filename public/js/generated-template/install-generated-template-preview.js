import { renderUploadPhotoHint } from './render-upload-photo-hint.js'; // v3.14.98
import { composeGeneratedPostCanvas } from './compose-generated-post-canvas.js?v=20261226_v314272';
import { isUnTemplateName } from '../un-group/is-un-template-name.js';
import { applyGeneratedPreviewText } from './apply-generated-preview-text.js';
import { getGeneratedSlotCanvasRect } from './get-generated-slot-canvas-rect.js';
import { isPointInImageSlot } from './is-point-in-image-slot.js';

// Runs INSIDE a generated template's preview iframe and answers `window.QNA.setAll(...)`, the
// one channel the post editor uses to drive every template.
//
// The preview is a CANVAS, not a DOM layout, and that is the point. Every built-in template
// draws itself twice — HTML and CSS on screen, canvas maths on export — and keeping the two
// agreeing is where this project's export bugs have come from. Here the preview IS the export,
// composed by the same function, so "it looked right in the preview" and "it came out right in
// the PNG" cannot become different statements.
//
// Speed is why the guard matters: a full 1080x1350 composite runs on every keystroke. One
// in-flight render at a time, with the latest values redrawn afterwards, keeps typing smooth
// and cannot leave the canvas showing an older value than the one that arrived last.
export function installGeneratedTemplatePreview(templateId) {
  const stage = document.getElementById('generatedStage');
  let meta = null;
  // Where the photo actually is, in canvas pixels - what dragging and click-to-replace act on.
  let slotRect = null;
  let values = {};
  const initialSearch = (typeof location !== 'undefined' && location.search) ? new URLSearchParams(location.search) : null;
  let lang = (initialSearch && (initialSearch.get('contentLang') || initialSearch.get('lang'))) || 'ar';
  let rendering = false;
  let pending = false;
  // Whether anything has pushed values in yet. The editor can call setAll BEFORE this page has
  // finished fetching its meta.json, and what arrives first must not be thrown away.
  let touched = false;
  let markReady;
  let currentRenderPromise = null;
  const initialReady = new Promise(resolve => { markReady = resolve; });

  const render = async () => {
    if (!meta) return;
    if (rendering) { pending = true; return currentRenderPromise; }
    rendering = true;
    currentRenderPromise = (async () => {
      try {
        // Empty fields show the template's sample wording here, never in an export (renderMode=1).
        const composed = await composeGeneratedPostCanvas(meta, applyGeneratedPreviewText(meta, values, { lang }), { lang });
        composed.id = 'generatedCanvas';
        // «قوالب الموقع» (2026-12-20): in LTR the photo window is on the other side → drag / click act on the drawn window.
        if (meta.categoryGroup === 'website' && composed.qnaImageSlot) slotRect = composed.qnaImageSlot;
        composed.style.width = `${composed.width}px`;
        composed.style.height = `${composed.height}px`;
        composed.style.display = 'block';
        stage.replaceChildren(composed);
        renderUploadPhotoHint(stage, composed.qnaImageSlot, lang); // v3.14.98 note on an empty photo frame (never exported)
        // Tell the editor's font-size slider what the statement was actually drawn at.
        try {
          if (window.parent !== window && window.parent.QNA
            && typeof window.parent.QNA.showFittedFieldSizes === 'function') {
            window.parent.QNA.showFittedFieldSizes(composed.qnaFittedFieldSizes || null, meta);
          }
        } catch (_) { /* a cross-document hiccup must never break the preview */ }
      } catch (err) {
        console.error('Generated preview failed:', err);
      } finally {
        rendering = false;
        if (pending) { pending = false; await render(); }
      }
    })();
    return currentRenderPromise;
  };

  let isDragging = false;
  let dragMoved = false;
  let startX = 0;
  let startY = 0;
  let startValY = 0;
  let startValX = 50;

  const onPointerDown = (clientX, clientY) => {
    const canvas = document.getElementById('generatedCanvas');
    if (!canvas) return false;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    const scaleX = (canvas.width || 1080) / rect.width; // v3.14.160: the canvas's own size (QND website templates are 1200x900)
    const scaleY = (canvas.height || 1350) / rect.height;
    const canvasX = (clientX - rect.left) * scaleX;
    const canvasY = (clientY - rect.top) * scaleY;
    const inPhotoFrame = isPointInImageSlot(slotRect, canvasX, canvasY);
    if (!inPhotoFrame) return false;

    isDragging = true;
    dragMoved = false;
    startX = clientX;
    startY = clientY;
    startValY = parseFloat(values.imageY != null ? values.imageY : 0) || 0;
    startValX = parseFloat(values.imageX != null ? values.imageX : 50) || 50;
    canvas.style.cursor = 'grabbing';
    return true;
  };

  const onPointerMove = (clientX, clientY) => {
    const canvas = document.getElementById('generatedCanvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    if (isDragging) {
      const dy = clientY - startY;
      const dx = clientX - startX;
      if (Math.abs(dy) > 3 || Math.abs(dx) > 3) {
        dragMoved = true;
      }
      if (dragMoved) {
        // Dragging UP in preview shifts image UP (higher imageY, panY > 0)
        // dy is negative when moving UP (clientY < startY), so startValY - dy increases nextY
        const nextY = Math.max(-100, Math.min(100, Math.round(startValY - dy)));
        // v3.14.100 (Hasan): dragging left / right moves the photo horizontally too (imageX 0..100, 50 = centre;
        // a higher imageX shows more of the right side, so dragging right lowers it). Only where the photo is wider
        // than its frame does it move (cover crop or zoom), as with the «تحريك الصورة أفقياً» slider.
        const nextX = Math.max(0, Math.min(100, Math.round(startValX - dx * 0.5)));
        const parentWin = window.parent && window.parent !== window ? window.parent : null;
        const changedX = nextX !== (parseFloat(values.imageX != null ? values.imageX : 50) || 50);
        const changedY = nextY !== (parseFloat(values.imageY != null ? values.imageY : 0) || 0);
        values.imageY = nextY;
        values.imageX = nextX;
        if (parentWin && typeof parentWin.setImageY === 'function') {
          if (changedY) parentWin.setImageY(nextY, { user: true });
          if (changedX && typeof parentWin.setImageX === 'function') parentWin.setImageX(nextX, { user: true });
        } else {
          render();
        }
      }
      return;
    }

    const scaleX = (canvas.width || 1080) / rect.width; // v3.14.160: the canvas's own size (QND website templates are 1200x900)
    const scaleY = (canvas.height || 1350) / rect.height;
    const canvasX = (clientX - rect.left) * scaleX;
    const canvasY = (clientY - rect.top) * scaleY;
    const inPhotoFrame = isPointInImageSlot(slotRect, canvasX, canvasY);
    canvas.style.cursor = inPhotoFrame ? 'grab' : 'default';
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    const wasDragging = dragMoved;
    isDragging = false;
    dragMoved = false;
    const canvas = document.getElementById('generatedCanvas');
    if (canvas) canvas.style.cursor = 'grab';
    return wasDragging;
  };

  stage.addEventListener('mousedown', (e) => {
    if (onPointerDown(e.clientX, e.clientY)) {
      e.preventDefault();
    }
  });

  window.addEventListener('mousemove', (e) => {
    onPointerMove(e.clientX, e.clientY);
  });

  window.addEventListener('mouseup', () => {
    onPointerUp();
  });

  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      if (onPointerDown(e.touches[0].clientX, e.touches[0].clientY)) {
        e.preventDefault();
      }
    }
  }, { passive: false });

  window.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length === 1) {
      onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
      e.preventDefault();
    }
  }, { passive: false });

  window.addEventListener('touchend', () => {
    onPointerUp();
  });

  stage.addEventListener('click', (e) => {
    if (dragMoved) {
      dragMoved = false;
      return;
    }
    const canvas = document.getElementById('generatedCanvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scaleX = (canvas.width || 1080) / rect.width; // v3.14.160: the canvas's own size (QND website templates are 1200x900)
    const scaleY = (canvas.height || 1350) / rect.height;
    const canvasX = (e.clientX - rect.left) * scaleX;
    const canvasY = (e.clientY - rect.top) * scaleY;
    const inPhotoFrame = isPointInImageSlot(slotRect, canvasX, canvasY);
    if (inPhotoFrame) {
      try {
        if (window.parent && typeof window.parent.triggerFileInput === 'function') {
          window.parent.triggerFileInput();
        } else {
          const fileInput = window.parent && window.parent.document.getElementById('fileInput');
          if (fileInput) fileInput.click();
        }
      } catch (_) {}
    }
  });

  window.QNA = window.QNA || {};

  window.QNA.setAll = (data = {}) => {
    touched = true;
    values = { ...(data.generatedFields || {}) };
    values.date = data.date || '';

    if (data.contentLang) lang = String(data.contentLang);
    if (data.lang) lang = String(data.lang);
    if (data.secondary !== undefined) values.secondary = data.secondary;
    if (data.secondaryLogo !== undefined) values.secondaryLogo = data.secondaryLogo; // v3.14.98
    if (data.logoMode !== undefined && values.logoMode == null) values.logoMode = data.logoMode;
    if (data.photoHeight !== undefined && values.photoHeight == null) values.photoHeight = data.photoHeight;
    if (data.photoHeightManual !== undefined && values.photoHeightManual == null) values.photoHeightManual = data.photoHeightManual;
    if (data.picScale !== undefined && values.picScale == null) values.picScale = data.picScale;
    if (data.imageY !== undefined && values.imageY == null) values.imageY = data.imageY;
    if (data.imageX !== undefined && values.imageX == null) values.imageX = data.imageX;
    if (data.imageWidth !== undefined && values.imageWidth == null) values.imageWidth = data.imageWidth;
    if (data.imageHeight !== undefined && values.imageHeight == null) values.imageHeight = data.imageHeight;
    if (data.imageAspectRatio !== undefined && values.imageAspectRatio == null) values.imageAspectRatio = data.imageAspectRatio;
    if (data.imageFit !== undefined && values.imageFit == null) values.imageFit = data.imageFit;
    if (data.textGap !== undefined && values.textGap == null) values.textGap = data.textGap;
    if (data.textSize !== undefined && values.textSize == null) values.textSize = data.textSize;
    if (data.t2Size !== undefined && values.t2Size == null) values.t2Size = data.t2Size;
    if (data.t2YOffset !== undefined && values.t2YOffset == null) values.t2YOffset = data.t2YOffset;
    if (data.t2Hide !== undefined) values.t2Hide = data.t2Hide; // v3.14.103 Doha Forum Amir «إخفاء التمهيدي»
    if (data.t2 !== undefined && values.badge == null) values.badge = data.t2;
    if (data.headline !== undefined && values.headline == null) values.headline = data.headline;
    if (data.headlineYOffset !== undefined && values.headlineYOffset == null) values.headlineYOffset = data.headlineYOffset;

    if (meta) {
      const firstSlot = (meta.source.layers || []).find(l => l.templateRole === 'image-slot');
      if (firstSlot) {
        if (data.image) {
          values[firstSlot.fieldName] = data.image;
        } else if (!values[firstSlot.fieldName]) {
          const isUn = isUnTemplateName(templateId || (meta && meta.name));
          values[firstSlot.fieldName] = firstSlot.src || (isUn ? '/sos-qna-editor/templates/un-ameer-post/assets/UNimage.png' : '');
        }
      }
    }
    render();
  };

  // The post's content language SELECTS THE LAYOUT — an English post puts the QNA mark and the
  // text where the English layout says, not where the Arabic design drew them. The editor calls
  // this before every setAll, which is why the layout is always right by the time values arrive.
  window.QNA.setContentLanguage = (next) => {
    const wanted = String(next || 'ar');
    if (wanted === lang) return;
    lang = wanted;
    render();
  };

  // The post editor waits on this before pushing values, when a template offers it. Without it
  // the editor pushes into a page that has no meta.json yet, and retries for 500ms against a
  // fetch that may take longer.
  window.QNA.ready = async () => {
    await initialReady;
    if (currentRenderPromise) await currentRenderPromise;
  };

  fetch(`/sos-qna-editor/templates/${encodeURIComponent(templateId)}/meta.json`, { cache: 'no-store' })
    .then(res => res.json())
    .then(async loaded => {
      meta = loaded;
      slotRect = getGeneratedSlotCanvasRect(meta);
      // Query parameters are how the SERVER renders a post headlessly (Puppeteer opens this
      // same page). Reading them here means a generated template is exportable server-side
      // without a second entry point.
      const params = new URLSearchParams(location.search);
      lang = params.get('contentLang') || params.get('lang') || lang;
      const initial = { date: params.get('date') || '' };
      if (params.get('image')) initial.image = params.get('image');
      if (params.get('secondary') != null) initial.secondary = params.get('secondary');
      if (params.get('logoMode') != null) initial.logoMode = params.get('logoMode');
      if (params.get('secondaryLogo') != null) initial.secondaryLogo = params.get('secondaryLogo') === '1' || params.get('secondaryLogo') === 'true'; // v3.14.98
      if (params.get('photoHeight')) initial.photoHeight = params.get('photoHeight');
      if (params.get('picScale')) initial.picScale = params.get('picScale');
      if (params.get('imageY')) initial.imageY = params.get('imageY');
      if (params.get('imageX')) initial.imageX = params.get('imageX');
      if (params.get('imageWidth')) initial.imageWidth = params.get('imageWidth');
      if (params.get('imageHeight')) initial.imageHeight = params.get('imageHeight');
      if (params.get('imageAspectRatio')) initial.imageAspectRatio = params.get('imageAspectRatio');
      if (params.get('imageFit')) initial.imageFit = params.get('imageFit');
      if (params.get('textSize')) initial.textSize = params.get('textSize');
      if (params.get('t2Size')) initial.t2Size = params.get('t2Size');
      if (params.get('t2YOffset')) initial.t2YOffset = params.get('t2YOffset');
      if (params.get('t2Hide')) initial.t2Hide = params.get('t2Hide') === '1' || params.get('t2Hide') === 'true'; // v3.14.103
      if (params.get('t2')) initial.t2 = params.get('t2');
      if (params.get('headline')) initial.headline = params.get('headline');
      if (params.get('headlineYOffset')) initial.headlineYOffset = params.get('headlineYOffset');
      const fields = params.get('generatedFields');
      if (fields) { try { initial.generatedFields = JSON.parse(fields); } catch (_) { /* ignore */ } }

      // Only seed from the query string if NOTHING has pushed values yet. The editor can call
      // setAll while this fetch is still in flight — which is exactly what happens when a post
      // is reopened from the archive — and seeding unconditionally overwrote a restored post's
      // text with an empty query string, leaving a blank preview and no error anywhere.
      if (touched) await render(); else window.QNA.setAll(initial);
      if (currentRenderPromise) await currentRenderPromise;
      markReady();
    })
    .catch(err => {
      console.error('Generated template meta could not be loaded:', err);
      // Release the editor's wait even on failure: a hung ready() would stall every later sync.
      markReady();
    });
}
