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
