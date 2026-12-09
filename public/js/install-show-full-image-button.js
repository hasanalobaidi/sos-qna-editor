window.QNA = window.QNA || {};

window.QNA.installShowFullImageButton = function installShowFullImageButton() {
  const button = document.getElementById('btnImageFullSize');
  const warning = document.getElementById('fullImageLowHeightWarningModal');
  const closeButton = document.getElementById('btnCloseFullImageLowHeightWarning');
  if (!button || !warning || !closeButton) return;

  button.addEventListener('click', async () => {
    const current = window.state || {};
    const isUn = String(current.template || '').startsWith('un-');
    const is51 = String(current.template || '').startsWith('new-templates-51');
    const isPhoneCall = current.template === 'phone-call-post';
    if (!is51 && !isPhoneCall && !isUn) return;

    const unSample = isUn ? '/sos-qna-editor/templates/un-ameer-post/assets/UNimage.png' : '';
    // v3.13.45 — «🆕 New Post Template» templates use their light-grey sample photo instead of the UN logo.
    const imageUrl = current.imageUrl || ((window.QNA && typeof window.QNA.resolveNewPostTemplatePhoto === 'function')
      ? window.QNA.resolveNewPostTemplatePhoto(current.template, unSample) : unSample);
    if (!imageUrl) return;

    if (isPhoneCall) {
      window.setPicScale(100);
      window.setImageX(50);
      window.setImageY(50);
      window.syncPreview();
      window.logActivity('show_full_image_applied', { template: current.template });
      return;
    }

    let width = Number(current.imageWidth) || 0;
    let height = Number(current.imageHeight) || 0;
    if (!width || !height) {
      const image = new Image();
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
        image.src = imageUrl;
      });
      width = image.naturalWidth;
      height = image.naturalHeight;
      current.imageWidth = width;
      current.imageHeight = height;
    }

    if (isUn) {
      const aspectRatio = height / (width || 1);
      current.imageAspectRatio = aspectRatio;
      current.photoHeightManual = false;
      if (window.QNA && typeof window.QNA.resolveUnAutoPhotoHeight === 'function') {
        const targetHeight = window.QNA.resolveUnAutoPhotoHeight({
          headlineText: (document.getElementById('headlineInput') ? document.getElementById('headlineInput').value : current.headline),
          textSize: current.textSize,
          imageWidth: width,
          imageHeight: height,
          imageAspectRatio: aspectRatio,
          textGap: current.textGap,
          isManual: false,
          requestedHeight: current.photoHeight,
          template: current.template
        });
        window.setPhotoHeight(targetHeight, { source: 'auto' });
      } else if (aspectRatio <= 0.95) {
        const targetHeight = Math.min(880, Math.max(300, Math.round(1010 * aspectRatio)));
        window.setPhotoHeight(targetHeight, { source: 'show-full-image' });
      }
      window.setPicScale(100);
      window.setImageX(50);
      window.setImageY(0);
      window.syncPreview();
      window.logActivity('show_full_image_applied', {
        imageWidth: width,
        imageHeight: height,
        aspectRatio,
        template: current.template
      });
      return;
    }

    const layout = window.QNA.getLowHeightImageLayout(width, height, 1080);
    if (!layout.rawFrameHeight) return;

    current.isLowHeightImage = false;
    current.pendingLowHeightWarning = false;
    current.lowHeightWarningShownForUrl = current.imageUrl;
    current.lowHeightRawFrameHeight = layout.rawFrameHeight;
    current.photoBaseHeight = layout.rawFrameHeight;
    const imageWarning = document.getElementById('lowHeightImageModal');
    const exportWarning = document.getElementById('lowHeightExportWarningModal');
    if (imageWarning) imageWarning.style.display = 'none';
    if (exportWarning) exportWarning.style.display = 'none';

    window.setPhotoHeight(layout.rawFrameHeight, { source: 'show-full-image' });
    window.setPicScale(100);
    window.setImageX(50);
    window.setImageY(0);
    window.updateLowHeightLayoutOption();
    window.syncPreview();
    window.logActivity('show_full_image_applied', {
      imageWidth: width,
      imageHeight: height,
      frameHeight: layout.rawFrameHeight,
      template: current.template
    });

    if (layout.rawFrameHeight <= 630) {
      if (typeof window.applyLanguage === 'function') {
        window.applyLanguage(window.uiLang || localStorage.getItem('qnaEditorLang') || 'ar');
      }
      warning.style.display = 'flex';
    }
  });

  closeButton.addEventListener('click', () => {
    warning.style.display = 'none';
  });
};
