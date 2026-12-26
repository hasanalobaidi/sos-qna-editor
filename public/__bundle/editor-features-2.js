;try {
window.QNA = window.QNA || {};

window.QNA.getMainTextPlatformOffset = function getMainTextPlatformOffset() {
  const platform = String(
    (navigator.userAgentData && navigator.userAgentData.platform) ||
    navigator.platform ||
    navigator.userAgent ||
    ''
  ).toLowerCase();
  return platform.includes('win') ? 7 : 0;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-main-text-platform-offset.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.captureTemplateLayoutSettings = function captureTemplateLayoutSettings(currentState) {
  return {
    photoHeight: currentState.photoHeight,
    photoBaseHeight: currentState.photoBaseHeight,
    picScale: currentState.picScale,
    imageY: currentState.imageY,
    imageX: currentState.imageX,
    textGap: currentState.textGap,
    textSize: currentState.textSize,
    headlineYOffset: currentState.headlineYOffset,
    t2Size: currentState.t2Size,
    t2YOffset: currentState.t2YOffset,
    t2Hide: currentState.t2Hide,
    logoMode: currentState.logoMode,
    logoVariant: currentState.logoVariant,
    imageFormatVerified: currentState.imageFormatVerified,
    imageFormatKind: currentState.imageFormatKind
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/capture-template-layout-settings.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.applyTemplateLayoutSettings = function applyTemplateLayoutSettings(settings, setters) {
  if (!settings || !setters) return false;
  setters.setPhotoHeight(settings.photoHeight);
  if (typeof settings.photoBaseHeight === 'number') {
    window.state.photoBaseHeight = settings.photoBaseHeight;
  }
  setters.setPicScale(settings.picScale);
  setters.setImageY(settings.imageY);
  setters.setImageX(settings.imageX);
  setters.setTextGap(settings.textGap);
  setters.setTextSize(settings.textSize);
  setters.setHeadlineYOffset(settings.headlineYOffset);
  setters.setT2Size(settings.t2Size);
  setters.setT2YOffset(settings.t2YOffset);
  setters.setT2Hide(settings.t2Hide);
  window.state.logoMode = !!settings.logoMode;
  window.state.logoVariant = settings.logoVariant || window.state.logoVariant || 'anabi';
  window.state.imageFormatVerified = !!settings.imageFormatVerified;
  window.state.imageFormatKind = settings.imageFormatKind || window.state.imageFormatKind || '';
  if (typeof setters.setLogoVariantState === 'function') {
    setters.setLogoVariantState(window.state.logoVariant);
  }
  if (typeof setters.applyTemplateUi === 'function') {
    setters.applyTemplateUi();
  }
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-template-layout-settings.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.resolveTemplateLayoutTransition = function resolveTemplateLayoutTransition(options) {
  const fromTemplate = String(options && options.fromTemplate ? options.fromTemplate : '');
  const toTemplate = String(options && options.toTemplate ? options.toTemplate : '');
  const hasLast51Layout = !!(options && options.hasLast51Layout);
  const family51 = [
    'new-templates-51-local',
    'new-templates-51-general-intl',
    'new-templates-51-economy',
    'new-templates-51-culture',
    'new-templates-51-sports',
    'new-templates-51-tech',
    'new-templates-51-misc',
    'new-templates-51-gray'
  ];
  const amirFamily = ['amir-post', 'amir-post-grey'];
  const from51 = family51.includes(fromTemplate);
  const to51 = family51.includes(toTemplate);
  const fromAmir = amirFamily.includes(fromTemplate);
  const toAmir = amirFamily.includes(toTemplate);
  const layoutMode = options && options.state && options.state.logoMode ? 'white_logo' : 'normal_image';

  if (from51 && to51) {
    return {
      action: 'preserve_current',
      savePrevious51Layout: true,
      layoutSettingsPreserved: true,
      reason: 'same_51_family',
      layoutMode
    };
  }

  if (fromAmir && toAmir) {
    return {
      action: 'preserve_current',
      savePrevious51Layout: false,
      layoutSettingsPreserved: true,
      reason: 'same_amir_family',
      layoutMode
    };
  }

  if (from51 && toAmir) {
    return {
      action: 'reset_to_target_template',
      savePrevious51Layout: true,
      layoutSettingsPreserved: false,
      reason: 'switched_to_amir_layout',
      layoutMode
    };
  }

  if (fromAmir && to51 && hasLast51Layout) {
    return {
      action: 'restore_last_51',
      savePrevious51Layout: false,
      layoutSettingsPreserved: true,
      reason: 'returned_to_51_family',
      layoutMode
    };
  }

  return {
    action: 'reset_to_target_template',
    savePrevious51Layout: from51,
    layoutSettingsPreserved: false,
    reason: 'different_template_family',
    layoutMode
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/resolve-template-layout-transition.js:", qnaErr); }
;try {
// Detects whether an image is a logo with a white (or transparent) background.
window.QNA = window.QNA || {};

window.QNA.detectLogoWithWhiteBackground = async function detectLogoWithWhiteBackground(imageSource) {
  if (!imageSource) return false;

  try {
    let img;
    if (typeof imageSource === 'string') {
      img = new Image();
      img.crossOrigin = 'Anonymous';
      await new Promise((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image failed to load'));
        img.src = imageSource;
      });
    } else if ((typeof HTMLImageElement !== 'undefined' && imageSource instanceof HTMLImageElement) || (imageSource && imageSource.tagName === 'IMG')) {
      if (imageSource.naturalWidth > 0) {
        img = imageSource;
      } else {
        await new Promise((resolve, reject) => {
          imageSource.addEventListener('load', () => resolve(), { once: true });
          imageSource.addEventListener('error', () => reject(new Error('Image element failed to load')), { once: true });
        });
        img = imageSource;
      }
    } else if ((typeof HTMLCanvasElement !== 'undefined' && imageSource instanceof HTMLCanvasElement) || (imageSource && typeof imageSource.getContext === 'function')) {
      img = imageSource;
    } else {
      return false;
    }

    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    if (!width || !height) return false;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    ctx.drawImage(img, 0, 0);

    // 1. Sample border pixels along all 4 edges
    const samplesPerEdge = 20;
    const inset = Math.max(1, Math.min(20, Math.floor(Math.min(width, height) / 20)));
    const borderPoints = [];

    for (let i = 1; i <= samplesPerEdge; i++) {
      const x = Math.round((i * (width - 1)) / (samplesPerEdge + 1));
      const y = Math.round((i * (height - 1)) / (samplesPerEdge + 1));
      borderPoints.push(
        [x, inset],
        [x, height - 1 - inset],
        [inset, y],
        [width - 1 - inset, y]
      );
    }

    let whiteBorderCount = 0;
    for (let i = 0; i < borderPoints.length; i++) {
      const [pxX, pxY] = borderPoints[i];
      const pixel = ctx.getImageData(pxX, pxY, 1, 1).data;
      const r = pixel[0];
      const g = pixel[1];
      const b = pixel[2];
      const a = pixel[3];
      // Transparent or bright white border pixel
      if (a < 20 || (r > 235 && g > 235 && b > 235)) {
        whiteBorderCount++;
      }
    }

    const isWhiteBorder = (whiteBorderCount / borderPoints.length) > 0.85;
    if (!isWhiteBorder) return false;

    // 2. Scan inner center area (inner 80% width & height) for non-white logo content
    const sampleWidth = Math.floor(width * 0.8);
    const sampleHeight = Math.floor(height * 0.8);
    const startX = Math.floor(width * 0.1);
    const startY = Math.floor(height * 0.1);

    const centerData = ctx.getImageData(startX, startY, sampleWidth, sampleHeight).data;
    let hasLogoContent = false;
    for (let i = 0; i < centerData.length; i += 40) {
      const r = centerData[i];
      const g = centerData[i + 1];
      const b = centerData[i + 2];
      const a = centerData[i + 3];
      if (a > 50 && (r < 220 || g < 220 || b < 220)) {
        hasLogoContent = true;
        break;
      }
    }

    return hasLogoContent;
  } catch (err) {
    console.warn('detectLogoWithWhiteBackground error:', err);
    return false;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/detect-logo-with-white-background.js:", qnaErr); }
;try {
// Applies 51-template specific Logo Mode settings.
window.QNA = window.QNA || {};

window.QNA.apply51LogoModeSettings = async function apply51LogoModeSettings(options) {
  const state = options && options.state ? options.state : window.state;
  if (!state) return false;

  const templateId = String(options && options.templateId ? options.templateId : state.template || '');
  const is51 = templateId.startsWith('new-templates-51');
  if (!is51) return false;

  state.logoMode = true;
  state.imageFormatVerified = true;
  state.imageFormatKind = 'white-logo';
  state.pendingLowHeightWarning = false;

  const section = templateId.replace('new-templates-51-', '');
  state.logoVariant = (section === 'gray') ? 'white' : 'anabi';

  if (options && typeof options.setLogoVariantState === 'function') {
    options.setLogoVariantState(state.logoVariant);
  }

  // If the image is not yet fixed to Full HD 1920x1080 canvas for 51 templates,
  // invoke fixLogoImage to format the 200px safe zones if available.
  const imageUrl = String(state.imageUrl || '');
  const isAlreadyFixed = imageUrl.includes('fixed_logo_') || (state.imageWidth === 1920 && state.imageHeight === 1080);
  if (!isAlreadyFixed && options && typeof options.fixLogoImage === 'function' && imageUrl) {
    try {
      await options.fixLogoImage();
    } catch (err) {
      console.warn('apply51LogoModeSettings fixLogoImage error:', err);
    }
  }

  if (options && typeof options.applyTemplateUi === 'function') {
    options.applyTemplateUi();
  }
  if (options && typeof options.syncPreview === 'function') {
    options.syncPreview();
  }

  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-51-logo-mode-settings.js:", qnaErr); }
;try {
// Coordinates logo detection and applies template-specific logo/default mode on template switch.
window.QNA = window.QNA || {};

window.QNA.syncLogoModeOnTemplateSwitch = async function syncLogoModeOnTemplateSwitch(options) {
  const state = options && options.state ? options.state : window.state;
  if (!state) return { isLogo: false, logoMode: false };

  const toTemplate = String(options && options.toTemplate ? options.toTemplate : state.template || '');
  const isTo51 = toTemplate.startsWith('new-templates-51');
  const isToUnLogo = (window.QNA && typeof window.QNA.isUnLogoSupportingTemplate === 'function')
    ? window.QNA.isUnLogoSupportingTemplate(toTemplate)
    : (toTemplate === 'un-news-blue' || toTemplate === 'un-ameer-post');
  const isToAmir = window.QNA && typeof window.QNA.isAmirLogoCenteringTemplate === 'function'
    && window.QNA.isAmirLogoCenteringTemplate(toTemplate);

  const imageUrl = state.imageUrl;
  if (!imageUrl) {
    state.logoMode = false;
    return { isLogo: false, logoMode: false };
  }

  // Detect whether the current image is a logo with a white (or transparent) background
  let isLogo = false;
  if (window.QNA && typeof window.QNA.detectLogoWithWhiteBackground === 'function') {
    const thumb = options && options.thumb;
    const imageSource = (thumb && thumb.naturalWidth > 0) ? thumb : imageUrl;
    isLogo = await window.QNA.detectLogoWithWhiteBackground(imageSource);
  }

  if (!isLogo) {
    // Regular photographic image: always apply Default Mode
    state.logoMode = false;
    state.imageFormatKind = 'regular-image';
    state.imageFormatVerified = true;
    if (toTemplate === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(toTemplate) : toTemplate === 'un-news-blue')) { // v3.13.45 + New Post Template
      state.textSize = 12;
    }
    return { isLogo: false, logoMode: false };
  }

  // Logo with white background detected: apply mode based on destination template type
  if (isTo51) {
    if (window.QNA && typeof window.QNA.apply51LogoModeSettings === 'function') {
      await window.QNA.apply51LogoModeSettings({
        state,
        templateId: toTemplate,
        fixLogoImage: options && options.fixLogoImage,
        setLogoVariantState: options && options.setLogoVariantState,
        applyTemplateUi: options && options.applyTemplateUi,
        syncPreview: options && options.syncPreview
      });
    } else {
      state.logoMode = true;
      state.imageFormatKind = 'white-logo';
      state.imageFormatVerified = true;
    }
    return { isLogo: true, logoMode: true };
  }

  if (isToUnLogo) {
    if (window.QNA && typeof window.QNA.applyUnLogoModeSettings === 'function') {
      window.QNA.applyUnLogoModeSettings({
        state,
        applyTemplateUi: options && options.applyTemplateUi,
        syncPreview: options && options.syncPreview
      });
    } else {
      state.logoMode = true;
      state.imageFormatKind = 'white-logo';
      state.imageFormatVerified = true;
      state.textSize = 12;
    }
    return { isLogo: true, logoMode: true };
  }

  if (isToAmir) {
    state.logoMode = true;
    state.imageFormatKind = 'white-logo';
    state.imageFormatVerified = true;
    state.pendingLowHeightWarning = false;
    return { isLogo: true, logoMode: true };
  }

  // «قوالب الموقع» general photo: logo mode (2/3 size); the logo is put on its white Full HD sheet first.
  if (typeof window.QNA.getWebsiteLogoSupport === 'function' && window.QNA.getWebsiteLogoSupport(toTemplate) === 'logo') {
    state.logoMode = true;
    state.imageFormatKind = 'white-logo';
    state.imageFormatVerified = true;
    state.pendingLowHeightWarning = false;
    if (!String(imageUrl).includes('fixed_logo_') && options && typeof options.fixLogoImage === 'function') await options.fixLogoImage();
    return { isLogo: true, logoMode: true };
  }

  // Destination template does not support logo mode (e.g. statement post)
  state.logoMode = false;
  return { isLogo: true, logoMode: false };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sync-logo-mode-on-template-switch.js:", qnaErr); }
;try {
function shouldAppendFilePickerImages(options = {}) {
  if (options.appendRequested) return true;
  if (options.isLogoTemplate) return false;
  if (options.source !== 'filePicker') return false;

  const hasExistingImage = Boolean(options.hasCurrentImage);
  const hasExistingQueue = Boolean(options.hasQueue);
  if (!hasExistingImage && !hasExistingQueue) return false;

  const ua = String(options.userAgent || '');
  const isAndroid = /Android/i.test(ua);
  return isAndroid;
}

;if (typeof shouldAppendFilePickerImages === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'shouldAppendFilePickerImages')) window.shouldAppendFilePickerImages = shouldAppendFilePickerImages; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/should-append-file-picker-images.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.uploadExportToServer = async function uploadExportToServer(blob, fileName, item, methodId, stamp, ext, state) {
  if (!blob) return '';
  // Infographics are saved by the infographics archive (routeArchiveExportUpload), never in the posts archive.
  if (String((item && item.template) || (state && state.template) || '').startsWith('infographic-')) return '';
  try {
    const formData = new FormData();
    formData.append('image', blob, fileName);
    formData.append('filename', fileName);
    
    // Package all metadata into a JSON object
    const metadata = {
      template: item.template || state.template,
      section: item.section || '',
      headline: item.headline || state.headline,
      date: item.date || state.date,
      photoHeight: item.photoHeight || state.photoHeight,
      picScale: item.picScale || state.picScale,
      imageY: item.imageY !== undefined ? item.imageY : state.imageY,
      imageX: item.imageX !== undefined ? item.imageX : state.imageX,
      textGap: item.textGap !== undefined ? item.textGap : state.textGap,
      textSize: item.textSize || state.textSize,
      headlineYOffset: item.headlineYOffset !== undefined ? item.headlineYOffset : state.headlineYOffset,
      t2Size: item.t2Size || state.t2Size,
      t2Text: document.getElementById('t2Input') ? document.getElementById('t2Input').value : '',
      t2YOffset: item.t2YOffset !== undefined ? item.t2YOffset : state.t2YOffset,
      t2Hide: item.t2Hide !== undefined ? item.t2Hide : state.t2Hide,
      qnaLogoXOffset: item.qnaLogoXOffset !== undefined ? item.qnaLogoXOffset : state.qnaLogoXOffset,
      qnaLogoHide: item.qnaLogoHide !== undefined ? item.qnaLogoHide : state.qnaLogoHide,
      logoVariant: state.logoVariant,
      logoMode: item.logoMode !== undefined ? item.logoMode : state.logoMode,
      secondary: Boolean(item && item.secondary),
      imageUrl: item.imageUrl || state.imageUrl,
      editorName: state.editorName || (window.QNA.editorProfile && window.QNA.editorProfile.name) || '',
      editorEmail: state.editorEmail || (window.QNA.editorProfile && window.QNA.editorProfile.email) || ''
    };
    
    formData.append('metadata', JSON.stringify(metadata));
    
    const uploadRes = await fetch('/api/archive/upload', {
      method: 'POST',
      body: formData
    });
    if (uploadRes.ok) {
      const uploadData = await uploadRes.json();
      return uploadData.savedUrl;
    }
  } catch (uploadErr) {
    console.error('Failed to upload export to server archive:', uploadErr);
  }
  return '';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/upload-export-to-server.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.58 — whether the export loop should ALSO upload the main post with uploadExportToServer.
//
// THE BUG (Hasan 2026-10-04: @QNAhtmlEditorBOT "sends 2 copies of each exported post"): for the
// main post, «تصدير / حفظ» uploaded the PNG twice - uploadExportToServer() and then
// saveExportToCloudArchive() - both to /api/archive/upload. Each upload logs 'png_exported', so
// the bot got two export events: the first became the post's photo message, the second found the
// post session already closed and sent a standalone «✅ Post exported» photo with the text.
// (The duplicate check did not catch it: the two uploads carry different metadata fields.)
//
// The cloud archive upload is the complete one (all fields, generated templates, languages, and a
// base64 fallback), so when it is available the main post goes through it ONCE. The old upload is
// used only when the cloud archive module did not load.
window.QNA.shouldUploadMainExportSeparately = function shouldUploadMainExportSeparately() {
  return !(window.QNA.cloudArchive && typeof window.QNA.cloudArchive.saveExport === 'function');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/should-upload-main-export-separately.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.60 — the editor's own identity for an activity log request: { editorName, editorEmail }.
//
// identityPayload() reads the sign-in form, which is EMPTY once the page was opened with a saved
// profile (the form is not shown again). So a log sent while the login session was missing
// (not signed in yet, cookie gone) reached the server with no name at all → the bot showed only
// the IP and the default section «القسم العربي». This adds the profile the page already knows:
// window.QNA.editorProfile, else the saved profile in localStorage. The server still prefers the
// signed-in session (resolve-activity-identity.js); this is only the fallback.
window.QNA.getActivityIdentity = function getActivityIdentity() {
  let profile = window.QNA.editorProfile || {};
  if (!profile.name && !profile.email) {
    try { profile = JSON.parse(localStorage.getItem('qnaEditorProfile') || '{}') || {}; } catch (_) { profile = {}; }
  }
  return {
    editorName: String(profile.name || '').trim(),
    editorEmail: String(profile.email || '').trim().toLowerCase()
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-activity-identity.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.waitForPreviewFrameReady = function waitForPreviewFrameReady(previewFrame, onReady, timeoutMs = 8000) {
  let settled = false;

  function isFrameReady() {
    try {
      const win = previewFrame && previewFrame.contentWindow;
      return !!(win && win.QNA && typeof win.QNA.setAll === 'function');
    } catch (e) {
      return false;
    }
  }

  function finish() {
    if (settled) return;
    settled = true;
    previewFrame.removeEventListener('load', handleLoad);
    clearTimeout(fallbackTimer);
    onReady();
  }

  function pollForQna(retries) {
    if (settled) return;
    if (isFrameReady()) { finish(); return; }
    if (retries <= 0) return; // fallback timer still covers this
    setTimeout(() => pollForQna(retries - 1), 50);
  }

  function handleLoad() {
    pollForQna(10);
  }

  // Always wait for the actual 'load' event rather than checking readiness up front:
  // right after previewFrame.src is reassigned, contentWindow still points at the OLD
  // document until navigation completes, so an immediate check would read stale state
  // (or, if the flag was cleared already, crash on referencing fallbackTimer before init).
  previewFrame.addEventListener('load', handleLoad);
  const fallbackTimer = setTimeout(finish, timeoutMs);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/wait-for-preview-frame-ready.js:", qnaErr); }
;try {
// v3.10.96 — a generated template (e.g. منشور الأمير على X) has no headline field, so the archive
// card title comes from its text. Whitespace is collapsed and the title is cut to 120 characters:
// the full post can be 3000 characters, far too long for archive cards, logs and Telegram notes.
window.QNA = window.QNA || {};
window.QNA.getArchiveHeadlineFromGeneratedFields = function getArchiveHeadlineFromGeneratedFields(generatedFields, maxLength = 120) {
  if (!generatedFields) return '';
  const raw = generatedFields.postText || generatedFields.statement || generatedFields.headline || '';
  const text = String(raw).replace(/\s+/g, ' ').trim();
  return text.length > maxLength ? text.slice(0, maxLength - 1).trimEnd() + '…' : text;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/get-archive-headline-from-generated-fields.js:", qnaErr); }
;try {
// v3.10.96 — Amir X posts auto-rendered BEFORE v3.10.96 have a PNG but no JSON. Give them just
// enough metadata for the ✏️ edit button. Their text was never saved, so legacyNoText tells the
// editor not to guess it (see handle-archived-amir-x-without-text.js). Returns null otherwise.
window.QNA = window.QNA || {};
window.QNA.getLegacyAmirXArchiveMetadata = function getLegacyAmirXArchiveMetadata(fileName) {
  if (!/^amir_x_auto_/i.test(String(fileName || ''))) return null;
  return {
    template: 'amir-x-post',
    headline: 'تغريدة الأمير',
    // v3.11.02 — same title and review note as the server's record (until its backfill runs).
    autoGenerated: true,
    autoNote: 'تم التنفيذ آلياً، يرجى المراجعة قبل النشر',
    generatedFields: { postText: '' },
    legacyNoText: true
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/get-legacy-amir-x-archive-metadata.js:", qnaErr); }
;try {
// v3.10.96 — an archived Amir X post opened for editing without its saved text (older auto
// posts). We must NOT import "the latest" post automatically: it may be a newer post than the
// one in the archived image. Show a clear note instead; the editor pastes the text, or presses
// the import button himself when he knows the latest post is the same one.
window.QNA = window.QNA || {};
window.QNA.handleArchivedAmirXWithoutText = function handleArchivedAmirXWithoutText(metadata) {
  if (!metadata || metadata.template !== 'amir-x-post') return false;
  if (metadata.generatedFields && String(metadata.generatedFields.postText || '').trim()) return false;
  const isEn = document.body && document.body.classList.contains('ui-en');
  const note = isEn
    ? 'This archived post has no saved text. Paste the post text, or use «Import Latest» only if the latest X post is this same post.'
    : 'هذا المنشور المؤرشف بلا نص محفوظ. الصق نص المنشور، أو استخدم زر «استيراد آخر نص» فقط إذا كان آخر منشور على X هو نفس هذا المنشور.';
  let tries = 0;
  const show = () => {
    const status = document.getElementById('amirXImportStatus');
    if (status) { status.textContent = note; return; }
    if (++tries < 20) { setTimeout(show, 150); return; }
    console.warn('[QNA] amirXImportStatus missing — archived Amir X post has no saved text');
  };
  show();
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/handle-archived-amir-x-without-text.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.loadArchivedPostIntoEditor = function loadArchivedPostIntoEditor(metadata, state, setPhotoHeight, setPicScale, setImageY, setImageX, setTextGap, setTextSize, setHeadlineYOffset, setT2Size, setLogoVariantState, applyDateState, setHeadlineFromInput, syncPreview) {
  if (!metadata) return;

  // Refuse posts whose template the admin has disabled for this editor's language.
  // Checked here rather than at the three call sites (archive button, ?edit=, device
  // archive) so a future entry point cannot bypass it.
  if (window.QNA && typeof window.QNA.isArchivedTemplateAllowed === 'function'
      && !window.QNA.isArchivedTemplateAllowed(metadata)) {
    if (typeof window.QNA.showTemplateDisabledModal === 'function') {
      window.QNA.showTemplateDisabledModal(metadata.template || '');
    }
    return;
  }

  // Set flag to prevent automatic calculate rules/dimensions from overwriting values during load
  state.isLoadingFromArchive = true;
  // v3.14.117 (Carbon): the post's own «ارتفاع الإطار» mode, never the one left by the post edited before it (old posts: auto)
  state.photoHeightManual = metadata.photoHeightManual === true;

  // v3.14.269: the default sides unless THIS post saved its own (restored with its values below), never the last post's choice
  if (window.QNA && typeof window.QNA.setWebsiteSides === 'function') window.QNA.setWebsiteSides(false);

  // 0. Hold this post's generated-template values BEFORE anything else, including language restoration.
  // This guarantees that any language change or panel re-render triggered during archive loading
  // has full access to the archived post's fields and will not overwrite them with blank defaults.
  if (window.QNA && window.QNA.pendingGeneratedFields) {
    window.QNA.pendingGeneratedFields.values = metadata.generatedFields ? { ...metadata.generatedFields } : null;
  }

  // 0. Restore the languages. Both the interface and the content language
  // change the template list, the text direction, the printed date and the input
  // placeholders, so they must be settled before any of those are restored below.
  if (window.QNA && typeof window.QNA.applyArchivedPostLanguages === 'function') {
    window.QNA.applyArchivedPostLanguages(metadata, window.QNA.onContentLanguageChanged);
  }

  // Tell the admin log this session started from the archive, not a new post.
  if (window.QNA && typeof window.QNA.logArchivedPostOpened === 'function') {
    window.QNA.logArchivedPostOpened(metadata);
  }

  // Ensure pendingGeneratedFields is armed with the archived post's values right before
  // template selection, even if a language switch in step 0 harvested an empty DOM panel.
  if (window.QNA && window.QNA.pendingGeneratedFields && metadata.generatedFields) {
    window.QNA.pendingGeneratedFields.values = { ...(window.QNA.pendingGeneratedFields.values || {}), ...metadata.generatedFields };
  }

  // 1. Set template
  if (metadata.template) {
    const select = document.getElementById('templateSelect');
    if (select) {
      let archivedTemplate = metadata.template === 'new-templates-51' && metadata.section
        ? `new-templates-51-${metadata.section}`
        : metadata.template;
      if (archivedTemplate === 'new-templates-51-statements-post') {
        archivedTemplate = 'statements-post';
      }
      select.value = archivedTemplate;
      select.dispatchEvent(new Event('change'));
    }
  }
  
  // 2. Set headline
  if (metadata.headline !== undefined) {
    document.getElementById('headlineInput').value = metadata.headline;
    setHeadlineFromInput();
  }
  
  // 3. Set date
  if (metadata.date !== undefined) {
    state.pickedDate = metadata.pickedDate || null;
    state.dateOffset = Number.isFinite(Number(metadata.dateOffset)) ? Number(metadata.dateOffset) : 0;
    document.getElementById('dateInput').value = state.pickedDate || '';
    document.querySelectorAll('.date-quick .chip').forEach(button => {
      button.classList.toggle('is-active', Number(button.dataset.offset) === state.dateOffset && !state.pickedDate);
    });
    applyDateState();
  }
  
  // 4. Set sliders and values
  if (metadata.photoHeight !== undefined) setPhotoHeight(metadata.photoHeight, metadata.photoHeightManual === true ? { user: true } : {}); // v3.14.117: hand-set «ارتفاع الإطار» stays hand-set
  if (metadata.picScale !== undefined) setPicScale(metadata.picScale);
  if (metadata.imageY !== undefined) setImageY(metadata.imageY);
  if (metadata.imageX !== undefined) setImageX(metadata.imageX);
  if (metadata.textGap !== undefined) setTextGap(metadata.textGap);
  if (metadata.textSize !== undefined) setTextSize(metadata.textSize);
  if (metadata.headlineYOffset !== undefined && typeof setHeadlineYOffset === 'function') setHeadlineYOffset(metadata.headlineYOffset);
  if (metadata.t2Size !== undefined) setT2Size(metadata.t2Size);
  if (metadata.mainboxY !== undefined) state.mainboxY = Number(metadata.mainboxY) || 0;
  
  // 5. Set T2 Text
  if (metadata.t2Text !== undefined) {
    const t2Input = document.getElementById('t2Input');
    if (t2Input) {
      t2Input.value = metadata.t2Text;
      t2Input.dispatchEvent(new Event('input'));
    }
  }
  if (metadata.t2YOffset !== undefined) {
    const input = document.getElementById('t2YOffset');
    if (input) {
      input.value = String(metadata.t2YOffset);
      input.dispatchEvent(new Event('input'));
    }
  }
  if (metadata.t2Hide !== undefined) {
    const input = document.getElementById('t2Hide');
    if (input) {
      input.checked = metadata.t2Hide === true || metadata.t2Hide === 'true' || metadata.t2Hide === '1';
      input.dispatchEvent(new Event('change'));
    }
  }

  // 5.1 Set Amir Call Post Fields (اتصال الأمير)
  const isAmirTemplate = metadata.template === 'amir-call-post' || (state.template === 'amir-call-post');
  if (isAmirTemplate || metadata.callT1 !== undefined || metadata.callT2 !== undefined || metadata.callT3 !== undefined) {
    state.callT1 = metadata.callT1 !== undefined ? metadata.callT1 : '';
    state.callT2 = metadata.callT2 !== undefined ? metadata.callT2 : '';
    state.callT3 = metadata.callT3 !== undefined ? metadata.callT3 : '';

    const callT1Input = document.getElementById('callT1Input');
    const callT2Input = document.getElementById('callT2Input');
    const callT3Input = document.getElementById('callT3Input');
    if (callT1Input) callT1Input.value = state.callT1;
    if (callT2Input) callT2Input.value = state.callT2;
    if (callT3Input) callT3Input.value = state.callT3;
  }
  if (metadata.callLineHeight !== undefined) {
    state.callLineHeight = parseFloat(metadata.callLineHeight) || 1.3;
    const slider = document.getElementById('amirCallLineHeight');
    const label = document.getElementById('amirCallLineHeightVal');
    if (slider) slider.value = state.callLineHeight;
    if (label) label.textContent = Number(state.callLineHeight).toFixed(2);
  }
  if (metadata.callerXOffset !== undefined) {
    state.callerXOffset = parseInt(metadata.callerXOffset, 10) || 0;
    const slider = document.getElementById('amirCallXOffset');
    const label = document.getElementById('amirCallXOffsetVal');
    if (slider) slider.value = state.callerXOffset;
    if (label) label.textContent = (state.callerXOffset > 0 ? '+' : '') + state.callerXOffset + ' px';
  }
  if (metadata.imageFit !== undefined) {
    state.imageFit = metadata.imageFit;
  }

  // 5.2 Set Excellency Call Post Fields (اتصال معاليه)
  const isExTemplate = metadata.template === 'excellency-call-post' || (state.template === 'excellency-call-post');
  if (isExTemplate || metadata.exT1 !== undefined || metadata.exT2 !== undefined || metadata.exT3 !== undefined) {
    state.exT1 = metadata.exT1 !== undefined ? metadata.exT1 : '';
    state.exT2 = metadata.exT2 !== undefined ? metadata.exT2 : '';
    state.exT3 = metadata.exT3 !== undefined ? metadata.exT3 : '';

    const exT1Input = document.getElementById('exT1Input');
    const exT2Input = document.getElementById('exT2Input');
    const exT3Input = document.getElementById('exT3Input');
    if (exT1Input) exT1Input.value = state.exT1;
    if (exT2Input) exT2Input.value = state.exT2;
    if (exT3Input) exT3Input.value = state.exT3;
  }
  if (metadata.exLineHeight !== undefined) {
    state.exLineHeight = parseFloat(metadata.exLineHeight) || 1.3;
    const slider = document.getElementById('excellencyLineHeight');
    const label = document.getElementById('excellencyLineHeightVal');
    if (slider) slider.value = state.exLineHeight;
    if (label) label.textContent = Number(state.exLineHeight).toFixed(2);
  }
  if (metadata.exCallerXOffset !== undefined) {
    state.exCallerXOffset = parseInt(metadata.exCallerXOffset, 10) || 0;
    const slider = document.getElementById('excellencyXOffset');
    const label = document.getElementById('excellencyXOffsetVal');
    if (slider) slider.value = state.exCallerXOffset;
    if (label) label.textContent = (state.exCallerXOffset > 0 ? '+' : '') + state.exCallerXOffset + ' px';
  }
  if (metadata.exImageFit !== undefined) {
    state.exImageFit = metadata.exImageFit;
  }

  // 5.3 Set QNA Logo Horizontal Offset (تحريك شعار قنا أفقياً)
  if (metadata.qnaLogoXOffset !== undefined) {
    state.qnaLogoXOffset = parseInt(metadata.qnaLogoXOffset, 10) || 0;
    const slider = document.getElementById('qnaLogoXOffset');
    const label = document.getElementById('qnaLogoXOffsetVal');
    if (slider) slider.value = state.qnaLogoXOffset;
    if (label) label.textContent = (state.qnaLogoXOffset > 0 ? '+' : '') + state.qnaLogoXOffset + ' px';
  }

  // 5.4 Restore QNA logo visibility (إظهار / إخفاء شعار قنا). Posts archived before
  // this option existed have no field and correctly default to visible.
  state.qnaLogoHide = metadata.qnaLogoHide === true || metadata.qnaLogoHide === '1' || metadata.qnaLogoHide === 'true';
  for (const btn of document.querySelectorAll('[data-qna-logo-hide]')) {
    btn.classList.toggle('is-active', (btn.dataset.qnaLogoHide === '1') === state.qnaLogoHide);
  }
  
  // 6. Set Logo variant
  if (metadata.logoVariant !== undefined) {
    setLogoVariantState(metadata.logoVariant);
  }
  
  // 7. Set image URL
  const thumb = document.getElementById('thumb');
  const imageUnavailableMsg = document.getElementById('imageUnavailableMsg');
  const resolvedImageUrl = metadata.imageUrl || metadata.originalImageUrl || '';
  if (resolvedImageUrl) {
    state.imageUrl = resolvedImageUrl;
    // Banner visibility is handled by the permanent listeners in
    // install-image-unavailable-banner.js (one-shot handlers here used to leak a stale
    // onerror that kept the banner stuck visible after any later thumb.src = '').
    if (imageUnavailableMsg) imageUnavailableMsg.hidden = true;
    if (thumb) {
      thumb.src = resolvedImageUrl;
      thumb.style.display = 'block';
    }
  } else {
    state.imageUrl = '';
    if (thumb) {
      thumb.src = '';
      thumb.style.display = 'none';
    }
    // Storage cleanup can purge an old post's image while keeping its metadata for the
    // archive log; surface that explicitly instead of leaving the photo area silently blank.
    if (imageUnavailableMsg) imageUnavailableMsg.hidden = !metadata.imagePurged;
  }

  // 8. Set Logo Layout Mode (تنسيق عرض الصورة) with smart auto-detection fallback for older posts
  if (metadata.logoMode !== undefined) {
    state.logoMode = metadata.logoMode === true || metadata.logoMode === 'true' || metadata.logoMode === '1';
    if (metadata.logoMode === 'secondary') {
      state.logoMode = 'secondary';
    }
    
    // Update layout mode toggle UI and templates layout
    if (typeof updateLogoLayoutToggleUI === 'function') {
      updateLogoLayoutToggleUI();
    }
    if (typeof applyTemplateUi === 'function') {
      applyTemplateUi();
    }

    // Wait for the reloaded preview iframe to finish loading (network time varies) before
    // clearing the loading flag and syncing, instead of racing a fixed timeout.
    window.QNA.waitForPreviewFrameReady(document.getElementById('previewFrame'), () => {
      state.isLoadingFromArchive = false;
      syncPreview();
    });
  } else {
    // FALLBACK for older archived posts: check if the image has a white border and logo content
    (async () => {
      let detectedLogoMode = false;
      const is51Template = metadata.template && metadata.template.startsWith('new-templates-51');
      
      if (is51Template && resolvedImageUrl) {
        try {
          const img = new Image();
          img.crossOrigin = 'Anonymous';
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = resolvedImageUrl;
          });
          
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          
          const width = img.naturalWidth;
          const height = img.naturalHeight;
          
          // 1. Sample border pixels
          const borderPixels = [];
          const inset = Math.max(1, Math.min(20, Math.floor(Math.min(width, height) / 20)));
          const samples = 20;
          for (let i = 1; i <= samples; i++) {
            const x = Math.round(i * (width - 1) / (samples + 1));
            const y = Math.round(i * (height - 1) / (samples + 1));
            borderPixels.push(
              [x, inset],
              [x, height - 1 - inset],
              [inset, y],
              [width - 1 - inset, y]
            );
          }
          
          const borderData = borderPixels.map(([pxX, pxY]) => {
            const pixel = ctx.getImageData(pxX, pxY, 1, 1).data;
            return [pixel[0], pixel[1], pixel[2]];
          });
          
          const whiteBorderCount = borderData.filter(([r, g, b]) => r > 240 && g > 240 && b > 240).length;
          const isWhiteBorder = (whiteBorderCount / borderData.length) > 0.9;
          
          // 2. Check center logo content
          let hasLogoContent = false;
          const centerSampleWidth = Math.floor(width * 0.8);
          const centerSampleHeight = Math.floor(height * 0.8);
          const startX = Math.floor(width * 0.1);
          const startY = Math.floor(height * 0.1);
          
          const centerImageData = ctx.getImageData(startX, startY, centerSampleWidth, centerSampleHeight).data;
          for (let i = 0; i < centerImageData.length; i += 40) {
            const r = centerImageData[i];
            const g = centerImageData[i + 1];
            const b = centerImageData[i + 2];
            if (r < 220 || g < 220 || b < 220) {
              hasLogoContent = true;
              break;
            }
          }
          
          if (isWhiteBorder && hasLogoContent) {
            detectedLogoMode = true;
          }
        } catch (e) {
          console.warn('Fallback auto-detect logoMode error:', e);
        }
      }
      
      state.logoMode = detectedLogoMode;
      
      // Update UI and templates layout
      if (typeof updateLogoLayoutToggleUI === 'function') {
        updateLogoLayoutToggleUI();
      }
      if (typeof applyTemplateUi === 'function') {
        applyTemplateUi();
      }
      
      // Wait for the reloaded preview iframe to finish loading (network time varies) before
      // clearing the loading flag and syncing, instead of racing a fixed timeout.
      window.QNA.waitForPreviewFrameReady(document.getElementById('previewFrame'), () => {
        state.isLoadingFromArchive = false;
        // An Amir X post without saved text: show a note, never import "the latest" post by itself.
        if (window.QNA && typeof window.QNA.handleArchivedAmirXWithoutText === 'function') {
          window.QNA.handleArchivedAmirXWithoutText(metadata);
        }
        syncPreview();
      });
    })();
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/load-archived-post.js:", qnaErr); }
;try {
// v3.14.168 (Hasan, 2026-12-12: website posts are «a daily heavy work» → «ارشيف الموقع» has its own archive on the server).
// Which archive API a cloud-archive call uses: '/api/website-archive' when asked for kind 'website' or when this page is
// «ارشيف الموقع» (/archive?kind=website); '/api/archive' everywhere else (posts, the editor). One function per file.
window.QNA = window.QNA || {};

window.QNA.getCloudArchiveApiBase = function getCloudArchiveApiBase(kind) {
  if (kind === 'website-fixed') return '/api/website-archive/fixed'; // v3.14.270 «ثوابت الموقع»
  const pageKind = typeof window.QNA.getArchivePageKind === 'function' ? window.QNA.getArchivePageKind() : '';
  return (kind || pageKind) === 'website' ? '/api/website-archive' : '/api/archive';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/website-archive/get-cloud-archive-api-base.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.createCloudArchive = function createCloudArchive() {
  function metadataFrom(item = {}, state = {}) {
    const profile = window.QNA.editorProfile || {};
    const template = item.template === 'new-templates-51' && item.section
      ? `new-templates-51-${item.section}`
      : (item.template || state.template || 'post');
    const generatedFields = (window.QNA && typeof window.QNA.getGeneratedFieldValuesForArchive === 'function')
      ? window.QNA.getGeneratedFieldValuesForArchive()
      : null;
    const rawHeadline = item.headline !== undefined ? item.headline : state.headline;
    const headline = rawHeadline || ((window.QNA && typeof window.QNA.getArchiveHeadlineFromGeneratedFields === 'function')
      ? window.QNA.getArchiveHeadlineFromGeneratedFields(generatedFields) : '') || '';
    return {
      template,
      section: item.section || '',
      headline,
      date: item.date || state.date || '',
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
      generatedFields,
      secondary: Boolean(item.secondary),
      imageUrl: item.imageUrl || state.imageUrl || '',
      originalImageUrl: item.imageUrl || state.imageUrl || '',
      editorName: item.editorName || state.editorName || profile.name || '',
      editorEmail: item.editorEmail || state.editorEmail || profile.email || '',
      // Captured so reopening from the archive restores the interface and post
      // languages the post was actually authored in.
      ...(window.QNA.getCurrentPostLanguages ? window.QNA.getCurrentPostLanguages() : {})
    };
  }

  // v3.14.168: «ارشيف الموقع» reads its own list (get-cloud-archive-api-base.js); kind 'website' asks for it from anywhere.
  const apiBase = (kind) => (typeof window.QNA.getCloudArchiveApiBase === 'function' ? window.QNA.getCloudArchiveApiBase(kind) : (kind === 'website' ? '/api/website-archive' : '/api/archive'));

  // v3.14.279: langs 'ar' | 'other' = the newest 200 of that «ارشيف الموقع» section; the page asks for its open one
  async function list(kind, langs) {
    const section = langs || (!kind && typeof window.QNA.getWebsiteArchivePageLangs === 'function' ? window.QNA.getWebsiteArchivePageLangs() : '');
    const res = await fetch(`${apiBase(kind)}?t=${Date.now()}${section ? `&langs=${section}` : ''}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Cloud archive HTTP ${res.status}`);
    const data = await res.json();
    const out = (data.files || []).map(file => ({
      id: file.name,
      name: file.name,
      url: file.url,
      createdAt: file.mtime ? new Date(file.mtime).toISOString() : '',
      size: file.size || 0,
      metadata: file.metadata || ((window.QNA && typeof window.QNA.getLegacyAmirXArchiveMetadata === 'function')
        ? window.QNA.getLegacyAmirXArchiveMetadata(file.name) : null),
      imagePurged: Boolean(file.imagePurged),
      cloud: true
    }));
    // v3.14.116 (Hasan): every post of the days on the page (beyond the newest 200, purged images too) → day counts never shrink
    if (Array.isArray(data.dayCountItems)) out.dayCountItems = data.dayCountItems;
    if (data.userTotals && typeof data.userTotals === 'object') out.userTotals = data.userTotals; // each user's whole-archive total
    return out;
  }

  async function saveExport(blob, name, item, state) {
    if (!blob) return null;
    const metadata = metadataFrom(item, state);
    const formData = new FormData();
    formData.append('image', blob, name);
    formData.append('filename', name);
    formData.append('metadata', JSON.stringify(metadata));
    let data = null;
    let primaryError = null;
    try {
      const res = await fetch('/api/archive/upload', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error || `Cloud archive HTTP ${res.status}`);
      }
      data = await res.json();
    } catch (error) {
      primaryError = error;
      data = await saveExportBase64(blob, name, metadata);
    }
    return {
      id: name,
      name,
      url: data.savedUrl || '',
      savedUrl: data.savedUrl || '',
      skipped: Boolean(data.skipped),
      duplicate: Boolean(data.duplicate),
      fallback: data.fallback || '',
      primaryError: primaryError ? primaryError.message : '',
      metadata,
      cloud: true
    };
  }

  async function blobToDataUrl(blob) {
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error || new Error('Failed to read export image'));
      reader.readAsDataURL(blob);
    });
  }

  async function saveExportBase64(blob, name, metadata) {
    const dataUrl = await blobToDataUrl(blob);
    const res = await fetch('/api/archive/upload-base64', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: name, metadata, dataUrl })
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || `Cloud archive fallback HTTP ${res.status}`);
    }
    return await res.json();
  }

  async function getEditable(id) {
    const files = await list();
    let file = files.find(item => item.id === id || item.name === id);
    // v3.14.168: a «قوالب الموقع» export lives in «ارشيف الموقع» — look there too before giving up.
    if (!file && apiBase() !== '/api/website-archive') {
      try { file = (await list('website')).find(item => item.id === id || item.name === id); } catch (_) { file = null; }
    }
    // v3.14.279: each section of «ارشيف الموقع» shows its own newest 200, also posts older than the newest 200 of both
    for (const langs of ['other', 'ar']) {
      if (file) break;
      try { file = (await list('website', langs)).find(item => item.id === id || item.name === id); } catch (_) { file = null; }
    }
    // v3.14.270: a «ثوابت الموقع» post can be older than the newest 200 of «ارشيف الموقع»
    if (!file) {
      try { file = (await list('website-fixed')).find(item => item.id === id || item.name === id); } catch (_) { file = null; }
    }
    if (!file) return null;
    return file;
  }

  async function remove(id) {
    const res = await fetch(`${apiBase()}/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: id })
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || `Cloud archive delete HTTP ${res.status}`);
    }
    document.dispatchEvent(new CustomEvent('qna:archive-updated', { detail: { action: 'delete', filename: id } }));
    return true;
  }

  return { list, saveExport, getEditable, remove };
};

window.QNA.cloudArchive = window.QNA.createCloudArchive();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/create-cloud-archive.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.createInfographicsArchive = function createInfographicsArchive() {
  function metadataFrom(item = {}, state = {}) {
    const profile = window.QNA.editorProfile || {};
    const template = item.template || state.template || 'infographic-weekly-briefing';
    const values = window.infographicValues || {};
    const fields = { ...values, ...(item.infographicFields || {}) };
    // Strict Post vs Infographics workflow isolation (Rule B2): never fall back to Post
    // state.imageUrl or Post state.headline when building Infographics archive metadata.
    const infoImageUrl = item.imageUrl || fields.image || fields.imageUrl || '';
    return {
      template,
      section: item.section || state.infographicSection || '',
      headline: item.headline !== undefined ? item.headline : (fields.headline || ''),
      date: fields.date || item.date || values.date || state.date || '',
      pickedDate: state.pickedDate || null,
      dateOffset: Number(state.dateOffset || 0),
      speakerCategory: item.speakerCategory !== undefined ? item.speakerCategory : (fields.speakerCategory || ''),
      highlightQuote: item.highlightQuote !== undefined ? item.highlightQuote : (fields.highlightQuote || ''),
      speakerTitle: item.speakerTitle !== undefined ? item.speakerTitle : (fields.speakerTitle || ''),
      speakerName: item.speakerName !== undefined ? item.speakerName : (fields.speakerName || ''),
      speakerRole: item.speakerRole !== undefined ? item.speakerRole : (fields.speakerRole || ''),
      card1: item.card1 !== undefined ? item.card1 : (fields.card1 || ''),
      card2: item.card2 !== undefined ? item.card2 : (fields.card2 || ''),
      card3: item.card3 !== undefined ? item.card3 : (fields.card3 || ''),
      card4: item.card4 !== undefined ? item.card4 : (fields.card4 || ''),
      card5: item.card5 !== undefined ? item.card5 : (fields.card5 || ''),
      card6: item.card6 !== undefined ? item.card6 : (fields.card6 || ''),
      imageUrl: infoImageUrl,
      originalImageUrl: infoImageUrl,
      flagsImage: item.flagsImage || fields.flagsImage || '',
      backgroundId: item.backgroundId || fields.backgroundId || state.backgroundId || '',
      backgroundImage: item.backgroundImage || fields.backgroundImage || state.backgroundImage || '',
      infographicFields: fields,
      editorName: item.editorName || state.editorName || profile.name || '',
      editorEmail: item.editorEmail || state.editorEmail || profile.email || '',
      savedAt: new Date().toISOString(),
      // v3.10.34 — answer in the export window: 'approved' | 'training' (archive badge for training)
      approval: window.QNA.infographicExportApproval || ''
    };
  }

  async function list() {
    const res = await fetch(`/api/infographics-archive?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Infographics archive HTTP ${res.status}`);
    const data = await res.json();
    const out = (data.files || []).map(file => ({
      id: file.name,
      name: file.name,
      url: file.url,
      createdAt: file.mtime ? new Date(file.mtime).toISOString() : '',
      size: file.size || 0,
      metadata: file.metadata || null,
      imagePurged: Boolean(file.imagePurged),
      cloud: true,
      isInfographic: true
    }));
    // v3.14.116 (Hasan): full-day list + total of the whole archive → day counts / «المجموع الكلي» never shrink
    if (Array.isArray(data.dayCountItems)) out.dayCountItems = data.dayCountItems;
    if (data.userTotals && typeof data.userTotals === 'object') out.userTotals = data.userTotals; // each user's whole-archive total
    if (Number.isFinite(data.allCount)) out.allCount = data.allCount;
    return out;
  }

  async function saveExport(blob, name, item, state) {
    if (!blob) return null;
    const metadata = metadataFrom(item, state);
    const formData = new FormData();
    formData.append('image', blob, name);
    formData.append('filename', name);
    formData.append('metadata', JSON.stringify(metadata));
    let data = null;
    let primaryError = null;
    try {
      const res = await fetch('/api/infographics-archive/upload', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error || `Infographics archive HTTP ${res.status}`);
      }
      data = await res.json();
    } catch (error) {
      primaryError = error;
      data = await saveExportBase64(blob, name, metadata);
    }
    return {
      id: name,
      name,
      url: data.savedUrl || '',
      savedUrl: data.savedUrl || '',
      skipped: Boolean(data.skipped),
      duplicate: Boolean(data.duplicate),
      fallback: data.fallback || '',
      primaryError: primaryError ? primaryError.message : '',
      metadata,
      cloud: true,
      isInfographic: true
    };
  }

  async function blobToDataUrl(blob) {
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error || new Error('Failed to read export image'));
      reader.readAsDataURL(blob);
    });
  }

  async function saveExportBase64(blob, name, metadata) {
    const dataUrl = await blobToDataUrl(blob);
    const res = await fetch('/api/infographics-archive/upload-base64', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: name, metadata, dataUrl })
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || `Infographics archive fallback HTTP ${res.status}`);
    }
    return await res.json();
  }

  async function getEditable(id) {
    const files = await list();
    const file = files.find(item => item.id === id || item.name === id);
    if (!file) return null;
    return file;
  }

  async function remove(id) {
    const res = await fetch('/api/infographics-archive/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: id })
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || `Infographics archive delete HTTP ${res.status}`);
    }
    document.dispatchEvent(new CustomEvent('qna:infographics-archive-updated', { detail: { action: 'delete', filename: id } }));
    return true;
  }

  return { list, saveExport, getEditable, remove };
};

window.QNA.infographicsArchive = window.QNA.createInfographicsArchive();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/create-infographics-archive.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.routeArchiveExportUpload = async function routeArchiveExportUpload(blob, filename, item, state) {
  const tpl = (item && item.template) || (state && state.template) || '';
  const isInfographic = String(tpl).startsWith('infographic-');

  if (isInfographic && window.QNA.infographicsArchive) {
    return await window.QNA.infographicsArchive.saveExport(blob, filename, item, state);
  }
  if (window.QNA.cloudArchive) {
    return await window.QNA.cloudArchive.saveExport(blob, filename, item, state);
  }
  return null;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/route-archive-export-upload.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.loadArchivedInfographicIntoEditor = async function loadArchivedInfographicIntoEditor(metadata, state, syncPreview) {
  if (!metadata) return;

  const tpl = (typeof metadata.template === 'string' && metadata.template.endsWith('-story'))
    ? metadata.template.replace(/-story$/, '')
    : (metadata.template || 'infographic-weekly-briefing');
  if (state && (Object.hasOwn(metadata, 'pickedDate') || Object.hasOwn(metadata, 'dateOffset'))) {
    state.pickedDate = metadata.pickedDate || null;
    state.dateOffset = Number.isFinite(Number(metadata.dateOffset)) ? Number(metadata.dateOffset) : 0;
    document.querySelectorAll('.date-quick .chip').forEach(button => {
      button.classList.toggle('is-active', !state.pickedDate && Number(button.dataset.offset) === state.dateOffset);
    });
  }
  if (state && metadata.date) {
    state.archivedInfographicDateSelection = {
      template: tpl,
      pickedDate: state.pickedDate || null,
      dateOffset: Number(state.dateOffset || 0)
    };
  }

  const rawFields = metadata.infographicFields || {};
  let rawStandings = metadata.standings || rawFields.standings;
  if (typeof rawStandings === 'string' && rawStandings.trim()) {
    try {
      rawStandings = JSON.parse(rawStandings);
    } catch (_) {}
  }

  const mergedValues = {
    ...rawFields,
    headline: metadata.headline !== undefined ? metadata.headline : (rawFields.headline || ''),
    card1: metadata.card1 !== undefined ? metadata.card1 : (rawFields.card1 || ''),
    card2: metadata.card2 !== undefined ? metadata.card2 : (rawFields.card2 || ''),
    card3: metadata.card3 !== undefined ? metadata.card3 : (rawFields.card3 || ''),
    card4: metadata.card4 !== undefined ? metadata.card4 : (rawFields.card4 || ''),
    card5: metadata.card5 !== undefined ? metadata.card5 : (rawFields.card5 || ''),
    card6: metadata.card6 !== undefined ? metadata.card6 : (rawFields.card6 || ''),
    speakerCategory: metadata.speakerCategory !== undefined ? metadata.speakerCategory : (rawFields.speakerCategory || ''),
    highlightQuote: metadata.highlightQuote !== undefined ? metadata.highlightQuote : (rawFields.highlightQuote || ''),
    speakerTitle: metadata.speakerTitle !== undefined ? metadata.speakerTitle : (rawFields.speakerTitle || ''),
    speakerName: metadata.speakerName !== undefined ? metadata.speakerName : (rawFields.speakerName || ''),
    speakerRole: metadata.speakerRole !== undefined ? metadata.speakerRole : (rawFields.speakerRole || ''),
    date: metadata.date || rawFields.date || '',
    round: metadata.round !== undefined ? metadata.round : (rawFields.round || ''),
    standings: rawStandings,
    image: metadata.imageUrl || rawFields.image || rawFields.imageUrl || '',
    flagsImage: metadata.flagsImage || rawFields.flagsImage || '',
    backgroundId: metadata.backgroundId || rawFields.backgroundId || '',
    backgroundImage: metadata.backgroundImage || rawFields.backgroundImage || ''
  };

  window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
  window.infographicValuesByTemplate[tpl] = { ...mergedValues };
  window.infographicValues = { ...mergedValues };

  // Switch to the target template and build its UI panels
  if (typeof window.selectGeneralInfographic === 'function') {
    await window.selectGeneralInfographic(tpl);
  } else {
    console.warn('[QNA] Infographic template selector missing while opening archive');
    throw new Error('Infographic template selector is unavailable');
  }
  if (state && (Object.hasOwn(metadata, 'pickedDate') || Object.hasOwn(metadata, 'dateOffset'))
    && typeof window.applyDateState === 'function') window.applyDateState();

  const frame = document.getElementById('previewFrame');
  if (frame && typeof window.QNA.waitForInfographicArchivePreview === 'function') {
    // Supply saved fields to the template's own initializer as well as its live API.
    // The initializer can otherwise replace restored values after the first sync.
    const initialValues = {};
    for (const [key, value] of Object.entries(mergedValues)) {
      // Old archive records may contain large inline photos. The live sync below restores them.
      if (typeof value !== 'string' || value.length < 8000) initialValues[key] = value;
    }
    const params = new URLSearchParams({ v: String(Date.now()), infographicFields: JSON.stringify(window.QNA?.packBuilderPreviewFields?.(initialValues,tpl) || initialValues) });
    frame.src = '/sos-qna-editor/preview/' + encodeURIComponent(tpl) + '?' + params.toString();
    await window.QNA.waitForInfographicArchivePreview(frame, tpl, 8000, '?' + params.toString());
  } else if (frame) {
    console.warn('[QNA] Archived infographic preview wait helper missing');
  }

  // Populate any text input fields currently rendered in DOM
  for (const [key, val] of Object.entries(mergedValues)) {
    const el = document.getElementById('info_field_' + key);
    if (el && val !== undefined && val !== null) {
      el.value = val;
    }
    if (document.getElementById('info_image_preview_' + key)) {
      window.updateInfographicImagePreview?.(key);
    }
  }

  // Populate round input for sports standings if present
  if (mergedValues.round) {
    const roundInput = document.getElementById('standingsRound');
    if (roundInput) {
      roundInput.value = String(mergedValues.round);
    }
  }

  if (mergedValues.date) {
    const dateInput = document.getElementById('manualDateInput');
    if (dateInput) {
      dateInput.value = mergedValues.date;
      dateInput.dispatchEvent(new Event('input'));
    }
  }

  // Sync the iframe preview with the restored template and values
  if (typeof window.syncInfographicFrame === 'function') {
    await window.syncInfographicFrame();
  } else if (typeof syncPreview === 'function') {
    syncPreview();
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/load-archived-infographic.js:", qnaErr); }
;try {
// Reads the currently selected experimental-export format from the UI and
// returns its mime type, file extension, and encode quality. Reading from the
// DOM each call avoids any shared mutable state between the export methods.
function experimentalExportConfig() {
  const active = document.querySelector('#experimentalFormat .chip.is-active');
  const format = (active && active.dataset.expFormat) || 'png';
  const table = {
    png:  { mime: 'image/png',  ext: 'png',  quality: 1 },
    jpg:  { mime: 'image/jpeg', ext: 'jpg',  quality: 0.92 },
    webp: { mime: 'image/webp', ext: 'webp', quality: 0.92 }
  };
  const entry = table[format] || table.png;
  return { format, mime: entry.mime, ext: entry.ext, quality: entry.quality };
}

;if (typeof experimentalExportConfig === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'experimentalExportConfig')) window.experimentalExportConfig = experimentalExportConfig; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/experimental-export-config.js:", qnaErr); }
;try {
// Fetches a same-origin asset (image or font) and returns it as a base64 data
// URL, so it can be embedded inline inside a serialized SVG/foreignObject where
// external resource loading is blocked. Used by the native foreign-object method.
async function fetchUrlAsDataUrl(url) {
  if (!url || url.startsWith('data:')) return url;
  const res = await fetch(url, { cache: 'force-cache' });
  if (!res.ok) throw new Error(`Could not fetch ${url} (HTTP ${res.status})`);
  const blob = await res.blob();
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(`Could not read ${url}`));
    reader.readAsDataURL(blob);
  });
}

;if (typeof fetchUrlAsDataUrl === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'fetchUrlAsDataUrl')) window.fetchUrlAsDataUrl = fetchUrlAsDataUrl; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/fetch-url-as-data-url.js:", qnaErr); }
;try {
async function loadIframeUrl(url) {
  return new Promise((resolve) => {
    const iframe = document.getElementById('previewFrame');
    if (!iframe) {
      resolve();
      return;
    }
    
    const loadId = Math.random().toString(36).substring(2, 15);
    const separator = url.includes('?') ? '&' : '?';
    const targetUrl = url + separator + 'loadId=' + loadId;
    
    iframe.src = targetUrl;
    
    const startCheckTime = Date.now();
    let settled = false;
    let finishing = false;
    let checkInterval = null;
    let safetyTimer = null;

    const cleanupAndResolve = () => {
      if (settled) return;
      settled = true;
      if (checkInterval !== null) {
        clearInterval(checkInterval);
        checkInterval = null;
      }
      if (safetyTimer !== null) {
        clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      iframe.removeEventListener('load', checkReady);
      resolve();
    };

    const checkReady = async () => {
      if (settled || finishing) return;
      try {
        if (iframe.contentWindow && iframe.contentWindow.location.href.includes(loadId)) {
          if (iframe.contentWindow.document.readyState === 'complete') {
            const win = iframe.contentWindow;
            const doc = win.document;
            const isGeneratedStage = doc && doc.getElementById('generatedStage');
            
            if (isGeneratedStage) {
              const canvas = doc.getElementById('generatedCanvas');
              if (!canvas) {
                // If generatedStage exists but generatedCanvas has not been inserted yet, keep waiting
                return;
              }
            }

            if (!win.QNA || typeof win.QNA.ready !== 'function') {
              // Wait for ES modules and template init to attach win.QNA.ready
              if (Date.now() - startCheckTime < 4500) {
                return;
              }
            }

            finishing = true;
            if (checkInterval !== null) {
              clearInterval(checkInterval);
              checkInterval = null;
            }
            iframe.removeEventListener('load', checkReady);

            if (win.QNA && typeof win.QNA.ready === 'function') {
              try {
                await win.QNA.ready();
              } catch (_) {}
            }

            // Ensure fonts are active and give a short delay for final paint
            if (doc.fonts && typeof doc.fonts.ready === 'object') {
              try { await doc.fonts.ready; } catch (_) {}
            }
            const isHiddenTab = Boolean(
              (typeof document !== 'undefined' && document && (document.hidden || document.visibilityState === 'hidden'))
              || (doc && (doc.hidden || doc.visibilityState === 'hidden'))
            );
            if (isHiddenTab && window.QNA && typeof window.QNA.waitExportAnimationFrames === 'function') {
              await window.QNA.waitExportAnimationFrames(win, 2);
            } else {
              await new Promise((r) => {
                let done = false;
                const finishDelay = () => {
                  if (done) return;
                  done = true;
                  clearTimeout(timer);
                  if (typeof document !== 'undefined' && document && typeof document.removeEventListener === 'function') {
                    document.removeEventListener('visibilitychange', onVis);
                  }
                  r();
                };
                const onVis = () => {
                  if (typeof document !== 'undefined' && document && (document.hidden || document.visibilityState === 'hidden')) {
                    if (window.QNA && typeof window.QNA.waitExportAnimationFrames === 'function') {
                      window.QNA.waitExportAnimationFrames(win, 2).then(finishDelay, finishDelay);
                    } else {
                      finishDelay();
                    }
                  }
                };
                if (typeof document !== 'undefined' && document && typeof document.addEventListener === 'function') {
                  document.addEventListener('visibilitychange', onVis);
                }
                const timer = setTimeout(finishDelay, 200);
              });
            }
            cleanupAndResolve();
          }
        }
      } catch (e) {
        // If there's a temporary security/access error during transition, ignore and retry
        finishing = false;
      }
    };

    // Listen to native 'load' so background Chrome tabs wake immediately without 1,000ms timer throttling
    iframe.addEventListener('load', checkReady);
    checkInterval = setInterval(checkReady, 50);

    // Safety fallback timeout (7 seconds)
    safetyTimer = setTimeout(() => {
      cleanupAndResolve();
    }, 7000);
  });
}

;if (typeof loadIframeUrl === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'loadIframeUrl')) window.loadIframeUrl = loadIframeUrl; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/load-iframe-url.js:", qnaErr); }
;try {
// Export method 1 — DOM snapshot via the vendored modern-screenshot library.
// Rasterizes the real preview #canvas DOM (no reimplementation, so no design
// drift) entirely client-side. Returns a Blob in the requested format.
async function exportWithModernScreenshot(cfg) {
  if (!window.modernScreenshot || typeof window.modernScreenshot.domToBlob !== 'function') {
    throw new Error('modern-screenshot library is not loaded.');
  }
  const node = getPreviewCanvasNode();
  // Export at the template's OWN canvas size - a square card must not export as a portrait post.
  const size = getPreviewCanvasSize(node);
  const frameWin = node.ownerDocument.defaultView;
  if (frameWin && frameWin.document.fonts && frameWin.document.fonts.ready) {
    try { await frameWin.document.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }
  return await window.modernScreenshot.domToBlob(node, {
    width: size.width,
    height: size.height,
    type: cfg.mime,
    quality: cfg.quality,
    pixelRatio: 1,
    backgroundColor: cfg.format === 'png' ? null : '#ffffff',
    // Resolve fonts/images against the iframe document, not the parent page.
    fetch: { requestInit: { cache: 'force-cache' } }
  });
}

;if (typeof exportWithModernScreenshot === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportWithModernScreenshot')) window.exportWithModernScreenshot = exportWithModernScreenshot; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-with-modern-screenshot.js:", qnaErr); }
;try {
// Replaces every <img> src inside a cloned node tree with an inline base64 data
// URL. Required because external resources do not load when an SVG/foreignObject
// is rasterized onto a canvas. Operates on the clone; the live DOM is untouched.
async function inlineNodeImages(cloneRoot) {
  const images = Array.from(cloneRoot.querySelectorAll('img'));
  await Promise.all(images.map(async (img) => {
    const src = img.getAttribute('src');
    if (!src || src.startsWith('data:')) return;
    try {
      img.setAttribute('src', await fetchUrlAsDataUrl(src));
    } catch (_) {
      // Drop unreachable images rather than failing the whole export.
      img.removeAttribute('src');
    }
  }));
}

;if (typeof inlineNodeImages === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'inlineNodeImages')) window.inlineNodeImages = inlineNodeImages; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/inline-node-images.js:", qnaErr); }
;try {
// Collects every <style> block from the preview document and rewrites each
// @font-face url(...) into an inline base64 data URL, returning one combined CSS
// string. Embedding the fonts is what makes Arabic glyphs render inside the
// serialized foreignObject (the native export method).
async function inlineCssFonts(doc) {
  const styleText = Array.from(doc.querySelectorAll('style'))
    .map(s => s.textContent || '')
    .join('\n');

  const urlRe = /url\(\s*['"]?([^'")]+)['"]?\s*\)/g;
  const urls = new Set();
  let match;
  while ((match = urlRe.exec(styleText)) !== null) {
    const u = match[1];
    if (u && !u.startsWith('data:')) urls.add(u);
  }

  const map = new Map();
  await Promise.all(Array.from(urls).map(async (u) => {
    try { map.set(u, await fetchUrlAsDataUrl(u)); }
    catch (_) { /* leave original url if unreachable */ }
  }));

  return styleText.replace(urlRe, (whole, u) =>
    map.has(u) ? `url('${map.get(u)}')` : whole);
}

;if (typeof inlineCssFonts === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'inlineCssFonts')) window.inlineCssFonts = inlineCssFonts; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/inline-css-fonts.js:", qnaErr); }
;try {
// Wraps a serialized HTML node (with inlined CSS) inside an SVG <foreignObject>,
// rasterizes it onto a 1080x1350 canvas, and encodes a Blob in the requested
// format. Shared final stage of the native foreign-object export method.
async function serializeCanvasToImageBlob(nodeHtml, css, cfg) {
  const W = 1080, H = 1350;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
      `<foreignObject x="0" y="0" width="${W}" height="${H}">` +
        `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${W}px;height:${H}px;">` +
          `<style>${css}</style>${nodeHtml}` +
        `</div>` +
      `</foreignObject>` +
    `</svg>`;

  const svgUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const img = await new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => reject(new Error('Native snapshot failed to rasterize (foreignObject/font issue).'));
    im.src = svgUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (cfg.format !== 'png') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
  }
  ctx.drawImage(img, 0, 0, W, H);

  return await new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => blob ? resolve(blob) : reject(new Error('Native snapshot encode failed.')),
      cfg.mime,
      cfg.quality
    );
  });
}

;if (typeof serializeCanvasToImageBlob === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'serializeCanvasToImageBlob')) window.serializeCanvasToImageBlob = serializeCanvasToImageBlob; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/serialize-canvas-to-image-blob.js:", qnaErr); }
;try {
// Export method 2 — native DOM snapshot with zero third-party dependencies.
// Same technique as modern-screenshot (clone the real #canvas, inline images and
// fonts, draw via SVG foreignObject) but hand-rolled. Returns a Blob.
async function exportWithForeignObject(cfg) {
  const node = getPreviewCanvasNode();
  const doc = node.ownerDocument;
  if (doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }

  const clone = node.cloneNode(true);
  clone.style.margin = '0';
  clone.style.transform = 'none';

  await inlineNodeImages(clone);
  const css = await inlineCssFonts(doc);
  const nodeHtml = new XMLSerializer().serializeToString(clone);
  return await serializeCanvasToImageBlob(nodeHtml, css, cfg);
}

;if (typeof exportWithForeignObject === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportWithForeignObject')) window.exportWithForeignObject = exportWithForeignObject; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-with-foreign-object.js:", qnaErr); }
;try {
// Export method 3 — hardened server render (Puppeteer v2). Posts the current
// post state to /api/render2, which uses a warm reused browser, waits on
// document.fonts.ready instead of a blind delay, and screenshots in the
// requested format. Returns { blob, savedUrl }.
async function exportWithServerV2(cfg, item) {
  const res = await fetch('/api/render2', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      template: (item.template && item.template.startsWith('new-templates-51')) ? 'new-templates-51' : item.template,
      section: item.section || '',
      headline: item.headline,
      date: state.date,
      imageUrl: item.imageUrl || '',
      photoHeight: state.photoHeight,
      picScale: item.picScale,
      imageY: item.imageY,
      imageX: item.imageX,
      mainboxY: item.mainboxY,
      textGap: item.textGap,
      textSize: item.textSize,
      headlineYOffset: typeof getEffectiveHeadlineYOffset === 'function' ? getEffectiveHeadlineYOffset(item) : item.headlineYOffset,
      t2Size: item.t2Size,
      logoVariant: item.logoVariant || 'anabi',
      t2: item.t2 || '',
      logoMode: item.logoMode,
      t2YOffset: item.t2YOffset,
      t2Hide: item.t2Hide,
      qnaLogoHide: Boolean(item.qnaLogoHide ?? state.qnaLogoHide),
      secondary: item.secondary,
      secondaryLogo: Boolean(item.secondaryLogo), // v3.14.98
      contentLang: (item && item.contentLang) || (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar'),
      filename: item.filename,
      format: cfg.format,
      quality: cfg.quality,
      ...identityPayload()
    })
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(e.error || `HTTP ${res.status}`);
  }
  const blob = await res.blob();
  return { blob, savedUrl: res.headers.get('X-QNA-Saved-To') || '' };
}

;if (typeof exportWithServerV2 === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportWithServerV2')) window.exportWithServerV2 = exportWithServerV2; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-with-server-v2.js:", qnaErr); }
;try {
// On-demand deduplicated loader for optional experimental export vendor libraries (snapDOM, html2canvas, html-to-image).
window.QNA = window.QNA || {};

window.QNA.loadExportVendorScript = function loadExportVendorScript(src, isReady) {
  if (typeof isReady === 'function' && isReady()) return Promise.resolve();
  if (!src) return Promise.reject(new Error('Missing export vendor script URL.'));
  window.QNA._exportVendorPromises = window.QNA._exportVendorPromises || {};
  var cleanKey = String(src).split('?')[0];
  if (window.QNA._exportVendorPromises[cleanKey]) {
    return window.QNA._exportVendorPromises[cleanKey];
  }
  var promise = new Promise(function (resolve, reject) {
    var script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = function () {
      resolve();
    };
    script.onerror = function () {
      delete window.QNA._exportVendorPromises[cleanKey];
      reject(new Error('Failed to load ' + cleanKey));
    };
    (document.head || document.documentElement).appendChild(script);
  });
  window.QNA._exportVendorPromises[cleanKey] = promise;
  return promise;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/boot/load-export-vendor-script.js:", qnaErr); }
;try {
// Coalesces concurrent GET /api/editor calls and caches the resolved JSON briefly (2,500 ms) during boot,
// while invalidating immediately on export/archive updates or explicit { force: true } / { invalidate: true }.
window.QNA = window.QNA || {};

window.QNA.fetchEditorProfileCached = function fetchEditorProfileCached(options) {
  var opts = options || {};
  var store = window.QNA._editorProfileFetchCache || (window.QNA._editorProfileFetchCache = {
    inFlight: null,
    data: null,
    at: 0,
    listenersBound: false
  });
  if (!store.listenersBound && typeof document !== 'undefined' && document.addEventListener) {
    store.listenersBound = true;
    var clearCache = function () {
      store.data = null;
      store.at = 0;
      store.inFlight = null;
    };
    document.addEventListener('qna:export-complete', clearCache, true);
    document.addEventListener('qna:archive-updated', clearCache, true);
  }
  if (opts.invalidate) {
    store.data = null;
    store.at = 0;
    store.inFlight = null;
    if (opts.onlyInvalidate) return Promise.resolve(null);
  }
  var now = Date.now();
  if (!opts.force && store.data && now - store.at < 2500) {
    return Promise.resolve(store.data);
  }
  if (!opts.force && store.inFlight) {
    return store.inFlight;
  }
  var reqPromise = fetch('/api/editor', { credentials: 'same-origin' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (json) {
      store.data = json;
      store.at = Date.now();
      store.inFlight = null;
      return json;
    })
    .catch(function (err) {
      store.inFlight = null;
      throw err;
    });
  store.inFlight = reqPromise;
  return reqPromise;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/boot/fetch-editor-profile-cached.js:", qnaErr); }
;try {
// Schedules non-critical startup work after initial paint/idle so critical UI controls and preview load first.
window.QNA = window.QNA || {};

window.QNA.scheduleNonCriticalBootTask = function scheduleNonCriticalBootTask(taskFn, timeoutMs) {
  if (typeof taskFn !== 'function') return;
  var waitMs = typeof timeoutMs === 'number' && timeoutMs > 0 ? timeoutMs : 1500;
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(function () {
      try { taskFn(); } catch (err) { console.warn('[QNA] deferred boot task error:', err); }
    }, { timeout: waitMs });
    return;
  }
  window.setTimeout(function () {
    try { taskFn(); } catch (err) { console.warn('[QNA] deferred boot task error:', err); }
  }, 180);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/boot/schedule-non-critical-boot-task.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Coalesces concurrent requests for the same startup resource and reuses a fresh
// successful result within ttlMs (default 10 s) unless options.force === true.
// Rejected promises are never cached so transient network errors retry immediately.
window.QNA.runCoalescedBootFetch = function runCoalescedBootFetch(key, loader, options) {
  if (typeof loader !== 'function') {
    console.warn('[QNA] runCoalescedBootFetch: loader function missing for', key);
    return Promise.resolve(null);
  }
  const qna = typeof window !== 'undefined' ? (window.QNA = window.QNA || {}) : null;
  if (!qna || !key) return Promise.resolve().then(loader);

  const opts = options || {};
  const force = Boolean(opts.force);
  const ttlMs = typeof opts.ttlMs === 'number' && opts.ttlMs >= 0 ? opts.ttlMs : 10000;
  const registry = (qna._coalescedBootFetches = qna._coalescedBootFetches || {});
  const entry = (registry[key] = registry[key] || { at: 0, hasValue: false, value: null, promise: null });
  const now = Date.now();

  if (!force) {
    if (entry.promise) return entry.promise;
    if (entry.hasValue && now - entry.at < ttlMs) {
      return Promise.resolve(entry.value);
    }
  }

  const runPromise = Promise.resolve()
    .then(loader)
    .then((result) => {
      entry.value = result;
      entry.hasValue = true;
      entry.at = Date.now();
      return result;
    })
    .finally(() => {
      if (entry.promise === runPromise) entry.promise = null;
    });

  entry.promise = runPromise;
  return runPromise;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/boot/run-coalesced-boot-fetch.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Ensures #templateSelect keeps a selectable <option> for the active template
// if /api/templates fails during parallel boot.
window.QNA.ensureTemplateSelectFallbackOption = function ensureTemplateSelectFallbackOption(selectEl, templateId) {
  if (!selectEl || !templateId) {
    console.warn('[QNA] ensureTemplateSelectFallbackOption: selectEl or templateId missing');
    return false;
  }
  const hasOption = Array.from(selectEl.options || []).some((o) => o.value === templateId);
  if (hasOption) {
    selectEl.value = templateId;
    return false;
  }
  const fallbackOpt = document.createElement('option');
  fallbackOpt.value = templateId;
  fallbackOpt.textContent = templateId;
  selectEl.appendChild(fallbackOpt);
  selectEl.value = templateId;
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/boot/ensure-template-select-fallback-option.js:", qnaErr); }
;try {
if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
}

// Decides whether an activity event raised during startup (`!activityEnabled`) or
// while restoring an archived post (`state.isLoadingFromArchive`) should be allowed.
// Non-`*_changed` events (`archived_post_opened`) are always preserved, whereas
// programmatic boot-default and archive-restore `*_changed` calls
// (`photo_height_changed`, `pic_scale_changed`, `text_gap_changed`,
// `text_size_changed`, `headline_y_offset_changed`, `t2_changed`,
// `headline_changed`, `template_changed`, etc.) are suppressed unless triggered by
// direct user input (`opts.user === true`) outside archive restoration.
((typeof window !== 'undefined' && window.QNA) || (typeof module !== 'undefined' ? module : {})).shouldQueueBootActivity = function shouldQueueBootActivity(action, opts, state, activityEnabled) {
  const name = typeof action === 'string' ? action.trim() : '';
  if (!name) {
    console.warn('[QNA] shouldQueueBootActivity: action missing');
    return false;
  }
  if (!name.endsWith('_changed')) return true;
  if (state && state.isLoadingFromArchive) return false;
  if (activityEnabled) return true;
  return Boolean(opts && opts.user === true);
};

if (typeof module !== 'undefined' && module.exports && module.shouldQueueBootActivity) {
  module.exports = module.shouldQueueBootActivity;
}

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/boot/should-queue-boot-activity.js:", qnaErr); }
;try {
// Encodes an already-rendered <canvas> into a Blob in the requested format.
// Shared final stage for the canvas-producing browser export methods (snapDOM,
// html2canvas, html-to-image). For non-PNG formats it flattens onto a white
// background first, since JPG/WebP have no alpha channel.
async function encodeCanvasToBlob(canvas, cfg) {
  let out = canvas;
  if (cfg.format !== 'png') {
    const flat = document.createElement('canvas');
    flat.width = canvas.width;
    flat.height = canvas.height;
    const ctx = flat.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, flat.width, flat.height);
    ctx.drawImage(canvas, 0, 0);
    out = flat;
  }
  return await new Promise((resolve, reject) => {
    out.toBlob(
      blob => blob ? resolve(blob) : reject(new Error('Canvas encode failed.')),
      cfg.mime,
      cfg.quality
    );
  });
}

;if (typeof encodeCanvasToBlob === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'encodeCanvasToBlob')) window.encodeCanvasToBlob = encodeCanvasToBlob; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/encode-canvas-to-blob.js:", qnaErr); }
;try {
// The template's web fonts (DINNextArabic-*) are declared with @font-face inside
// the preview iframe, so they are only registered in the iframe document. The
// browser snapshot libs that rely on the parent document — html2canvas draws on
// a parent <canvas>, snapDOM / html-to-image scan parent stylesheets for fonts —
// fall back to a system font and the export looks wrong. This copies the iframe's
// @font-face rules into the parent document (once) and waits for them to load, so
// those methods have the real fonts available. The @font-face src URLs are
// absolute (/sos-qna-editor/fonts/...), so they resolve identically in the parent document.
async function ensureExportFonts() {
  const frame = document.getElementById('previewFrame');
  const doc = frame && (frame.contentDocument || (frame.contentWindow && frame.contentWindow.document));
  if (!doc || !document.fonts) return;

  const faces = [];
  for (const sheet of Array.from(doc.styleSheets)) {
    let rules;
    try { rules = sheet.cssRules; } catch (_) { continue; } // cross-origin sheet — skip
    for (const rule of Array.from(rules || [])) {
      if (rule.type === CSSRule.FONT_FACE_RULE) faces.push(rule.cssText);
    }
  }
  if (!faces.length) return;

  const css = faces.join('\n');
  let styleEl = document.getElementById('qna-export-fonts');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'qna-export-fonts';
    document.head.appendChild(styleEl);
  }
  if (styleEl.textContent !== css) styleEl.textContent = css;

  const families = faces
    .map(text => (text.match(/font-family:\s*['"]?([^;'"]+)/i) || [])[1])
    .filter(Boolean);
  try {
    await Promise.all(families.map(f => document.fonts.load(`16px '${f}'`)));
    await document.fonts.ready;
  } catch (_) { /* best-effort: fall back to whatever loaded */ }
}

;if (typeof ensureExportFonts === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'ensureExportFonts')) window.ensureExportFonts = ensureExportFonts; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/ensure-export-fonts.js:", qnaErr); }
;try {
// Export method 4 — DOM snapshot via the vendored @zumer/snapdom library.
// Like modern-screenshot it rasterizes the real preview #canvas (no design
// drift) fully client-side, but uses snapDOM's faster cloning engine. Renders
// to a canvas, then shares the common encoder. Returns a Blob.
async function exportWithSnapdom(cfg) {
  if ((!window.snapdom || typeof window.snapdom.toCanvas !== 'function')
    && window.QNA && typeof window.QNA.loadExportVendorScript === 'function') {
    await window.QNA.loadExportVendorScript('/sos-qna-editor/public/js/vendor/snapdom.js?v=20260625_2', function () {
      return !!(window.snapdom && typeof window.snapdom.toCanvas === 'function');
    });
  }
  if (!window.snapdom || typeof window.snapdom.toCanvas !== 'function') {
    throw new Error('snapDOM library is not loaded.');
  }
  const node = getPreviewCanvasNode();
  const doc = node.ownerDocument;
  if (doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }
  await ensureExportFonts();
  const canvas = await window.snapdom.toCanvas(node, { scale: 1, fast: false });
  return await encodeCanvasToBlob(canvas, cfg);
}

;if (typeof exportWithSnapdom === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportWithSnapdom')) window.exportWithSnapdom = exportWithSnapdom; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-with-snapdom.js:", qnaErr); }
;try {
// Export method 5 — re-rasterized DOM snapshot via the vendored html2canvas
// library. Unlike the SVG-foreignObject methods, html2canvas walks the DOM and
// redraws each node onto a canvas, so it is a useful independent comparison
// point (it can drift on some CSS features). Returns a Blob.
async function exportWithHtml2canvas(cfg) {
  if (typeof window.html2canvas !== 'function'
    && window.QNA && typeof window.QNA.loadExportVendorScript === 'function') {
    await window.QNA.loadExportVendorScript('/sos-qna-editor/public/js/vendor/html2canvas.js?v=20260625_2', function () {
      return typeof window.html2canvas === 'function';
    });
  }
  if (typeof window.html2canvas !== 'function') {
    throw new Error('html2canvas library is not loaded.');
  }
  const node = getPreviewCanvasNode();
  // Export at the template's OWN canvas size - a square card must not export as a portrait post.
  const size = getPreviewCanvasSize(node);
  const doc = node.ownerDocument;
  if (doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }
  await ensureExportFonts();
  const canvas = await window.html2canvas(node, {
    width: size.width,
    height: size.height,
    scale: 1,
    backgroundColor: cfg.format === 'png' ? null : '#ffffff',
    useCORS: true,
    logging: false
  });
  return await encodeCanvasToBlob(canvas, cfg);
}

;if (typeof exportWithHtml2canvas === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportWithHtml2canvas')) window.exportWithHtml2canvas = exportWithHtml2canvas; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-with-html2canvas.js:", qnaErr); }
;try {
// Export method 6 — DOM snapshot via the vendored html-to-image library (the
// project modern-screenshot was forked from). Captures the real #canvas using a
// slightly different inlining pipeline, then shares the common encoder. Returns
// a Blob.
async function exportWithHtmlToImage(cfg) {
  if ((!window.htmlToImage || typeof window.htmlToImage.toCanvas !== 'function')
    && window.QNA && typeof window.QNA.loadExportVendorScript === 'function') {
    await window.QNA.loadExportVendorScript('/sos-qna-editor/public/js/vendor/html-to-image.js?v=20260625_2', function () {
      return !!(window.htmlToImage && typeof window.htmlToImage.toCanvas === 'function');
    });
  }
  if (!window.htmlToImage || typeof window.htmlToImage.toCanvas !== 'function') {
    throw new Error('html-to-image library is not loaded.');
  }
  const node = getPreviewCanvasNode();
  // Export at the template's OWN canvas size - a square card must not export as a portrait post.
  const size = getPreviewCanvasSize(node);
  const doc = node.ownerDocument;
  if (doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }
  await ensureExportFonts();

  // html-to-image fetches every <img> src to inline it. An empty placeholder
  // src (e.g. the user-photo slot before a photo is chosen) resolves to the
  // page URL, returns the HTML document, and crashes the rasterizer — unlike
  // the other snapshot libs, which skip empty-src images. Temporarily swap any
  // empty src for a transparent pixel, then restore it after the snapshot.
  const TRANSPARENT_PX = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const patched = [];
  node.querySelectorAll('img').forEach(img => {
    if (!(img.getAttribute('src') || '').trim()) {
      patched.push([img, img.getAttribute('src')]);
      img.setAttribute('src', TRANSPARENT_PX);
    }
  });

  try {
    const canvas = await window.htmlToImage.toCanvas(node, {
      width: size.width,
      height: size.height,
      pixelRatio: 1,
      backgroundColor: cfg.format === 'png' ? undefined : '#ffffff',
      cacheBust: false,
      fetchRequestInit: { cache: 'force-cache' }
    });
    return await encodeCanvasToBlob(canvas, cfg);
  } catch (err) {
    // The library throws an Event, not an Error — normalize to a readable message.
    const msg = (err && err.message) || (err && err.type) || 'image/font load error';
    throw new Error(`html-to-image snapshot failed (${msg}).`);
  } finally {
    patched.forEach(([img, old]) => old == null ? img.removeAttribute('src') : img.setAttribute('src', old));
  }
}

;if (typeof exportWithHtmlToImage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportWithHtmlToImage')) window.exportWithHtmlToImage = exportWithHtmlToImage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-with-html-to-image.js:", qnaErr); }
;try {
// Export method 7 — server render via Playwright, a different headless engine
// than the Puppeteer methods. Posts the current post state to /api/render3,
// which drives a Chromium page through Playwright and screenshots it — useful to
// compare font/rendering fidelity against the Puppeteer path. Returns
// { blob, savedUrl }.
async function exportWithServerPlaywright(cfg, item) {
  const res = await fetch('/api/render3', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      template: (item.template && item.template.startsWith('new-templates-51')) ? 'new-templates-51' : item.template,
      section: item.section || '',
      headline: item.headline,
      date: state.date,
      imageUrl: item.imageUrl || '',
      photoHeight: state.photoHeight,
      picScale: item.picScale,
      imageY: item.imageY,
      imageX: item.imageX,
      mainboxY: item.mainboxY,
      textGap: item.textGap,
      textSize: item.textSize,
      headlineYOffset: typeof getEffectiveHeadlineYOffset === 'function' ? getEffectiveHeadlineYOffset(item) : item.headlineYOffset,
      t2Size: item.t2Size,
      logoVariant: item.logoVariant || 'anabi',
      t2: item.t2 || '',
      logoMode: item.logoMode,
      t2YOffset: item.t2YOffset,
      t2Hide: item.t2Hide,
      qnaLogoHide: Boolean(item.qnaLogoHide ?? state.qnaLogoHide),
      secondary: item.secondary,
      secondaryLogo: Boolean(item.secondaryLogo), // v3.14.98
      contentLang: (item && item.contentLang) || (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar'),
      filename: item.filename,
      format: cfg.format,
      quality: cfg.quality,
      ...identityPayload()
    })
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(e.error || `HTTP ${res.status}`);
  }
  const blob = await res.blob();
  return { blob, savedUrl: res.headers.get('X-QNA-Saved-To') || '' };
}

;if (typeof exportWithServerPlaywright === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportWithServerPlaywright')) window.exportWithServerPlaywright = exportWithServerPlaywright; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-with-server-playwright.js:", qnaErr); }
;try {
// Measures whether the rendered headline lines actually fit inside the
// #headline background box of the preview iframe, using real DOM layout
// (getBoundingClientRect / scrollWidth) instead of canvas.measureText —
// so measurement always matches what the browser will paint.
// Returns { applicable, fits, overflowPx, box, exclusions } where box and
// exclusions are rects in 1080×1350 canvas coordinates (used later by the
// exported-pixels verification).
window.QNA = window.QNA || {};
window.QNA.getHeadlineFitReport = function getHeadlineFitReport(previewFrame) {
  const notApplicable = { applicable: false, fits: true, overflowPx: 0, box: null, exclusions: [] };
  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  if (!doc) return notApplicable;

  const canvasEl = doc.getElementById('canvas');
  const headline = doc.getElementById('headline');
  const headlineText = doc.getElementById('headlineText');
  if (!canvasEl || !headline || !headlineText) return notApplicable;

  const style = win.getComputedStyle(headline);
  if (style.display === 'none' || style.visibility === 'hidden') return notApplicable;

  const lineEls = Array.from(headlineText.querySelectorAll('.headline-line'));
  if (!lineEls.length) return notApplicable;

  const canvasRect = canvasEl.getBoundingClientRect();
  if (!canvasRect.width || !canvasRect.height) return notApplicable;
  const scale = canvasRect.width / 1080;

  const toCanvasRect = rect => ({
    left: (rect.left - canvasRect.left) / scale,
    top: (rect.top - canvasRect.top) / scale,
    right: (rect.right - canvasRect.left) / scale,
    bottom: (rect.bottom - canvasRect.top) / scale
  });

  const boxRect = toCanvasRect(headline.getBoundingClientRect());
  const padLeft = (parseFloat(style.paddingLeft) || 0);
  const padRight = (parseFloat(style.paddingRight) || 0);
  const innerWidth = (boxRect.right - boxRect.left) - padLeft - padRight;

  let overflowPx = 0;

  // Horizontal: a line wider than its container (kashida-inflated line
  // rendered with a wider font than it was measured with).
  lineEls.forEach(el => {
    overflowPx = Math.max(overflowPx, el.scrollWidth - el.clientWidth);
    const r = toCanvasRect(el.getBoundingClientRect());
    overflowPx = Math.max(overflowPx, (r.right - r.left) - innerWidth - 1);
  });

  // Vertical: wrong-font wraps produce extra visual lines that spill past
  // the box top/bottom (the text block is vertically centered).
  const textRect = toCanvasRect(headlineText.getBoundingClientRect());
  overflowPx = Math.max(
    overflowPx,
    textRect.bottom - boxRect.bottom,
    boxRect.top - textRect.top
  );

  // Areas legitimately painted outside the headline box that the pixel
  // verification must ignore (date box, T2 preamble band).
  const exclusions = [];
  ['dateBox', 't2Background'].forEach(id => {
    const el = doc.getElementById(id);
    if (!el) return;
    const s = win.getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden') return;
    exclusions.push(toCanvasRect(el.getBoundingClientRect()));
  });

  return {
    applicable: true,
    fits: overflowPx <= 1.5,
    overflowPx: Math.max(0, overflowPx),
    box: boxRect,
    exclusions
  };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-headline-fit-report.js:", qnaErr); }
;try {
// Pre-export repair step for the verified export method. If the DOM fit
// report says a headline line escapes its background box, it: (1) waits for
// the iframe fonts, (2) re-runs the template's own setHeadline so lines are
// re-measured with the real font, and (3) as a last resort shrinks the
// rendered font size 1px at a time (down to 24px) until the DOM reports a
// clean fit. Returns the final fit report.
window.QNA = window.QNA || {};
window.QNA.refitHeadlineForExport = async function refitHeadlineForExport(previewFrame) {
  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  const waitFrames = count => {
    if (window.QNA && typeof window.QNA.waitExportAnimationFrames === 'function') {
      return window.QNA.waitExportAnimationFrames(win || window, count);
    }
    return new Promise(resolve => {
      const raf = (win && win.requestAnimationFrame) ? win.requestAnimationFrame.bind(win) : requestAnimationFrame;
      const next = remaining => (remaining <= 0 ? resolve() : raf(() => next(remaining - 1)));
      next(count);
    });
  };

  let report = window.QNA.getHeadlineFitReport(previewFrame);
  if (!report.applicable || report.fits || !doc) return report;

  // Step 1 — make sure the real font is in, then let the template re-wrap.
  try {
    if (doc.fonts && doc.fonts.ready) await doc.fonts.ready;
  } catch (_) { /* best-effort */ }
  if (win.QNA && typeof win.QNA.setHeadline === 'function') {
    win.QNA.setHeadline(win.QNA.currentHeadlineText || '');
  }
  await waitFrames(2);
  report = window.QNA.getHeadlineFitReport(previewFrame);
  if (report.fits) return report;

  // Step 2 — emergency shrink: reduce the rendered font size until the DOM
  // says every line fits. Justified lines stretch back to full box width,
  // so the layout stays visually correct, just slightly smaller.
  const headlineText = doc.getElementById('headlineText');
  if (!headlineText) return report;
  let size = parseFloat(win.getComputedStyle(headlineText).fontSize) || 52;
  const minFontSize = 24;
  while (!report.fits && size > minFontSize) {
    size -= 1;
    headlineText.style.fontSize = size + 'px';
    await waitFrames(1);
    report = window.QNA.getHeadlineFitReport(previewFrame);
  }
  if (win.QNA && typeof win.QNA.center51Texts === 'function') win.QNA.center51Texts(); // the smaller text back in the middle
  return report;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/refit-headline-for-export.js:", qnaErr); }
;try {
// Post-export verification for the verified export method. Decodes the
// exported image blob and scans the strips OUTSIDE the headline background
// box (left, right, and a shallow band below it) for bright text pixels.
// White headline glyphs found there mean the rasterizer painted text outside
// the box (font substitution in the snapshot clone) — the export is dirty.
// The date box / T2 rects reported by getHeadlineFitReport are skipped.
// Returns { applicable, clean, hits }.
window.QNA = window.QNA || {};
window.QNA.verifyExportHeadlinePixels = async function verifyExportHeadlinePixels(blob, report) {
  if (!blob || !report || !report.applicable || !report.box) {
    return { applicable: false, clean: true, hits: 0 };
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(blob);
  } catch (_) {
    // Undecodable blob — let the normal export flow surface the error.
    return { applicable: false, clean: true, hits: 0 };
  }

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  // JPG/WebP exports are flattened to white; PNG keeps the opaque template
  // background, so a plain draw is enough for both.
  ctx.drawImage(bitmap, 0, 0, W, H);
  if (typeof bitmap.close === 'function') bitmap.close();
  const data = ctx.getImageData(0, 0, W, H).data;

  const box = report.box;
  const margin = 10;
  const exclusions = (report.exclusions || []).map(r => ({
    left: r.left - margin,
    top: r.top - margin,
    right: r.right + margin,
    bottom: r.bottom + margin
  }));
  const isExcluded = (x, y) => exclusions.some(r =>
    x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);

  // Side strips are inset from the box top so the T2 band / white logo area
  // just above the box can never trip the check; text overflowing sideways
  // always crosses the mid rows anyway.
  const bandTop = Math.max(0, Math.round(box.top + 16));
  const bandBottom = Math.min(H - 1, Math.round(box.bottom - 6));
  const strips = [
    { x0: 0, x1: Math.max(0, Math.floor(box.left) - 3), y0: bandTop, y1: bandBottom },
    { x0: Math.min(W - 1, Math.ceil(box.right) + 3), x1: W - 1, y0: bandTop, y1: bandBottom },
    { // shallow band just below the box (vertical spill)
      x0: Math.max(0, Math.floor(box.left) + 6),
      x1: Math.min(W - 1, Math.ceil(box.right) - 6),
      y0: Math.min(H - 1, Math.round(box.bottom) + 4),
      y1: Math.min(H - 1, Math.round(box.bottom) + 26)
    }
  ];

  let hits = 0;
  const BRIGHT = 240;
  for (const s of strips) {
    for (let y = s.y0; y <= s.y1; y++) {
      const row = y * W;
      for (let x = s.x0; x <= s.x1; x++) {
        const i = (row + x) * 4;
        if (data[i] >= BRIGHT && data[i + 1] >= BRIGHT && data[i + 2] >= BRIGHT && data[i + 3] >= 200) {
          if (!isExcluded(x, y)) {
            hits++;
            if (hits > 400) return { applicable: true, clean: false, hits };
          }
        }
      }
    }
  }

  // A stray glyph fragment is hundreds of bright pixels; a handful is
  // antialiasing noise on gradient backgrounds.
  return { applicable: true, clean: hits < 40, hits };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/verify-export-headline-pixels.js:", qnaErr); }
;try {
// Export method 8 — Verified DOM snapshot (beta). Same engine as Method 1
// (modern-screenshot), wrapped in a text-overflow guarantee:
//   1. Pre-check + repair: refitHeadlineForExport verifies via real DOM
//      layout that every headline line fits its background box, re-wrapping
//      after fonts load (and shrinking as a last resort) if it doesn't.
//   2. Snapshot with Method 1's engine.
//   3. Post-check: verifyExportHeadlinePixels scans the ACTUAL exported
//      image for headline pixels outside the box.
//   4. Dirty result → one retry; still dirty → fall back to Server v2
//      (a real Chromium screenshot, immune to snapshot font substitution),
//      whose output is pixel-verified too. Never returns a dirty image.
async function exportWithVerifiedSnapshot(cfg, item) {
  const previewFrame = document.getElementById('previewFrame');
  if (!window.QNA || typeof window.QNA.refitHeadlineForExport !== 'function'
      || typeof window.QNA.verifyExportHeadlinePixels !== 'function') {
    throw new Error('Verified export helpers are not loaded.');
  }

  const attempt = async () => {
    const report = await window.QNA.refitHeadlineForExport(previewFrame);
    const blob = await exportWithModernScreenshot(cfg, item);
    const verdict = await window.QNA.verifyExportHeadlinePixels(blob, report);
    return { blob, verdict };
  };

  let { blob, verdict } = await attempt();
  if (!verdict.clean) {
    ({ blob, verdict } = await attempt());
  }
  if (verdict.clean) return blob;

  // Browser snapshot dirty twice — server fallback (screenshot-grade render).
  if (typeof exportWithServerV2 !== 'function') {
    throw new Error('النص خرج عن الصندوق في اللقطة ولا يتوفر تصدير الخادم البديل. / Headline overflowed in the snapshot and the server fallback is unavailable.');
  }
  const serverResult = await exportWithServerV2(cfg, item);
  const serverBlob = serverResult && serverResult.blob ? serverResult.blob : serverResult;
  const report = window.QNA.getHeadlineFitReport(previewFrame);
  const serverVerdict = await window.QNA.verifyExportHeadlinePixels(serverBlob, report);
  if (!serverVerdict.clean) {
    throw new Error('تعذّر إنتاج صورة نظيفة: النص خارج صندوق العنوان في كل المحاولات. / Verified export failed: headline text stayed outside its box in every attempt.');
  }
  return serverResult;
}

;if (typeof exportWithVerifiedSnapshot === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'exportWithVerifiedSnapshot')) window.exportWithVerifiedSnapshot = exportWithVerifiedSnapshot; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-with-verified-snapshot.js:", qnaErr); }
;try {
// v3.10.27 — Is this exported / archived file the ENGLISH edition? (Hasan 2026-09-30)
// English when ANY of these is true:
//   1. its template id ends with "-en"                          (infographic-fuel-prices-en)
//   2. it is marked left-to-right                                (orientation: 'ltr')
//   3. it or its background lives in an English folder           (…/english/…, …/en/…)
//   4. its file name has "en" or "english" as a SEPARATE word    (fuel_prices_en.png, background-english.jpg)
// A word inside another word does NOT count: "…_energy…", "…_entry…", "…_event…" are not English.
// Hasan's convention: name LTR backgrounds with "en" / "english" (e.g. background-en.png).
// Neutral helper (used by the Post + Infographics export card and by the infographics archive).
// One function per file (QNA rule).

function isEnglishEditionFile(file) {
  if (!file || typeof file !== 'object') return false;
  const meta = (file.metadata && typeof file.metadata === 'object') ? file.metadata : {};
  const lower = v => String(v || '').trim().toLowerCase();

  const template = lower(file.template || meta.template);
  if (/-en$/.test(template)) return true;

  if (lower(file.orientation) === 'ltr' || lower(meta.orientation) === 'ltr') return true;

  const paths = [file.path, file.url, file.savedUrl, file.imageUrl, file.background, meta.path, meta.url, meta.background]
    .map(p => { try { return decodeURIComponent(lower(p)); } catch (_) { return lower(p); } })
    .filter(Boolean);
  if (paths.some(p => /(^|\/)(en|english)\//.test(p))) return true;

  const names = [file.name, file.filename, meta.filename]
    .concat(paths.map(p => p.split('/').pop()))
    .map(n => lower(n).replace(/\.[a-z0-9]{2,5}$/, ''))
    .filter(Boolean);
  return names.some(n => /(^|[^a-z])(en|english)([^a-z]|$)/.test(n));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isEnglishEditionFile = isEnglishEditionFile;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = isEnglishEditionFile;
}

;if (typeof isEnglishEditionFile === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isEnglishEditionFile')) window.isEnglishEditionFile = isEnglishEditionFile; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/is-english-edition-file.js:", qnaErr); }
;try {
function renderMultiExportCard(file, index, total, uiLang) {
  const isAr = uiLang === 'ar';
  const isInfographic = typeof window !== 'undefined' && typeof window.QNA?.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(file && file.template)
    : String((file && file.template) || '').startsWith('infographic-');
  const isStory = !!(file && (file.isStory || String(file.name || '').includes('_story') || String(file.name || '').includes('-story') || String(file.template || '').endsWith('-story')));
  const isSecondary = !isInfographic && !isStory && !!(file && (file.isSecondary || String(file.name || '').includes('_image_') || String(file.name || '').includes('-secondary')));
  // v3.10.27 — exact markers only (was: '_en' anywhere in the name, so '…_energy…' was labelled English 1080×1080).
  const isEnglish = !isStory && !isSecondary && typeof window.QNA?.isEnglishEditionFile === 'function' && window.QNA.isEnglishEditionFile(file);

  const card = document.createElement('div');
  card.className = 'qna-multi-export-card';
  card.style.cssText = [
    'border:1px solid #d7dbe4',
    'border-radius:8px',
    'padding:14px',
    'background:#ffffff',
    'text-align:center',
    'box-shadow:0 2px 10px rgba(0,0,0,0.04)',
    'display:flex',
    'flex-direction:column',
    'align-items:center',
    'gap:8px',
    'transition:transform 0.15s ease, box-shadow 0.15s ease'
  ].join(';');

  const badge = document.createElement('span');
  badge.className = 'qna-export-type-badge';
  if (isStory) {
    badge.textContent = isAr ? 'مقاس ستوري · Story (1080×1920)' : 'Story Size · 1080×1920';
    badge.style.cssText = 'background:#8A1538;color:#ffffff;font-size:12px;font-weight:700;padding:3px 12px;border-radius:12px;display:inline-block;letter-spacing:0.3px';
  } else if (isSecondary) {
    badge.textContent = isAr ? 'منشور إضافي · Secondary Post (1080×1350)' : 'Secondary Post · 1080×1350';
    badge.style.cssText = 'background:#475569;color:#ffffff;font-size:12px;font-weight:700;padding:3px 12px;border-radius:12px;display:inline-block;letter-spacing:0.3px';
  } else if (isEnglish) {
    badge.textContent = isAr ? 'النسخة الإنجليزية · English (1080×1080)' : 'English Edition · 1080×1080';
    badge.style.cssText = 'background:#1e5470;color:#ffffff;font-size:12px;font-weight:700;padding:3px 12px;border-radius:12px;display:inline-block;letter-spacing:0.3px';
  } else {
    badge.textContent = isAr ? 'المنشور الأساسي · Main Post (1080×1350)' : 'Main Post · 1080×1350';
    badge.style.cssText = 'background:#0f172a;color:#ffffff;font-size:12px;font-weight:700;padding:3px 12px;border-radius:12px;display:inline-block;letter-spacing:0.3px';
  }

  const label = document.createElement('div');
  label.className = 'qna-export-filename';
  label.textContent = `${index + 1}. ${file && file.name ? file.name : 'image.png'}`;
  label.style.cssText = 'color:#5f6472;font-size:12px;line-height:1.35;word-break:break-word;max-width:320px';

  const img = document.createElement('img');
  img.src = (file && (file.url || file.savedUrl)) || '';
  img.alt = (file && file.name) || 'preview';
  img.loading = 'lazy';
  img.style.cssText = [
    'display:block',
    'width:auto',
    'max-width:100%',
    isStory ? 'max-height:360px' : 'max-height:300px',
    'margin:4px auto',
    'border:1px solid #e2e8f0',
    'border-radius:6px',
    'background:#ffffff',
    'box-shadow:0 3px 12px rgba(0,0,0,0.08)'
  ].join(';');

  const downloadBtn = document.createElement('button');
  downloadBtn.type = 'button';
  downloadBtn.className = 'btn btn-secondary qna-single-download-btn';
  downloadBtn.dataset.exportAction = 'download-index';
  downloadBtn.dataset.exportIndex = String(index);
  const dimLabel = isStory ? '1080×1920' : (isEnglish ? '1080×1080' : '1080×1350');
  downloadBtn.textContent = isAr
    ? `تحميل هذا المقاس PNG (${dimLabel})`
    : `Download this PNG (${dimLabel})`;
  downloadBtn.style.cssText = [
    'cursor:pointer',
    'font-size:12px',
    'font-weight:600',
    'padding:6px 14px',
    'border-radius:6px',
    'border:1.5px solid #8A1538',
    'background:#ffffff',
    'color:#8A1538',
    'margin-top:4px',
    'transition:all 0.15s ease'
  ].join(';');

  card.append(badge, label, img, downloadBtn);
  return card;
}

if (typeof window !== 'undefined') {
  window.renderMultiExportCard = renderMultiExportCard;
  window.QNA = window.QNA || {};
  window.QNA.renderMultiExportCard = renderMultiExportCard;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { renderMultiExportCard };
}

;if (typeof renderMultiExportCard === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderMultiExportCard')) window.renderMultiExportCard = renderMultiExportCard; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/render-multi-export-card.js:", qnaErr); }
;try {
function getDefaultUiLanguage(storage) {
  const migrationKey = 'qnaEditorArabicDefault20260701';
  try {
    if (!storage.getItem(migrationKey)) {
      storage.setItem(migrationKey, '1');
      storage.setItem('qnaEditorLang', 'ar');
      return 'ar';
    }
    return storage.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar';
  } catch (_) {
    return 'ar';
  }
}

;if (typeof getDefaultUiLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getDefaultUiLanguage')) window.getDefaultUiLanguage = getDefaultUiLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-default-ui-language.js:", qnaErr); }
;try {
// Single predicate used by every content-direction branch in the editor and in
// the templates. Anything that needs to know "is the post text English?" asks
// this function, so the definition of LTR lives in exactly one place.
function isLtrContent(contentLang) {
  const lang = String(contentLang || '').toLowerCase();
  return ['en', 'fr', 'de', 'es', 'ru'].includes(lang);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isLtrContent = isLtrContent;
  window.isLtrContent = isLtrContent;
}

;if (typeof isLtrContent === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isLtrContent')) window.isLtrContent = isLtrContent; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/is-ltr-content.js:", qnaErr); }
;try {
// Maps a content language to the two CSS custom properties every template uses
// for text direction. Templates never test the language themselves - they only
// consume --content-dir and --content-align-edge, so adding a third language
// later means changing this map and nothing else.
//
// alignEdge is the "start" edge of the text: right for RTL, left for LTR. It is
// used wherever a template aligns text to the reading edge (51 T2 badge, the
// last line of a justified headline, the phone-call date).
function getContentDirectionVars(contentLang) {
  const ltr = window.QNA && window.QNA.isLtrContent
    ? window.QNA.isLtrContent(contentLang)
    : String(contentLang || '').toLowerCase() === 'en';

  return ltr
    ? { dir: 'ltr', alignEdge: 'left', oppositeEdge: 'right' }
    : { dir: 'rtl', alignEdge: 'right', oppositeEdge: 'left' };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getContentDirectionVars = getContentDirectionVars;
}

;if (typeof getContentDirectionVars === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getContentDirectionVars')) window.getContentDirectionVars = getContentDirectionVars; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-content-direction-vars.js:", qnaErr); }
;try {
// Seeds the content language on first run from the UI language, so an English
// interface starts producing English (LTR) posts and an Arabic interface starts
// producing Arabic (RTL) posts.
//
// Once the user touches the content-language toggle their explicit choice is
// stored under qnaContentLang and this function stops overriding it - the two
// languages are then independent, which is what lets an editor write an Arabic
// post while keeping the English interface.
function getDefaultContentLanguage(storage, uiLang) {
  const ltrLangs = ['en', 'fr', 'de', 'es', 'ru'];
  if (uiLang === 'en') {
    try {
      const saved = storage ? storage.getItem('qnaContentLang') : null;
      if (saved && ltrLangs.includes(saved)) return saved;
    } catch (_) {}
    return 'en';
  }
  try {
    const saved = storage ? storage.getItem('qnaContentLang') : null;
    if (saved === 'ar' || (saved && ltrLangs.includes(saved))) return saved;
  } catch (_) {}
  return 'ar';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultContentLanguage = getDefaultContentLanguage;
}

;if (typeof getDefaultContentLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getDefaultContentLanguage')) window.getDefaultContentLanguage = getDefaultContentLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-default-content-language.js:", qnaErr); }
;try {
// Reads the current content language, falling back to Arabic so that any code
// path reaching this before the toggle is installed behaves exactly as the
// editor did before English support existed.
function getContentLanguage() {
  const validLangs = ['en', 'ar', 'fr', 'de', 'es', 'ru'];
  if (window.QNA && validLangs.includes(String(window.QNA.contentLang || '').toLowerCase())) {
    return String(window.QNA.contentLang).toLowerCase();
  }
  try {
    const stored = String(localStorage.getItem('qnaContentLang') || '').toLowerCase();
    return validLangs.includes(stored) ? stored : 'ar';
  } catch (_) {
    return 'ar';
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getContentLanguage = getContentLanguage;
}

;if (typeof getContentLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getContentLanguage')) window.getContentLanguage = getContentLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-content-language.js:", qnaErr); }
;try {
// Flips the dir attribute on the editor's own post-text inputs so that typing
// English feels native: the caret starts on the correct side and trailing
// punctuation lands where the writer expects.
//
// Only fields whose value ends up printed on the post are touched. Interface
// inputs (search boxes, the X-post URL, email fields) keep their own direction,
// which is why the list is explicit rather than a blanket querySelectorAll.
function applyContentLanguageToInputs(contentLang) {
  const dir = window.QNA && window.QNA.isLtrContent && window.QNA.isLtrContent(contentLang)
    ? 'ltr'
    : 'rtl';

  const postTextInputIds = [
    'headlineInput',
    't2Input',
    'callT1Input',
    'callT2Input',
    'callT3Input',
    'exT1Input',
    'exT2Input',
    'exT3Input'
  ];

  postTextInputIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.dir = dir;
    el.style.textAlign = dir === 'ltr' ? 'left' : 'right';
  });

  const generatedSection = document.getElementById('generatedFieldsSection');
  if (generatedSection) {
    generatedSection.querySelectorAll('textarea, input[type="text"]').forEach(el => {
      el.dir = dir;
      el.style.textAlign = dir === 'ltr' ? 'left' : 'right';
    });
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyContentLanguageToInputs = applyContentLanguageToInputs;
}

;if (typeof applyContentLanguageToInputs === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyContentLanguageToInputs')) window.applyContentLanguageToInputs = applyContentLanguageToInputs; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-content-language-to-inputs.js:", qnaErr); }
;try {
// Persists the chosen content language and pushes it to every consumer:
// the editor's own text inputs, the toggle chips, and the live preview.
//
// The preview is refreshed through the caller-supplied render callback rather
// than reloaded directly, so this function stays independent of how any given
// template rebuilds itself.
// `persist: false` applies a language for this session without recording it as
// the user's choice. That is what the Arabic interface uses: it forces content
// to Arabic while leaving a saved English preference intact, so switching the
// interface back to English restores the editor's own setting rather than
// silently resetting it.
function setContentLanguage(lang, onChanged, options = {}) {
  const validLangs = ['en', 'ar', 'fr', 'de', 'es', 'ru'];
  const next = validLangs.includes(String(lang || '').toLowerCase()) ? String(lang || '').toLowerCase() : 'ar';
  const persist = options.persist !== false;
  window.QNA = window.QNA || {};
  window.QNA.contentLang = next;

  if (persist) {
    try {
      localStorage.setItem('qnaContentLang', next);
    } catch (_) {
      // A blocked storage must not stop the language from applying this session.
    }
  }

  document.querySelectorAll('[data-content-lang-choice]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.contentLangChoice === next);
  });

  if (window.QNA.applyContentLanguageToInputs) {
    window.QNA.applyContentLanguageToInputs(next);
  }

  // The date printed on the post is generated text, not something the editor
  // typed, so it has to be regenerated in the new language rather than left as
  // whatever the previous language produced.
  if (typeof onChanged === 'function') onChanged(next);
  return next;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setContentLanguage = setContentLanguage;
}

;if (typeof setContentLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'setContentLanguage')) window.setContentLanguage = setContentLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/set-content-language.js:", qnaErr); }
;try {
// Wires the English / Arabic content-language chips that sit above the post
// text inputs, and applies the starting state.
//
// The starting state comes from getDefaultContentLanguage, which reads the
// user's saved choice first and only falls back to the UI language when no
// choice has ever been made. That is what makes the toggle "default from the
// interface, then stay where the user put it".
function installContentLanguageToggle(uiLang, onChanged) {
  const chips = document.querySelectorAll('[data-content-lang-choice]');
  chips.forEach(btn => {
    btn.addEventListener('click', () => {
      window.QNA.setContentLanguage(btn.dataset.contentLangChoice, onChanged);
    });
  });

  const initial = window.QNA.getDefaultContentLanguage(localStorage, uiLang);
  window.QNA.setContentLanguage(initial, onChanged);
  return initial;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installContentLanguageToggle = installContentLanguageToggle;
}

;if (typeof installContentLanguageToggle === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installContentLanguageToggle')) window.installContentLanguageToggle = installContentLanguageToggle; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-content-language-toggle.js:", qnaErr); }
;try {
// The content-language toggle is an English-interface control only.
//
// Hiding a control that still holds state is a trap: an editor who picks
// English text, switches the interface to Arabic, and then sees the toggle
// vanish would be left producing English posts with no visible way to change
// it. So hiding the toggle also forces the content language to Arabic.
//
// The forced value is applied with persist: false, which means the editor's own
// saved choice survives untouched. Switching the interface back to English
// restores whatever they had selected rather than silently resetting them to
// Arabic. In short: the Arabic interface *overrides* the setting, it does not
// *overwrite* it.
function applyUiLanguageToContentToggle(uiLang, onChanged) {
  const field = document.querySelector('.content-language-field');
  const isArabicUi = uiLang === 'ar';

  if (field) field.hidden = isArabicUi;
  document.querySelectorAll('[data-content-lang-choice]').forEach(btn => {
    btn.disabled = isArabicUi;
  });

  if (isArabicUi) {
    window.QNA.setContentLanguage('ar', onChanged, { persist: false });
    return 'ar';
  }

  // In the English interface / Languages Unit: default is ALWAYS LTR ('en' or active LTR language).
  const restored = window.QNA.getDefaultContentLanguage
    ? window.QNA.getDefaultContentLanguage(localStorage, uiLang)
    : 'en';
  window.QNA.setContentLanguage(restored, onChanged);
  if (window.QNA.applyContentLanguageToInputs) {
    window.QNA.applyContentLanguageToInputs(restored);
  }
  return restored;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyUiLanguageToContentToggle = applyUiLanguageToContentToggle;
}

;if (typeof applyUiLanguageToContentToggle === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyUiLanguageToContentToggle')) window.applyUiLanguageToContentToggle = applyUiLanguageToContentToggle; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-ui-language-to-content-toggle.js:", qnaErr); }
;try {
// Single-function helper to set default English UI and Content language for English Section (القسم الإنجليزي) editors upon login.
window.QNA = window.QNA || {};

window.QNA.applyEnglishEditorDefaultUiLanguage = function applyEnglishEditorDefaultUiLanguage(profile, applyLanguageFunc, setContentLangFunc) {
  if (!profile || !profile.name) return false;
  const isEnglish = window.QNA.isEnglishEditor && window.QNA.isEnglishEditor(profile.name, profile.email);
  const isLanguages = window.QNA.isLanguagesEditor && window.QNA.isLanguagesEditor(profile.name, profile.email);
  const onChanged = (window.QNA && typeof window.QNA.onContentLanguageChanged === 'function')
    ? window.QNA.onContentLanguageChanged
    : undefined;

  if (isLanguages) {
    const contentLang = window.QNA.getLanguagesUnitContentLang
      ? window.QNA.getLanguagesUnitContentLang(profile.name, profile.email)
      : 'de';

    try {
      localStorage.setItem('qnaEditorArabicDefault20260701', '1');
      localStorage.setItem('qnaEditorLang', 'en');
      localStorage.setItem('qnaContentLang', contentLang);
    } catch (_) {}

    if (typeof applyLanguageFunc === 'function') {
      applyLanguageFunc('en');
    }

    if (typeof setContentLangFunc === 'function') {
      setContentLangFunc(contentLang, onChanged);
    } else if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
      window.QNA.setContentLanguage(contentLang, onChanged);
    }

    if (window.QNA && typeof window.QNA.updateForeignLangUiState === 'function') {
      window.QNA.updateForeignLangUiState(contentLang);
    }

    const headlineInput = typeof document !== 'undefined' ? document.getElementById('headlineInput') : null;
    if (headlineInput && window.QNA && typeof window.QNA.getForeignHeadlineInputPlaceholder === 'function') {
      const ph = window.QNA.getForeignHeadlineInputPlaceholder(contentLang);
      if (ph) headlineInput.placeholder = ph;
    }
    return true;
  } else if (isEnglish) {
    try {
      localStorage.setItem('qnaEditorArabicDefault20260701', '1');
      localStorage.setItem('qnaEditorLang', 'en');
      localStorage.setItem('qnaContentLang', 'en');
    } catch (_) {}

    if (window.QNA && typeof window.QNA.updateForeignLangUiState === 'function') {
      window.QNA.updateForeignLangUiState('');
    }

    if (typeof applyLanguageFunc === 'function') {
      applyLanguageFunc('en');
    }

    if (typeof setContentLangFunc === 'function') {
      setContentLangFunc('en', onChanged);
    } else if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
      window.QNA.setContentLanguage('en', onChanged);
    }

    return true;
  } else {
    const selectedCat = (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('qnaSelectedCategoryId') || '').toLowerCase();
    if (!selectedCat || (selectedCat !== 'english' && selectedCat !== 'languages_unit')) {
      try {
        localStorage.setItem('qnaEditorArabicDefault20260701', '1');
        localStorage.setItem('qnaEditorLang', 'ar');
        localStorage.setItem('qnaContentLang', 'ar');
      } catch (_) {}

      if (window.QNA && typeof window.QNA.updateForeignLangUiState === 'function') {
        window.QNA.updateForeignLangUiState('');
      }

      if (typeof applyLanguageFunc === 'function') {
        applyLanguageFunc('ar');
      }

      if (typeof setContentLangFunc === 'function') {
        setContentLangFunc('ar', onChanged);
      } else if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
        window.QNA.setContentLanguage('ar', onChanged);
      }
    }
  }
  return false;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-english-editor-default-ui-language.js:", qnaErr); }
;try {
// Latin counterpart to justifyLineWithKashidas.
//
// The Arabic justifier stretches a line by inserting tatweel (kashida)
// characters between joinable letters. That is meaningless in Latin script - it
// would print literal "ـ" marks through English words - so English lines are
// stretched by widening the gaps between words instead.
//
// The kashida function returns a rewritten string; this one returns a
// word-spacing value in pixels, because the text itself must not change. The
// caller applies it as style.wordSpacing. Returning 0 means "leave the line
// alone", which is the correct result for a single-word line or a line that is
// already at or beyond the target width.
//
// Each line is rendered in its own nowrap div, so CSS text-align: justify
// cannot do this for us - the browser only justifies lines it broke itself.
function justifyLineWithWordSpacing(ctx, line, maxWidth) {
  const text = String(line || '').trim();
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= 1) return 0;

  const naturalWidth = ctx.measureText(text).width;
  if (naturalWidth >= maxWidth) return 0;

  const gaps = words.length - 1;
  const extraPerGap = (maxWidth - naturalWidth) / gaps;

  // A gap stretched past roughly one space-width per gap reads as broken
  // spacing rather than justified text (the classic "rivers" problem on a
  // short last-but-one line). Beyond that cap the line is left ragged, which
  // looks far better than a line of isolated words.
  const spaceWidth = ctx.measureText(' ').width || 0;
  const maxExtraPerGap = spaceWidth * 3;

  return Math.max(0, Math.min(extraPerGap, maxExtraPerGap));
}

if (typeof window !== 'undefined') {
  window.justifyLineWithWordSpacing = justifyLineWithWordSpacing;
  window.QNA = window.QNA || {};
  window.QNA.justifyLineWithWordSpacing = justifyLineWithWordSpacing;
}

;if (typeof justifyLineWithWordSpacing === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'justifyLineWithWordSpacing')) window.justifyLineWithWordSpacing = justifyLineWithWordSpacing; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/justify-line-with-word-spacing.js:", qnaErr); }
;try {
// The date printed on the post, in the language of the post text.
//
// Arabic keeps the exact wording the editor has always produced (it mirrors the
// original Bot_Prepare.jsx), so Arabic posts are unchanged. English uses the
// same day-date-month-year order rather than a US-style ordering, because the
// date sits in a fixed-width pill on several templates and reordering it would
// change where the line breaks.
function formatPostDate(date, contentLang) {
  const lang = String(contentLang || '').toLowerCase();

  const AR_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const FR_DAYS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const FR_MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

  const DE_DAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const DE_MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
    'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  const ES_DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const ES_MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  const RU_DAYS = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  const RU_MONTHS = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня',
    'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'];

  let days = AR_DAYS;
  let months = AR_MONTHS;

  if (lang === 'fr') {
    days = FR_DAYS;
    months = FR_MONTHS;
  } else if (lang === 'de') {
    days = DE_DAYS;
    months = DE_MONTHS;
  } else if (lang === 'es') {
    days = ES_DAYS;
    months = ES_MONTHS;
  } else if (lang === 'ru') {
    days = RU_DAYS;
    months = RU_MONTHS;
  } else if (lang === 'en' || (window.QNA && window.QNA.isLtrContent && window.QNA.isLtrContent(lang))) {
    days = EN_DAYS;
    months = EN_MONTHS;
  }

  // v3.14.270 (German team, 2026-12-25): «Freitag, der 25. Dezember 2026» — German only
  if (lang === 'de') return `${days[date.getDay()]}, der ${date.getDate()}. ${months[date.getMonth()]} ${date.getFullYear()}`;
  return `${days[date.getDay()]} ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatPostDate = formatPostDate;
}

;if (typeof formatPostDate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'formatPostDate')) window.formatPostDate = formatPostDate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/format-post-date.js:", qnaErr); }
;try {
// The subtitle (T2) a new post starts with, in the language of the post text.
//
// This is a real starting *value*, not a placeholder: it is written into
// state.t2 and into the T2 input, and it is what prints on the post if the
// editor never touches the field. That is why it has to follow the content
// language - an English post was otherwise stamped with the Arabic word
// التمهيدي before a single key was pressed.
function getDefaultSubtitleText(contentLang) {
  const lang = String(contentLang || (window.QNA && window.QNA.getContentLanguage
    ? window.QNA.getContentLanguage()
    : 'ar')).toLowerCase();

  const map = {
    fr: 'Préliminaire',
    de: 'Vorläufig',
    es: 'Preliminar',
    ru: 'Предварительно',
    en: 'Preliminary',
    ar: 'التمهيدي'
  };
  if (map[lang]) return map[lang];

  if (window.QNA && typeof window.QNA.getForeignSubtitleDefault === 'function') {
    const foreignSubtitle = window.QNA.getForeignSubtitleDefault(lang);
    if (foreignSubtitle) return foreignSubtitle;
  }

  return window.QNA.isLtrContent(lang) ? 'Preliminary' : 'التمهيدي';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultSubtitleText = getDefaultSubtitleText;
}

;if (typeof getDefaultSubtitleText === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getDefaultSubtitleText')) window.getDefaultSubtitleText = getDefaultSubtitleText; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-default-subtitle-text.js:", qnaErr); }
;try {
// Translates the subtitle when the content language flips - but only when it is
// still the untouched default.
//
// A subtitle the editor actually typed is their words and must survive the
// switch; replacing it would silently destroy work. So the swap only happens
// when the current value is empty or is exactly the other language's default,
// which is the only case where the text is ours rather than theirs.
function syncDefaultSubtitleLanguage(nextLang) {
  const defaults = ['Preliminary', 'التمهيدي', 'Préliminaire', 'Vorläufig', 'Preliminar', 'Предварительно'];
  const input = document.getElementById('t2Input');
  const current = String((input && input.value) || '').trim();

  if (current && !defaults.includes(current)) return null;

  const next = window.QNA.getDefaultSubtitleText(nextLang);
  if (input) {
    input.placeholder = next;
    input.value = '';
  }
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncDefaultSubtitleLanguage = syncDefaultSubtitleLanguage;
}

;if (typeof syncDefaultSubtitleLanguage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'syncDefaultSubtitleLanguage')) window.syncDefaultSubtitleLanguage = syncDefaultSubtitleLanguage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sync-default-subtitle-language.js:", qnaErr); }
;try {
(function exposeLowHeightImageLayout(root) {
  function getLowHeightImageLayout(naturalWidth, naturalHeight, frameWidth = 1080) {
    const width = Math.max(0, Number(naturalWidth) || 0);
    const height = Math.max(0, Number(naturalHeight) || 0);
    const outputWidth = Math.max(1, Number(frameWidth) || 1080);
    const layoutHeight = 692;
    const rawFrameHeight = width && height ? Math.round(outputWidth * (height / width)) : 0;
    const centeredFrameHeight = Math.max(1, Math.min(layoutHeight, rawFrameHeight || layoutHeight));

    return {
      useAutoSideCrop: rawFrameHeight > 0 && rawFrameHeight < 630,
      showVerticalCenterOption: rawFrameHeight > 0 && rawFrameHeight < 692,
      layoutHeight,
      rawFrameHeight,
      centeredFrameHeight,
      centeredTopOffset: Math.max(0, Math.round((layoutHeight - centeredFrameHeight) / 2))
    };
  }

  root.QNA = root.QNA || {};
  root.QNA.getLowHeightImageLayout = getLowHeightImageLayout;
  if (typeof module !== 'undefined' && module.exports) module.exports = getLowHeightImageLayout;
})(typeof window !== 'undefined' ? window : globalThis);

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-low-height-image-layout.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Flattens a PNG's transparent areas onto WHITE before it is uploaded.
//
// A transparent PNG does not come out black, which is the usual guess. It comes out PATCHY:
// the photo window is a plain <img> sitting over the template's own artwork, so whatever the
// template happens to draw behind that window shows through the transparent pixels. Measured
// on amir-call-post with a fully transparent backdrop: white in two corners and maroon
// (96,13,38) in the other two. A logo dropped in that way looks broken in a different place
// on every template, and differently again if the photo frame is moved.
//
// Flattening to white gives one predictable result everywhere: a logo on a clean white plate,
// which is what a logo on a QNA post is meant to look like.
//
// WHY THE BROWSER DOES THIS AND NOT THE SERVER: there is no image library in the project -
// no sharp, no jimp - and sips is macOS only, so it does not exist on Render. Adding a native
// dependency to satisfy one upload is a poor trade when the page already has a canvas that
// decodes every PNG variant correctly: palette + tRNS, greyscale + alpha, 16-bit, interlaced.
//
// AN OPAQUE PNG IS RETURNED UNTOUCHED - the original File object, not a re-encode. Re-encoding
// every PNG would change its bytes and its size for no reason, and the archive keeps what was
// uploaded. Only a file that actually has transparency is rewritten.
//
// Fails OPEN. If anything here throws - a canvas larger than the browser will allocate, a
// decode failure, a tainted context - the original file is returned and the upload proceeds
// exactly as it did before. Blocking an editor's upload to fix its background would be a far
// worse bug than the one this fixes.
window.QNA.flattenTransparentPngToWhite = async function flattenTransparentPngToWhite(file) {
  if (!file) return file;
  const isUn = (typeof window !== 'undefined' && window.state && window.state.template && window.state.template.startsWith('un-'))
    || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isUnTemplateName === 'function' && window.state && window.QNA.isUnTemplateName(window.state.template));
  if (isUn) return file;
  const isPng = file.type === 'image/png' || /\.png$/i.test(file.name || '');
  if (!isPng) return file;

  let objectUrl = '';
  try {
    const bitmap = await new Promise((resolve, reject) => {
      objectUrl = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('png decode failed'));
      image.src = objectUrl;
    });

    const width = bitmap.naturalWidth || bitmap.width;
    const height = bitmap.naturalHeight || bitmap.height;
    if (!width || !height) return file;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(bitmap, 0, 0);

    // Read the alpha channel before deciding to rewrite anything. Every fourth byte is alpha;
    // one pixel below 255 is enough, and the scan stops there rather than reading the rest.
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let hasTransparency = false;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] !== 255) { hasTransparency = true; break; }
    }
    if (!hasTransparency) return file;

    // destination-over paints the white UNDER what is already drawn, so semi-transparent
    // pixels blend with white instead of being replaced by it. A soft logo edge stays soft;
    // filling first and redrawing would keep the same result for hard edges but this way the
    // anti-aliased ones do not gain a halo.
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) return file;
    return new File([blob], file.name || 'image.png', {
      type: 'image/png',
      lastModified: file.lastModified || Date.now()
    });
  } catch (error) {
    console.error('Flattening the PNG background to white failed; uploading it unchanged:', error);
    return file;
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/flatten-transparent-png-to-white.js:", qnaErr); }
;try {
// v3.14.113 (Hasan, 5 Dec 2026: «block any psd upload by any user») — refuses Photoshop (.psd / .psb) files picked in
// ANY file input of the page, dropped or pasted on it (capture phase, before the editor's own handlers), with a clear Arabic
// notice. Converting a big PSD on the server took ~850 MB and crashed stable (512 MB) on 4 + 5 Dec 2026; the server
// refuses PSD too (server/reject-psd-upload.js). Registers window.QNA.installPsdUploadBlock. One function per file.
(function () {
  window.QNA = window.QNA || {};
  window.QNA.installPsdUploadBlock = function installPsdUploadBlock() {
    if (window.__qnaPsdUploadBlock) return;
    window.__qnaPsdUploadBlock = true;
    const isPsd = (f) => /\.(psd|psb)$/i.test(f && f.name || '') || /photoshop|x-psd/i.test(f && f.type || '');
    const warn = (files, all) => {
      const box = document.createElement('div');
      box.setAttribute('role', 'alert');
      box.dir = 'rtl';
      const others = all > files.length ? ' — لم يُرفع أي ملف من هذه المجموعة، أعد اختيار الصور بدون ملف الفوتوشوب' : '';
      box.textContent = `⚠️ ملفات فوتوشوب (PSD) غير مسموح برفعها — يرجى حفظ التصميم كصورة PNG أو JPG ثم رفعه. الملف: ${files.map((f) => f.name).join('، ')}${others}`;
      box.style.cssText = 'position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:999999;background:#8A1538;color:#fff;padding:12px 18px;border-radius:10px;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(box);
      setTimeout(() => box.remove(), 8000);
    };
    document.addEventListener('change', (event) => {
      const input = event.target;
      if (!input || input.tagName !== 'INPUT' || input.type !== 'file' || !input.files || !input.files.length) return;
      const picked = Array.from(input.files);
      const psd = picked.filter(isPsd);
      if (!psd.length) return;
      event.stopImmediatePropagation();
      input.value = '';
      warn(psd, picked.length);
    }, true);
    document.addEventListener('paste', (event) => { // the editor uploads pasted images too
      const files = event.clipboardData && event.clipboardData.files ? Array.from(event.clipboardData.files) : [];
      const psd = files.filter(isPsd);
      if (!psd.length) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      warn(psd, files.length);
    }, true);
    document.addEventListener('drop', (event) => {
      const files = event.dataTransfer && event.dataTransfer.files ? Array.from(event.dataTransfer.files) : [];
      const psd = files.filter(isPsd);
      if (!psd.length) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      warn(psd, files.length);
    }, true);
  };
  window.QNA.installPsdUploadBlock();
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/upload/install-psd-upload-block.js:", qnaErr); }
;try {
// v3.13.65 (Hasan, 5 Nov 2026) — one photo may be at most 30 MB. Checks the files picked in ANY file input of the
// page (capture phase, before the editor's own handler): an image over 30 MB is refused with a clear Arabic notice
// instead of the generic «upload failed» from the server's 413. v3.14.113: PDF / AI / EPS are limited to 30 MB too (they
// crashed stable's memory when converted). Registers window.QNA.installUploadSizeGuard. One function per file (QNA rule).
(function () {
  window.QNA = window.QNA || {};
  window.QNA.installUploadSizeGuard = function installUploadSizeGuard() {
    if (window.__qnaUploadSizeGuard) return;
    window.__qnaUploadSizeGuard = true;
    const MAX = 30 * 1024 * 1024;
    document.addEventListener('change', (event) => {
      const input = event.target;
      if (!input || input.tagName !== 'INPUT' || input.type !== 'file' || !input.files || !input.files.length) return;
      const tooBig = Array.from(input.files).filter((f) => f.size > MAX); // v3.14.113 (Hasan): PDF / AI / EPS ≤ 30 MB too
      if (!tooBig.length) return;
      event.stopImmediatePropagation();
      input.value = '';
      const names = tooBig.map((f) => `${f.name} (${Math.round(f.size / 1048576)} MB)`).join('، ');
      const box = document.createElement('div');
      box.setAttribute('role', 'alert');
      box.dir = 'rtl';
      box.textContent = `⚠️ الحد الأقصى لحجم الملف 30 ميغابايت — لم يُرفع: ${names}`;
      box.style.cssText = 'position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:999999;background:#8A1538;color:#fff;padding:12px 18px;border-radius:10px;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(box);
      setTimeout(() => box.remove(), 7000);
    }, true);
    // v3.14.113 (Carbon review): drag-and-drop and paste upload too — refuse files over 30 MB there as well
    const refuseDropped = (event, files) => {
      const big = files.filter((f) => f.size > MAX);
      if (!big.length) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const box = document.createElement('div');
      box.setAttribute('role', 'alert');
      box.dir = 'rtl';
      box.textContent = `⚠️ الحد الأقصى لحجم الملف 30 ميغابايت — لم يُرفع: ${big.map((f) => `${f.name} (${Math.round(f.size / 1048576)} MB)`).join('، ')}`;
      box.style.cssText = 'position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:999999;background:#8A1538;color:#fff;padding:12px 18px;border-radius:10px;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(box);
      setTimeout(() => box.remove(), 7000);
    };
    document.addEventListener('drop', (event) => refuseDropped(event, event.dataTransfer && event.dataTransfer.files ? Array.from(event.dataTransfer.files) : []), true);
    document.addEventListener('paste', (event) => refuseDropped(event, event.clipboardData && event.clipboardData.files ? Array.from(event.clipboardData.files) : []), true);
  };
  window.QNA.installUploadSizeGuard();
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/upload/install-upload-size-guard.js:", qnaErr); }
;try {
// v3.14.115 (Hasan, 6 Dec 2026: «block eps also … allow jpg, jpeg, png, pdf … webp», «ok, block AI») — the photo
// uploads take ONLY JPG / JPEG, PNG, WEBP and PDF. Takes a list of File objects and returns the allowed ones; for the
// refused ones (EPS, AI, PSD, HEIC, TIFF, GIF, BMP, SVG, AVIF …) it shows one Anabi notice in Arabic that says what to
// save them as. Allow-list: any other file (RAW photos, Word …) is refused with the same notice.
// The server checks the file's real bytes again (reject-disallowed-upload-type.js). Registers
// window.QNA.filterAllowedUploadTypes. One function per file (QNA rule).
(function () {
  window.QNA = window.QNA || {};
  window.QNA.filterAllowedUploadTypes = function filterAllowedUploadTypes(files) {
    const list = Array.from(files || []).filter(Boolean);
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/pjpeg', 'image/jfif', 'image/x-citrix-jpeg', 'image/x-citrix-pjpeg', 'image/png', 'image/x-png', 'image/webp', 'application/pdf'];
    const allowedExt = ['jpg', 'jpeg', 'jpe', 'jfif', 'png', 'webp', 'pdf'];
    const blockedExt = ['ai', 'ait', 'eps', 'epsf', 'ps', 'psd', 'psb', 'heic', 'heif', 'tif', 'tiff', 'gif', 'bmp', 'svg', 'svgz', 'avif', 'ico', 'raw', 'cr2', 'nef', 'dng'];
    const refused = [];
    const allowed = list.filter((file) => {
      const type = String(file.type || '').toLowerCase();
      const ext = ((/\.([a-z0-9]{1,12})$/i.exec(String(file.name || '')) || [])[1] || '').toLowerCase();
      // allow-list (Carbon review): a known type, or no / generic type with an allowed extension (a pasted «image.png» …)
      const ok = !blockedExt.includes(ext) && (allowedTypes.includes(type)
        || ((!type || type === 'application/octet-stream') && (allowedExt.includes(ext) || !ext)));
      const bad = !ok;
      if (bad) refused.push(file);
      return !bad;
    });
    if (refused.length) {
      const exts = refused.map((f) => ((/\.([a-z0-9]{1,12})$/i.exec(String(f.name || '')) || [])[1] || '').toLowerCase());
      const hint = exts.some((e) => e === 'ai' || e === 'ait') ? 'احفظ ملف Illustrator بصيغة PDF أو PNG ثم ارفعه'
        : exts.some((e) => e === 'heic' || e === 'heif') ? 'احفظ صورة الآيفون بصيغة JPG ثم ارفعها'
          : 'احفظ الملف بصيغة JPG أو PNG أو WEBP أو PDF ثم ارفعه';
      const box = document.createElement('div');
      box.setAttribute('role', 'alert');
      box.dir = 'rtl';
      box.className = 'qna-upload-type-refused';
      box.textContent = `⚠️ يُقبل فقط JPG أو PNG أو WEBP أو PDF — لم يُرفع: ${refused.map((f) => f.name || 'ملف').join('، ')}. ${hint}`;
      box.style.cssText = 'position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:999999;background:#8A1538;color:#fff;padding:12px 18px;border-radius:10px;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(box);
      setTimeout(() => box.remove(), 8000);
    }
    return allowed;
  };
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/upload/filter-allowed-upload-types.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Carries a generated template's field values into the preview URL used for EXPORT.
//
// The live preview is driven by setAll on the iframe that is already open. An export is not: it
// reloads the iframe at a freshly built URL and captures what renders. Every built-in template
// puts its own values into that URL - headline, callT1, logoVariant - and the generated shell
// already reads `generatedFields` back out of it. Nothing wrote it, so an exported generated
// post rendered with every field empty.
//
// Follows the same shape as writeAmirCallPreviewParams and writeExcellencyPreviewParams, so
// buildPreviewUrlForItem gains one more call rather than another branch.
//
// The values are JSON because the field NAMES are the admin's own words: an Arabic label with
// spaces and punctuation cannot be a URL parameter name, and one encoded blob keeps the reader
// on the other side simple - it already does JSON.parse.
window.QNA.writeGeneratedPreviewParams = function writeGeneratedPreviewParams(params, meta, item) {
  if (!params || !meta || meta.variant !== 'generated') return false;
  // The field store is an ES module; index.html bridges collectGeneratedFieldsPayload onto
  // window.QNA, so that is the supported way for a classic script to read it.
  let values = item && item.generatedFields;
  if (!values && typeof window.QNA.collectGeneratedFieldsPayload === 'function') {
    values = (window.QNA.collectGeneratedFieldsPayload(meta) || {}).generatedFields;
    if (values && item && item.photoHeightMode === 'auto') values.photoHeightManual = false; // v3.14.117 (Carbon): auto-sized export pictures keep the auto frame
  }
  if (!values) return false;
  try {
    params.set('generatedFields', JSON.stringify(values));
    return true;
  } catch (error) {
    // A value that cannot be serialised must not take the whole export down with it: the post
    // renders with whatever else is set, which is visibly wrong rather than silently missing.
    console.error('Generated field values could not be written to the preview URL:', error);
    return false;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/generated-template/write-generated-preview-params.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Takes the exported image straight off a generated template's preview canvas.
//
// Every export method in this project rasterises the preview's DOM - clone the node, inline the
// fonts and images, draw it through an SVG foreignObject or html2canvas. That is the only way to
// turn a template built from HTML and CSS into a picture.
//
// A generated template is not built from HTML and CSS. Its preview IS a canvas, composed at the
// full 1080x1350 export size by the same function the exporter would be trying to reproduce. So
// there is nothing to rasterise: the pixels are already the answer, and reading them costs one
// toBlob instead of a font-inlining round trip that can only lose fidelity.
//
// It also unblocks the export outright. getPreviewCanvasNode looks for an element with id
// "canvas"; the generated shell has "generatedCanvas" inside "generatedStage", so every method
// threw "Preview is not ready yet" before reaching its first line. No generated template existed
// until now, so nothing had ever hit it.
//
// Returns null - not an error - when the preview is not a generated one, so the caller falls
// through to the normal DOM path for the eight built-in templates.
window.QNA.captureGeneratedPreviewBlob = async function captureGeneratedPreviewBlob(previewFrame, cfg) {
  const doc = previewFrame
    && (previewFrame.contentDocument
      || (previewFrame.contentWindow && previewFrame.contentWindow.document));
  const canvas = doc && doc.getElementById('generatedCanvas');
  if (!canvas) return null;

  // The compositor redraws on every value change and the last one may still be in flight.
  // window.QNA.ready() resolves once a render has completed.
  const win = previewFrame.contentWindow;
  if (win && win.QNA && typeof win.QNA.ready === 'function') {
    try { await win.QNA.ready(); } catch (_) { /* a failed render must not block the capture */ }
  }

  const mime = (cfg && cfg.mime) || 'image/png';
  const quality = cfg && cfg.quality;
  const blob = await new Promise((resolve, reject) => {
    try {
      canvas.toBlob(result => (result ? resolve(result) : reject(new Error('empty canvas'))), mime, quality);
    } catch (error) {
      reject(error);
    }
  });
  return { blob };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/generated-template/capture-generated-preview-blob.js:", qnaErr); }
//# sourceMappingURL=/sos-qna-editor/public/__bundle/editor-features-2.js.map?v=9126b59fa9f3