;try {
function drawDirectionalFeatherFrameImage(ctx, img, frame, imageY = 0, imageX = 50, templateId = '') {
  if (!img) return;
  const feather = frame.image.feather || {};
  const bottom = Math.max(0, Math.min(frame.height, parseFloat(feather.bottom) || 0));
  const requestedImageY = (imageY !== undefined && imageY !== null && imageY !== '') ? parseFloat(imageY) : 0;
  const frameOffsetY = Number.isFinite(requestedImageY) && requestedImageY > 0 ? requestedImageY : 0;
  const top = frameOffsetY > 0 ? Math.min(50, frame.height) : Math.max(0, Math.min(frame.height, parseFloat(feather.top) || 0));
  const offscreen = document.createElement('canvas');
  offscreen.width = Math.max(1, Math.round(frame.width));
  offscreen.height = Math.max(1, Math.round(frame.height));
  const offscreenContext = offscreen.getContext('2d');
  const fit = frame.image.fit || 'cover';
  const scale = fit === 'contain'
    ? Math.min(frame.width / img.naturalWidth, frame.height / img.naturalHeight)
    : Math.max(frame.width / img.naturalWidth, frame.height / img.naturalHeight);
  const zoom = (frame && frame.picScale !== undefined && frame.picScale !== null) ? (parseFloat(frame.picScale) || 100) / 100 : 1.0;
  const drawWidth = img.naturalWidth * scale * zoom;
  const drawHeight = img.naturalHeight * scale * zoom;
  const posX = (imageX !== undefined && imageX !== null && imageX !== '') ? parseFloat(imageX) : 50;
  const posY = Number.isFinite(requestedImageY) && requestedImageY < 0 ? Math.abs(requestedImageY) : 0;
  
  const containerAspect = frame.width / frame.height;
  const imageAspect = img.naturalWidth / img.naturalHeight;
  let transY = 0;
  if (containerAspect <= imageAspect) {
    transY = -posY * 4;
  }
  
  const drawX = fit === 'contain'
    ? (frame.width - drawWidth) / 2
    : (frame.width - drawWidth) * ((isNaN(posX) ? 50 : posX) / 100);
  const drawY = fit === 'contain'
    ? (frame.height - drawHeight) / 2
    : (frame.height - drawHeight) * ((isNaN(posY) ? 50 : posY) / 100) + transY;
  offscreenContext.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  if (top > 0 || bottom > 0) {
    offscreenContext.globalCompositeOperation = 'destination-in';
    const mask = offscreenContext.createLinearGradient(0, 0, 0, frame.height);
    mask.addColorStop(0, top > 0 ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
    if (top > 0) mask.addColorStop(top / frame.height, 'rgba(0,0,0,1)');
    mask.addColorStop(Math.max(0, (frame.height - bottom) / frame.height), 'rgba(0,0,0,1)');
    mask.addColorStop(1, bottom > 0 ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
    offscreenContext.fillStyle = mask;
    offscreenContext.fillRect(0, 0, frame.width, frame.height);
  }
  ctx.drawImage(offscreen, frame.left, frame.top + frameOffsetY, frame.width, frame.height);
}

;if (typeof drawDirectionalFeatherFrameImage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'drawDirectionalFeatherFrameImage')) window.drawDirectionalFeatherFrameImage = drawDirectionalFeatherFrameImage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/draw-directional-feather-frame-image.js:", qnaErr); }
;try {
function applyImageScaleAvailability(meta) {
  const image = meta && meta.fields ? meta.fields.image : null;
  const scaleAvailable = (!image || image.scaleAdjustable !== false) && (!window.state || !window.state.logoMode);
  for (const element of document.querySelectorAll('[data-template-control="image-scale"]')) {
    element.hidden = !scaleAvailable;
  }
}

;if (typeof applyImageScaleAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyImageScaleAvailability')) window.applyImageScaleAvailability = applyImageScaleAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-image-scale-availability.js:", qnaErr); }
;try {
function applyLogoVariantAvailability(meta, logoMode) {
  // Hidden in logo mode: an entity/gov logo post always uses the standard QNA
  // logo (the render already forces 'anabi' under logoMode), so the colour
  // toggle has no effect there.
  const available = Boolean(meta && meta.variant === 'newTemplates51') && !logoMode;
  for (const element of document.querySelectorAll('[data-template-control="logo-variant"]')) {
    element.hidden = !available;
  }
  // Per-section options: the gray 51 template offers أبيض + رمادي (no عنابي);
  // colored 51 templates keep أبيض + عنابي (no رمادي).
  const isGraySection = typeof getCurrent51Section === 'function' && getCurrent51Section() === 'gray';
  const anabiButton = document.querySelector('[data-logo-variant="anabi"]');
  const grayButton = document.querySelector('[data-logo-variant="gray"]');
  if (anabiButton) anabiButton.hidden = isGraySection;
  if (grayButton) grayButton.hidden = !isGraySection;
}

;if (typeof applyLogoVariantAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyLogoVariantAvailability')) window.applyLogoVariantAvailability = applyLogoVariantAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-logo-variant-availability.js:", qnaErr); }
;try {
function setLogoVariantState(variant, opts = {}) {
  // 'gray' (رمادي, 80% black QNA logo) is valid on the 51 gray template only.
  state.logoVariant = (variant === 'white' || variant === 'gray') ? variant : 'anabi';
  document.querySelectorAll('[data-logo-variant]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.logoVariant === state.logoVariant);
  });
  syncPreview();
  // opts.user marks a real user click on the variant buttons; auto-detection, reset,
  // and archive load are tagged auto so admin Telegram alerts only show user edits.
  logActivity('logo_variant_changed', { logoVariant: state.logoVariant, template: state.template, ...(opts.user ? {} : { auto: true }) });
}

;if (typeof setLogoVariantState === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'setLogoVariantState')) window.setLogoVariantState = setLogoVariantState; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/set-logo-variant-state.js:", qnaErr); }
;try {
function isGray51Item(item) {
  return !!(
    item &&
    String(item.template || '').startsWith('new-templates-51') &&
    String(item.section || '').trim() === 'gray'
  );
}

;if (typeof isGray51Item === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isGray51Item')) window.isGray51Item = isGray51Item; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/is-gray-51-item.js:", qnaErr); }
;try {
function getCurrent51Section(templateId = state.template) {
  if (!String(templateId || '').startsWith('new-templates-51')) return '';
  const section = String(templateId || '').replace('new-templates-51-', '');
  return section === 'new-templates-51' ? 'local' : section;
}

;if (typeof getCurrent51Section === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getCurrent51Section')) window.getCurrent51Section = getCurrent51Section; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-current-51-section.js:", qnaErr); }
;try {
function getGrayLogoFitScale(imageWidth, canvasWidth) {
  if (!imageWidth || !canvasWidth) return 1;
  return canvasWidth / imageWidth;
}

;if (typeof getGrayLogoFitScale === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getGrayLogoFitScale')) window.getGrayLogoFitScale = getGrayLogoFitScale; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-gray-logo-fit-scale.js:", qnaErr); }
;try {
function getGrayLogoBackgroundVeilOpacity() {
  return 0.10;
}

;if (typeof getGrayLogoBackgroundVeilOpacity === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getGrayLogoBackgroundVeilOpacity')) window.getGrayLogoBackgroundVeilOpacity = getGrayLogoBackgroundVeilOpacity; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-gray-logo-background-veil-opacity.js:", qnaErr); }
;try {
function getColored51LogoFrameHeight() {
  return 577.5;
}

;if (typeof getColored51LogoFrameHeight === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getColored51LogoFrameHeight')) window.getColored51LogoFrameHeight = getColored51LogoFrameHeight; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-colored-51-logo-frame-height.js:", qnaErr); }
;try {
function getColored51LogoFitScale(imageWidth, canvasWidth) {
  if (!imageWidth || !canvasWidth) return 1;
  return canvasWidth / imageWidth;
}

;if (typeof getColored51LogoFitScale === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getColored51LogoFitScale')) window.getColored51LogoFitScale = getColored51LogoFitScale; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-colored-51-logo-fit-scale.js:", qnaErr); }
;try {
function getColored51LogoWhiteBackgroundHeight() {
  return 766;
}

;if (typeof getColored51LogoWhiteBackgroundHeight === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getColored51LogoWhiteBackgroundHeight')) window.getColored51LogoWhiteBackgroundHeight = getColored51LogoWhiteBackgroundHeight; } catch (qnaErr) { console.error("[QNA] Script error in /templates/new-templates-51/js/get-colored-51-logo-white-background-height.js:", qnaErr); }
;try {
function drawColored51LogoWhiteBacking(ctx, width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const backingCtx = canvas.getContext('2d');
  backingCtx.fillStyle = '#ffffff';
  backingCtx.fillRect(0, 0, width, height);

  const upperFeatherPx = 260;
  const lowerFeatherPx = 140;
  backingCtx.globalCompositeOperation = 'destination-in';
  const mask = backingCtx.createLinearGradient(0, 0, 0, height);
  const upperFeatherStop = Math.min(1, upperFeatherPx / height);
  const lowerFeatherStop = Math.max(0, (height - lowerFeatherPx) / height);
  mask.addColorStop(0, 'rgba(0,0,0,0)');
  mask.addColorStop(upperFeatherStop, 'rgba(0,0,0,1)');
  mask.addColorStop(lowerFeatherStop, 'rgba(0,0,0,1)');
  mask.addColorStop(1, 'rgba(0,0,0,0)');
  backingCtx.fillStyle = mask;
  backingCtx.fillRect(0, 0, width, height);

  ctx.drawImage(canvas, 0, 0);
}

;if (typeof drawColored51LogoWhiteBacking === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'drawColored51LogoWhiteBacking')) window.drawColored51LogoWhiteBacking = drawColored51LogoWhiteBacking; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/draw-colored-51-logo-white-backing.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.14.277 (Hasan, 2026-12-26) — the backup export draws the 51 texts on a canvas. This gives the y of the first line
// that puts the real letters in the middle of their background, like center-51-texts.js does in the template.
// Set ctx.font and ctx.textBaseline first; the answer fits that baseline.
window.QNA.center51CanvasText = function center51CanvasText(ctx, lines, lineHeight, boxTop, boxHeight) {
  let top = Infinity;
  let bottom = -Infinity;
  lines.forEach((line, index) => {
    if (!String(line).trim()) return;
    const m = ctx.measureText(line);
    top = Math.min(top, index * lineHeight - m.actualBoundingBoxAscent);
    bottom = Math.max(bottom, index * lineHeight + m.actualBoundingBoxDescent);
  });
  if (!Number.isFinite(top) || !Number.isFinite(bottom)) return boxTop;
  return boxTop + boxHeight / 2 - (top + bottom) / 2;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/post-51-center/center-51-canvas-text.js:", qnaErr); }
;try {
async function drawCanvasFixedElements(ctx, meta, item) {
  const fixed = meta ? (meta.fixedElements || (meta.fields && meta.fields.fixedElements)) : null;
  if (!fixed) return;
  const baseDir = `/sos-qna-editor/templates/${encodeURIComponent(meta.name)}/`;
  const mainboxY = 0;
  
  // 1. Draw Tag if present (only on main page posts)
  if (fixed.tag && fixed.tag.asset && !(item.secondary || item.logoMode === 'secondary')) {
    try {
      const tagImg = await loadCanvasImage(baseDir + fixed.tag.asset);
      const tag = fixed.tag;
      ctx.drawImage(tagImg, parseFloat(tag.left) || 0, parseFloat(tag.top) || 0, parseFloat(tag.width), parseFloat(tag.height));
    } catch (e) {
      console.warn('could not load tag image for canvas export:', e);
    }
  }
  
  // 2. Draw QNA Logo if present, unless the editor hid it (إخفاء شعار قنا).
  // Mirrors set-qna-logo-hide.js: main 51 posts (colored + gray) and colored 51
  // secondary posts honor qnaLogoHide; gray 51 secondary and non-51 posts keep it.
  const isSecondaryItem = Boolean(item && (item.secondary || item.logoMode === 'secondary' || item.template === 'post-image'));
  const raw51Sec = item && item.section !== undefined && item.section !== ''
    ? String(item.section).trim()
    : (item && item.template === 'new-templates-51' ? 'local' : String((item && item.template) || '').replace(/^new-templates-51-/, '').trim());
  const isColored51Sec = Boolean(meta && meta.name === 'new-templates-51')
    && ['local', 'general-intl', 'economy', 'culture', 'sports', 'tech', 'misc'].includes(raw51Sec);
  const canHideLogo = Boolean(meta && meta.name === 'new-templates-51') && (!isSecondaryItem || isColored51Sec);
  const shouldHideLogo = canHideLogo && Boolean(item && (item.qnaLogoHide === true || item.qnaLogoHide === '1' || item.qnaLogoHide === 'true'));
  if (fixed.logo && !shouldHideLogo) {
    const logo = fixed.logo;
    // Gray 51 items allow أبيض or رمادي (anabi maps to white); colored items allow
    // أبيض or عنابي (a stray 'gray' maps back to anabi).
    const rawVariant = item.logoVariant || 'anabi';
    const isGrayItem = typeof isGray51Item === 'function' && isGray51Item(item);
    const logoVariant = isGrayItem
      ? (rawVariant === 'gray' ? 'gray' : 'white')
      : (rawVariant === 'gray' ? 'anabi' : rawVariant);
    const asset = logoVariant === 'white'
      ? logo.whiteAsset
      : (logoVariant === 'gray' ? (logo.grayAsset || logo.whiteAsset) : logo.anabiAsset);
    if (asset) {
      try {
        const logoImg = await loadCanvasImage(baseDir + asset);
        ctx.drawImage(logoImg, parseFloat(logo.left) || 0, parseFloat(logo.top) || 0, parseFloat(logo.width), parseFloat(logo.height));
      } catch (e) {
        console.warn('could not load logo image for canvas export:', e);
      }
    }
  }

  // 3. For new-templates-51, draw filenameBackground and t2Background
  if (meta.name === 'new-templates-51') {
    const headlineHeight = 369.291;
    const headlineTop = 758.709 + mainboxY;

    // Draw t2Background if enabled and t2 text is not empty
    const t2Text = String(item.t2 || '').trim();
    if (fixed.t2Background && fixed.t2Background.enabled && t2Text && !item.t2Hide) {
      const t2 = fixed.t2Background;
      const t2Top = 692 + mainboxY;
      
      ctx.save();
      
      let rawT2 = parseFloat(item.t2Size);
      if (isNaN(rawT2)) rawT2 = parseFloat(t2.fontSize) || 45;
      const mapFn = (typeof window !== 'undefined' && window.QNA && window.QNA.mapT2UiToCanvasSize) || (typeof mapT2UiToCanvasSize === 'function' ? mapT2UiToCanvasSize : null);
      let t2FontSize = mapFn ? mapFn(rawT2) : (rawT2 <= 18 ? 45 : rawT2);
      const maxWidth = 935.501;
      const minFontSize = 14;
      
      let textWidth = 0;
      let t2BoxWidth = 0;
      
      // Loop to reduce font size until the box fits within the maxWidth (935.501px)
      do {
        ctx.font = `300 ${t2FontSize}px DINNextArabic-Regular`;
        textWidth = ctx.measureText(t2Text).width;
        t2BoxWidth = textWidth + 60; // 30px padding on each side
        if (t2BoxWidth <= maxWidth || t2FontSize <= minFontSize) {
          break;
        }
        t2FontSize -= 1;
      } while (t2FontSize > minFontSize);
      
      // Align to the right edge at 962.143px (which is 1080 - 117.857px)
      const t2Left = 962.143 - t2BoxWidth;
      const section = item.section || 'local';
      
      // Draw box background
      ctx.fillStyle = (section === 'gray') ? '#ffffff' : (t2.color || '#f4eeee');
      roundedRectPath(ctx, t2Left, t2Top, t2BoxWidth, parseFloat(t2.height) || 66.709, parseCornerRadius(t2.cornerRadius || '29px 29px 0 0'));
      ctx.fill();

      // Draw text
      const colors = {
        'local': '#84273d',
        'general-intl': '#16235f',
        'economy': '#21616c',
        'culture': '#817851',
        'sports': '#43703d',
        'tech': '#6c2f7c',
        'misc': '#a55726',
        'gray': '#111111'
      };
      const textColor = colors[section] || '#84273d';

      ctx.fillStyle = textColor;
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      // The middle of the badge (v3.14.277, same as the template) + the user's Y offset
      const yOffset = parseFloat(item.t2YOffset) || 0;
      const textTop = window.QNA.center51CanvasText(ctx, [t2Text], 0, t2Top, parseFloat(t2.height) || 66.709) + yOffset;
      const textX = 962.143 - 30; // 30px padding from the right edge
      ctx.fillText(t2Text, textX, textTop);
      ctx.restore();
    }

    // Draw filenameBackground (headline background container) — never on secondary
    // posts. The live preview hides `.headline`/`.t2-background` entirely via the
    // `.canvas.secondary-page` CSS rule; this canvas export path must match that,
    // otherwise secondary exports get an empty colored box with no text.
    if (fixed.filenameBackground && !item.secondary) {
      const fb = fixed.filenameBackground;
      ctx.save();
      
      const section = item.section || 'local';
      const fbLeft = parseFloat(fb.left) || 72.944;
      const fbWidth = parseFloat(fb.width) || 935.501;

      if (section === 'economy') {
        const centerX = fbLeft + fbWidth / 2;
        const centerY = headlineTop + headlineHeight / 2;
        const radius = fbWidth / 1.35;

        roundedRectPath(ctx, fbLeft, headlineTop, fbWidth, headlineHeight, parseCornerRadius(fb.cornerRadius || '25'));
        const radGrad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        radGrad.addColorStop(0, '#21616b');
        radGrad.addColorStop(0.35, '#21616b');
        radGrad.addColorStop(1, '#1b4f5c');
        
        ctx.fillStyle = radGrad;
        ctx.fill();
      } else if (section === 'general-intl') {
        const centerX = fbLeft + fbWidth / 2;
        const centerY = headlineTop + headlineHeight / 2;
        const radius = fbWidth / 1.35;

        roundedRectPath(ctx, fbLeft, headlineTop, fbWidth, headlineHeight, parseCornerRadius(fb.cornerRadius || '25'));
        const radGrad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        radGrad.addColorStop(0, '#17235f');
        radGrad.addColorStop(0.35, '#17235f');
        radGrad.addColorStop(1, '#19224d');
        
        ctx.fillStyle = radGrad;
        ctx.fill();
      } else if (section === 'sports') {
        const centerX = fbLeft + fbWidth / 2;
        const centerY = headlineTop + headlineHeight / 2;
        const radius = fbWidth / 1.35;

        roundedRectPath(ctx, fbLeft, headlineTop, fbWidth, headlineHeight, parseCornerRadius(fb.cornerRadius || '25'));
        const radGrad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        radGrad.addColorStop(0, '#487942');
        radGrad.addColorStop(0.35, '#487942');
        radGrad.addColorStop(1, '#43703d');
        
        ctx.fillStyle = radGrad;
        ctx.fill();
      } else {
        const colors = {
          'local': '#84273d',
          'culture': '#817851',
          'tech': '#6c2f7c',
          'misc': '#a55726',
          'gray': '#636363'
        };
        const baseColor = colors[section] || '#84273d';

        // 1. Draw base solid color
        roundedRectPath(ctx, fbLeft, headlineTop, fbWidth, headlineHeight, parseCornerRadius(fb.cornerRadius || '25'));
        ctx.fillStyle = baseColor;
        ctx.fill();

        // 2. Draw vertical gradient: 180deg (from top to bottom)
        const gradV = ctx.createLinearGradient(0, headlineTop, 0, headlineTop + headlineHeight);
        gradV.addColorStop(0, 'rgba(0, 0, 0, 0.08)');
        gradV.addColorStop(0.18, 'rgba(0, 0, 0, 0)');
        gradV.addColorStop(0.78, 'rgba(0, 0, 0, 0)');
        gradV.addColorStop(1, 'rgba(0, 0, 0, 0.08)');
        
        ctx.fillStyle = gradV;
        ctx.fill();

        // 3. Draw horizontal gradient: 90deg (from left to right)
        const gradH = ctx.createLinearGradient(fbLeft, 0, fbLeft + fbWidth, 0);
        gradH.addColorStop(0, 'rgba(0, 0, 0, 0.10)');
        gradH.addColorStop(0.09, 'rgba(0, 0, 0, 0)');
        gradH.addColorStop(0.91, 'rgba(0, 0, 0, 0)');
        gradH.addColorStop(1, 'rgba(0, 0, 0, 0.10)');

        ctx.fillStyle = gradH;
        ctx.fill();
      }

      ctx.restore();
    }
  }
}

;if (typeof drawCanvasFixedElements === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'drawCanvasFixedElements')) window.drawCanvasFixedElements = drawCanvasFixedElements; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/draw-canvas-fixed-elements.js:", qnaErr); }
;try {
function drawJustifiedTextLine(ctx, line, x, y, wrapWidth, isRTL = true) {
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    ctx.fillText(line, x, y);
    return;
  }
  const wordWidths = words.map(w => ctx.measureText(w).width);
  const totalWordWidth = wordWidths.reduce((a, b) => a + b, 0);
  const gapWidth = (wrapWidth - totalWordWidth) / (words.length - 1);
  
  const originalAlign = ctx.textAlign;
  let currentX = x;
  if (isRTL) {
    ctx.textAlign = 'right';
    words.forEach((word, idx) => {
      ctx.fillText(word, currentX, y);
      currentX -= wordWidths[idx] + gapWidth;
    });
  } else {
    ctx.textAlign = 'left';
    words.forEach((word, idx) => {
      ctx.fillText(word, currentX, y);
      currentX += wordWidths[idx] + gapWidth;
    });
  }
  ctx.textAlign = originalAlign;
}

;if (typeof drawJustifiedTextLine === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'drawJustifiedTextLine')) window.drawJustifiedTextLine = drawJustifiedTextLine; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/draw-justified-text-line.js:", qnaErr); }
;try {
// Greedy line wrapping against a measured font.
//
// `firstLineWidth` is optional and defaults to maxWidth, so every existing caller behaves
// exactly as before. It exists for a first-line indent: a quotation mark anchored to the START
// of a quote has to occupy real space on line one, and the text has to wrap around it rather
// than under it. Taking a second width here keeps ONE wrapping implementation - a separate
// indent-aware copy would be a second answer to "where does this line break", and two answers
// drifting apart is how a preview and an export stop matching.
function wrapTextLines(ctx, text, maxWidth, firstLineWidth) {
  const lines = [];
  const firstWidth = firstLineWidth == null ? maxWidth : firstLineWidth;
  String(text || '').split(/\n/).forEach(paragraph => {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    let line = '';
    words.forEach(word => {
      const test = line ? `${line} ${word}` : word;
      // Only the very first line of the whole block is indented, matching CSS text-indent:
      // a paragraph break does not re-indent, and neither does a wrapped continuation.
      const limit = lines.length === 0 ? firstWidth : maxWidth;
      if (line && ctx.measureText(test).width > limit) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
  });
  return lines;
}

if (typeof window !== 'undefined') {
  window.wrapTextLines = wrapTextLines;
}

;if (typeof wrapTextLines === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'wrapTextLines')) window.wrapTextLines = wrapTextLines; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/wrap-text-lines.js:", qnaErr); }
;try {
function justifyLineWithKashidas(ctx, line, maxWidth) {
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return line;
  }

  const dualJoining = "بتحثجخسشصضطظعغفقكلمنهيئـ";
  const rightConnecting = "اأإآبتحثجخدذرزسشصضطظعغفقكلمنهوىيئؤةـ";

  const wordsData = words.map(word => {
    const validIndices = [];
    for (let i = 0; i < word.length - 1; i++) {
      if (dualJoining.includes(word[i]) && rightConnecting.includes(word[i+1])) {
        // Skip Lam-Alef ligatures
        if (word[i] === 'ل' && (word[i+1] === 'ا' || word[i+1] === 'أ' || word[i+1] === 'إ' || word[i+1] === 'آ')) {
          continue;
        }
        validIndices.push(i);
      }
    }
    return {
      original: word,
      kashidas: Array(word.length - 1).fill(0),
      validIndices: validIndices
    };
  });

  const rebuildWord = (wData) => {
    let result = '';
    for (let i = 0; i < wData.original.length; i++) {
      result += wData.original[i];
      if (i < wData.kashidas.length && wData.kashidas[i] > 0) {
        result += 'ـ'.repeat(wData.kashidas[i]);
      }
    }
    return result;
  };

  const measureLine = (wDataList) => {
    return ctx.measureText(wDataList.map(rebuildWord).join(' ')).width;
  };

  const slots = [];
  wordsData.forEach((wData, wordIdx) => {
    wData.validIndices.forEach(charIdx => {
      slots.push({ wordIdx, charIdx });
    });
  });

  if (slots.length === 0) {
    return line;
  }

  let currentSlotIdx = 0;
  let iterations = 0;
  const maxIterations = 150;
  const maxKashidasPerSlot = 4;
  let lastAddedSlot = null;

  while (iterations < maxIterations) {
    const currentWidth = measureLine(wordsData);
    if (currentWidth >= maxWidth) {
      break;
    }

    let slotFound = false;
    for (let k = 0; k < slots.length; k++) {
      const slotIdx = (currentSlotIdx + k) % slots.length;
      const slot = slots[slotIdx];
      const wData = wordsData[slot.wordIdx];
      if (wData.kashidas[slot.charIdx] < maxKashidasPerSlot) {
        wData.kashidas[slot.charIdx]++;
        lastAddedSlot = slot;
        currentSlotIdx = (slotIdx + 1) % slots.length;
        slotFound = true;
        break;
      }
    }

    if (!slotFound) break;
    iterations++;
  }

  // Strictly never exceed maxWidth to prevent browser line wrapping
  const finalWidth = measureLine(wordsData);
  if (finalWidth > maxWidth && lastAddedSlot) {
    const wData = wordsData[lastAddedSlot.wordIdx];
    wData.kashidas[lastAddedSlot.charIdx]--;
  }

  return wordsData.map(rebuildWord).join(' ');
}

if (typeof window !== 'undefined') {
  window.justifyLineWithKashidas = justifyLineWithKashidas;
}

;if (typeof justifyLineWithKashidas === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'justifyLineWithKashidas')) window.justifyLineWithKashidas = justifyLineWithKashidas; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/justify-line-with-kashidas.js:", qnaErr); }
;try {
/**
 * mapT2UiToCanvasSize
 * Returns the exact canvas font pixel size for Subtitle (t2), maintaining 100% original rendering size.
 *
 * @param {number|string} value - Subtitle font size in pixels (20px - 48px, default 45px)
 * @returns {number} Exact canvas font size in pixels (default 45)
 */
function mapT2UiToCanvasSize(value) {
  const raw = parseFloat(value);
  return Math.max(20, Math.min(48, isNaN(raw) ? 45 : Math.round(raw)));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.mapT2UiToCanvasSize = mapT2UiToCanvasSize;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { mapT2UiToCanvasSize };
}

;if (typeof mapT2UiToCanvasSize === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'mapT2UiToCanvasSize')) window.mapT2UiToCanvasSize = mapT2UiToCanvasSize; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/map-t2-ui-to-canvas-size.js:", qnaErr); }
;try {
/**
 * mapCanvasToT2UiSize
 * Returns the exact UI display size for Subtitle (t2), maintaining 100% original rendering size.
 *
 * @param {number|string} value - Subtitle font size in pixels (20px - 48px, default 45px)
 * @returns {number} UI display font size (default 45)
 */
function mapCanvasToT2UiSize(value) {
  const raw = parseFloat(value);
  return Math.max(20, Math.min(48, isNaN(raw) ? 45 : Math.round(raw)));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.mapCanvasToT2UiSize = mapCanvasToT2UiSize;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { mapCanvasToT2UiSize };
}

;if (typeof mapCanvasToT2UiSize === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'mapCanvasToT2UiSize')) window.mapCanvasToT2UiSize = mapCanvasToT2UiSize; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/map-canvas-to-t2-ui-size.js:", qnaErr); }
;try {
// v3.14.103 — Doha Forum Amir «إخفاء التمهيدي» (Hasan, 2026-12-05): shows the hide-T2 checkbox only for templates
// whose meta has `t2Toggle: true`; while it is ticked the T2 text / size / alignment rows are hidden. Switching to a
// template without the option clears the setting, so no other template loses its T2 without a visible control.
function applyT2HideToggleAvailability(meta) {
  var row = document.getElementById('t2HideRow');
  var box = document.getElementById('t2Hide');
  if (!row || !box) return;
  // v3.14.104 — while a template is switching (e.g. a post opening from the archive) the editor may still pass the
  // previous template's meta: ignore it, or the archived «إخفاء التمهيدي» would be cleared before the new meta loads.
  var st = window.state || {};
  if (meta && st.template && meta.name && meta.name !== st.template) return;
  var allowed = Boolean(meta && meta.t2Toggle);
  row.hidden = !allowed;
  if (!allowed && box.checked && !st.isLoadingFromArchive) {
    box.checked = false;
    box.dispatchEvent(new Event('change', { bubbles: true }));
  }
  var hideRest = allowed && box.checked;
  document.querySelectorAll('[data-t2-detail]').forEach(function (el) { el.hidden = hideRest; });
  if (!box.dataset.t2ToggleWired) {
    box.dataset.t2ToggleWired = '1';
    box.addEventListener('change', function () {
      var current = window.QNA && window.QNA.activeTemplateMeta;
      var hide = Boolean(current && current.t2Toggle) && box.checked;
      document.querySelectorAll('[data-t2-detail]').forEach(function (el) { el.hidden = hide; });
    });
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyT2HideToggleAvailability = applyT2HideToggleAvailability;
}

;if (typeof applyT2HideToggleAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyT2HideToggleAvailability')) window.applyT2HideToggleAvailability = applyT2HideToggleAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/doha-forum/apply-t2-hide-toggle-availability.js:", qnaErr); }
;try {
function applyT2InputAvailability(meta) {
  const isUnT2 = Boolean(meta && (meta.name === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(meta.name) : meta.name === 'un-news-blue'))); // v3.13.45 + New Post Template
  let available = isUnT2 || Boolean(meta && meta.fields && meta.fields.fixedElements && meta.fields.fixedElements.t2Background && meta.fields.fixedElements.t2Background.enabled);
  if (meta && meta.noT2) available = false; // v3.14.103 template without T2
  if (window.QNA && typeof window.QNA.applyT2HideToggleAvailability === 'function') window.QNA.applyT2HideToggleAvailability(meta); // v3.14.103
  for (const element of document.querySelectorAll('[data-template-control="t2-input"]')) {
    element.hidden = !available;
  }
}

;if (typeof applyT2InputAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyT2InputAvailability')) window.applyT2InputAvailability = applyT2InputAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-t2-input-availability.js:", qnaErr); }
;try {
function applyTextGapAvailability(meta) {
  const isAmir = meta && (meta.name === 'amir-post' || meta.name === 'amir-post-grey');
  for (const element of document.querySelectorAll('[data-template-control="text-gap"]')) {
    element.hidden = !isAmir;
  }
}

;if (typeof applyTextGapAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyTextGapAvailability')) window.applyTextGapAvailability = applyTextGapAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-text-gap-availability.js:", qnaErr); }
;try {
function applyHeadlineYOffsetAvailability(meta) {
  const currentTemplate = (meta && meta.name) || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isUnMainPost = Boolean(currentTemplate === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(currentTemplate) : currentTemplate === 'un-news-blue')); // v3.13.45 + New Post Template
  for (const element of document.querySelectorAll('[data-template-control="headline-y-offset"]')) {
    element.hidden = !isUnMainPost;
  }
}

;if (typeof applyHeadlineYOffsetAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyHeadlineYOffsetAvailability')) window.applyHeadlineYOffsetAvailability = applyHeadlineYOffsetAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-headline-y-offset-availability.js:", qnaErr); }
;try {
function isStatementPhotoOnlyTemplate(template) {
  return ['statements-post', 'statements-landscape-post', 'un-statement-portrait', 'un-statement-landscape', 'un-df-statement-portrait', 'un-df-statement-landscape', 'un-qnd-statement-portrait', 'un-qnd-statement-landscape'].includes(template);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isStatementPhotoOnlyTemplate = isStatementPhotoOnlyTemplate;
}
if (typeof module !== 'undefined') module.exports = isStatementPhotoOnlyTemplate;

;if (typeof isStatementPhotoOnlyTemplate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isStatementPhotoOnlyTemplate')) window.isStatementPhotoOnlyTemplate = isStatementPhotoOnlyTemplate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/is-statement-photo-only-template.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// The three «تصريح / حوار» templates take ONE photo and make ONE post:
//   «في حوار/تصريح لـ قنا 51» (statements-post), «UN — تصريح / حوار / صورة شخصية»
//   (un-statement-portrait) and «UN — تصريح / حوار / صورة عرضية» (un-statement-landscape).
//
// Everywhere else a multi-select, a drop of several files or a paste onto an existing photo
// builds a queue, and every queued photo beyond the main one is exported as an extra image-only
// post. On a statement that is never wanted - the photo is the speaker's portrait - so on these
// three templates:
//   - the OS file picker offers single selection (the `multiple` attribute is removed);
//   - a queue left over from another template is dropped, keeping the photo already on the post;
//   - a short note under the drop zone says the template takes one photo.
// uploadFiles and manualPackageExtraImages in editor.js ask isStatementPhotoOnlyTemplate too,
// so extra files are ignored on upload and nothing extra can reach the export.
//
// Runs at the end of applyTemplateUi, after the call templates' own availability functions,
// because those re-add `multiple` for every template that is not theirs. For any other template
// it only hides the note and touches nothing else.
window.QNA.applyStatementSingleImage = function applyStatementSingleImage(templateId, lang) {
  const single = typeof window.QNA.isStatementPhotoOnlyTemplate === 'function'
    && window.QNA.isStatementPhotoOnlyTemplate(templateId);

  const fileInput = document.getElementById('fileInput');
  if (fileInput && single) fileInput.removeAttribute('multiple');

  let note = document.getElementById('statementSingleImageNote');
  if (!note && single) {
    const dropZone = document.getElementById('dropZone');
    if (dropZone && dropZone.parentNode) {
      note = document.createElement('div');
      note.id = 'statementSingleImageNote';
      note.className = 'field-hint';
      note.style.cssText = 'margin-top:6px;font-weight:600;color:var(--qna-maroon, #801830);';
      dropZone.parentNode.insertBefore(note, dropZone.nextSibling);
    }
  }
  if (note) {
    note.hidden = !single;
    note.textContent = lang === 'en'
      ? 'This template takes one photo only.'
      : 'هذا القالب يقبل صورة واحدة فقط.';
  }

  // editor.js keeps the queue in a top-level `let`, shared by every classic script on the page.
  if (single && typeof multiImages !== 'undefined' && Array.isArray(multiImages) && multiImages.length) {
    multiImages = [];
    if (typeof renderMultiImageQueue === 'function') renderMultiImageQueue();
  }
  return single;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-statement-single-image.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Stops an export that would publish a generated template with an EMPTY text box, and points at
// the box.
//
// The panel has marked its boxes required since generated templates arrived
// (`input.dataset.required`), but nothing ever read the mark, so an empty «الاسم» or «نص
// التصريح» exported as blank artwork with no warning. Since v3.08.48 the preview fills an empty
// box with the template's sample wording, which makes a forgotten box even easier to miss - the
// preview looks finished and the export comes out blank.
//
// Returns true to go ahead. When something is missing it outlines those boxes, scrolls to the
// first one and asks - the editor can still export deliberately, because a design with a
// genuinely empty line is theirs to judge, not this function's.
window.QNA.confirmGeneratedFieldsComplete = function confirmGeneratedFieldsComplete(meta, lang) {
  if (!meta || meta.variant !== 'generated') return true;
  const section = document.getElementById('generatedFieldsSection');
  if (!section) return true;

  for (const box of section.querySelectorAll('textarea')) box.classList.remove('field-missing');

  const values = (window.QNA.collectGeneratedFieldsPayload
    ? (window.QNA.collectGeneratedFieldsPayload(meta) || {}).generatedFields
    : null) || {};
  const missing = [];
  for (const [name, field] of Object.entries(meta.fields || {})) {
    if (!field || field.type !== 'text' || field.required === false) continue;
    if (field.control === 'image-toggle') continue;
    // A field switched off by its checkbox is not missing, it is not part of the post.
    if (field.hideToggle) {
      const key = field.hideToggle.valueKey || `${name}Hidden`;
      if (values[key] === true || values[key] === 'true') continue;
    }
    const value = values[name];
    if (value != null && String(value).trim() !== '') continue;
    missing.push({ name, label: field.label || name });
  }
  if (!missing.length) return true;

  let first = null;
  for (const { name } of missing) {
    const box = section.querySelector(`textarea[data-field-name="${name}"]`);
    if (!box) continue;
    box.classList.add('field-missing');
    if (!first) first = box;
  }
  if (first) {
    first.scrollIntoView({ block: 'center', behavior: 'smooth' });
    first.focus({ preventScroll: true });
  }

  const labels = missing.map(item => item.label).join('، ');
  const message = lang === 'en'
    ? `These boxes are empty: ${missing.map(item => item.label).join(', ')}\n\nExport anyway?`
    : `الحقول التالية فارغة: ${labels}\n\nهل تريد التصدير رغم ذلك؟`;
  return window.confirm(message);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/generated-template/confirm-generated-fields-complete.js:", qnaErr); }
;try {
function applyGovernmentLogosAvailability(template) {
  const currentTemplate = template || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isAnyCall = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isCallTemplate === 'function' && window.QNA.isCallTemplate(currentTemplate))
    || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isExcellencyCallTemplate === 'function' && window.QNA.isExcellencyCallTemplate(currentTemplate))
    || currentTemplate === 'phone-call-post'
    || currentTemplate === 'amir-call-post'
    || currentTemplate === 'excellency-call-post';
  const shouldHide = isAnyCall || currentTemplate === 'un-ameer-post' || currentTemplate === 'un-npt-df2026-amir' || currentTemplate === 'un-npt-qnd2026-amir' || currentTemplate === 'un-npt-qnd2026-slogan'
    || ['statements-post', 'statements-landscape-post', 'un-statement-portrait', 'un-statement-landscape', 'un-df-statement-portrait', 'un-df-statement-landscape', 'un-qnd-statement-portrait', 'un-qnd-statement-landscape'].includes(currentTemplate);
  // v3.14.272 (Hasan, 2026-12-26): of the website templates only the calls, the two flags and the Anabi (Amir) photo have no
  // «الشعارات / الوزارات» box; the general (silver) one and the two QND ones keep it.
  const isWebsiteWithoutLogos = ['website-amir', 'website-amir-call', 'website-pm-call', 'website-flags'].includes(currentTemplate);
  const section = document.getElementById('governmentLogosSection') || document.querySelector('.government-logos-section');
  if (section) {
    section.style.display = (shouldHide || isWebsiteWithoutLogos) ? 'none' : '';
  }
}

if (typeof window !== 'undefined') {
  window.applyGovernmentLogosAvailability = applyGovernmentLogosAvailability;
  if (!window.QNA) window.QNA = {};
  window.QNA.applyGovernmentLogosAvailability = applyGovernmentLogosAvailability;
}

;if (typeof applyGovernmentLogosAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyGovernmentLogosAvailability')) window.applyGovernmentLogosAvailability = applyGovernmentLogosAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-government-logos-availability.js:", qnaErr); }
;try {
// Live-typing version of filterUnText for the UN templates' T2 (التمهيدي) box.
//
// filterUnText trims the text, which is right for the post but wrong while typing: the
// T2 input handler wrote the trimmed value back into the box, so a space typed at the end
// was deleted instantly and words could never be separated. This keeps the same rules
// (# removed, _ becomes a space, repeated spaces collapsed, no leading spaces) but leaves
// the trailing space in the box. The post itself still uses the fully trimmed text.
function filterUnTypingText(text) {
  if (text == null) return '';
  return String(text)
    .replace(/#/g, '')
    .replace(/_/g, ' ')
    .replace(/[^\S\r\n]+/g, ' ')
    .replace(/^[ \t]+/gm, '');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.filterUnTypingText = filterUnTypingText;
}

;if (typeof filterUnTypingText === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'filterUnTypingText')) window.filterUnTypingText = filterUnTypingText; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/filter-un-typing-text.js:", qnaErr); }
;try {
function setT2State(text, opts = {}) {
  // What the T2 box should show while the editor types (null = show state.t2).
  let typedValue = null;
  if (window.QNA && typeof window.QNA.isUnTemplateName === 'function' && window.QNA.isUnTemplateName(state && state.template)) {
    // UN: the post uses trimmed text, but the box must keep a space just typed at the end.
    if (opts.user && typeof window.QNA.filterUnTypingText === 'function') {
      typedValue = window.QNA.filterUnTypingText(text);
    }
    if (typeof window.QNA.filterUnText === 'function') {
      text = window.QNA.filterUnText(text);
    }
  }
  const defaults = ['التمهيدي', 'Preliminary', 'Préliminaire', 'Vorläufig', 'Preliminar', 'Предварительно'];
  const cleaned = String(text || '').trim();

  if (!opts.user && defaults.includes(cleaned)) {
    state.t2 = '';
  } else {
    state.t2 = text || '';
  }

  const input = document.getElementById('t2Input');
  if (input) {
    if (defaults.includes(cleaned) || (!opts.user && state.t2 === '')) {
      input.value = '';
    } else {
      const shown = typedValue !== null ? typedValue : state.t2;
      if (input.value !== shown) input.value = shown;
    }
  }
  syncPreview();
  // opts.user marks a real user edit (typing in the T2 input); programmatic calls
  // (reset, archive load, template transitions) are tagged auto so the admin
  // Telegram alerts only show user edits. Everything still goes to the activity log.
  logActivity('t2_changed', { t2: state.t2, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1500, ...(opts.user ? { user: true } : {}) });
}

;if (typeof setT2State === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'setT2State')) window.setT2State = setT2State; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/set-t2-state.js:", qnaErr); }
;try {
function compareTemplateOrder(first, second) {
  const order = ['new-templates-51', 'amir-post', 'amir-post-grey', 'phone-call-post', 'logo-post', 'post'];
  const firstIndex = order.indexOf(first.id);
  const secondIndex = order.indexOf(second.id);
  const firstRank = firstIndex === -1 ? order.length : firstIndex;
  const secondRank = secondIndex === -1 ? order.length : secondIndex;
  return firstRank - secondRank;
}

;if (typeof compareTemplateOrder === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'compareTemplateOrder')) window.compareTemplateOrder = compareTemplateOrder; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/compare-template-order.js:", qnaErr); }
;try {
function orderTemplateList(templates) {
  return [...templates].sort(compareTemplateOrder);
}

;if (typeof orderTemplateList === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'orderTemplateList')) window.orderTemplateList = orderTemplateList; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/order-template-list.js:", qnaErr); }
;try {
(function(y,v){typeof exports=="object"&&typeof module!="undefined"?v(exports):typeof define=="function"&&define.amd?define(["exports"],v):(y=typeof globalThis!="undefined"?globalThis:y||self,v(y.modernScreenshot={}))})(this,function(y){"use strict";var rr=Object.defineProperty,nr=Object.defineProperties;var or=Object.getOwnPropertyDescriptors;var Z=Object.getOwnPropertySymbols;var xe=Object.prototype.hasOwnProperty,Me=Object.prototype.propertyIsEnumerable;var Oe=Math.pow,Le=(y,v,N)=>v in y?rr(y,v,{enumerable:!0,configurable:!0,writable:!0,value:N}):y[v]=N,D=(y,v)=>{for(var N in v||(v={}))xe.call(v,N)&&Le(y,N,v[N]);if(Z)for(var N of Z(v))Me.call(v,N)&&Le(y,N,v[N]);return y},M=(y,v)=>nr(y,or(v));var je=(y,v)=>{var N={};for(var R in y)xe.call(y,R)&&v.indexOf(R)<0&&(N[R]=y[R]);if(y!=null&&Z)for(var R of Z(y))v.indexOf(R)<0&&Me.call(y,R)&&(N[R]=y[R]);return N};var C=(y,v,N)=>new Promise((R,O)=>{var X=P=>{try{q(N.next(P))}catch(W){O(W)}},j=P=>{try{q(N.throw(P))}catch(W){O(W)}},q=P=>P.done?R(P.value):Promise.resolve(P.value).then(X,j);q((N=N.apply(y,v)).next())});var Be;function v(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const N=112,R=72,O=89,X=115;let j;function q(){const e=new Int32Array(256);for(let t=0;t<256;t++){let r=t;for(let n=0;n<8;n++)r=r&1?3988292384^r>>>1:r>>>1;e[t]=r}return e}function P(e){let t=-1;j||(j=q());for(let r=0;r<e.length;r++)t=j[(t^e[r])&255]^t>>>8;return t^-1}function W(e){const t=e.length-1;for(let r=t;r>=4;r--)if(e[r-4]===9&&e[r-3]===N&&e[r-2]===R&&e[r-1]===O&&e[r]===X)return r-3;return 0}function ae(e,t,r=!1){const n=new Uint8Array(13);t*=39.3701,n[0]=N,n[1]=R,n[2]=O,n[3]=X,n[4]=t>>>24,n[5]=t>>>16,n[6]=t>>>8,n[7]=t&255,n[8]=n[4],n[9]=n[5],n[10]=n[6],n[11]=n[7],n[12]=1;const i=P(n),a=new Uint8Array(4);if(a[0]=i>>>24,a[1]=i>>>16,a[2]=i>>>8,a[3]=i&255,r){const s=W(e);return e.set(n,s),e.set(a,s+13),e}else{const s=new Uint8Array(4);s[0]=0,s[1]=0,s[2]=0,s[3]=9;const o=new Uint8Array(54);return o.set(e,0),o.set(s,33),o.set(n,37),o.set(a,50),o}}const qe="AAlwSFlz",We="AAAJcEhZ",He="AAAACXBI";function Ve(e){let t=e.indexOf(qe);return t===-1&&(t=e.indexOf(We)),t===-1&&(t=e.indexOf(He)),t}const se="[modern-screenshot]",U=typeof window!="undefined",ze=U&&"Worker"in window,ie=U&&"atob"in window,Xe=U&&"btoa"in window,ee=U?(Be=window.navigator)==null?void 0:Be.userAgent:"",le=ee.includes("Chrome"),G=ee.includes("AppleWebKit")&&!le,te=ee.includes("Firefox"),Ge=e=>e&&"__CONTEXT__"in e,Ye=e=>e.constructor.name==="CSSFontFaceRule",Je=e=>e.constructor.name==="CSSImportRule",Ke=e=>e.constructor.name==="CSSLayerBlockRule",I=e=>e.nodeType===1,H=e=>typeof e.className=="object",ce=e=>e.tagName==="image",Qe=e=>e.tagName==="use",V=e=>I(e)&&typeof e.style!="undefined"&&!H(e),Ze=e=>e.nodeType===8,et=e=>e.nodeType===3,$=e=>e.tagName==="IMG",Y=e=>e.tagName==="VIDEO",tt=e=>e.tagName==="CANVAS",rt=e=>e.tagName==="TEXTAREA",nt=e=>e.tagName==="INPUT",ot=e=>e.tagName==="STYLE",at=e=>e.tagName==="SCRIPT",st=e=>e.tagName==="SELECT",it=e=>e.tagName==="SLOT",lt=e=>e.tagName==="IFRAME",ct=(...e)=>console.warn(se,...e);function ut(e){var r;const t=(r=e==null?void 0:e.createElement)==null?void 0:r.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const re=e=>e.startsWith("data:");function ue(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(U&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!U)return e;const r=J().implementation.createHTMLDocument(),n=r.createElement("base"),i=r.createElement("a");return r.head.appendChild(n),r.body.appendChild(i),t&&(n.href=t),i.href=e,i.href}function J(e){var t;return(t=e&&I(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const K="http://www.w3.org/2000/svg";function fe(e,t,r){const n=J(r).createElementNS(K,"svg");return n.setAttributeNS(null,"width",e.toString()),n.setAttributeNS(null,"height",t.toString()),n.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),n}function de(e,t){let r=new XMLSerializer().serializeToString(e);return t&&(r=r.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`}function ft(e,t="image/png",r=1){return C(this,null,function*(){try{return yield new Promise((n,i)=>{e.toBlob(a=>{a?n(a):i(new Error("Blob is null"))},t,r)})}catch(n){if(ie)return dt(e.toDataURL(t,r));throw n}})}function dt(e){var o,c;const[t,r]=e.split(","),n=(c=(o=t.match(/data:(.+);/))==null?void 0:o[1])!=null?c:void 0,i=window.atob(r),a=i.length,s=new Uint8Array(a);for(let u=0;u<a;u+=1)s[u]=i.charCodeAt(u);return new Blob([s],{type:n})}function ge(e,t){return new Promise((r,n)=>{const i=new FileReader;i.onload=()=>r(i.result),i.onerror=()=>n(i.error),i.onabort=()=>n(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?i.readAsDataURL(e):t==="arrayBuffer"&&i.readAsArrayBuffer(e)})}const gt=e=>ge(e,"dataUrl"),mt=e=>ge(e,"arrayBuffer");function _(e,t){const r=J(t).createElement("img");return r.decoding="sync",r.loading="eager",r.src=e,r}function L(e,t){return new Promise(r=>{const{timeout:n,ownerDocument:i,onError:a,onWarn:s}=t!=null?t:{},o=typeof e=="string"?_(e,J(i)):e;let c=null,u=null;function l(){r(o),c&&clearTimeout(c),u==null||u()}if(n&&(c=setTimeout(l,n)),Y(o)){const d=o.currentSrc||o.src;if(!d)return o.poster?L(o.poster,t).then(r):l();if(o.readyState>=2)return l();const m=l,f=h=>{s==null||s("Failed video load",d,h),a==null||a(h),l()};u=()=>{o.removeEventListener("loadeddata",m),o.removeEventListener("error",f)},o.addEventListener("loadeddata",m,{once:!0}),o.addEventListener("error",f,{once:!0})}else{const d=ce(o)?o.href.baseVal:o.currentSrc||o.src;if(!d)return l();const m=()=>C(this,null,function*(){if($(o)&&"decode"in o)try{yield o.decode()}catch(h){s==null||s("Failed to decode image, trying to render anyway",o.dataset.originalSrc||d,h)}l()}),f=h=>{s==null||s("Failed image load",o.dataset.originalSrc||d,h),l()};if($(o)&&o.complete)return m();u=()=>{o.removeEventListener("load",m),o.removeEventListener("error",f)},o.addEventListener("load",m,{once:!0}),o.addEventListener("error",f,{once:!0})}})}function me(e,t){return C(this,null,function*(){V(e)&&($(e)||Y(e)?yield L(e,t):yield Promise.all(["img","video"].flatMap(r=>Array.from(e.querySelectorAll(r)).map(n=>L(n,t)))))})}const he=function(){let t=0;const r=()=>`0000${(Math.random()*Oe(36,4)<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${r()}${t}`)}();function we(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let pe=0;function ht(e){const t=`${se}[#${pe}]`;return pe++,{time:r=>e&&console.time(`${t} ${r}`),timeEnd:r=>e&&console.timeEnd(`${t} ${r}`),warn:(...r)=>e&&ct(...r)}}function wt(e){return{cache:e?"no-cache":"force-cache"}}function k(e,t){return C(this,null,function*(){return Ge(e)?e:ye(e,M(D({},t),{autoDestruct:!0}))})}function ye(e,t){return C(this,null,function*(){var f,h,g,p,E;const{scale:r=1,workerUrl:n,workerNumber:i=1}=t||{},a=!!(t!=null&&t.debug),s=(f=t==null?void 0:t.features)!=null?f:!0,o=(h=e.ownerDocument)!=null?h:U?window.document:void 0,c=(p=(g=e.ownerDocument)==null?void 0:g.defaultView)!=null?p:U?window:void 0,u=new Map,l=M(D({width:0,height:0,quality:1,type:"image/png",scale:r,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:D({requestInit:wt((E=t==null?void 0:t.fetch)==null?void 0:E.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1},t==null?void 0:t.fetch),fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:i,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1},t),{__CONTEXT__:!0,log:ht(a),node:e,ownerDocument:o,ownerWindow:c,dpi:r===1?null:96*r,svgStyleElement:be(o),svgDefsElement:o==null?void 0:o.createElementNS(K,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:ze&&n&&i?i:0})].map(()=>{try{const b=new Worker(n);return b.onmessage=w=>C(this,null,function*(){var A,F,B,$e;const{url:S,result:T}=w.data;T?(F=(A=u.get(S))==null?void 0:A.resolve)==null||F.call(A,T):($e=(B=u.get(S))==null?void 0:B.reject)==null||$e.call(B,new Error(`Error receiving message from worker: ${S}`))}),b.onmessageerror=w=>{var T,A;const{url:S}=w.data;(A=(T=u.get(S))==null?void 0:T.reject)==null||A.call(T,new Error(`Error receiving message from worker: ${S}`))},b}catch(b){return l.log.warn("Failed to new Worker",b),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[ut(o)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:u,drawImageCount:0,tasks:[],features:s,isEnable:b=>{var w,S;return b==="restoreScrollPosition"?typeof s=="boolean"?!1:(w=s[b])!=null?w:!1:typeof s=="boolean"?s:(S=s[b])!=null?S:!0},shadowRoots:[]});l.log.time("wait until load"),yield me(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:d,height:m}=pt(e,l);return l.width=d,l.height=m,l})}function be(e){if(!e)return;const t=e.createElement("style"),r=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(r),t}function pt(e,t){let{width:r,height:n}=t;if(I(e)&&(!r||!n)){const i=e.getBoundingClientRect();r=r||i.width||Number(e.getAttribute("width"))||0,n=n||i.height||Number(e.getAttribute("height"))||0}return{width:r,height:n}}function yt(e,t){return C(this,null,function*(){const{log:r,timeout:n,drawImageCount:i,drawImageInterval:a}=t;r.time("image to canvas");const s=yield L(e,{timeout:n,onWarn:t.log.warn}),{canvas:o,context2d:c}=bt(e.ownerDocument,t),u=()=>{try{c==null||c.drawImage(s,0,0,o.width,o.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(u(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<i;l++)yield new Promise(d=>{setTimeout(()=>{c==null||c.clearRect(0,0,o.width,o.height),u(),d()},l+a)});return t.drawImageCount=0,r.timeEnd("image to canvas"),o})}function bt(e,t){const{width:r,height:n,scale:i,backgroundColor:a,maximumCanvasSize:s}=t,o=e.createElement("canvas");o.width=Math.floor(r*i),o.height=Math.floor(n*i),o.style.width=`${r}px`,o.style.height=`${n}px`,s&&(o.width>s||o.height>s)&&(o.width>s&&o.height>s?o.width>o.height?(o.height*=s/o.width,o.width=s):(o.width*=s/o.height,o.height=s):o.width>s?(o.height*=s/o.width,o.width=s):(o.width*=s/o.height,o.height=s));const c=o.getContext("2d");return c&&a&&(c.fillStyle=a,c.fillRect(0,0,o.width,o.height)),{canvas:o,context2d:c}}function Se(e,t){if(e.ownerDocument)try{const a=e.toDataURL();if(a!=="data:,")return _(a,e.ownerDocument)}catch(a){t.log.warn("Failed to clone canvas",a)}const r=e.cloneNode(!1),n=e.getContext("2d"),i=r.getContext("2d");try{return n&&i&&i.putImageData(n.getImageData(0,0,e.width,e.height),0,0),r}catch(a){t.log.warn("Failed to clone canvas",a)}return r}function St(e,t){var r;try{if((r=e==null?void 0:e.contentDocument)!=null&&r.documentElement)return ne(e.contentDocument.documentElement,t)}catch(n){t.log.warn("Failed to clone iframe",n)}return e.cloneNode(!1)}function Et(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}function Ct(e,t){return C(this,null,function*(){if(e.ownerDocument&&!e.currentSrc&&e.poster)return _(e.poster,e.ownerDocument);const r=e.cloneNode(!1);r.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(r.src=e.currentSrc);const n=r.ownerDocument;if(n){let i=!0;if(yield L(r,{onError:()=>i=!1,onWarn:t.log.warn}),!i)return e.poster?_(e.poster,e.ownerDocument):r;r.currentTime=e.currentTime,yield new Promise(s=>{r.addEventListener("seeked",s,{once:!0})});const a=n.createElement("canvas");a.width=e.offsetWidth,a.height=e.offsetHeight;try{const s=a.getContext("2d");s&&s.drawImage(r,0,0,a.width,a.height)}catch(s){return t.log.warn("Failed to clone video",s),e.poster?_(e.poster,e.ownerDocument):r}return Se(a,t)}return r})}function Tt(e,t){return tt(e)?Se(e,t):lt(e)?St(e,t):$(e)?Et(e):Y(e)?Ct(e,t):e.cloneNode(!1)}function vt(e){let t=e.sandbox;if(!t){const{ownerDocument:r}=e;try{r&&(t=r.createElement("iframe"),t.id=`__SANDBOX__${he()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",r.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(n){e.log.warn("Failed to getSandBox",n)}}return t}const At=["width","height","-webkit-text-fill-color"],Nt=["stroke","fill"];function Ee(e,t,r){const{defaultComputedStyles:n}=r,i=e.nodeName.toLowerCase(),a=H(e)&&i!=="svg",s=a?Nt.map(g=>[g,e.getAttribute(g)]).filter(([,g])=>g!==null):[],o=[a&&"svg",i,s.map((g,p)=>`${g}=${p}`).join(","),t].filter(Boolean).join(":");if(n.has(o))return n.get(o);const c=vt(r),u=c==null?void 0:c.contentWindow;if(!u)return new Map;const l=u==null?void 0:u.document;let d,m;a?(d=l.createElementNS(K,"svg"),m=d.ownerDocument.createElementNS(d.namespaceURI,i),s.forEach(([g,p])=>{m.setAttributeNS(null,g,p)}),d.appendChild(m)):d=m=l.createElement(i),m.textContent=" ",l.body.appendChild(d);const f=u.getComputedStyle(m,t),h=new Map;for(let g=f.length,p=0;p<g;p++){const E=f.item(p);At.includes(E)||h.set(E,f.getPropertyValue(E))}return l.body.removeChild(d),n.set(o,h),h}function Ce(e,t,r){var o;const n=new Map,i=[],a=new Map;if(r)for(const c of r)s(c);else for(let c=e.length,u=0;u<c;u++){const l=e.item(u);s(l)}for(let c=i.length,u=0;u<c;u++)(o=a.get(i[u]))==null||o.forEach((l,d)=>n.set(d,l));function s(c){const u=e.getPropertyValue(c),l=e.getPropertyPriority(c),d=c.lastIndexOf("-"),m=d>-1?c.substring(0,d):void 0;if(m){let f=a.get(m);f||(f=new Map,a.set(m,f)),f.set(c,[u,l])}t.get(c)===u&&!l||(m?i.push(m):n.set(c,[u,l]))}return n}function Rt(e,t,r,n){var d,m,f,h;const{ownerWindow:i,includeStyleProperties:a,currentParentNodeStyle:s}=n,o=t.style,c=i.getComputedStyle(e),u=Ee(e,null,n);s==null||s.forEach((g,p)=>{u.delete(p)});const l=Ce(c,u,a);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),r&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((d=l.get("background-clip"))==null?void 0:d[0])==="text"&&t.classList.add("______background-clip--text"),le&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((m=l.get("overflow-x"))==null?void 0:m[0])==="hidden"||((f=l.get("overflow-y"))==null?void 0:f[0])==="hidden")&&((h=l.get("text-overflow"))==null?void 0:h[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let g=o.length,p=0;p<g;p++)o.removeProperty(o.item(p));return l.forEach(([g,p],E)=>{o.setProperty(E,g,p)}),l}function It(e,t){(rt(e)||nt(e)||st(e))&&t.setAttribute("value",e.value)}const kt=["::before","::after"],Dt=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function Pt(e,t,r,n,i){const{ownerWindow:a,svgStyleElement:s,svgStyles:o,currentNodeStyle:c}=n;if(!s||!a)return;function u(l){var w;const d=a.getComputedStyle(e,l);let m=d.getPropertyValue("content");if(!m||m==="none")return;i==null||i(m),m=m.replace(/(')|(")|(counter\(.+\))/g,"");const f=[he()],h=Ee(e,l,n);c==null||c.forEach((S,T)=>{h.delete(T)});const g=Ce(d,h,n.includeStyleProperties);g.delete("content"),g.delete("-webkit-locale"),((w=g.get("background-clip"))==null?void 0:w[0])==="text"&&t.classList.add("______background-clip--text");const p=[`content: '${m}';`];if(g.forEach(([S,T],A)=>{p.push(`${A}: ${S}${T?" !important":""};`)}),p.length===1)return;try{t.className=[t.className,...f].join(" ")}catch(S){n.log.warn("Failed to copyPseudoClass",S);return}const E=p.join(`
  `);let b=o.get(E);b||(b=[],o.set(E,b)),b.push(`.${f[0]}${l}`)}kt.forEach(u),r&&Dt.forEach(u)}const Te=new Set(["symbol"]);function ve(e,t,r,n,i){return C(this,null,function*(){if(I(r)&&(ot(r)||at(r))||n.filter&&!n.filter(r))return;Te.has(t.nodeName)||Te.has(r.nodeName)?n.currentParentNodeStyle=void 0:n.currentParentNodeStyle=n.currentNodeStyle;const a=yield ne(r,n,!1,i);n.isEnable("restoreScrollPosition")&&Ut(e,a),t.appendChild(a)})}function Ae(e,t,r,n){return C(this,null,function*(){var a;let i=e.firstChild;I(e)&&e.shadowRoot&&(i=(a=e.shadowRoot)==null?void 0:a.firstChild,r.shadowRoots.push(e.shadowRoot));for(let s=i;s;s=s.nextSibling)if(!Ze(s))if(I(s)&&it(s)&&typeof s.assignedNodes=="function"){const o=s.assignedNodes();for(let c=0;c<o.length;c++)yield ve(e,t,o[c],r,n)}else yield ve(e,t,s,r,n)})}function Ut(e,t){if(!V(e)||!V(t))return;const{scrollTop:r,scrollLeft:n}=e;if(!r&&!n)return;const{transform:i}=t.style,a=new DOMMatrix(i),{a:s,b:o,c,d:u}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-n,-r),a.a=s,a.b=o,a.c=c,a.d=u,t.style.transform=a.toString()}function _t(e,t){const{backgroundColor:r,width:n,height:i,style:a}=t,s=e.style;if(r&&s.setProperty("background-color",r,"important"),n&&s.setProperty("width",`${n}px`,"important"),i&&s.setProperty("height",`${i}px`,"important"),a)for(const o in a)s[o]=a[o]}const Ft=/^[\w-:]+$/;function ne(e,t,r=!1,n){return C(this,null,function*(){var u,l,d,m;const{ownerDocument:i,ownerWindow:a,fontFamilies:s,onCloneEachNode:o}=t;if(i&&et(e))return n&&/\S/.test(e.data)&&n(e.data),i.createTextNode(e.data);if(i&&a&&I(e)&&(V(e)||H(e))){const f=yield Tt(e,t);if(t.isEnable("removeAbnormalAttributes")){const w=f.getAttributeNames();for(let S=w.length,T=0;T<S;T++){const A=w[T];Ft.test(A)||f.removeAttribute(A)}}const h=t.currentNodeStyle=Rt(e,f,r,t);r&&_t(f,t);let g=!1;if(t.isEnable("copyScrollbar")){const w=[(u=h.get("overflow-x"))==null?void 0:u[0],(l=h.get("overflow-y"))==null?void 0:l[0]];g=w.includes("scroll")||(w.includes("auto")||w.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const p=(d=h.get("text-transform"))==null?void 0:d[0],E=we((m=h.get("font-family"))==null?void 0:m[0]),b=E?w=>{p==="uppercase"?w=w.toUpperCase():p==="lowercase"?w=w.toLowerCase():p==="capitalize"&&(w=w[0].toUpperCase()+w.substring(1)),E.forEach(S=>{let T=s.get(S);T||s.set(S,T=new Set),w.split("").forEach(A=>T.add(A))})}:void 0;return Pt(e,f,g,t,b),It(e,f),Y(e)||(yield Ae(e,f,t,b)),yield o==null?void 0:o(f),f}const c=e.cloneNode(!1);return yield Ae(e,c,t),yield o==null?void 0:o(c),c})}function Ne(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Bt(e){const o=e,{url:t,timeout:r,responseType:n}=o,i=je(o,["url","timeout","responseType"]),a=new AbortController,s=r?setTimeout(()=>a.abort(),r):void 0;return fetch(t,D({signal:a.signal},i)).then(c=>{if(!c.ok)throw new Error("Failed fetch, not 2xx response",{cause:c});switch(n){case"arrayBuffer":return c.arrayBuffer();case"dataUrl":return c.blob().then(gt);case"text":default:return c.text()}}).finally(()=>clearTimeout(s))}function z(e,t){const{url:r,requestType:n="text",responseType:i="text",imageDom:a}=t;let s=r;const{timeout:o,acceptOfImage:c,requests:u,fetchFn:l,fetch:{requestInit:d,bypassingCache:m,placeholderImage:f},font:h,workers:g,fontFamilies:p}=e;n==="image"&&(G||te)&&e.drawImageCount++;let E=u.get(r);if(!E){m&&m instanceof RegExp&&m.test(s)&&(s+=(/\?/.test(s)?"&":"?")+new Date().getTime());const b=n.startsWith("font")&&h&&h.minify,w=new Set;b&&n.split(";")[1].split(",").forEach(F=>{p.has(F)&&p.get(F).forEach(B=>w.add(B))});const S=b&&w.size,T=D({url:s,timeout:o,responseType:S?"arrayBuffer":i,headers:n==="image"?{accept:c}:void 0},d);E={type:n,resolve:void 0,reject:void 0,response:null},E.response=C(this,null,function*(){if(l&&n==="image"){const A=yield l(r);if(A)return A}return!G&&r.startsWith("http")&&g.length?new Promise((A,F)=>{g[u.size&g.length-1].postMessage(D({rawUrl:r},T)),E.resolve=A,E.reject=F}):Bt(T)}).catch(A=>{if(u.delete(r),n==="image"&&f)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",s),typeof f=="string"?f:f(a);throw A}),u.set(r,E)}return E.response}function Re(e,t,r,n){return C(this,null,function*(){if(!Ie(e))return e;for(const[i,a]of $t(e,t))try{const s=yield z(r,{url:a,requestType:n?"image":"text",responseType:"dataUrl"});e=e.replace(Lt(i),`$1${s}$3`)}catch(s){r.log.warn("Failed to fetch css data url",i,s)}return e})}function Ie(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const ke=/url\((['"]?)([^'"]+?)\1\)/g;function $t(e,t){const r=[];return e.replace(ke,(n,i,a)=>(r.push([a,ue(a,t)]),n)),r.filter(([n])=>!re(n))}function Lt(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const xt=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Mt(e,t){return xt.map(r=>{const n=e.getPropertyValue(r);return!n||n==="none"?null:((G||te)&&t.drawImageCount++,Re(n,null,t,!0).then(i=>{!i||n===i||e.setProperty(r,i,e.getPropertyPriority(r))}))}).filter(Boolean)}function Ot(e,t){if($(e)){const r=e.currentSrc||e.src;if(!re(r))return[z(t,{url:r,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(n=>{n&&(e.srcset="",e.dataset.originalSrc=r,e.src=n||"")})];(G||te)&&t.drawImageCount++}else if(H(e)&&!re(e.href.baseVal)){const r=e.href.baseVal;return[z(t,{url:r,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(n=>{n&&(e.dataset.originalSrc=r,e.href.baseVal=n||"")})]}return[]}function jt(e,t){var o;const{ownerDocument:r,svgDefsElement:n}=t,i=(o=e.getAttribute("href"))!=null?o:e.getAttribute("xlink:href");if(!i)return[];const[a,s]=i.split("#");if(s){const c=`#${s}`,u=t.shadowRoots.reduce((l,d)=>l!=null?l:d.querySelector(`svg ${c}`),r==null?void 0:r.querySelector(`svg ${c}`));if(a&&e.setAttribute("href",c),n!=null&&n.querySelector(c))return[];if(u)return n==null||n.appendChild(u.cloneNode(!0)),[];if(a)return[z(t,{url:a,responseType:"text"}).then(l=>{n==null||n.insertAdjacentHTML("beforeend",l)})]}return[]}function De(e,t){const{tasks:r}=t;I(e)&&(($(e)||ce(e))&&r.push(...Ot(e,t)),Qe(e)&&r.push(...jt(e,t))),V(e)&&r.push(...Mt(e.style,t)),e.childNodes.forEach(n=>{De(n,t)})}function qt(e,t){return C(this,null,function*(){const{ownerDocument:r,svgStyleElement:n,fontFamilies:i,fontCssTexts:a,tasks:s,font:o}=t;if(!(!r||!n||!i.size))if(o&&o.cssText){const c=Ue(o.cssText,t);n.appendChild(r.createTextNode(`${c}
`))}else{const c=Array.from(r.styleSheets).filter(f=>{try{return"cssRules"in f&&!!f.cssRules.length}catch(h){return t.log.warn(`Error while reading CSS rules from ${f.href}`,h),!1}}),u=r.implementation.createHTMLDocument(""),l=u.createElement("style");u.head.appendChild(l);const d=l.sheet;yield Promise.all(c.flatMap(f=>Array.from(f.cssRules).map(h=>C(this,null,function*(){if(Je(h)){const g=h.href;let p="";try{p=yield z(t,{url:g,requestType:"text",responseType:"text"})}catch(b){t.log.warn(`Error fetch remote css import from ${g}`,b)}const E=p.replace(ke,(b,w,S)=>b.replace(S,ue(S,g)));for(const b of Ht(E))try{d.insertRule(b,d.cssRules.length)}catch(w){t.log.warn("Error inserting rule from remote css import",{rule:b,error:w})}}})))),d.cssRules.length&&c.push(d);const m=[];c.forEach(f=>{oe(f.cssRules,m)}),m.filter(f=>{var h;return Ye(f)&&Ie(f.style.getPropertyValue("src"))&&((h=we(f.style.getPropertyValue("font-family")))==null?void 0:h.some(g=>i.has(g)))}).forEach(f=>{const h=f,g=a.get(h.cssText);g?n.appendChild(r.createTextNode(`${g}
`)):s.push(Re(h.cssText,h.parentStyleSheet?h.parentStyleSheet.href:null,t).then(p=>{p=Ue(p,t),a.set(h.cssText,p),n.appendChild(r.createTextNode(`${p}
`))}))})}})}const Wt=/(\/\*[\s\S]*?\*\/)/g,Pe=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Ht(e){if(e==null)return[];const t=[];let r=e.replace(Wt,"");for(;;){const a=Pe.exec(r);if(!a)break;t.push(a[0])}r=r.replace(Pe,"");const n=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,i=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let a=n.exec(r);if(a)i.lastIndex=n.lastIndex;else if(a=i.exec(r),a)n.lastIndex=i.lastIndex;else break;t.push(a[0])}return t}const Vt=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,zt=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Ue(e,t){const{font:r}=t,n=r?r==null?void 0:r.preferredFormat:void 0;return n?e.replace(zt,i=>{for(;;){const[a,,s]=Vt.exec(i)||[];if(!s)return"";if(s===n)return`src: ${a};`}}):e}function oe(e,t=[]){for(const r of Array.from(e))Ke(r)?t.push(...oe(r.cssRules)):"cssRules"in r?oe(r.cssRules,t):t.push(r);return t}const Xt=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Gt(e){return Xt.test(e.innerHTML)}function _e(e,t){return C(this,null,function*(){const r=yield k(e,t);if(I(r.node)&&H(r.node)&&!Gt(r.node))return r.node;const{ownerDocument:n,log:i,tasks:a,svgStyleElement:s,svgDefsElement:o,svgStyles:c,font:u,progress:l,autoDestruct:d,onCloneNode:m,onEmbedNode:f,onCreateForeignObjectSvg:h}=r;i.time("clone node");const g=yield ne(r.node,r,!0);if(s&&n){let S="";c.forEach((T,A)=>{S+=`${T.join(`,
`)} {
  ${A}
}
`}),s.appendChild(n.createTextNode(S))}i.timeEnd("clone node"),yield m==null?void 0:m(g),u!==!1&&I(g)&&(i.time("embed web font"),yield qt(g,r),i.timeEnd("embed web font")),i.time("embed node"),De(g,r);const p=a.length;let E=0;const b=()=>C(this,null,function*(){for(;;){const S=a.pop();if(!S)break;try{yield S}catch(T){r.log.warn("Failed to run task",T)}l==null||l(++E,p)}});l==null||l(E,p),yield Promise.all([...Array.from({length:4})].map(b)),i.timeEnd("embed node"),yield f==null?void 0:f(g);const w=Yt(g,r);return o&&w.insertBefore(o,w.children[0]),s&&w.insertBefore(s,w.children[0]),d&&Ne(r),yield h==null?void 0:h(w),w})}function Yt(e,t){const{width:r,height:n}=t,i=fe(r,n,e.ownerDocument),a=i.ownerDocument.createElementNS(i.namespaceURI,"foreignObject");return a.setAttributeNS(null,"x","0%"),a.setAttributeNS(null,"y","0%"),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.append(e),i.appendChild(a),i}function Q(e,t){return C(this,null,function*(){var s;const r=yield k(e,t),n=yield _e(r),i=de(n,r.isEnable("removeControlCharacter"));r.autoDestruct||(r.svgStyleElement=be(r.ownerDocument),r.svgDefsElement=(s=r.ownerDocument)==null?void 0:s.createElementNS(K,"defs"),r.svgStyles.clear());const a=_(i,n.ownerDocument);return yield yt(a,r)})}function Jt(e,t){return C(this,null,function*(){const r=yield k(e,t),{log:n,type:i,quality:a,dpi:s}=r,o=yield Q(r);n.time("canvas to blob");const c=yield ft(o,i,a);if(["image/png","image/jpeg"].includes(i)&&s){const u=yield mt(c.slice(0,33));let l=new Uint8Array(u);return i==="image/png"?l=ae(l,s):i==="image/jpeg"&&(l=v(l,s)),n.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:i})}return n.timeEnd("canvas to blob"),c})}function x(e,t){return C(this,null,function*(){const r=yield k(e,t),{log:n,quality:i,type:a,dpi:s}=r,o=yield Q(r);n.time("canvas to data url");let c=o.toDataURL(a,i);if(["image/png","image/jpeg"].includes(a)&&s&&ie&&Xe){const[u,l]=c.split(",");let d=0,m=!1;if(a==="image/png"){const w=Ve(l);w>=0?(d=Math.ceil((w+28)/3)*4,m=!0):d=33/3*4}else a==="image/jpeg"&&(d=18/3*4);const f=l.substring(0,d),h=l.substring(d),g=window.atob(f),p=new Uint8Array(g.length);for(let w=0;w<p.length;w++)p[w]=g.charCodeAt(w);const E=a==="image/png"?ae(p,s,m):v(p,s),b=window.btoa(String.fromCharCode(...E));c=[u,",",b,h].join("")}return n.timeEnd("canvas to data url"),c})}function Fe(e,t){return C(this,null,function*(){const r=yield k(e,t),{width:n,height:i,ownerDocument:a}=r,s=yield x(r),o=fe(n,i,a),c=o.ownerDocument.createElementNS(o.namespaceURI,"image");return c.setAttributeNS(null,"href",s),c.setAttributeNS(null,"height","100%"),c.setAttributeNS(null,"width","100%"),o.appendChild(c),de(o,r.isEnable("removeControlCharacter"))})}function Kt(e,t){return C(this,null,function*(){const r=yield k(e,t),{ownerDocument:n,width:i,height:a,scale:s,type:o}=r,c=o==="image/svg+xml"?yield Fe(r):yield x(r),u=_(c,n);return u.width=Math.floor(i*s),u.height=Math.floor(a*s),u.style.width=`${i}px`,u.style.height=`${a}px`,u})}function Qt(e,t){return C(this,null,function*(){return x(yield k(e,M(D({},t),{type:"image/jpeg"})))})}function Zt(e,t){return C(this,null,function*(){const r=yield k(e,t),n=yield Q(r);return n.getContext("2d").getImageData(0,0,n.width,n.height).data})}function er(e,t){return C(this,null,function*(){return x(yield k(e,M(D({},t),{type:"image/png"})))})}function tr(e,t){return C(this,null,function*(){return x(yield k(e,M(D({},t),{type:"image/webp"})))})}y.createContext=ye,y.destroyContext=Ne,y.domToBlob=Jt,y.domToCanvas=Q,y.domToDataUrl=x,y.domToForeignObjectSvg=_e,y.domToImage=Kt,y.domToJpeg=Qt,y.domToPixel=Zt,y.domToPng=er,y.domToSvg=Fe,y.domToWebp=tr,y.loadMedia=L,y.waitUntilLoad=me,Object.defineProperty(y,Symbol.toStringTag,{value:"Module"})});

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/vendor/modern-screenshot.js:", qnaErr); }
;try {
// Returns the live preview canvas element inside the iframe, at its
// natural (unscaled) size. The zoom transform lives on the parent .preview-frame-wrap,
// not inside the iframe, so this node is always the true export size - whatever that size is.
// Pair it with getPreviewCanvasSize(node); never assume 1080x1350.
function getPreviewCanvasNode() {
  const frame = document.getElementById('previewFrame');
  const doc = frame && (frame.contentDocument || (frame.contentWindow && frame.contentWindow.document));
  const node = doc && (doc.getElementById('canvas') || doc.getElementById('generatedCanvas') || doc.getElementById('infographicCanvas') || doc.querySelector('.canvas'));
  if (!node) throw new Error('Preview is not ready yet — wait for it to load, then try again.');
  return node;
}

;if (typeof getPreviewCanvasNode === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getPreviewCanvasNode')) window.getPreviewCanvasNode = getPreviewCanvasNode; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-preview-canvas-node.js:", qnaErr); }
;try {
// The export size must come from the preview node itself, never from a constant.
//
// Every export method used to hardcode 1080x1350 - the post aspect. That silently cropped or
// letterboxed any template with a different canvas: the 1080x1080 match cards exported as portrait
// with the bottom third empty, even though the preview was correct. The node inside the iframe is
// always at its true, unscaled export size (the zoom transform lives on the parent wrapper), so its
// own box IS the answer.
//
// Falls back to 1080x1350 only if the node reports nothing, so the eight built-in post templates
// behave exactly as before.
function getPreviewCanvasSize(node) {
  const width = (node && (node.offsetWidth || node.clientWidth)) || 0;
  const height = (node && (node.offsetHeight || node.clientHeight)) || 0;
  return {
    width: width > 0 ? Math.round(width) : 1080,
    height: height > 0 ? Math.round(height) : 1350
  };
}

if (typeof window !== 'undefined') {
  window.getPreviewCanvasSize = getPreviewCanvasSize;
  if (!window.QNA) window.QNA = {};
  window.QNA.getPreviewCanvasSize = getPreviewCanvasSize;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { getPreviewCanvasSize };
}

;if (typeof getPreviewCanvasSize === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getPreviewCanvasSize')) window.getPreviewCanvasSize = getPreviewCanvasSize; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-preview-canvas-size.js:", qnaErr); }
;try {
function getQatarDateKey(date = new Date()) {
  const qatarDate = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Qatar' }));
  const month = String(qatarDate.getMonth() + 1).padStart(2, '0');
  const day = String(qatarDate.getDate()).padStart(2, '0');
  return `${qatarDate.getFullYear()}-${month}-${day}`;
}

window.QNA = window.QNA || {};
window.QNA.getQatarDateKey = getQatarDateKey;

;if (typeof getQatarDateKey === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getQatarDateKey')) window.getQatarDateKey = getQatarDateKey; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-qatar-date-key.js:", qnaErr); }
;try {
function formatDateKeyWithMonthName(dateKey) {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const match = String(dateKey || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return String(dateKey || '');
  const year = match[1];
  const monthIndex = Math.max(0, Math.min(11, parseInt(match[2], 10) - 1));
  const day = String(parseInt(match[3], 10));
  return `${day} ${monthNames[monthIndex]} ${year}`;
}

window.QNA = window.QNA || {};
window.QNA.formatDateKeyWithMonthName = formatDateKeyWithMonthName;

;if (typeof formatDateKeyWithMonthName === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'formatDateKeyWithMonthName')) window.formatDateKeyWithMonthName = formatDateKeyWithMonthName; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/format-date-key-with-month-name.js:", qnaErr); }
;try {
function confirmExportDateIsCurrent({ pickedDate, dateOffset, dateInputValue, refreshToday }) {
  // «مواقيت الصلاة» is meant for another day (tomorrow by default); its date follows the prayer date.
  if (window.state && window.state.template === 'infographic-prayer-times') return true;
  const todayKey = window.QNA.getQatarDateKey ? window.QNA.getQatarDateKey() : '';

  if (!pickedDate && Number(dateOffset || 0) === 0) {
    if (typeof refreshToday === 'function') refreshToday();
    return true;
  }

  const selectedKey = pickedDate || dateInputValue || '';
  if (!todayKey || !selectedKey || selectedKey === todayKey) return true;
  const formatDate = window.QNA.formatDateKeyWithMonthName || (value => value);

  return window.confirm(
    'تاريخ المنشور لا يطابق تاريخ اليوم.\n\n' +
    `تاريخ اليوم: ${formatDate(todayKey)}\n` +
    `التاريخ المختار: ${formatDate(selectedKey)}\n\n` +
    'هل تريد المتابعة بهذا التاريخ؟'
  );
}

window.QNA = window.QNA || {};
window.QNA.confirmExportDateIsCurrent = confirmExportDateIsCurrent;

;if (typeof confirmExportDateIsCurrent === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'confirmExportDateIsCurrent')) window.confirmExportDateIsCurrent = confirmExportDateIsCurrent; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/confirm-export-date-is-current.js:", qnaErr); }
;try {
function refreshCurrentDateWhenDayChanges({ shouldRefresh, refreshToday, intervalMs = 60000 }) {
  if (typeof shouldRefresh !== 'function' || typeof refreshToday !== 'function') return;

  let lastDateKey = window.QNA.getQatarDateKey ? window.QNA.getQatarDateKey() : '';

  const check = () => {
    const currentDateKey = window.QNA.getQatarDateKey ? window.QNA.getQatarDateKey() : '';
    if (!currentDateKey || currentDateKey === lastDateKey) return;
    lastDateKey = currentDateKey;
    if (shouldRefresh()) refreshToday();
  };

  setInterval(check, intervalMs);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) check();
  });
  window.addEventListener('focus', check);
}

window.QNA = window.QNA || {};
window.QNA.refreshCurrentDateWhenDayChanges = refreshCurrentDateWhenDayChanges;

;if (typeof refreshCurrentDateWhenDayChanges === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'refreshCurrentDateWhenDayChanges')) window.refreshCurrentDateWhenDayChanges = refreshCurrentDateWhenDayChanges; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/refresh-current-date-when-day-changes.js:", qnaErr); }
;try {
function getBrowserVersionInfo() {
  const ua = navigator.userAgent || '';
  const platform = navigator.userAgentData && navigator.userAgentData.platform
    ? navigator.userAgentData.platform
    : navigator.platform || '';
  const brands = navigator.userAgentData && Array.isArray(navigator.userAgentData.brands)
    ? navigator.userAgentData.brands.map(item => `${item.brand} ${item.version}`).join(', ')
    : '';

  const rules = [
    ['Edge', /Edg\/(\d+(?:\.\d+)?)/],
    ['Chrome', /Chrome\/(\d+(?:\.\d+)?)/],
    ['Firefox', /Firefox\/(\d+(?:\.\d+)?)/],
    ['Safari', /Version\/(\d+(?:\.\d+)?).*Safari/]
  ];

  let name = 'Unknown';
  let version = '';
  for (const [candidateName, pattern] of rules) {
    const match = ua.match(pattern);
    if (match) {
      name = candidateName;
      version = match[1] || '';
      break;
    }
  }

  const major = parseInt(String(version).split('.')[0], 10) || 0;
  const isChromium = name === 'Chrome' || name === 'Edge' || /Chromium/i.test(ua);
  const summary = `${name}${version ? ` ${version}` : ''}${platform ? ` · ${platform}` : ''}`;

  return {
    browserName: name,
    browserVersion: version,
    browserMajor: major,
    browserPlatform: platform,
    browserBrands: brands,
    browserIsChromium: isChromium,
    browserSummary: summary,
    userAgent: ua
  };
}

window.QNA = window.QNA || {};
window.QNA.getBrowserVersionInfo = getBrowserVersionInfo;

;if (typeof getBrowserVersionInfo === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getBrowserVersionInfo')) window.getBrowserVersionInfo = getBrowserVersionInfo; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-browser-version-info.js:", qnaErr); }
;try {
// Waits until every layout-visible image inside the preview iframe has fully
// decoded (pixels ready), bounded by a deadline so an export can never hang.
// Fixes blank/misaligned exports on slow connections: the iframe document can
// report readyState "complete" while the user photo (injected by template JS
// after load) is still downloading.
window.QNA = window.QNA || {};

window.QNA.waitForPreviewImages = async function waitForPreviewImages(previewFrame, timeoutMs = 8000) {
  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  if (!doc) return { ok: true, pending: 0 };

  const isLoaded = (img) => img.complete && img.naturalWidth > 0;
  const inLayout = (img) => img.getClientRects().length > 0;
  const images = Array.from(doc.images || []).filter(img => img.src && inLayout(img));
  const deadline = Date.now() + timeoutMs;
  const shortWait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  await Promise.all(images.map(async (img) => {
    while (!isLoaded(img) && Date.now() < deadline) {
      if (typeof img.decode === 'function') {
        try {
          await Promise.race([img.decode(), shortWait(250)]);
        } catch (_) {
          await shortWait(150); // decode() rejects while still loading or on broken src
        }
      } else {
        await shortWait(150);
      }
    }
  }));

  const pending = images.filter(img => !isLoaded(img)).length;
  return { ok: pending === 0, pending };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/wait-for-preview-images.js:", qnaErr); }
;try {
// Blank-export guard: if the post is supposed to contain a user photo but the
// preview iframe's #userPhoto has not finished loading, throw a clear bilingual
// error instead of silently exporting a post with a missing image.
window.QNA = window.QNA || {};

window.QNA.assertPreviewImageReady = function assertPreviewImageReady(previewFrame, expectedImageUrl, lang = 'en') {
  if (!expectedImageUrl) return;
  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  if (!doc) return;
  const photo = doc.getElementById('userPhoto');
  if (!photo) return; // template without a user photo element
  const ready = photo.src && photo.complete && photo.naturalWidth > 0;
  if (!ready) {
    throw new Error(lang === 'ar'
      ? 'الصورة لم تكتمل التحميل بعد — أعد محاولة التصدير'
      : 'The image has not finished loading yet — please retry the export');
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/assert-preview-image-ready.js:", qnaErr); }
;try {
// Waits for `count` animation frames on `win` when the editor tab is visible,
// while falling back cleanly (synchronous layout flush + unthrottled MessageChannel
// task turn) whenever the tab is in the background (`document.hidden`) or becomes
// hidden/occluded mid-export — preventing Chrome's 0-fps background `requestAnimationFrame`
// suspension from freezing multi-image exports when staff switch tabs.
window.QNA = window.QNA || {};

window.QNA.waitExportAnimationFrames = function waitExportAnimationFrames(win, count = 2) {
  const targetWin = (win && typeof win === 'object') ? win : window;
  const frames = Math.max(0, Math.floor(Number(count) || 0));
  if (frames <= 0) return Promise.resolve();

  const topDoc = (typeof document !== 'undefined' && document) ? document : null;
  let frameDoc = null;
  try {
    frameDoc = (targetWin && targetWin.document) ? targetWin.document : null;
  } catch (_) {
    frameDoc = null;
  }

  const isHiddenNow = () => Boolean(
    (topDoc && (topDoc.hidden || topDoc.visibilityState === 'hidden'))
    || (frameDoc && (frameDoc.hidden || frameDoc.visibilityState === 'hidden'))
  );

  const flushLayout = () => {
    try {
      if (frameDoc && frameDoc.documentElement) void frameDoc.documentElement.offsetHeight;
      const canvasEl = frameDoc && frameDoc.getElementById && frameDoc.getElementById('canvas');
      if (canvasEl) void canvasEl.offsetHeight;
      if (topDoc && topDoc.documentElement) void topDoc.documentElement.offsetHeight;
    } catch (_) {}
  };

  const yieldTaskTurn = (cb) => {
    if (typeof MessageChannel === 'function') {
      try {
        const channel = new MessageChannel();
        channel.port1.onmessage = () => {
          channel.port1.onmessage = null;
          cb();
        };
        channel.port2.postMessage(0);
        return;
      } catch (_) {}
    }
    setTimeout(cb, 0);
  };

  const finishHidden = (remainingTurns, done) => {
    flushLayout();
    const nextTurn = (left) => {
      if (left <= 0) {
        flushLayout();
        done();
        return;
      }
      yieldTaskTurn(() => {
        flushLayout();
        nextTurn(left - 1);
      });
    };
    nextTurn(Math.max(1, remainingTurns));
  };

  if (isHiddenNow()) {
    return new Promise((resolve) => {
      finishHidden(frames, resolve);
    });
  }

  return new Promise((resolve) => {
    let settled = false;
    let rafId = null;
    let rafOwner = targetWin;
    let fallbackTimer = null;
    let remainingFrames = frames;

    const cancelPendingRaf = () => {
      if (rafId === null) return;
      try {
        const caf = (rafOwner && typeof rafOwner.cancelAnimationFrame === 'function')
          ? rafOwner.cancelAnimationFrame.bind(rafOwner)
          : (typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame : null);
        if (caf) caf(rafId);
      } catch (_) {}
      rafId = null;
    };

    const cleanup = () => {
      cancelPendingRaf();
      if (fallbackTimer !== null) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      if (topDoc && typeof topDoc.removeEventListener === 'function') {
        topDoc.removeEventListener('visibilitychange', onVisibilityChange);
      }
    };

    const settle = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve();
    };

    const onVisibilityChange = () => {
      if (settled || !isHiddenNow()) return;
      cancelPendingRaf();
      if (fallbackTimer !== null) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      finishHidden(remainingFrames, settle);
    };

    if (topDoc && typeof topDoc.addEventListener === 'function') {
      topDoc.addEventListener('visibilitychange', onVisibilityChange);
    }

    // Also guard against OS window minimization / occlusion where Chrome pauses RAF
    // without toggling document.hidden: normal 2 frames take ~33ms, so 180ms+ never fires on normal visible tabs.
    fallbackTimer = setTimeout(() => {
      if (settled) return;
      cancelPendingRaf();
      finishHidden(1, settle);
    }, Math.max(180, frames * 90));

    const scheduleRaf = (cb) => {
      try {
        if (targetWin && typeof targetWin.requestAnimationFrame === 'function') {
          rafOwner = targetWin;
          return targetWin.requestAnimationFrame(cb);
        }
      } catch (_) {}
      if (typeof requestAnimationFrame === 'function') {
        rafOwner = window;
        return requestAnimationFrame(cb);
      }
      return null;
    };

    const step = () => {
      if (settled) return;
      if (isHiddenNow()) {
        finishHidden(remainingFrames, settle);
        return;
      }
      if (remainingFrames <= 0) {
        settle();
        return;
      }
      rafId = scheduleRaf(() => {
        rafId = null;
        remainingFrames -= 1;
        step();
      });
      if (rafId === null) {
        finishHidden(remainingFrames, settle);
      }
    };

    step();
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/wait-export-animation-frames.js:", qnaErr); }
;try {
async function preparePreviewForExport(previewFrame, syncPreview) {
  const waitFrames = (win, count = 2) => {
    if (window.QNA && typeof window.QNA.waitExportAnimationFrames === 'function') {
      return window.QNA.waitExportAnimationFrames(win, count);
    }
    return new Promise(resolve => {
      const next = remaining => {
        if (remaining <= 0) return resolve();
        (win.requestAnimationFrame || requestAnimationFrame)(() => next(remaining - 1));
      };
      next(count);
    });
  };

  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch (_) {}
  }

  if (typeof syncPreview === 'function') syncPreview();

  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  if (win && win.QNA && typeof win.QNA.ready === 'function') {
    try { await win.QNA.ready(); } catch (_) {}
  }
  if (doc && doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) {}
  }

  // Wait for the preview images (user photo, logos, backgrounds) to fully
  // decode before the final text sync, so the headline justification measures
  // the settled layout. Bounded deadline — this can never hang an export.
  if (window.QNA && typeof window.QNA.waitForPreviewImages === 'function') {
    try { await window.QNA.waitForPreviewImages(previewFrame, 8000); } catch (_) {}
  }

  if (typeof syncPreview === 'function') syncPreview();

  const headline = doc && doc.getElementById('headline');
  if (headline) {
    headline.style.transform = 'translateZ(0)';
    void headline.offsetHeight;
  }

  await waitFrames(win || window, 2);
}

window.QNA = window.QNA || {};
window.QNA.preparePreviewForExport = preparePreviewForExport;

;if (typeof preparePreviewForExport === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'preparePreviewForExport')) window.preparePreviewForExport = preparePreviewForExport; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/prepare-preview-for-export.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.requiresEditorPassword = (name, email) => {
  const normName = String(name || '').replace(/\s+/g, ' ').trim();
  const cleanEmail = String(email || '').replace(/[\r\n\t\s<>]+/g, '').trim().toLowerCase();
  // v3.14.246: on the cloud «Admin TEST» opens with the admin's password (its e-mail is no secret); local server: as before
  if (normName === 'Admin TEST' || cleanEmail === 'admintest@qna.org.qa') {
    return Boolean(window.QNA.isCloudServer) || (typeof location !== 'undefined' && /(^|\.)onrender\.com$/.test(String(location.hostname || '')));
  }
  return cleanEmail === 'h.hussein@qna.org.qa' || normName === 'ADMIN حسن العبيدي' || normName === 'حسن العبيدي' || normName === 'حسن قاسم العبيدي';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/requires-editor-password.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.autoReauthenticateEditorProfile = async function autoReauthenticateEditorProfile(stored) {
  if (!stored || !stored.name) return null;
  try {
    const res = await fetch('/api/editor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: stored.name,
        email: stored.email || '',
        password: stored.password || ''
      })
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    if (data && data.known) {
      return data;
    }
  } catch (err) {
    console.warn('Auto re-authentication failed:', err);
  }
  return null;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/auto-reauthenticate-editor-profile.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.isSportsEditor = (name, email) => {
  const cleanName = String(name || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const cleanMail = String(email || '').replace(/\s+/g, '').trim().toLowerCase();
  
  // v3.14.246: matched by name only — no staff e-mails in files anyone can download (sign-in guarantees the listed name)

  if (cleanName === 'admin test' || cleanMail === 'admintest@qna.org.qa') {
    const selectedCat = (sessionStorage.getItem('qnaSelectedCategoryId') || '').toLowerCase();
    return selectedCat === 'sports';
  }

  const categories = window.QNA.fixedEditorNameCategories || [];
  const sportsCategory = categories.find(cat => cat.id === 'sports');
  if (!sportsCategory || !sportsCategory.names) return false;

  return sportsCategory.names.some(sportsName => {
    const sName = String(sportsName).replace(/\s+/g, ' ').trim().toLowerCase();
    if (sName === 'admin test') return false;
    return sName === cleanName || (cleanName && (cleanName.includes(sName) || sName.includes(cleanName)));
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/is-sports-editor.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.getDefaultTemplateForEditor = (profile) => {
  if (!profile || !profile.name) return 'new-templates-51-general-intl';
  if (window.QNA.isSportsEditor && window.QNA.isSportsEditor(profile.name, profile.email)) {
    return 'new-templates-51-sports';
  }
  return 'new-templates-51-general-intl';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-default-template-for-editor.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.applySportsDefaultTemplate = (profile, state, templateSelect, loadTemplateRules) => {
  if (!profile || !profile.name) return false;
  const isSports = window.QNA.isSportsEditor && window.QNA.isSportsEditor(profile.name, profile.email);
  
  if (isSports) {
    if (!state.template || state.template === 'new-templates-51-general-intl' || state.template === 'post' || state.template === 'new-templates-51') {
      state.template = 'new-templates-51-sports';
      if (templateSelect) templateSelect.value = 'new-templates-51-sports';
      if (typeof loadTemplateRules === 'function') loadTemplateRules('new-templates-51-sports');
      return true;
    }
  } else {
    if (!state.template || state.template === 'new-templates-51-sports' || state.template === 'new-templates-51') {
      state.template = 'new-templates-51-general-intl';
      if (templateSelect) templateSelect.value = 'new-templates-51-general-intl';
      if (typeof loadTemplateRules === 'function') loadTemplateRules('new-templates-51-general-intl');
      return true;
    }
  }
  return false;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-sports-default-template.js:", qnaErr); }
;try {
function getCloudDailyConfirmationKey(date = new Date(), resetHour = 7) {
  const qatarDate = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Qatar' }));
  if (qatarDate.getHours() < resetHour) {
    qatarDate.setDate(qatarDate.getDate() - 1);
  }
  const month = String(qatarDate.getMonth() + 1).padStart(2, '0');
  const day = String(qatarDate.getDate()).padStart(2, '0');
  return `${qatarDate.getFullYear()}-${month}-${day}`;
}

window.QNA = window.QNA || {};
window.QNA.getCloudDailyConfirmationKey = getCloudDailyConfirmationKey;

;if (typeof getCloudDailyConfirmationKey === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getCloudDailyConfirmationKey')) window.getCloudDailyConfirmationKey = getCloudDailyConfirmationKey; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-cloud-daily-confirmation-key.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.clampMainTextYOffset = function clampMainTextYOffset(value) {
  const raw = parseInt(value, 10);
  const safe = Number.isFinite(raw) ? raw : 0;
  return Math.max(-50, Math.min(200, safe));
};


; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/clamp-main-text-y-offset.js:", qnaErr); }
//# sourceMappingURL=/sos-qna-editor/public/__bundle/editor-features-1.js.map?v=bcc674766cce