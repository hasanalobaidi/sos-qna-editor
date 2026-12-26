;try {
window.QNA = window.QNA || {};

// Whether the «تحريك الصورة عمودياً» slider must offer its FULL range, -100 … 100, on this
// template - 0 in the middle meaning "photo centred", -100 and +100 its two ends.
//
// The editor gives the full range to the 51 and UN templates and 0 … 100 to everything else
// (the built-in templates' "top … bottom" scale). «في حوار/تصريح لـ قنا 51» is neither, so it got
// 0 … 100: the slider's bottom end sat on "centred", and the half of the movement that shows the
// top of the photo could not be reached at all - by the slider or by typing a value.
//
// Opt-in with `fields.image.photoControls: true`, the same key that makes the photo controls act
// on the template (apply-generated-photo-controls.js reads imageY as -100 … 100).
window.QNA.usesFullRangeImageY = function usesFullRangeImageY(meta) {
  const image = meta && meta.fields && meta.fields.image;
  return !!(image && image.photoControls === true);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/generated-template/uses-full-range-image-y.js:", qnaErr); }
;try {
// Resolves the background image URL for templates that provide language-specific artwork.
// Returns the English background path when LTR content is active and an English asset exists.
function resolveBackgroundUrlForLanguage(templateId, contentLang, defaultBgUrl) {
  const isLtr = typeof window !== 'undefined' && window.QNA && typeof window.QNA.isLtrContent === 'function'
    ? window.QNA.isLtrContent(contentLang)
    : ['en', 'fr', 'de', 'es', 'ru'].includes(String(contentLang || '').toLowerCase());

  if (!isLtr) return defaultBgUrl;

  const tpl = String(templateId || '').trim();
  if (tpl === 'amir-post') {
    return '/sos-qna-editor/templates/amir-post/background-en.png';
  }
  if (tpl === 'amir-call-post') {
    return '/sos-qna-editor/templates/amir-call-post/background-en.png';
  }
  if (tpl === 'excellency-call-post') {
    return '/sos-qna-editor/templates/excellency-call-post/background-en.png';
  }

  return defaultBgUrl;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveBackgroundUrlForLanguage = resolveBackgroundUrlForLanguage;
  window.resolveBackgroundUrlForLanguage = resolveBackgroundUrlForLanguage;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveBackgroundUrlForLanguage;
}

;if (typeof resolveBackgroundUrlForLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'resolveBackgroundUrlForLanguage')) window.resolveBackgroundUrlForLanguage = resolveBackgroundUrlForLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/resolve-background-url-for-language.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Which templates offer the image-frame controls (colour and vertical position).
//
// Only «الأمير ومعاليه والعائلة الحاكمة» draws a bordered frame around the picture, so only it
// gets the controls. Kept as its own answer rather than an inline string comparison because
// four separate places ask the question - the payload, the export URL, the control wiring and
// the reset - and four copies of a template id is how one of them gets missed.
window.QNA.isAmirFrameTemplate = function isAmirFrameTemplate(templateId) {
  return String(templateId || '') === 'amir-post';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/is-amir-frame-template.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Contributes the frame colour and vertical offset to the live preview payload.
//
// Follows collectAmirCallPreviewPayload and collectExcellencyPreviewPayload: setAll gains one
// more spread rather than another branch. Returns NOTHING for every other template, so their
// payload is byte-for-byte what it was.
window.QNA.collectAmirFramePayload = function collectAmirFramePayload(state) {
  if (!state || !window.QNA.isAmirFrameTemplate(state.template)) return {};
  return {
    frameColor: state.frameColor || '#ffffff',
    frameOffsetY: Number(state.frameOffsetY) || 0
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/collect-amir-frame-payload.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Carries the frame colour and offset into the preview URL used for EXPORT.
//
// The live preview is driven by setAll on the open iframe; an export reloads the iframe at a
// freshly built URL. A setting that is only in the payload and not in the URL looks correct on
// screen and is missing from the exported PNG - which is the worst way for a setting to fail,
// because nobody notices until the post is published.
window.QNA.writeAmirFramePreviewParams = function writeAmirFramePreviewParams(params, item, state) {
  if (!params || !state || !window.QNA.isAmirFrameTemplate(item && item.template ? item.template : state.template)) return false;
  params.set('frameColor', (item && item.frameColor) || state.frameColor || '#ffffff');
  params.set('frameOffsetY', String((item && item.frameOffsetY) ?? state.frameOffsetY ?? 0));
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/write-amir-frame-preview-params.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Puts the frame back to how the template was designed: a white border at its designed top.
//
// Called on a new post and on a template switch. Without it, a maroon frame chosen for one post
// would silently carry into the next one - settings belong to a POST, not to the session.
window.QNA.resetAmirFrameSettings = function resetAmirFrameSettings(state) {
  if (!state) return;
  state.frameColor = '#ffffff';
  state.frameOffsetY = 0;
  const colorInput = document.getElementById('frameColor');
  const offsetInput = document.getElementById('frameOffsetY');
  const offsetValue = document.getElementById('frameOffsetYValue');
  if (colorInput) colorInput.value = '#ffffff';
  if (offsetInput) offsetInput.value = '0';
  if (offsetValue) offsetValue.textContent = '0';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/reset-amir-frame-settings.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Wires the image-frame controls: the colour picker with its brand swatches, and the slider that
// raises or lowers the whole frame.
//
// The swatches exist because a free colour picker in a newsroom produces off-brand posts: the
// four QNA colours are one click, and the picker is still there for the case the swatches do not
// cover. White is first because it is the design's own frame and the one an editor returns to.
//
// Installed once, from the editor's start-up, and does nothing when the controls are absent -
// so this cannot throw on a page that does not carry them.
window.QNA.installAmirFrameControls = function installAmirFrameControls(state, onChange) {
  const colorInput = document.getElementById('frameColor');
  const offsetInput = document.getElementById('frameOffsetY');
  const offsetValue = document.getElementById('frameOffsetYValue');
  const swatches = document.querySelectorAll('[data-frame-swatch]');
  if (!colorInput && !offsetInput) return false;

  const markActiveSwatch = () => {
    const current = String(state.frameColor || '#ffffff').toLowerCase();
    swatches.forEach((swatch) => {
      const value = String(swatch.getAttribute('data-frame-swatch') || '').toLowerCase();
      swatch.classList.toggle('is-active', value === current);
    });
  };

  const applyColor = (value) => {
    state.frameColor = String(value || '#ffffff').toLowerCase();
    if (colorInput) colorInput.value = state.frameColor;
    markActiveSwatch();
    if (typeof onChange === 'function') onChange();
  };

  if (colorInput) {
    colorInput.value = state.frameColor || '#ffffff';
    // 'input' rather than 'change': the native picker streams as the user drags, and waiting for
    // it to close means the preview only catches up after the choice is already made.
    colorInput.addEventListener('input', () => applyColor(colorInput.value));
  }

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', (event) => {
      event.preventDefault();
      applyColor(swatch.getAttribute('data-frame-swatch'));
    });
  });

  if (offsetInput) {
    offsetInput.value = String(state.frameOffsetY || 0);
    offsetInput.addEventListener('input', () => {
      const value = Number(offsetInput.value);
      state.frameOffsetY = Number.isFinite(value) ? value : 0;
      if (offsetValue) offsetValue.textContent = String(state.frameOffsetY);
      if (typeof onChange === 'function') onChange();
    });
  }

  markActiveSwatch();
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/install-amir-frame-controls.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.14.56 — «الأمير ومعاليه والعائلة الحاكمة»: the «عرض الإطار الافتراضي» option under «مساحة الصورة».
//
// A tall picture narrows the frame so it is shown whole (v3.14.55). After the editor lowers
// «ارتفاع الإطار» there is room again, so this option puts the frame back to its default width
// (1002 × «حجم الصورة»); the picture then fills it and is cropped top/bottom as usual.
// Off by default; turned off again for every new picture (reset-amir-frame-default-width.js).
window.QNA.installAmirFrameDefaultWidthToggle = function installAmirFrameDefaultWidthToggle(state, onChange) {
  const input = document.getElementById('amirFrameDefaultWidth');
  if (!input) { console.warn('[QNA] installAmirFrameDefaultWidthToggle: #amirFrameDefaultWidth missing'); return false; }
  input.checked = Boolean(state && state.amirFrameDefaultWidth);
  input.addEventListener('change', function () {
    state.amirFrameDefaultWidth = input.checked;
    if (typeof onChange === 'function') onChange();
  });
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/install-amir-frame-default-width-toggle.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.14.56 — live preview field for «عرض الإطار الافتراضي» (amir-post only; {} for every other template).
window.QNA.collectAmirFrameDefaultWidthPayload = function collectAmirFrameDefaultWidthPayload(state) {
  if (!state || !window.QNA.isAmirFrameTemplate || !window.QNA.isAmirFrameTemplate(state.template)) return {};
  return { frameDefaultWidth: state.amirFrameDefaultWidth ? '1' : '0' };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/collect-amir-frame-default-width-payload.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.14.56 — export / server-render URL param for «عرض الإطار الافتراضي» (amir-post only).
window.QNA.writeAmirFrameDefaultWidthParam = function writeAmirFrameDefaultWidthParam(params, item, state) {
  const template = item && item.template ? item.template : (state && state.template);
  if (!params || !window.QNA.isAmirFrameTemplate || !window.QNA.isAmirFrameTemplate(template)) return false;
  const on = (item && item.amirFrameDefaultWidth !== undefined) ? item.amirFrameDefaultWidth : (state && state.amirFrameDefaultWidth);
  params.set('frameDefaultWidth', on ? '1' : '0');
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/write-amir-frame-default-width-param.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.14.56 — «عرض الإطار الافتراضي» starts OFF for every new picture and on a template switch:
// the choice belongs to the picture it was made for.
window.QNA.resetAmirFrameDefaultWidth = function resetAmirFrameDefaultWidth(state) {
  if (!state) return;
  state.amirFrameDefaultWidth = false;
  const input = document.getElementById('amirFrameDefaultWidth');
  if (input) input.checked = false;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/reset-amir-frame-default-width.js:", qnaErr); }
;try {
// Computes the horizontal date position for amir-post on client-side canvas drawing.
// In LTR English mode, mirrors the date from left: 53px to left: 913px (1080 - 53 - 114).
function getAmirDateCoords(meta, item, defaultLeft) {
  if (!meta || meta.name !== 'amir-post') {
    return defaultLeft;
  }

  const contentLang = (item && item.contentLang)
    || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar');

  const isLtr = typeof window !== 'undefined' && window.QNA && typeof window.QNA.isLtrContent === 'function'
    ? window.QNA.isLtrContent(contentLang)
    : ['en', 'fr', 'de', 'es', 'ru'].includes(String(contentLang || '').toLowerCase());

  if (isLtr) {
    const boxWidth = parseFloat(meta.fields && meta.fields.date && meta.fields.date.width) || 114;
    return 1080 - defaultLeft - boxWidth;
  }

  return defaultLeft;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getAmirDateCoords = getAmirDateCoords;
  window.getAmirDateCoords = getAmirDateCoords;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getAmirDateCoords;
}

;if (typeof getAmirDateCoords === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getAmirDateCoords')) window.getAmirDateCoords = getAmirDateCoords; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/get-amir-date-coords.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Calculates geometric boundaries and safe clearance for the headline in «الأمير ومعاليه والعائلة الحاكمة»
// (amir-post). Ensures the headline top is anchored below the photo frame with a strictly enforced
// safe protection gap, and calculates the available vertical space down to the footer boundary (1240px).
window.QNA.calculateAmirHeadlineBounds = function calculateAmirHeadlineBounds(options = {}) {
  const photoTop = Number.isFinite(options.photoTop) ? options.photoTop : 174;
  const rawHeight = Number.isFinite(options.photoHeight) && options.photoHeight > 0 ? options.photoHeight : 703;
  const rawScale = Number.isFinite(options.picScale) && options.picScale > 0 ? options.picScale : 100;
  const scale = rawScale / 100;
  const scaledHeight = Math.round(rawHeight * scale);
  const frameOffsetY = Number.isFinite(options.frameOffsetY) ? options.frameOffsetY : 0;
  const rawGap = Number.isFinite(options.textGap) ? options.textGap : 28;
  const safeGap = Math.max(20, rawGap);
  const lowerLimit = Number.isFinite(options.lowerLimit) ? options.lowerLimit : 1240;

  const photoBottom = photoTop + frameOffsetY + scaledHeight;
  const headlineTop = photoBottom + safeGap;
  const availableHeight = Math.max(60, lowerLimit - headlineTop);

  return {
    photoTop,
    photoHeight: rawHeight,
    scaledHeight,
    frameOffsetY,
    photoBottom,
    safeGap,
    headlineTop,
    lowerLimit,
    availableHeight
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/calculate-amir-headline-bounds.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// PROTECTION AREA & AUTO-FIT:
// Guarantees the headline text in «الأمير ومعاليه والعائلة الحاكمة» (amir-post) never touches or sits
// above the lower edge of the image frame, and automatically reduces font size if a high image,
// frame offset, or multi-line text reduces available vertical clearance above the footer (1240px).
window.QNA.fitAmirHeadline = function fitAmirHeadline() {
  const headline = document.getElementById('headline');
  const wrap = document.getElementById('photoWrap');
  const canvas = document.getElementById('canvas');
  if (!headline || !wrap) return null;

  // Retrieve current geometry parameters
  const rawHeight = Number(window.QNA.currentPhotoHeight)
    || parseFloat(wrap.style.getPropertyValue('--photo-height'))
    || wrap.clientHeight
    || 703;
  const rawScale = Number(window.QNA.currentPicScale) || 100;
  const rawGap = Number(window.QNA.currentTextGap) || 28;

  let offset = Number(window.QNA.currentFrameOffsetY);
  if (!Number.isFinite(offset)) {
    const cssOffset = canvas ? canvas.style.getPropertyValue('--frame-offset-y') : '';
    offset = parseFloat(cssOffset) || 0;
  }

  // Calculate protection bounds using single-function bounds calculator
  const calcBounds = window.QNA.calculateAmirHeadlineBounds || function(opts) {
    const pTop = 174;
    const sHeight = Math.round((opts.photoHeight || 703) * ((opts.picScale || 100) / 100));
    const pBottom = pTop + (opts.frameOffsetY || 0) + sHeight;
    const sGap = Math.max(20, opts.textGap || 28);
    const hTop = pBottom + sGap;
    return { headlineTop: hTop, availableHeight: Math.max(60, 1240 - hTop) };
  };

  const bounds = calcBounds({
    photoTop: 174,
    photoHeight: rawHeight,
    picScale: rawScale,
    frameOffsetY: offset,
    textGap: rawGap,
    lowerLimit: 1240
  });

  // Apply geometry to headline element
  headline.style.setProperty('--headline-top', bounds.headlineTop + 'px');
  headline.style.setProperty('--headline-available-height', bounds.availableHeight + 'px');
  headline.style.height = bounds.availableHeight + 'px';
  headline.style.maxHeight = bounds.availableHeight + 'px';

  // Desired font size from user slider (default 54.17px at 13pt)
  const desired = parseFloat(window.QNA.desiredHeadlineFontSize) || 54.17;
  // v3.14.57: the template may set its own minimum (amir-post: 8 pt, make-room-for-amir-headline.js); 24px otherwise.
  const MIN_FONT_SIZE = Number(window.QNA.amirHeadlineMinFontSize) || 24;
  let size = desired;
  headline.style.setProperty('--headline-font-size', size + 'px');

  // Decrement font size in 0.5px steps until the text fits within availableHeight
  let guard = 0;
  while (headline.scrollHeight > bounds.availableHeight && size > MIN_FONT_SIZE && guard < 200) {
    size -= 0.5;
    headline.style.setProperty('--headline-font-size', size + 'px');
    guard++;
  }

  window.QNA.appliedHeadlineFontSize = size;
  // v3.14.57 hook: still too long at the minimum size → the picture frame gets shorter (amir-post).
  if (typeof window.QNA.makeRoomForAmirHeadline === 'function' && headline.scrollHeight > bounds.availableHeight) {
    window.QNA.makeRoomForAmirHeadline();
    if (window.QNA.amirHeadlineRoomMadeTo) return { headlineTop: parseFloat(headline.style.getPropertyValue('--headline-top')), availableHeight: parseFloat(headline.style.getPropertyValue('--headline-available-height')), appliedFontSize: window.QNA.appliedHeadlineFontSize, fits: headline.scrollHeight <= parseFloat(headline.style.getPropertyValue('--headline-available-height')) };
  }
  return {
    headlineTop: bounds.headlineTop,
    availableHeight: bounds.availableHeight,
    appliedFontSize: size,
    fits: headline.scrollHeight <= bounds.availableHeight
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/fit-amir-headline.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Calculates canvas headline position and reduced font size for amir-post during client-side export.
// Ensures client canvas export matches the DOM layout protection area and auto-shrink behavior.
window.QNA.calculateAmirCanvasHeadlineLayout = function calculateAmirCanvasHeadlineLayout(ctx, item, frame, baseFontSize, wrapWidth, paragraphs, wrapTextLines) {
  const frameOffsetY = Number(item.frameOffsetY) || 0;
  const rawGap = parseFloat(item.textGap) || 28;
  const safeGap = Math.max(20, rawGap);
  const lowerLimit = 1240;

  // Frame bottom includes frameOffsetY
  const frameBottom = frame.top + frame.height;
  const headlineTop = frameBottom + safeGap;
  const availableHeight = Math.max(60, lowerLimit - headlineTop);

  let fontSize = baseFontSize;
  const minFontSize = 24;
  const step = 0.5;

  if (typeof wrapTextLines === 'function') {
    while (fontSize > minFontSize) {
      ctx.save();
      ctx.font = `300 ${fontSize}px DINNextArabic-Regular`;
      const lineHeight = fontSize * 1.6;
      let totalLines = 0;
      for (let i = 0; i < paragraphs.length; i++) {
        const pLines = wrapTextLines(ctx, paragraphs[i].trim(), wrapWidth);
        totalLines += pLines.length;
      }
      const totalHeight = totalLines * lineHeight;
      ctx.restore();

      if (totalHeight <= availableHeight) {
        break;
      }
      fontSize -= step;
    }
  }

  if (fontSize < minFontSize) fontSize = minFontSize;

  return {
    top: headlineTop,
    fontSize,
    availableHeight
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/calculate-amir-canvas-headline-layout.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.deviceArchive = (() => {
  const DB_NAME = 'qna-editor-device-archive';
  const DB_VERSION = 1;
  const STORE = 'posts';
  let previewUrls = [];
  let editableSourceUrl = '';

  function openDb() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        const store = db.createObjectStore(STORE, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt');
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function withStore(mode, operation) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const store = tx.objectStore(STORE);
      let result;
      try { result = operation(store); } catch (error) { reject(error); return; }
      tx.oncomplete = () => { db.close(); resolve(result && result.result); };
      tx.onerror = () => { db.close(); reject(tx.error); };
      tx.onabort = () => { db.close(); reject(tx.error || new Error('Archive transaction aborted')); };
    });
  }

  async function fetchBlob(url) {
    if (!url) return null;
    try {
      const response = await fetch(url);
      if (!response.ok) return null;
      return await response.blob();
    } catch (_) {
      return null;
    }
  }

  function buildMetadata(item, state) {
    return {
      template: item.template || state.template,
      section: item.section || '',
      headline: item.headline !== undefined ? item.headline : state.headline,
      date: state.date,
      pickedDate: state.pickedDate,
      dateOffset: state.dateOffset,
      photoHeight: item.photoHeight ?? state.photoHeight,
      photoHeightManual: item.photoHeightMode === 'auto' ? false : Boolean(state.photoHeightManual), // v3.14.117 (Carbon): keep the hand-set «ارتفاع الإطار» so a reopened post keeps its full-width cropped frame
      picScale: item.picScale ?? state.picScale,
      imageY: item.imageY ?? state.imageY,
      imageX: item.imageX ?? state.imageX,
      mainboxY: item.mainboxY ?? state.mainboxY,
      textGap: item.textGap ?? state.textGap,
      textSize: item.textSize ?? state.textSize,
      headlineYOffset: item.headlineYOffset ?? state.headlineYOffset,
      t2Size: item.t2Size ?? state.t2Size,
      t2Text: item.t2 !== undefined ? item.t2 : state.t2,
      t2YOffset: item.t2YOffset ?? state.t2YOffset,
      t2Hide: item.t2Hide ?? state.t2Hide,
      callT1: item.callT1 !== undefined ? item.callT1 : state.callT1,
      callT2: item.callT2 !== undefined ? item.callT2 : state.callT2,
      callT3: item.callT3 !== undefined ? item.callT3 : state.callT3,
      callLineHeight: item.callLineHeight ?? state.callLineHeight,
      callerXOffset: item.callerXOffset ?? state.callerXOffset,
      imageFit: item.imageFit || state.imageFit,
      exT1: item.exT1 !== undefined ? item.exT1 : state.exT1,
      exT2: item.exT2 !== undefined ? item.exT2 : state.exT2,
      exT3: item.exT3 !== undefined ? item.exT3 : state.exT3,
      exLineHeight: item.exLineHeight ?? state.exLineHeight,
      exCallerXOffset: item.exCallerXOffset ?? state.exCallerXOffset,
      exImageFit: item.exImageFit || state.exImageFit,
      qnaLogoXOffset: item.qnaLogoXOffset ?? state.qnaLogoXOffset,
      qnaLogoHide: item.qnaLogoHide ?? state.qnaLogoHide,
      logoVariant: item.logoVariant || state.logoVariant,
      logoMode: item.logoMode !== undefined ? item.logoMode : state.logoMode,
      // Generated templates keep their values here, keyed by the admin's field names. Both
      // metadata builders are explicit whitelists, so anything not named is silently dropped
      // before upload — that is exactly how the caller lines were lost in v1.28.
      generatedFields: (window.QNA && typeof window.QNA.getGeneratedFieldValuesForArchive === 'function')
        ? window.QNA.getGeneratedFieldValuesForArchive()
        : null,
      secondary: Boolean(item.secondary),
      editorName: item.editorName || state.editorName || '',
      editorEmail: item.editorEmail || state.editorEmail || '',
      originalImageUrl: item.imageUrl || state.imageUrl || '',
      // Captured so reopening from the archive restores the interface and post
      // languages the post was actually authored in.
      ...(window.QNA.getCurrentPostLanguages ? window.QNA.getCurrentPostLanguages() : {})
    };
  }

  async function saveExport(exportBlob, name, item, state) {
    if (!exportBlob) return null;
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }
    const metadata = buildMetadata(item || {}, state || {});
    const sourceBlob = await fetchBlob(metadata.originalImageUrl);
    const createdAt = new Date().toISOString();
    const id = `${Date.now()}_${crypto.getRandomValues(new Uint32Array(1))[0].toString(16)}`;
    const record = { id, name, createdAt, exportBlob, sourceBlob, metadata };
    await withStore('readwrite', store => store.put(record));
    return record;
  }

  async function list() {
    previewUrls.forEach(url => URL.revokeObjectURL(url));
    previewUrls = [];
    const records = await withStore('readonly', store => store.getAll()) || [];
    records.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    return records.map(record => {
      const url = URL.createObjectURL(record.exportBlob);
      previewUrls.push(url);
      return { ...record, url };
    });
  }

  async function getEditable(id) {
    const record = await withStore('readonly', store => store.get(id));
    if (!record) return null;
    if (editableSourceUrl) URL.revokeObjectURL(editableSourceUrl);
    editableSourceUrl = record.sourceBlob ? URL.createObjectURL(record.sourceBlob) : '';
    return {
      ...record,
      metadata: {
        ...record.metadata,
        imageUrl: editableSourceUrl || record.metadata.originalImageUrl || ''
      }
    };
  }

  async function remove(id) {
    await withStore('readwrite', store => store.delete(id));
  }

  function blobToDataUrl(blob) {
    if (!blob) return Promise.resolve('');
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  function dataUrlToBlob(dataUrl) {
    if (!dataUrl) return null;
    const [header, data] = dataUrl.split(',', 2);
    const mime = (header.match(/^data:([^;]+)/) || [])[1] || 'application/octet-stream';
    const bytes = atob(data || '');
    const array = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) array[i] = bytes.charCodeAt(i);
    return new Blob([array], { type: mime });
  }

  async function exportBackup() {
    const records = await withStore('readonly', store => store.getAll()) || [];
    const posts = [];
    for (const record of records) {
      posts.push({
        id: record.id,
        name: record.name,
        createdAt: record.createdAt,
        metadata: record.metadata,
        exportDataUrl: await blobToDataUrl(record.exportBlob),
        sourceDataUrl: await blobToDataUrl(record.sourceBlob)
      });
    }
    return new Blob([JSON.stringify({ format: 'qna-device-archive', version: 1, exportedAt: new Date().toISOString(), posts })], {
      type: 'application/json'
    });
  }

  async function importBackup(file) {
    const parsed = JSON.parse(await file.text());
    if (parsed.format !== 'qna-device-archive' || !Array.isArray(parsed.posts)) {
      throw new Error('Invalid QNA archive backup');
    }
    for (const post of parsed.posts) {
      const importedId = String(post.id || '');
      const safeId = /^[A-Za-z0-9_-]{1,100}$/.test(importedId)
        ? importedId
        : `${Date.now()}_${Math.random().toString(16).slice(2)}`;
      await withStore('readwrite', store => store.put({
        id: safeId,
        name: post.name || 'qna_post.png',
        createdAt: post.createdAt || new Date().toISOString(),
        metadata: post.metadata || {},
        exportBlob: dataUrlToBlob(post.exportDataUrl),
        sourceBlob: dataUrlToBlob(post.sourceDataUrl)
      }));
    }
    return parsed.posts.length;
  }

  return { saveExport, list, getEditable, remove, exportBackup, importBackup };
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/device-archive.js:", qnaErr); }
;try {
(function () {
  window.QNA = window.QNA || {};

  const MIGRATION_FLAG = 'officeMigration';
  const NAME_PARAM = 'officeName';
  const EMAIL_PARAM = 'officeEmail';

  function cleanName(value) {
    return String(value || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  }

  function cleanEmail(value) {
    return String(value || '').replace(/\s+/g, '').trim().toLowerCase().slice(0, 120);
  }

  function isQnaEmail(value) {
    return /^[a-z0-9._%+-]+@qna\.org\.qa$/i.test(String(value || '').trim());
  }

  function readMigrationProfile() {
    const params = new URLSearchParams(window.location.search || '');
    if (params.get(MIGRATION_FLAG) !== '1') return null;
    const name = cleanName(params.get(NAME_PARAM));
    const email = cleanEmail(params.get(EMAIL_PARAM));
    if (!name || !isQnaEmail(email)) return null;
    return { name, email, source: 'office' };
  }

  function clearMigrationQuery() {
    const url = new URL(window.location.href);
    let changed = false;
    [MIGRATION_FLAG, NAME_PARAM, EMAIL_PARAM].forEach(key => {
      if (url.searchParams.has(key)) {
        url.searchParams.delete(key);
        changed = true;
      }
    });
    if (changed && window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, url.toString());
    }
  }

  window.QNA.getPendingOfficeMigrationProfile = readMigrationProfile;
  window.QNA.clearOfficeMigrationQuery = clearMigrationQuery;
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-office-cloud-migration.js:", qnaErr); }
;try {
// Formats the version.json updatedAt timestamp for the header badge,
// always in Qatar time, e.g.:
//   en: "Today 13 Jul 2026, 8:05 pm"   ar: "اليوم 13 يوليو 2026، 8:05 م"
window.QNA = window.QNA || {};

window.QNA.formatLastSystemUpdate = function formatLastSystemUpdate(updatedAtIso, lang = 'en', now = new Date()) {
  const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  const parsed = new Date(updatedAtIso || '');
  if (isNaN(parsed.getTime())) return '';

  function qatarParts(date) {
    const d = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Qatar' }));
    return {
      key: `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`,
      day: d.getDate(),
      month: d.getMonth(),
      year: d.getFullYear(),
      hours: d.getHours(),
      minutes: d.getMinutes()
    };
  }

  const u = qatarParts(parsed);
  const today = qatarParts(now);
  const yesterday = qatarParts(new Date(now.getTime() - 24 * 60 * 60 * 1000));

  const isAr = lang === 'ar';
  let dayLabel = '';
  if (u.key === today.key) dayLabel = isAr ? 'اليوم' : 'Today';
  else if (u.key === yesterday.key) dayLabel = isAr ? 'أمس' : 'Yesterday';

  const monthName = (isAr ? MONTHS_AR : MONTHS_EN)[u.month];
  const dateText = `${u.day} ${monthName} ${u.year}`;

  const isPm = u.hours >= 12;
  let hour12 = u.hours % 12;
  if (hour12 === 0) hour12 = 12;
  const minutes = String(u.minutes).padStart(2, '0');
  const suffix = isAr ? (isPm ? 'م' : 'ص') : (isPm ? 'pm' : 'am');
  const timeText = `${hour12}:${minutes} ${suffix}`;

  const datePart = dayLabel ? `${dayLabel} ${dateText}` : dateText;
  return isAr ? `${datePart}، ${timeText}` : `${datePart}, ${timeText}`;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/format-last-system-update.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// The two Amir templates (قالب الأمير ومعاليه والعائلة الحاكمة / قالب الأمير رمادي) get the
// logo-centering treatment: gov/ministry logos are processed to Full HD with a safe white
// protection area, centered in the white frame, and the X/Y/frame-height sliders stay visible
// in logo mode. All 51 templates (colored and gray) are excluded on purpose.
window.QNA.isAmirLogoCenteringTemplate = function isAmirLogoCenteringTemplate(templateId) {
  const id = String(templateId || '').trim();
  return id === 'amir-post' || id === 'amir-post-grey';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/is-amir-logo-centering-template.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Green processing overlay shown over the post preview while تصدير / حفظ renders and saves.
// Call with { visible: true, current, total, isSecondary } once per export item, and
// { visible: false } when the export finishes (or fails). The bar fills to current/total,
// so with a main post + secondary image posts the user sees which post is being processed.
window.QNA.updateExportProgressOverlay = function updateExportProgressOverlay(options = {}) {
  const overlay = document.getElementById('exportProgressOverlay');
  if (!overlay) return;

  if (!options.visible) {
    overlay.hidden = true;
    const doneBar = document.getElementById('exportProgressBar');
    if (doneBar) doneBar.style.width = '0%';
    return;
  }

  const total = Math.max(1, parseInt(options.total, 10) || 1);
  const current = Math.min(total, Math.max(1, parseInt(options.current, 10) || 1));

  const activeTpl = String(options.template || (typeof window !== 'undefined' && window.state && window.state.template) || '');
  const isInfographic = Boolean(options.isInfographic)
    || (typeof window.QNA?.isInfographicTemplate === 'function'
      ? window.QNA.isInfographicTemplate(activeTpl)
      : activeTpl.startsWith('infographic-'));

  const postLabel = document.getElementById('exportProgressPost');
  if (postLabel) {
    // Infographics never have secondary posts (Rule B2); separate label from Post main/secondary slides.
    const base = isInfographic
      ? 'الإنفوجرافيك'
      : (options.isSecondary ? 'المنشور الثانوي' : 'المنشور الرئيسي');
    postLabel.textContent = total > 1 ? `${base} · ${current} من ${total}` : base;
  }

  const bar = document.getElementById('exportProgressBar');
  if (bar) {
    bar.style.width = `${Math.round((current / total) * 100)}%`;
  }

  const warning = document.getElementById('exportProgressWarning');
  if (warning) {
    const text = typeof window.QNA.getLargeImageWarning === 'function'
      ? window.QNA.getLargeImageWarning(options.sizeBytes)
      : '';
    warning.textContent = text;
    warning.hidden = !text;
  }

  overlay.hidden = false;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/update-export-progress-overlay.js:", qnaErr); }
;try {
// True for any template in the الاتصالات (Calls) group — the templates that use
// the t1 / t2 / t3 caller lines under the left portrait.
window.QNA = window.QNA || {};
window.QNA.isCallTemplate = function(templateId) {
  return templateId === 'amir-call-post';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/is-call-template.js:", qnaErr); }
;try {
// Templates that take exactly one image, so extra files from a multi-select,
// drag-drop or paste are ignored rather than queued.
// اتصال الأمير has a single portrait window for the other caller.
window.QNA = window.QNA || {};
window.QNA.isSingleImageTemplate = function(templateId) {
  return templateId === 'amir-call-post';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/is-single-image-template.js:", qnaErr); }
;try {
// Mirrors the active template id onto <body data-template="…"> so panel visibility can be
// driven by CSS instead of imperative style/hidden toggles.
//
// Why: several code paths (template switch, archive load, layout transitions, logo detection)
// each set .style.display or .hidden on the same panels, so whichever ran last won — which is
// why رابط منشور X, الشعارات/الوزارات and محاذاة النص الرئيسي عمودياً showed up on اتصال الأمير
// most of the time but not always. A CSS rule keyed off this attribute cannot be undone by a
// later imperative call.
window.QNA = window.QNA || {};
window.QNA.applyTemplateBodyAttribute = function(templateId) {
  if (!document.body) return;
  document.body.setAttribute('data-template', String(templateId || ''));
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/apply-template-body-attribute.js:", qnaErr); }
;try {
// Shows the caller-lines panel (اللقب / الاسم / الصفة الرسمية) only on الاتصالات
// templates, and localises its labels. Every other template is untouched.
window.QNA = window.QNA || {};
window.QNA.applyCallFieldsAvailability = function(templateId, lang) {
  const section = document.getElementById('callFieldsSection');
  if (!section) return;

  const isCall = window.QNA.isCallTemplate && window.QNA.isCallTemplate(templateId);
  section.hidden = !isCall;

  const lineHeightSection = document.getElementById('amirCallLineHeightSection');
  if (lineHeightSection) lineHeightSection.hidden = templateId !== 'amir-call-post';

  const xOffsetSection = document.getElementById('amirCallXOffsetSection');
  if (xOffsetSection) xOffsetSection.hidden = templateId !== 'amir-call-post';

  // One portrait window only — stop the OS picker from offering multi-select here,
  // and restore it for every other template.
  const fileInput = document.getElementById('fileInput');
  if (fileInput) {
    const singleOnly = !!(window.QNA.isSingleImageTemplate && window.QNA.isSingleImageTemplate(templateId));
    if (singleOnly) {
      fileInput.removeAttribute('multiple');
    } else {
      fileInput.setAttribute('multiple', '');
    }
  }

  if (!isCall) return;

  const isAr = lang === 'ar';
  const labels = {
    callFieldsTitle: isAr ? 'الطرف الثاني :' : 'Other party:',
    callT1Label: isAr ? 'اللقب' : 'Title',
    callT2Label: isAr ? 'الاسم' : 'Name',
    callT3Label: isAr ? 'الصفة الرسمية' : 'Official capacity'
  };
  Object.keys(labels).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = labels[id];
  });

  const placeholders = {
    callT1Input: isAr ? 'دولة السيد' : 'Title',
    callT2Input: isAr ? 'محمد شهباز شريف' : 'Full name',
    callT3Input: isAr ? 'رئيس وزراء جمهورية باكستان الإسلامية' : 'Official capacity'
  };
  Object.keys(placeholders).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.placeholder = placeholders[id];
  });

  if (typeof window.QNA.applyAmirCallOfficialPositionVisibility === 'function') {
    const contentLang = typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar';
    window.QNA.applyAmirCallOfficialPositionVisibility(templateId, contentLang);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/apply-call-fields-availability.js:", qnaErr); }
;try {
// Writes one caller line (callT1 / callT2 / callT3) into the editor state object.
// Returns true when the value actually changed, so callers can skip redundant redraws.
window.QNA = window.QNA || {};
window.QNA.setCallFieldState = function(state, key, value) {
  if (!state) return false;
  if (key !== 'callT1' && key !== 'callT2' && key !== 'callT3') return false;
  const next = String(value == null ? '' : value);
  if (state[key] === next) return false;
  state[key] = next;
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/set-call-field-state.js:", qnaErr); }
;try {
// إظهار الصورة كاملة for the الاتصالات templates.
// The portrait window is a fixed 365x435, so "full image" cannot mean resizing the
// frame (as it does on the 51 templates) — it means switching the fit from cover to
// contain so nothing is cropped. Clicking again returns to the default cover fit.
// Scale and position are reset either way, so the result is predictable.
window.QNA = window.QNA || {};
window.QNA.toggleCallTemplateFullImage = function(state) {
  if (!state) return 'cover';
  const next = state.imageFit === 'contain' ? 'cover' : 'contain';
  state.imageFit = next;
  state.picScale = 100;
  state.imageX = 50;
  state.imageY = 50;
  return next;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/toggle-call-template-full-image.js:", qnaErr); }
;try {
// Adds this template's own fields to the payload pushed into the preview iframe's setAll.
// The shared syncPreview() merges this in with one call instead of naming each field.
window.QNA = window.QNA || {};
window.QNA.collectAmirCallPreviewPayload = function(state) {
  if (!state) return {};
  return {
    callT1: state.callT1,
    callT2: state.callT2,
    callT3: state.callT3,
    imageFit: state.imageFit,
    callLineHeight: state.callLineHeight,
    callerXOffset: state.callerXOffset
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/collect-amir-call-preview-payload.js:", qnaErr); }
;try {
// Adds this template's own parameters to a preview/export URL.
// Keeps callT1/callT2/callT3 and imageFit out of the shared URL builder, which only
// has to hand the params object over once.
window.QNA = window.QNA || {};
window.QNA.writeAmirCallPreviewParams = function(params, item, state) {
  if (!params) return params;
  const source = item || {};
  const fallback = state || {};
  params.set('callT1', source.callT1 ?? fallback.callT1 ?? '');
  params.set('callT2', source.callT2 ?? fallback.callT2 ?? '');
  params.set('callT3', source.callT3 ?? fallback.callT3 ?? '');
  params.set('imageFit', source.imageFit ?? fallback.imageFit ?? 'cover');
  params.set('callLineHeight', source.callLineHeight ?? fallback.callLineHeight ?? 1.3);
  params.set('callerXOffset', source.callerXOffset ?? fallback.callerXOffset ?? 0);
  return params;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/write-amir-call-preview-params.js:", qnaErr); }
;try {
// Wires the three الطرف الثاني inputs (اللقب / الاسم / الصفة الرسمية) to the editor state.
// Owned by this template so the shared editor.js keeps a single install call.
window.QNA = window.QNA || {};
window.QNA.installAmirCallFieldInputs = function(state, onChange) {
  [['callT1Input', 'callT1'], ['callT2Input', 'callT2'], ['callT3Input', 'callT3']].forEach(function(pair) {
    const input = document.getElementById(pair[0]);
    if (!input) return;
    input.addEventListener('input', function() {
      if (window.QNA.setCallFieldState && window.QNA.setCallFieldState(state, pair[1], input.value)) {
        if (typeof onChange === 'function') onChange();
      }
    });
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/install-amir-call-field-inputs.js:", qnaErr); }
;try {
// إظهار الصورة كاملة for اتصال الأمير — this template's OWN handler.
//
// It listens on the shared button but acts only when اتصال الأمير is active, so the
// shared install-show-full-image-button.js needs no branch for this template and stays
// untouched. That file already returns early for template ids it does not recognise.
//
// The portrait window is a fixed 365x435, so "full image" cannot mean resizing the frame
// the way it does on the 51 templates — it toggles the fit between cover (fills by
// height, sides cropped) and contain (whole image visible, nothing cropped).
window.QNA = window.QNA || {};
window.QNA.installAmirCallFullImageButton = function() {
  const button = document.getElementById('btnImageFullSize');
  if (!button) return;

  button.addEventListener('click', function() {
    const state = window.state || {};
    if (!window.QNA.isCallTemplate || !window.QNA.isCallTemplate(state.template)) return;
    if (!state.imageUrl) return;

    const fit = window.QNA.toggleCallTemplateFullImage(state);
    if (typeof window.setPicScale === 'function') window.setPicScale(100);
    if (typeof window.setImageX === 'function') window.setImageX(50);
    if (typeof window.setImageY === 'function') window.setImageY(50);
    state.imageFit = fit;
    if (typeof window.syncPreview === 'function') window.syncPreview();
    if (typeof window.logActivity === 'function') {
      window.logActivity('show_full_image_applied', { template: state.template, imageFit: fit });
    }
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/install-amir-call-full-image-button.js:", qnaErr); }
;try {
// ═══════════════════════════════════════════════════════════════════════════════
// اتصال الأمير (amir-call-post) — the single owner of this template's editor UI.
//
// Every label, panel and seeded value for this template is applied from here, so the
// shared editor.js needs one delegation call instead of a dozen scattered branches.
//
// Two hard rules learned from the bugs this replaced:
//
//   1. NOTHING here may throw into the caller. The whole body is wrapped, because in
//      v1.24 an inline syncPreview() call inside applyTemplateUi() could throw when
//      the preview iframe was not ready yet — which silently skipped every label that
//      was set after it, leaving the dropzone reading "ضع صورة واحدة أو أكثر".
//   2. The preview refresh is DEFERRED, never called inline, so this function can never
//      re-enter the caller that invoked it.
//
// It is safe to call as often as you like: it is idempotent and cheap.
// ═══════════════════════════════════════════════════════════════════════════════
window.QNA = window.QNA || {};
window.QNA.applyAmirCallEditorUi = function(state, meta, lang) {
  try {
    if (!state || !window.QNA.isCallTemplate || !window.QNA.isCallTemplate(state.template)) return false;
    const isAr = lang === 'ar';

    const setText = function(selector, text) {
      document.querySelectorAll(selector).forEach(function(el) { el.textContent = text; });
    };

    // Image section — one portrait of the other party, never a multi-image queue
    setText('[data-i18n="photo"]', isAr ? 'صورة الطرف الثاني' : 'Other party photo');
    setText('[data-i18n="dropImage"]', isAr ? 'ضع صورة الطرف الثاني' : 'Place the other party photo');
    setText('[data-i18n="dropImageHint"]',
      isAr ? 'أو اضغط للاختيار · أو الصق من الحافظة' : 'or click to choose · or paste from clipboard');

    // Main text (FileNameBox) — called نص الاتصال in this template
    setText('[data-i18n="headline"]', isAr ? 'نص الاتصال' : 'Call Text');
    setText('[data-i18n="textSize"]', isAr ? 'مقاس نص الاتصال' : 'Call text size');

    const headlineInput = document.getElementById('headlineInput');
    if (headlineInput) {
      headlineInput.placeholder = isAr
        ? 'ضع نص الاتصال هنا ،، استخدم ** ** لتلوين الكلمات بالعنابي'
        : 'Write the call text here — wrap words in ** ** to colour them anabi';
      headlineInput.rows = 6;
      headlineInput.style.minHeight = '140px';
    }

    // Caller inputs (الطرف الثاني)
    const callTitleEl = document.getElementById('callFieldsTitle');
    if (callTitleEl) callTitleEl.textContent = isAr ? 'الطرف الثاني :' : 'Other party:';

    const callT1LabelEl = document.getElementById('callT1Label');
    if (callT1LabelEl) callT1LabelEl.textContent = isAr ? 'اللقب' : 'Title';
    const callT1InputEl = document.getElementById('callT1Input');
    if (callT1InputEl) callT1InputEl.placeholder = isAr ? 'دولة السيد' : 'Title';

    const callT2LabelEl = document.getElementById('callT2Label');
    if (callT2LabelEl) callT2LabelEl.textContent = isAr ? 'الاسم' : 'Name';
    const callT2InputEl = document.getElementById('callT2Input');
    if (callT2InputEl) callT2InputEl.placeholder = isAr ? 'محمد شهباز شريف' : 'Full name';

    const callT3LabelEl = document.getElementById('callT3Label');
    if (callT3LabelEl) callT3LabelEl.textContent = isAr ? 'الصفة الرسمية' : 'Official capacity';
    const callT3InputEl = document.getElementById('callT3Input');
    if (callT3InputEl) callT3InputEl.placeholder = isAr ? 'رئيس وزراء جمهورية باكستان الإسلامية' : 'Official capacity';

    if (typeof window.QNA.applyAmirCallOfficialPositionVisibility === 'function') {
      const contentLang = typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar';
      window.QNA.applyAmirCallOfficialPositionVisibility(state.template, contentLang);
    }

    // One portrait only — no multi-select in the file picker
    const fileInput = document.getElementById('fileInput');
    if (fileInput) fileInput.removeAttribute('multiple');

    // The caller lines are deliberately NOT seeded with sample values. Their inputs show
    // grey placeholder hints only — exactly like نص الاتصال — so an editor cannot publish
    // "دولة السيد / محمد شهباز شريف" by forgetting to change it. The template renders those
    // lines empty until something is typed, so the panel and the post always agree.

    // Centred by default: with no image loaded there is nothing to disturb, so reset the
    // pan to the middle. object-position 50%/50% means the picture always starts centred
    // in its frame.
    if (!state.imageUrl) {
      state.imageX = 50;
      state.imageY = 50;
      const xInput = document.getElementById('imageX');
      const yInput = document.getElementById('imageY');
      if (xInput) xInput.value = 50;
      if (yInput) yInput.value = 50;
    }

    // Only the cropped axis gets a live pan slider
    if (window.QNA.applyAmirCallPanAvailability) window.QNA.applyAmirCallPanAvailability(state);

    return true;
  } catch (err) {
    // A broken label must never take the rest of the editor down with it
    if (window.console && console.warn) console.warn('amir-call editor UI:', err);
    return false;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/apply-amir-call-editor-ui.js:", qnaErr); }
;try {
// اتصال الأمير registers its own entry in the الاتصالات dropdown group.
// Owning this here means the group renderer never has to know about this template.
window.QNA = window.QNA || {};
window.QNA.callTemplateOptions = window.QNA.callTemplateOptions || [];
window.QNA.callTemplateOptions.push({
  id: 'amir-call-post',
  ar: 'اتصال الأمير',
  en: 'Amir Phone Call'
});

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/register-amir-call-option.js:", qnaErr); }
;try {
// Clears everything اتصال الأمير owns when تفريغ الحقول / منشور جديد is pressed.
//
// The shared reset handler only knows about the shared fields, so without this the caller
// lines and the image fit survived into the next post — meaning a new post could go out
// carrying the PREVIOUS caller's name. Each template must clear its own state.
//
// Clears state AND the input elements, so the panel and the preview stay in agreement.
window.QNA = window.QNA || {};
window.QNA.resetAmirCallFields = function(state) {
  if (!state) return false;

  state.callT1 = '';
  state.callT2 = '';
  state.callT3 = '';
  state.imageFit = 'cover';
  // Centred by default
  state.imageX = 50;
  state.imageY = 50;
  state.callLineHeight = 1.3;
  if (typeof window.QNA.resetAmirCallXOffset === 'function') {
    window.QNA.resetAmirCallXOffset(state);
  } else {
    state.callerXOffset = 0;
  }

  const lineHeightSlider = document.getElementById('amirCallLineHeight');
  if (lineHeightSlider) lineHeightSlider.value = 1.3;
  const lineHeightLabel = document.getElementById('amirCallLineHeightVal');
  if (lineHeightLabel) lineHeightLabel.textContent = '1.30';

  ['callT1Input', 'callT2Input', 'callT3Input'].forEach(function(id) {
    const input = document.getElementById(id);
    if (input) input.value = '';
  });

  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/reset-amir-call-fields.js:", qnaErr); }
;try {
// المسافة بين الأسطر slider for اتصال الأمير's call text.
// Default 1.3 — the PSD auto-leading value, shared with اتصال معاليه so both templates
// start from identical line spacing.
window.QNA = window.QNA || {};
window.QNA.installAmirCallLineHeightSlider = function(state, onChange) {
  const slider = document.getElementById('amirCallLineHeight');
  const label = document.getElementById('amirCallLineHeightVal');
  if (!slider) return;
  slider.addEventListener('input', function() {
    const value = parseFloat(slider.value);
    state.callLineHeight = isNaN(value) ? 1.3 : value;
    if (label) label.textContent = state.callLineHeight.toFixed(2);
    if (typeof onChange === 'function') onChange();
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/install-amir-call-line-height-slider.js:", qnaErr); }
;try {
// الإزاحة الأفقية لأسماء المتصل slider for اتصال الأمير's call text (t1, t2, t3).
// Range: -30px to +30px.
window.QNA = window.QNA || {};
window.QNA.installAmirCallXOffsetSlider = function(state, onChange) {
  const slider = document.getElementById('amirCallXOffset');
  const label = document.getElementById('amirCallXOffsetVal');
  if (!slider) return;
  slider.addEventListener('input', function() {
    const value = parseInt(slider.value, 10);
    state.callerXOffset = isNaN(value) ? 0 : value;
    if (label) label.textContent = (state.callerXOffset > 0 ? '+' : '') + state.callerXOffset + ' px';
    if (typeof onChange === 'function') onChange();
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/install-amir-call-x-offset-slider.js:", qnaErr); }
;try {
// Resets callerXOffset to 0 for اتصال الأمير.
window.QNA = window.QNA || {};
window.QNA.resetAmirCallXOffset = function(state) {
  if (!state) return;
  state.callerXOffset = 0;
  const slider = document.getElementById('amirCallXOffset');
  const label = document.getElementById('amirCallXOffsetVal');
  if (slider) slider.value = 0;
  if (label) label.textContent = '0 px';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/reset-amir-call-x-offset.js:", qnaErr); }
;try {
// Enables only the pan slider whose axis is actually cropped.
//
// With object-fit: cover the image fills the 365x435 window and ONE axis overflows:
//   image wider than the frame  -> the WIDTH is cropped  -> تحريك الصورة أفقياً is active
//   image taller than the frame -> the HEIGHT is cropped -> تحريك الصورة عمودياً is active
// At scale > 100% both axes overflow, so both become active. In إظهار الصورة كاملة
// (contain) nothing is cropped, so neither can move.
//
// A slider with nothing to move is disabled and dimmed rather than left live and inert.
window.QNA = window.QNA || {};
window.QNA.applyAmirCallPanAvailability = function(state) {
  if (!state) return;
  const FRAME_ASPECT = 365 / 435;

  const xWrap = document.querySelector('.preview-slider-x-container');
  const yWrap = document.querySelector('.preview-slider-y-container');
  const xInput = document.getElementById('imageX');
  const yInput = document.getElementById('imageY');

  let panX = false;
  let panY = false;

  const zoomed = (parseFloat(state.picScale) || 100) > 100;
  const contain = state.imageFit === 'contain';
  const w = Number(state.imageWidth) || 0;
  const h = Number(state.imageHeight) || 0;

  if (state.imageUrl && !contain) {
    panY = true;
    if (w > 0 && h > 0) {
      const imageAspect = w / h;
      // A small tolerance: an aspect within ~0.5% of the frame crops nothing worth panning
      if (imageAspect > FRAME_ASPECT * 1.005) panX = true;
    }
    if (zoomed) { panX = true; }
  }

  const apply = function(wrap, input, enabled) {
    if (input) input.disabled = !enabled;
    if (wrap) {
      wrap.style.opacity = enabled ? '' : '0.35';
      wrap.style.pointerEvents = enabled ? '' : 'none';
    }
  };
  apply(xWrap, xInput, panX);
  apply(yWrap, yInput, panY);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/apply-amir-call-pan-availability.js:", qnaErr); }
;try {
// Single-function helper to control the visibility of the Official position input (callT3Input & callT3Label)
// On amir-call-post in English content mode (contentLang === 'en'), the 3rd caller field is deleted/hidden.
window.QNA = window.QNA || {};
window.QNA.applyAmirCallOfficialPositionVisibility = function applyAmirCallOfficialPositionVisibility(templateId, contentLang) {
  const callT3Input = document.getElementById('callT3Input');
  const callT3Label = document.getElementById('callT3Label');
  if (!callT3Input || !callT3Label) return;

  const isAmirCall = templateId === 'amir-call-post';
  const isEn = contentLang === 'en';

  if (isAmirCall && isEn) {
    callT3Input.style.display = 'none';
    callT3Label.style.display = 'none';
  } else {
    callT3Input.style.display = '';
    callT3Label.style.display = '';
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-call-post/apply-amir-call-official-position-visibility.js:", qnaErr); }
;try {
// True only for اتصال معاليه. Kept separate from اتصال الأمير's is-call-template.js so
// neither template depends on the other.
window.QNA = window.QNA || {};
window.QNA.isExcellencyCallTemplate = function(templateId) {
  return templateId === 'excellency-call-post';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/is-excellency-call-template.js:", qnaErr); }
;try {
// اتصال معاليه takes exactly one portrait of the other party, so extra files from a
// multi-select, drag-drop or paste are ignored rather than queued.
window.QNA = window.QNA || {};
window.QNA.isExcellencySingleImageTemplate = function(templateId) {
  return templateId === 'excellency-call-post';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/is-excellency-single-image-template.js:", qnaErr); }
;try {
// Mirrors the active template id onto <body data-template="…"> so this template's panel
// visibility can be driven by CSS instead of imperative style/hidden toggles.
//
// اتصال الأمير sets the same attribute from its own file; both write the identical value,
// so whichever runs is correct and neither depends on the other. Keeping a copy here means
// اتصال معاليه still works if the other template is ever removed.
window.QNA = window.QNA || {};
window.QNA.applyExcellencyBodyAttribute = function(templateId) {
  if (!document.body) return;
  document.body.setAttribute('data-template', String(templateId || ''));
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/apply-excellency-body-attribute.js:", qnaErr); }
;try {
// اتصال معاليه registers its own entry in the الاتصالات dropdown group.
window.QNA = window.QNA || {};
window.QNA.callTemplateOptions = window.QNA.callTemplateOptions || [];
window.QNA.callTemplateOptions.push({
  id: 'excellency-call-post',
  ar: 'اتصال معاليه',
  en: 'Excellency Phone Call'
});

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/register-excellency-call-option.js:", qnaErr); }
;try {
// Shows this template's own الطرف الثاني panel only on اتصال معاليه, and restores the
// multi-select file picker for every other template.
//
// Availability only — no labels. All label text lives in apply-excellency-editor-ui.js so
// there is exactly one writer.
window.QNA.applyExcellencyFieldsAvailability = function(templateId, lang) {
  const section = document.getElementById('excellencyFieldsSection');
  const isExcellency = window.QNA.isExcellencyCallTemplate && window.QNA.isExcellencyCallTemplate(templateId);
  if (section) {
    section.hidden = !isExcellency;
  }

  const lineHeightSection = document.getElementById('excellencyLineHeightSection');
  if (lineHeightSection) lineHeightSection.hidden = !isExcellency;

  const xOffsetSection = document.getElementById('excellencyXOffsetSection');
  if (xOffsetSection) xOffsetSection.hidden = !isExcellency;

  const fileInput = document.getElementById('fileInput');
  if (fileInput) {
    const singleOnly = !!(window.QNA.isExcellencySingleImageTemplate
      && window.QNA.isExcellencySingleImageTemplate(templateId));
    if (!singleOnly) fileInput.setAttribute('multiple', '');
  }

  // The panel headings are static Arabic in index.html; translate when the UI is English.
  if (lang !== 'en') return;
  const english = {
    excellencyFieldsTitle: 'Other party:',
    exT1Label: 'Title',
    exT2Label: 'Name',
    exT3Label: 'Official capacity'
  };
  Object.keys(english).forEach(function(id) {
    const el = document.getElementById(id);
    if (el) el.textContent = english[id];
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/apply-excellency-fields-availability.js:", qnaErr); }
;try {
// Writes one caller line (exT1 / exT2 / exT3) into the editor state object.
// Returns true when the value actually changed, so callers can skip redundant redraws.
window.QNA = window.QNA || {};
window.QNA.setExcellencyFieldState = function(state, key, value) {
  if (!state) return false;
  if (key !== 'exT1' && key !== 'exT2' && key !== 'exT3') return false;
  const next = String(value == null ? '' : value);
  if (state[key] === next) return false;
  state[key] = next;
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/set-excellency-field-state.js:", qnaErr); }
;try {
// إظهار الصورة كاملة for اتصال معاليه. The portrait window is a fixed 366x435, so
// "full image" means switching the fit from cover to contain rather than resizing the
// frame. Clicking again returns to cover.
window.QNA = window.QNA || {};
window.QNA.toggleExcellencyFullImage = function(state) {
  if (!state) return 'cover';
  const next = state.exImageFit === 'contain' ? 'cover' : 'contain';
  state.exImageFit = next;
  state.picScale = 100;
  state.imageX = 50;
  state.imageY = 50;
  return next;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/toggle-excellency-full-image.js:", qnaErr); }
;try {
// Adds this template's own fields to the payload pushed into the preview iframe's setAll.
window.QNA = window.QNA || {};
window.QNA.collectExcellencyPreviewPayload = function(state) {
  if (!state) return {};
  return {
    exT1: state.exT1,
    exT2: state.exT2,
    exT3: state.exT3,
    exImageFit: state.exImageFit,
    exLineHeight: state.exLineHeight,
    exCallerXOffset: state.exCallerXOffset
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/collect-excellency-preview-payload.js:", qnaErr); }
;try {
// Adds this template's own parameters to a preview/export URL.
window.QNA = window.QNA || {};
window.QNA.writeExcellencyPreviewParams = function(params, item, state) {
  if (!params) return params;
  const source = item || {};
  const fallback = state || {};
  params.set('exT1', source.exT1 ?? fallback.exT1 ?? '');
  params.set('exT2', source.exT2 ?? fallback.exT2 ?? '');
  params.set('exT3', source.exT3 ?? fallback.exT3 ?? '');
  params.set('exImageFit', source.exImageFit ?? fallback.exImageFit ?? 'cover');
  params.set('exLineHeight', source.exLineHeight ?? fallback.exLineHeight ?? 1.3);
  params.set('exCallerXOffset', source.exCallerXOffset ?? fallback.exCallerXOffset ?? 0);
  return params;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/write-excellency-preview-params.js:", qnaErr); }
;try {
// Wires this template's three الطرف الثاني inputs to the editor state.
// All three are single-line inputs — t3 renders on one line in the approved layout.
window.QNA = window.QNA || {};
window.QNA.installExcellencyFieldInputs = function(state, onChange) {
  [['exT1Input', 'exT1'], ['exT2Input', 'exT2'], ['exT3Input', 'exT3']].forEach(function(pair) {
    const input = document.getElementById(pair[0]);
    if (!input) return;
    input.addEventListener('input', function() {
      if (window.QNA.setExcellencyFieldState
        && window.QNA.setExcellencyFieldState(state, pair[1], input.value)) {
        if (typeof onChange === 'function') onChange();
      }
    });
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/install-excellency-field-inputs.js:", qnaErr); }
;try {
// إظهار الصورة كاملة for اتصال معاليه — this template's OWN handler.
//
// It listens on the shared button but acts only when اتصال معاليه is active, so the shared
// install-show-full-image-button.js needs no branch and stays byte-identical to its
// original. That file already returns early for template ids it does not recognise.
window.QNA = window.QNA || {};
window.QNA.installExcellencyFullImageButton = function() {
  const button = document.getElementById('btnImageFullSize');
  if (!button) return;

  button.addEventListener('click', function() {
    const state = window.state || {};
    if (!window.QNA.isExcellencyCallTemplate || !window.QNA.isExcellencyCallTemplate(state.template)) return;
    if (!state.imageUrl) return;

    const fit = window.QNA.toggleExcellencyFullImage(state);
    if (typeof window.setPicScale === 'function') window.setPicScale(100);
    if (typeof window.setImageX === 'function') window.setImageX(50);
    if (typeof window.setImageY === 'function') window.setImageY(50);
    state.exImageFit = fit;
    if (typeof window.syncPreview === 'function') window.syncPreview();
    if (typeof window.logActivity === 'function') {
      window.logActivity('show_full_image_applied', { template: state.template, imageFit: fit });
    }
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/install-excellency-full-image-button.js:", qnaErr); }
;try {
// ═══════════════════════════════════════════════════════════════════════════════
// اتصال معاليه (excellency-call-post) — the single owner of this template's editor UI.
//
// Every label, panel and seeded value for this template is applied from here, so the
// shared editor.js needs one delegation call rather than a set of branches.
//
// Two hard rules, both paid for on اتصال الأمير:
//
//   1. NOTHING here may throw into the caller. The whole body is wrapped, because an
//      inline syncPreview() inside applyTemplateUi() once threw when the preview iframe
//      was not ready — silently skipping every label set after it.
//   2. The preview refresh is DEFERRED, never called inline, so this can never re-enter
//      the caller that invoked it.
//
// Idempotent and cheap: safe to call as often as you like.
// ═══════════════════════════════════════════════════════════════════════════════
window.QNA = window.QNA || {};
window.QNA.applyExcellencyEditorUi = function(state, meta, lang) {
  try {
    if (!state || !window.QNA.isExcellencyCallTemplate
      || !window.QNA.isExcellencyCallTemplate(state.template)) return false;
    const isAr = lang === 'ar';

    const setText = function(selector, text) {
      document.querySelectorAll(selector).forEach(function(el) { el.textContent = text; });
    };

    // Image section — one portrait of the other party, never a multi-image queue
    setText('[data-i18n="photo"]', isAr ? 'صورة الطرف الثاني' : 'Other party photo');
    setText('[data-i18n="dropImage"]', isAr ? 'ضع صورة الطرف الثاني' : 'Place the other party photo');
    setText('[data-i18n="dropImageHint"]',
      isAr ? 'أو اضغط للاختيار · أو الصق من الحافظة' : 'or click to choose · or paste from clipboard');

    // Call text (FileNameBox)
    setText('[data-i18n="headline"]', isAr ? 'نص الاتصال' : 'Call Text');
    setText('[data-i18n="textSize"]', isAr ? 'مقاس نص الاتصال' : 'Call text size');

    const headlineInput = document.getElementById('headlineInput');
    if (headlineInput) {
      headlineInput.placeholder = isAr
        ? 'ضع نص الاتصال هنا ،، استخدم ** ** لتلوين الكلمات بالعنابي'
        : 'Write the call text here — wrap words in ** ** to colour them anabi';
      headlineInput.rows = 6;
      headlineInput.style.minHeight = '140px';
    }

    // Caller inputs (الطرف الثاني)
    const exTitleEl = document.getElementById('excellencyFieldsTitle');
    if (exTitleEl) exTitleEl.textContent = isAr ? 'الطرف الثاني :' : 'Other party:';

    const exT1LabelEl = document.getElementById('exT1Label');
    if (exT1LabelEl) exT1LabelEl.textContent = isAr ? 'اللقب' : 'Title';
    const exT1InputEl = document.getElementById('exT1Input');
    if (exT1InputEl) exT1InputEl.placeholder = isAr ? 'سعادة الدكتور' : 'Title';

    const exT2LabelEl = document.getElementById('exT2Label');
    if (exT2LabelEl) exT2LabelEl.textContent = isAr ? 'الاسم' : 'Name';
    const exT2InputEl = document.getElementById('exT2Input');
    if (exT2InputEl) exT2InputEl.placeholder = isAr ? 'أيمن الصفدي' : 'Full name';

    const exT3LabelEl = document.getElementById('exT3Label');
    if (exT3LabelEl) exT3LabelEl.textContent = isAr ? 'الصفة الرسمية' : 'Official capacity';
    const exT3InputEl = document.getElementById('exT3Input');
    if (exT3InputEl) exT3InputEl.placeholder = isAr ? 'نائب رئيس الوزراء ووزير الخارجية وشؤون المغتربين في المملكة الأردنية الهاشمية' : 'Official capacity';

    // One portrait only — no multi-select in the file picker
    const fileInput = document.getElementById('fileInput');
    if (fileInput) fileInput.removeAttribute('multiple');

    // The caller lines are deliberately NOT seeded with sample values. Their inputs show
    // grey placeholder hints only — exactly like نص الاتصال — so an editor cannot publish
    // "سعادة الدكتور / أيمن الصفدي" by forgetting to change it. The template renders those
    // lines empty until something is typed, so the panel and the post always agree.

    // Centred by default: with no image loaded there is nothing to disturb, so reset the
    // pan to the middle. object-position 50%/50% means the picture always starts centred
    // in its frame.
    if (!state.imageUrl) {
      state.imageX = 50;
      state.imageY = 50;
      const xInput = document.getElementById('imageX');
      const yInput = document.getElementById('imageY');
      if (xInput) xInput.value = 50;
      if (yInput) yInput.value = 50;
    }

    // Only the cropped axis gets a live pan slider
    if (window.QNA.applyExcellencyCallPanAvailability) window.QNA.applyExcellencyCallPanAvailability(state);

    return true;
  } catch (err) {
    // A broken label must never take the rest of the editor down with it
    if (window.console && console.warn) console.warn('excellency-call editor UI:', err);
    return false;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/apply-excellency-editor-ui.js:", qnaErr); }
;try {
// Clears everything اتصال معاليه owns when تفريغ الحقول / منشور جديد is pressed.
//
// The shared reset handler only knows about the shared fields, so without this the caller
// lines and the image fit survived into the next post — meaning a new post could go out
// carrying the PREVIOUS caller's name. Each template must clear its own state.
//
// Clears state AND the input elements, so the panel and the preview stay in agreement.
window.QNA = window.QNA || {};
window.QNA.resetExcellencyFields = function(state) {
  if (!state) return false;

  state.exT1 = '';
  state.exT2 = '';
  state.exT3 = '';
  state.exImageFit = 'cover';
  // Centred by default
  state.imageX = 50;
  state.imageY = 50;
  state.exLineHeight = 1.3;
  if (typeof window.QNA.resetExcellencyXOffset === 'function') {
    window.QNA.resetExcellencyXOffset(state);
  } else {
    state.exCallerXOffset = 0;
  }

  const lineHeightSlider = document.getElementById('excellencyLineHeight');
  if (lineHeightSlider) lineHeightSlider.value = 1.3;
  const lineHeightLabel = document.getElementById('excellencyLineHeightVal');
  if (lineHeightLabel) lineHeightLabel.textContent = '1.30';

  ['exT1Input', 'exT2Input', 'exT3Input'].forEach(function(id) {
    const input = document.getElementById(id);
    if (input) input.value = '';
  });

  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/reset-excellency-fields.js:", qnaErr); }
;try {
// المسافة بين الأسطر slider for اتصال معاليه's call text.
// Default 1.3 — the same value اتصال الأمير uses, so the two templates start from
// identical line spacing as requested.
window.QNA = window.QNA || {};
window.QNA.installExcellencyLineHeightSlider = function(state, onChange) {
  const slider = document.getElementById('excellencyLineHeight');
  const label = document.getElementById('excellencyLineHeightVal');
  if (!slider) return;
  slider.addEventListener('input', function() {
    const value = parseFloat(slider.value);
    state.exLineHeight = isNaN(value) ? 1.3 : value;
    if (label) label.textContent = state.exLineHeight.toFixed(2);
    if (typeof onChange === 'function') onChange();
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/install-excellency-line-height-slider.js:", qnaErr); }
;try {
// الإزاحة الأفقية لأسماء المتصل slider for اتصال معاليه's call text (t1, t2, t3).
// Range: -30px to +30px.
window.QNA = window.QNA || {};
window.QNA.installExcellencyXOffsetSlider = function(state, onChange) {
  const slider = document.getElementById('excellencyXOffset');
  const label = document.getElementById('excellencyXOffsetVal');
  if (!slider) return;
  slider.addEventListener('input', function() {
    const value = parseInt(slider.value, 10);
    state.exCallerXOffset = isNaN(value) ? 0 : value;
    if (label) label.textContent = (state.exCallerXOffset > 0 ? '+' : '') + state.exCallerXOffset + ' px';
    if (typeof onChange === 'function') onChange();
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/install-excellency-x-offset-slider.js:", qnaErr); }
;try {
// Resets exCallerXOffset to 0 for اتصال معاليه.
window.QNA = window.QNA || {};
window.QNA.resetExcellencyXOffset = function(state) {
  if (!state) return;
  state.exCallerXOffset = 0;
  const slider = document.getElementById('excellencyXOffset');
  const label = document.getElementById('excellencyXOffsetVal');
  if (slider) slider.value = 0;
  if (label) label.textContent = '0 px';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/reset-excellency-x-offset.js:", qnaErr); }
;try {
// Enables only the pan slider whose axis is actually cropped.
//
// With object-fit: cover the image fills the 366x435 window and ONE axis overflows:
//   image wider than the frame  -> the WIDTH is cropped  -> تحريك الصورة أفقياً is active
//   image taller than the frame -> the HEIGHT is cropped -> تحريك الصورة عمودياً is active
// At scale > 100% both axes overflow, so both become active. In إظهار الصورة كاملة
// (contain) nothing is cropped, so neither can move.
//
// A slider with nothing to move is disabled and dimmed rather than left live and inert.
window.QNA = window.QNA || {};
window.QNA.applyExcellencyCallPanAvailability = function(state) {
  if (!state) return;
  const FRAME_ASPECT = 366 / 435;

  const xWrap = document.querySelector('.preview-slider-x-container');
  const yWrap = document.querySelector('.preview-slider-y-container');
  const xInput = document.getElementById('imageX');
  const yInput = document.getElementById('imageY');

  let panX = false;
  let panY = false;

  const zoomed = (parseFloat(state.picScale) || 100) > 100;
  const contain = state.exImageFit === 'contain';
  const w = Number(state.imageWidth) || 0;
  const h = Number(state.imageHeight) || 0;

  if (state.imageUrl && !contain) {
    panY = true;
    if (w > 0 && h > 0) {
      const imageAspect = w / h;
      // A small tolerance: an aspect within ~0.5% of the frame crops nothing worth panning
      if (imageAspect > FRAME_ASPECT * 1.005) panX = true;
    }
    if (zoomed) { panX = true; }
  }

  const apply = function(wrap, input, enabled) {
    if (input) input.disabled = !enabled;
    if (wrap) {
      wrap.style.opacity = enabled ? '' : '0.35';
      wrap.style.pointerEvents = enabled ? '' : 'none';
    }
  };
  apply(xWrap, xInput, panX);
  apply(yWrap, yInput, panY);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/excellency-call-post/apply-excellency-call-pan-availability.js:", qnaErr); }
;try {
// Renders the الاتصالات (Calls) optgroup from a registry.
//
// This file belongs to the GROUP, not to either template — that is why it lives in its own
// folder. Each call template registers its own option from its own folder
// (register-amir-call-option.js, register-excellency-call-option.js), so adding or removing
// a template never means editing another template's code or this file.
//
// Options are rendered in registration order, which is the script order in index.html.
window.QNA = window.QNA || {};
window.QNA.renderCallTemplatesGroup = function(templates, lang) {
  const registered = Array.isArray(window.QNA.callTemplateOptions) ? window.QNA.callTemplateOptions : [];
  if (!registered.length) return '';
  const isAr = lang === 'ar';
  const available = templates || [];
  const contentLang = (window.QNA && window.QNA.contentLang) || 'ar';
  const matrix = window.QNA && window.QNA.templateAvailabilityMatrix;

  const options = registered.filter(function(entry) {
    if (!matrix) return true;
    if (typeof window.QNA.filterAvailableTemplatesForLang === 'function') {
      return window.QNA.filterAvailableTemplatesForLang(entry.id, contentLang, matrix);
    }
    return true;
  }).map(function(entry) {
    const exists = available.some(function(tpl) { return tpl.id === entry.id; });
    const label = isAr ? entry.ar : entry.en;
    // A registered template whose folder is missing is shown disabled rather than vanishing
    if (!exists) {
      const pending = isAr ? (entry.pendingAr || 'قيد الانجاز') : (entry.pendingEn || 'in progress');
      return '<option value="' + entry.id + '" disabled>' + label + ' / ' + pending + '</option>';
    }
    return '<option value="' + entry.id + '">' + label + '</option>';
  });

  if (!options.length) return '';

  return '<optgroup label="' + (isAr ? 'الاتصالات' : 'Calls') + '">' + options.join('') + '</optgroup>';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/calls-group/render-call-templates-group.js:", qnaErr); }
;try {
// Checks whether a given template ID belongs to the UN templates group.
window.QNA = window.QNA || {};
window.QNA.isUnTemplate = function(templateId) {
  return typeof templateId === 'string' && templateId.startsWith('un-');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/is-un-template.js:", qnaErr); }
;try {
// Registers the 4 primary UN 2026 templates in window.QNA.unTemplateOptions.
window.QNA = window.QNA || {};
window.QNA.unTemplateOptions = [];

window.QNA.registerUnTemplates = function() {
  const templates = [
    {
      id: 'un-ameer-post',
      ar: 'UN — منشور الأمير',
      en: 'UN — Amir Post'
    },
    {
      id: 'un-news-blue',
      ar: 'UN — أخبار عامة',
      en: 'UN — General News'
    },
    {
      id: 'un-statement-portrait',
      ar: 'UN — تصريح / حوار / صورة شخصية',
      en: 'UN — Statement / Interview (Portrait)'
    },
    {
      id: 'un-statement-landscape',
      ar: 'UN — تصريح / حوار / صورة عرضية',
      en: 'UN — Statement / Interview (Landscape)'
    }
  ];

  window.QNA.unTemplateOptions = templates;
};

window.QNA.registerUnTemplates();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/register-un-templates.js:", qnaErr); }
;try {
// Renders the قوالب الأمم المتحدة (UN Templates) optgroup from the registry.
window.QNA = window.QNA || {};

window.QNA.renderUnTemplatesGroup = function(templates, lang) {
  const registered = Array.isArray(window.QNA.unTemplateOptions) ? window.QNA.unTemplateOptions : [];
  if (!registered.length) return '';
  const isAr = lang === 'ar';
  const available = templates || [];
  const contentLang = (window.QNA && window.QNA.contentLang) || 'ar';
  const matrix = window.QNA && window.QNA.templateAvailabilityMatrix;

  const options = registered.filter(function(entry) {
    if (!matrix) return true;
    if (typeof window.QNA.filterAvailableTemplatesForLang === 'function') {
      return window.QNA.filterAvailableTemplatesForLang(entry.id, contentLang, matrix);
    }
    return true;
  }).map(function(entry) {
    const exists = available.some(function(tpl) { return tpl.id === entry.id; });
    const label = isAr ? entry.ar : entry.en;
    if (!exists) {
      const pending = isAr ? 'قيد الانجاز' : 'in progress';
      return '<option value="' + entry.id + '" disabled>' + label + ' / ' + pending + '</option>';
    }
    return '<option value="' + entry.id + '">' + label + '</option>';
  });

  if (!options.length) return '';

  return '<optgroup label="' + (isAr ? 'قوالب الأمم المتحدة' : 'UN Templates') + '">' + options.join('') + '</optgroup>';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/render-un-templates-group.js:", qnaErr); }
;try {
// v3.14.95 — Doha Forum 2026 (منتدى الدوحة ٢٠٢٦): the group's templates, in dropdown order (data registry).
window.QNA = window.QNA || {};
window.QNA.dohaForumTemplateOptions = [
  { id: 'un-npt-df2026-amir', ar: 'منتدى الدوحة — منشور الأمير', en: 'Doha Forum — Amir Post' },
  { id: 'un-npt-df2026-news', ar: 'منتدى الدوحة — أخبار عامة', en: 'Doha Forum — General News' },
  { id: 'un-df-statement-portrait', ar: 'منتدى الدوحة — تصريح / حوار / صورة شخصية', en: 'Doha Forum — Statement / Interview (Portrait)' },
  { id: 'un-df-statement-landscape', ar: 'منتدى الدوحة — تصريح / حوار / صورة عرضية', en: 'Doha Forum — Statement / Interview (Landscape)' }
];

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/doha-forum/register-doha-forum-templates.js:", qnaErr); }
;try {
// v3.14.95 — Renders the «قوالب منتدى الدوحة 2026» optgroup of the template dropdown (right after the UN group).
window.QNA = window.QNA || {};

window.QNA.renderDohaForumTemplatesGroup = function renderDohaForumTemplatesGroup(templates, lang, isEnabled) {
  const registered = Array.isArray(window.QNA.dohaForumTemplateOptions) ? window.QNA.dohaForumTemplateOptions : [];
  const available = Array.isArray(templates) ? templates : [];
  const isAr = lang === 'ar';
  const options = registered
    .filter(entry => available.some(tpl => tpl && tpl.id === entry.id))
    .filter(entry => typeof isEnabled !== 'function' || isEnabled(entry.id))
    .map(entry => `<option value="${entry.id}">${isAr ? entry.ar : entry.en}</option>`);
  if (!options.length) return '';
  return `<optgroup label="${isAr ? 'قوالب منتدى الدوحة 2026' : 'Doha Forum 2026 Templates'}">${options.join('')}</optgroup>`;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/doha-forum/render-doha-forum-templates-group.js:", qnaErr); }
;try {
// v3.14.95 — A Doha Forum statement template behaves exactly like its UN statement template. Returns the UN id
// for 'un-df-statement-portrait' / 'un-df-statement-landscape', and any other id unchanged.
function resolveUnStatementBaseId(templateId) {
  const id = String(templateId || '');
  if (id === 'un-df-statement-portrait') return 'un-statement-portrait';
  if (id === 'un-df-statement-landscape') return 'un-statement-landscape';
  if (id === 'un-qnd-statement-portrait') return 'un-statement-portrait'; // QND 2026
  if (id === 'un-qnd-statement-landscape') return 'un-statement-landscape';
  return id;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveUnStatementBaseId = resolveUnStatementBaseId;
}
if (typeof module !== 'undefined') module.exports = resolveUnStatementBaseId;

;if (typeof resolveUnStatementBaseId === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'resolveUnStatementBaseId')) window.resolveUnStatementBaseId = resolveUnStatementBaseId; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/doha-forum/resolve-un-statement-base-id.js:", qnaErr); }
;try {
// QND — اليوم الوطني 2026 (Hasan, 2026-12-07): the group's templates, in dropdown order (data registry).
window.QNA = window.QNA || {};
window.QNA.qndTemplateOptions = [
  { id: 'un-npt-qnd2026-amir', ar: 'اليوم الوطني — منشور الأمير', en: 'National Day — Amir Post' },
  { id: 'un-npt-qnd2026-news', ar: 'اليوم الوطني — أخبار عامة', en: 'National Day — General News' },
  { id: 'un-npt-qnd2026-slogan', ar: 'اليوم الوطني — شعار QND (نص فقط)', en: 'National Day — QND Slogan (Text Only)' },
  { id: 'un-qnd-statement-portrait', ar: 'اليوم الوطني — تصريح / حوار / صورة شخصية', en: 'National Day — Statement / Interview (Portrait)' },
  { id: 'un-qnd-statement-landscape', ar: 'اليوم الوطني — تصريح / حوار / صورة عرضية', en: 'National Day — Statement / Interview (Landscape)' },
  // v3.14.160 «قوالب الموقع» (Hasan, 2026-12-11): 1200x900 website images, photo only (no text, no date).
  { id: 'qnd2026-website-news', ar: 'قوالب الموقع — اليوم الوطني (عام)', en: 'Website Templates — National Day (General)' },
  { id: 'qnd2026-website-amir', ar: 'قوالب الموقع — اليوم الوطني (الأمير)', en: 'Website Templates — National Day (Amir)' }
];

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/qnd-2026/register-qnd-2026-templates.js:", qnaErr); }
;try {
// QND 2026 — Renders the «قوالب اليوم الوطني 2026» optgroup of the template dropdown (right before Doha Forum).
window.QNA = window.QNA || {};

window.QNA.renderQndTemplatesGroup = function renderQndTemplatesGroup(templates, lang, isEnabled) {
  const registered = Array.isArray(window.QNA.qndTemplateOptions) ? window.QNA.qndTemplateOptions : [];
  const available = Array.isArray(templates) ? templates : [];
  const isAr = lang === 'ar';
  const options = registered
    .filter(entry => available.some(tpl => tpl && tpl.id === entry.id))
    .filter(entry => typeof isEnabled !== 'function' || isEnabled(entry.id))
    .map(entry => `<option value="${entry.id}">${isAr ? entry.ar : entry.en}</option>`);
  if (!options.length) return '';
  return `<optgroup label="${isAr ? 'قوالب اليوم الوطني 2026' : 'Qatar National Day 2026 Templates'}">${options.join('')}</optgroup>`;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/qnd-2026/render-qnd-2026-templates-group.js:", qnaErr); }
;try {
// «قوالب الموقع» (Hasan, 2026-12-20): the normal website templates, 1200x900, photo only, Arabic only for now.
// Dropdown order (data registry). The National Day website templates stay in their own QND group.
window.QNA = window.QNA || {};
window.QNA.websiteTemplateOptions = [
  { id: 'website-general', ar: 'قوالب الموقع — صورة عامة', en: 'Website — General Photo' },
  { id: 'website-amir', ar: 'قوالب الموقع — صورة سمو الأمير', en: 'Website — Amir Photo' },
  { id: 'website-amir-call', ar: 'قوالب الموقع — اتصال سمو الأمير', en: 'Website — Amir Phone Call' },
  { id: 'website-pm-call', ar: 'قوالب الموقع — اتصال معالي رئيس الوزراء', en: 'Website — Prime Minister Phone Call' },
  { id: 'website-flags', ar: 'قوالب الموقع — أعلام الدول', en: 'Website — Country Flags' }
];

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/website-templates/register-website-templates.js:", qnaErr); }
;try {
// The «قوالب الموقع» optgroup of the template dropdown, right after «القوالب الجديدة 51» (Hasan, 2026-12-20).
window.QNA = window.QNA || {};

window.QNA.renderWebsiteTemplatesGroup = function renderWebsiteTemplatesGroup(templates, lang, isEnabled) {
  const registered = Array.isArray(window.QNA.websiteTemplateOptions) ? window.QNA.websiteTemplateOptions : [];
  const available = Array.isArray(templates) ? templates : [];
  const isAr = lang === 'ar';
  const options = registered
    .filter(entry => available.some(tpl => tpl && tpl.id === entry.id))
    .filter(entry => typeof isEnabled !== 'function' || isEnabled(entry.id))
    .map(entry => `<option value="${entry.id}">${isAr ? entry.ar : entry.en}</option>`);
  if (!options.length) return '';
  return `<optgroup label="${isAr ? 'قوالب الموقع' : 'Website Templates'}">${options.join('')}</optgroup>`;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/website-templates/render-website-templates-group.js:", qnaErr); }
;try {
// «قوالب الموقع» and logos (Hasan, 2026-12-20: «any logo with white background will use the logo mode by default, but
// with 2/3 of the current full image size»). Returns:
//   'logo'  — general photo: a logo on white switches to logo mode by itself (fixed, 2/3 size); both buttons stay
//             («تنسيق الشعارات» / «التنسيق الافتراضي»), so the editor can switch by hand
//   'never' — Amir photo (Hasan: «no logo mode»), the two calls + flags: the white-background check is OFF there, or a portrait on a white wall or a flag
//             with white edges (Japan) would be cut out and rebuilt as a «logo»
//   ''      — every other template (nothing changes)
window.QNA = window.QNA || {};
window.QNA.getWebsiteLogoSupport = function getWebsiteLogoSupport(templateId) {
  const id = String(templateId || '');
  if (id === 'website-general') return 'logo';
  return ['website-amir', 'website-amir-call', 'website-pm-call', 'website-flags'].includes(id) ? 'never' : '';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/website-templates/get-website-logo-support.js:", qnaErr); }
;try {
// Checks whether a given template ID is a UN template that supports Logo Mode.
window.QNA = window.QNA || {};

window.QNA.isUnLogoSupportingTemplate = function isUnLogoSupportingTemplate(templateId) {
  const id = String(templateId || '').trim();
  // v3.13.45 — templates made with «🆕 New Post Template» are blue-UN based and support Logo Mode too.
  return id === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(id) : id === 'un-news-blue');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/is-un-logo-supporting-template.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.13.45 — the templates made with «🆕 New Post Template», picked out of the /api/templates answer
// (source 'generated' + categoryGroup 'new-post-template'). The server already leaves drafts out for
// everyone but the Admin.
window.QNA.listNewPostTemplatesFromApi = function listNewPostTemplatesFromApi(templates) {
  return (Array.isArray(templates) ? templates : [])
    .filter(tpl => tpl && tpl.source === 'generated' && tpl.categoryGroup === 'new-post-template'
      && /^un-npt-[a-z0-9-]+$/.test(String(tpl.id || '')));
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-post-template/list-new-post-templates-from-api.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.13.45 — the editor's template dropdown: one <optgroup> per group name chosen in «🆕 New Post Template»
// (e.g. «الانتخابات الأمريكية»), in the order the groups were made. `isEnabled` is the editor's own
// per-language availability check. Returns '' when there is nothing to show.
window.QNA.renderNewPostTemplateGroups = function renderNewPostTemplateGroups(templates, uiLang, isEnabled) {
  const list = typeof window.QNA.listNewPostTemplatesFromApi === 'function'
    ? window.QNA.listNewPostTemplatesFromApi(templates) : [];
  const isAr = uiLang === 'ar';
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const groups = new Map();
  list.forEach(tpl => {
    if (typeof isEnabled === 'function' && !isEnabled(tpl.id)) return;
    const label = isAr ? (tpl.categoryAr || tpl.categoryEn) : (tpl.categoryEn || tpl.categoryAr);
    if (!groups.has(label)) groups.set(label, []);
    const name = isAr ? (tpl.displayNameAr || tpl.displayName || tpl.id) : (tpl.displayName || tpl.displayNameAr || tpl.id);
    const draft = tpl.status === 'draft' ? (isAr ? ' (مخفي)' : ' (hidden)') : '';
    groups.get(label).push(`<option value="${esc(tpl.id)}">${esc(name + draft)}</option>`);
  });
  let html = '';
  groups.forEach((options, label) => {
    html += `<optgroup label="${esc(label)}">${options.join('')}</optgroup>`;
  });
  return html;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-post-template/render-new-post-template-groups.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.13.45 — ids of the «🆕 New Post Template» templates, for the editor's list of valid template ids
// (without it the editor treats a chosen new template as unknown and falls back to the default template).
window.QNA.listNewPostTemplateIds = function listNewPostTemplateIds(templates) {
  return typeof window.QNA.listNewPostTemplatesFromApi === 'function'
    ? window.QNA.listNewPostTemplatesFromApi(templates).map(tpl => tpl.id)
    : [];
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/new-post-template/list-new-post-template-ids.js:", qnaErr); }
;try {
// Applies UN-template specific Logo Mode settings.
window.QNA = window.QNA || {};

window.QNA.applyUnLogoModeSettings = function applyUnLogoModeSettings(options) {
  const state = options && options.state ? options.state : window.state;
  if (!state) return false;

  state.logoMode = true;
  state.imageFormatVerified = true;
  state.imageFormatKind = 'white-logo';
  state.pendingLowHeightWarning = false;
  state.textSize = 12;

  if (options && typeof options.applyTemplateUi === 'function') {
    options.applyTemplateUi();
  }
  if (options && typeof options.syncPreview === 'function') {
    options.syncPreview();
  }

  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/apply-un-logo-mode-settings.js:", qnaErr); }
//# sourceMappingURL=/sos-qna-editor/public/__bundle/editor-features-3.js.map?v=2adc15f983c9