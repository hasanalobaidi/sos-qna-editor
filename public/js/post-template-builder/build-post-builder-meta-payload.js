// Converts Post Template Builder state into a generated-templates meta.json payload and flat values map for composeGeneratedPostCanvas.
export function buildPostBuilderMetaPayload(state, options = {}) {
  const s = state || {};
  const objects = Array.isArray(s.objects) ? s.objects : [];
  const usePreviewVisibility = options.usePreviewVisibility !== false;
  const defaultSamplePhotoUrl = options.defaultSamplePhotoUrl || '';

  const protection = {
    footerProtectHeight: Math.max(0, Math.min(500, Number(s.protection && s.protection.footerProtectHeight !== undefined ? s.protection.footerProtectHeight : 150))),
    imageTextProtectGap: Math.max(0, Math.min(300, Number(s.protection && s.protection.imageTextProtectGap !== undefined ? s.protection.imageTextProtectGap : 35))),
    expandMainTextWhenSubtitleHidden: Boolean(!s.protection || s.protection.expandMainTextWhenSubtitleHidden !== false),
  };

  const fields = {};
  const layers = [];
  const previewValues = {};

  for (let i = 0; i < objects.length; i += 1) {
    const obj = objects[i];
    if (!obj) continue;

    const x = Math.round(Number(obj.x) || 0);
    const y = Math.round(Number(obj.y) || 0);
    const width = Math.max(24, Math.round(Number(obj.width) || 200));
    const height = Math.max(24, Math.round(Number(obj.height) || 80));
    const shorter = Math.max(1, Math.min(width, height));

    if (obj.kind === 'shape') {
      const cornerPx = Math.max(0, Number(obj.cornerRadius) || 0);
      const borderRadiusPct = Math.min(50, (cornerPx / shorter) * 100);
      layers.push({
        id: obj.id || `shape_${i + 1}`,
        name: obj.labelAr || obj.labelEn || `Shape ${i + 1}`,
        type: 'shape',
        shapeType: 'rect',
        templateRole: 'fixed-element',
        x,
        y,
        width,
        height,
        fillColor: obj.fillColor || '#8A1538',
        fillOpacity: 100,
        strokeColor: obj.strokeColor || '#FFFFFF',
        strokeWidth: Math.max(0, Number(obj.strokeWidth) || 0),
        borderRadius: borderRadiusPct,
        opacity: obj.opacity !== undefined ? Math.round(Number(obj.opacity) <= 1 ? Number(obj.opacity) * 100 : Number(obj.opacity)) : 100,
        hidden: usePreviewVisibility ? Boolean(obj.previewHidden) : false,
        visible: usePreviewVisibility ? !obj.previewHidden : true,
      });
      continue;
    }

    if (obj.kind === 'fixed-image') {
      layers.push({
        id: obj.id || `fixed_img_${i + 1}`,
        name: obj.labelAr || obj.labelEn || `Asset ${i + 1}`,
        type: 'image',
        templateRole: 'fixed-element',
        x,
        y,
        width,
        height,
        src: obj.assetUrl || '',
        assetUrl: obj.assetUrl || '',
        opacity: obj.opacity !== undefined ? Math.round(Number(obj.opacity) <= 1 ? Number(obj.opacity) * 100 : Number(obj.opacity)) : 100,
        hidden: usePreviewVisibility ? Boolean(obj.previewHidden) : false,
        visible: usePreviewVisibility ? !obj.previewHidden : true,
      });
      continue;
    }

    if (obj.kind === 'qna-logo' || obj.kind === 'qna-footer') {
      const isFooter = obj.kind === 'qna-footer';
      const brandFieldName = String(obj.fieldName || (isFooter ? 'qnaFooterColor' : 'qnaLogoColor')).trim();
      const variant = (obj.variant || obj.colorVariant) === 'anabi' ? 'anabi' : 'white';
      const anabiUrl = isFooter ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png' : '/sos-qna-editor/public/qna-brand/qna-logo-anabi.png';
      const whiteUrl = isFooter ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png' : '/sos-qna-editor/public/qna-brand/qna-logo-white.png';
      const activeUrl = variant === 'anabi' ? anabiUrl : whiteUrl;
      const emitEditorControl = obj.allowEditorVariantToggle !== false || Boolean(obj.showHideToggle);

      if (isFooter && obj.barEnabled) {
        const barH = Math.max(24, Math.min(260, Number(obj.barHeight) || 72));
        const barCornerPx = Math.max(0, Number(obj.barCornerRadius) || 0);
        const barShorter = Math.max(1, Math.min(1080, barH));
        const barRadiusPct = Math.min(50, (barCornerPx / barShorter) * 100);
        layers.push({
          id: `${obj.id || 'qna_footer'}_bar`,
          name: 'شريط خلفية الفوتر',
          type: 'shape',
          shapeType: 'rect',
          templateRole: 'fixed-element',
          linkedToField: emitEditorControl ? brandFieldName : undefined,
          x: 0,
          y: Math.max(0, 1350 - barH),
          width: 1080,
          height: barH,
          fillColor: obj.barColor || '#8A1538',
          fillOpacity: 100,
          strokeColor: '#FFFFFF',
          strokeWidth: 0,
          borderRadius: barRadiusPct,
          opacity: 100,
          hidden: usePreviewVisibility ? Boolean(obj.previewHidden) : false,
          visible: usePreviewVisibility ? !obj.previewHidden : true,
        });
      }

      if (emitEditorControl) {
        const brandFieldDef = {
          type: 'text',
          control: 'image-toggle',
          label: obj.labelAr || (isFooter ? 'فوتر قنا' : 'شعار قنا'),
          labelAr: obj.labelAr || (isFooter ? 'فوتر قنا' : 'شعار قنا'),
          labelEn: obj.labelEn || (isFooter ? 'QNA Footer' : 'QNA Logo'),
          default: variant,
          defaultText: variant,
          bounds: { x, y, width, height },
          imageOptions: [
            {
              value: 'anabi',
              label: isFooter ? 'فوتر عنابي (#8A1538)' : 'شعار عنابي (#8A1538)',
              labelEn: isFooter ? 'Maroon Footer' : 'Maroon Logo',
              src: anabiUrl,
            },
            {
              value: 'white',
              label: isFooter ? 'فوتر أبيض (#FFFFFF)' : 'شعار أبيض (#FFFFFF)',
              labelEn: isFooter ? 'White Footer' : 'White Logo',
              src: whiteUrl,
            },
          ],
          controls: {
            hideToggle: Boolean(obj.showHideToggle),
            defaultHidden: Boolean(obj.defaultHidden),
          },
        };
        if (obj.showHideToggle) {
          brandFieldDef.hideToggle = {
            valueKey: `${brandFieldName}Hidden`,
            label: `إظهار ${obj.labelAr || (isFooter ? 'فوتر قنا' : 'شعار قنا')}`,
            labelEn: `Show ${obj.labelEn || (isFooter ? 'QNA Footer' : 'QNA Logo')}`,
            defaultHidden: Boolean(obj.defaultHidden),
          };
        }
        fields[brandFieldName] = brandFieldDef;
        previewValues[brandFieldName] = variant;
        if (usePreviewVisibility && obj.previewHidden) {
          previewValues[`${brandFieldName}Hidden`] = true;
        } else if (!usePreviewVisibility && obj.defaultHidden) {
          previewValues[`${brandFieldName}Hidden`] = true;
        }
        layers.push({
          id: obj.id || `brand_${brandFieldName}`,
          name: obj.labelAr || obj.labelEn || brandFieldName,
          type: 'text',
          templateRole: 'text-slot',
          fieldName: brandFieldName,
          x,
          y,
          width,
          height,
          opacity: obj.opacity !== undefined ? Math.round(Number(obj.opacity) <= 1 ? Number(obj.opacity) * 100 : Number(obj.opacity)) : 100,
          hidden: usePreviewVisibility ? Boolean(obj.previewHidden) : false,
          visible: usePreviewVisibility ? !obj.previewHidden : true,
        });
      } else {
        layers.push({
          id: obj.id || `brand_fixed_${i + 1}`,
          name: obj.labelAr || obj.labelEn || (isFooter ? 'QNA Footer' : 'QNA Logo'),
          type: 'image',
          templateRole: 'fixed-element',
          x,
          y,
          width,
          height,
          src: activeUrl,
          assetUrl: activeUrl,
          opacity: obj.opacity !== undefined ? Math.round(Number(obj.opacity) <= 1 ? Number(obj.opacity) * 100 : Number(obj.opacity)) : 100,
          hidden: usePreviewVisibility ? Boolean(obj.previewHidden) : false,
          visible: usePreviewVisibility ? !obj.previewHidden : true,
        });
      }
      continue;
    }

    const fieldName = String(obj.fieldName || `field_${i + 1}`).trim();

    if (obj.kind === 'image-slot') {
      const heightMin = Math.max(120, Number(obj.heightMin) || 400);
      const heightMax = Math.min(1200, Number(obj.heightMax) || 920);
      const horizMin = Number(obj.horizMin) || -250;
      const horizMax = Number(obj.horizMax) || 250;

      const cornerType = obj.cornerType || (obj.frameShape === 'circle' ? 'circle' : ((Number(obj.frameRadius) || 0) > 0 ? 'curved' : 'hard'));
      const isCircle = cornerType === 'circle';
      const isHard = cornerType === 'hard';
      const rawRadius = Math.max(0, Number(obj.frameRadius !== undefined ? obj.frameRadius : 24));
      const effectiveRadius = (isCircle || isHard) ? 0 : Math.max(1, rawRadius || 24);
      const cornerRadii = (!isCircle && !isHard && obj.perCornerEnabled)
        ? {
            tl: obj.cornerTl !== false ? effectiveRadius : 0,
            tr: obj.cornerTr !== false ? effectiveRadius : 0,
            br: obj.cornerBr !== false ? effectiveRadius : 0,
            bl: obj.cornerBl !== false ? effectiveRadius : 0,
          }
        : null;

      const strokeEnabled = obj.strokeEnabled !== undefined ? Boolean(obj.strokeEnabled) : (Number(obj.borderWidth) || 0) > 0;
      const effectiveBorderWidth = strokeEnabled ? Math.max(1, Number(obj.borderWidth) || 6) : 0;

      const fieldDef = {
        type: 'image',
        slotType: 'image-slot',
        label: obj.labelAr || 'الصورة الرئيسية',
        labelAr: obj.labelAr || 'الصورة الرئيسية',
        labelEn: obj.labelEn || 'Main Image',
        bounds: { x, y, width, height },
        photoControls: obj.showPhotoControls !== false,
        controls: {
          hideToggle: Boolean(obj.showHideToggle),
          defaultHidden: Boolean(obj.defaultHidden),
          photoControls: obj.showPhotoControls !== false,
          frameHeightSlider: Boolean(obj.showFrameHeightSlider),
          heightMin,
          heightMax,
          verticalSlider: Boolean(obj.showVerticalSlider),
          horizontalSlider: Boolean(obj.showHorizontalSlider),
          horizMin,
          horizMax,
        },
      };

      if (obj.showHideToggle) {
        fieldDef.hideToggle = {
          valueKey: `${fieldName}Hidden`,
          label: `إظهار ${obj.labelAr || 'الصورة'}`,
          labelEn: `Show ${obj.labelEn || 'Image'}`,
          defaultHidden: Boolean(obj.defaultHidden),
        };
      }
      if (obj.showFrameHeightSlider) {
        fieldDef.frameHeightSlider = {
          valueKey: `${fieldName}FrameHeight`,
          label: `ارتفاع ${obj.labelAr || 'إطار الصورة'}`,
          labelEn: `${obj.labelEn || 'Image frame'} height`,
          min: heightMin,
          max: heightMax,
          default: height,
        };
      }
      if (obj.showVerticalSlider) {
        fieldDef.verticalSlider = {
          valueKey: `${fieldName}YOffset`,
          label: `تحريك ${obj.labelAr || 'الصورة'} عمودياً`,
          labelEn: `Move ${obj.labelEn || 'Image'} vertically`,
          protectTop: 0,
          protectBottom: 1350 - protection.footerProtectHeight,
        };
      }
      if (obj.showHorizontalSlider) {
        fieldDef.horizontalSlider = {
          valueKey: `${fieldName}XOffset`,
          label: `تحريك ${obj.labelAr || 'الصورة'} أفقياً`,
          labelEn: `Move ${obj.labelEn || 'Image'} horizontally`,
          min: horizMin,
          max: horizMax,
        };
      }

      fields[fieldName] = fieldDef;

      previewValues[fieldName] = obj.sampleImageUrl || defaultSamplePhotoUrl || '';
      if (usePreviewVisibility && obj.previewHidden) {
        previewValues[`${fieldName}Hidden`] = true;
      } else if (!usePreviewVisibility && obj.defaultHidden) {
        previewValues[`${fieldName}Hidden`] = true;
      }
      if (Number.isFinite(Number(obj.previewFrameHeight)) && Number(obj.previewFrameHeight) > 0) {
        previewValues[`${fieldName}FrameHeight`] = Number(obj.previewFrameHeight);
      }

      layers.push({
        id: obj.id || `frame_${fieldName}`,
        name: obj.labelAr || obj.labelEn || fieldName,
        type: 'frame',
        templateRole: 'image-slot',
        fieldName,
        x,
        y,
        width,
        height,
        frameShape: isCircle ? 'circle' : 'rect',
        frameRadius: effectiveRadius,
        cornerRadii,
        borderWidth: effectiveBorderWidth,
        borderColor: obj.borderColor || '#FFFFFF',
        bgColor: obj.frameBgColor || 'rgba(0,0,0,0.18)',
        shadowBlur: obj.shadowEnabled ? Math.max(2, Number(obj.shadowBlur) || 18) : 0,
        shadowColor: obj.shadowColor || 'rgba(0,0,0,0.45)',
        shadowOffsetY: obj.shadowEnabled ? 8 : 0,
        featherBottom: Math.max(0, Number(obj.featherBottom) || 0),
        opacity: 100,
        hidden: usePreviewVisibility ? Boolean(obj.previewHidden) : false,
        visible: true,
      });
      continue;
    }

    const isDate = obj.kind === 'date' || obj.kind === 'day';
    const maxSize = Math.max(14, Number(obj.fontSize) || 42);
    const minSize = Math.max(12, Math.min(maxSize, Number(obj.minFontSize) || 20));
    const sliderMax = Math.max(maxSize, Number(obj.sliderMax) || maxSize + 24);
    const horizMin = Number(obj.horizMin) || -250;
    const horizMax = Number(obj.horizMax) || 250;

    const fieldDef = {
      type: isDate ? 'date' : 'text',
      label: obj.labelAr || fieldName,
      labelAr: obj.labelAr || fieldName,
      labelEn: obj.labelEn || fieldName,
      default: obj.sampleText || '',
      defaultText: obj.sampleText || '',
      multiline: obj.kind === 'headline',
      required: !obj.showHideToggle,
      bounds: { x, y, width, height },
      typography: {
        fontFamily: obj.fontFamily || 'DINNextArabic-Bold',
        maxSize,
        minSize,
        lineHeight: Number(obj.lineHeight) || 1.22,
        align: obj.align || 'right',
        color: obj.color || '#FFFFFF',
      },
      controls: {
        hideToggle: Boolean(obj.showHideToggle),
        defaultHidden: Boolean(obj.defaultHidden),
        fontSizeSlider: Boolean(obj.showFontSizeSlider),
        sliderMin: minSize,
        sliderMax,
        verticalSlider: Boolean(obj.showVerticalSlider),
        horizontalSlider: Boolean(obj.showHorizontalSlider),
        horizMin,
        horizMax,
      },
    };

    if (obj.showHideToggle) {
      fieldDef.hideToggle = {
        valueKey: `${fieldName}Hidden`,
        label: `إظهار ${obj.labelAr || fieldName}`,
        labelEn: `Show ${obj.labelEn || fieldName}`,
        defaultHidden: Boolean(obj.defaultHidden),
      };
    }
    if (obj.showFontSizeSlider) {
      fieldDef.fontSizeSlider = {
        valueKey: `${fieldName}FontSize`,
        label: `حجم خط ${obj.labelAr || fieldName}`,
        labelEn: `${obj.labelEn || fieldName} text size`,
        min: minSize,
        max: sliderMax,
        default: maxSize,
      };
    }
    if (obj.showVerticalSlider) {
      fieldDef.verticalSlider = {
        valueKey: `${fieldName}YOffset`,
        label: `تحريك ${obj.labelAr || fieldName} عمودياً`,
        labelEn: `Move ${obj.labelEn || fieldName} vertically`,
        protectTop: Math.max(0, y - 140),
        protectBottom: Math.max(y + height, 1350 - protection.footerProtectHeight),
      };
    }
    if (obj.showHorizontalSlider) {
      fieldDef.horizontalSlider = {
        valueKey: `${fieldName}XOffset`,
        label: `تحريك ${obj.labelAr || fieldName} أفقياً`,
        labelEn: `Move ${obj.labelEn || fieldName} horizontally`,
        min: horizMin,
        max: horizMax,
      };
    }

    fields[fieldName] = fieldDef;

    previewValues[fieldName] = obj.sampleText !== undefined ? String(obj.sampleText) : '';
    if (usePreviewVisibility && obj.previewHidden) {
      previewValues[`${fieldName}Hidden`] = true;
    } else if (!usePreviewVisibility && obj.defaultHidden) {
      previewValues[`${fieldName}Hidden`] = true;
    }

    if (obj.boxBgEnabled) {
      const boxW = Math.min(1080, width + 36);
      const boxH = height + 20;
      const boxShorter = Math.max(1, Math.min(boxW, boxH));
      const boxCornerPx = Math.max(0, Number(obj.boxBgRadius) || 14);
      const boxRadiusPct = Math.min(50, (boxCornerPx / boxShorter) * 100);
      layers.push({
        id: `${obj.id || fieldName}_box_bg`,
        name: `${obj.labelAr || fieldName} — خلفية`,
        type: 'shape',
        shapeType: 'rect',
        templateRole: 'fixed-element',
        linkedToField: fieldName,
        x: Math.max(0, x - 18),
        y: Math.max(0, y - 10),
        width: boxW,
        height: boxH,
        fillColor: obj.boxBgColor || '#6D0F2B',
        fillOpacity: 100,
        strokeColor: '#FFFFFF',
        strokeWidth: 0,
        borderRadius: boxRadiusPct,
        opacity: 100,
        hidden: usePreviewVisibility ? Boolean(obj.previewHidden) : false,
        visible: true,
      });
    }

    layers.push({
      id: obj.id || `text_${fieldName}`,
      name: obj.labelAr || obj.labelEn || fieldName,
      type: 'text',
      templateRole: isDate ? 'date-field' : 'text-slot',
      fieldName,
      x,
      y,
      width,
      boxWidth: width,
      height,
      maxHeight: height,
      text: obj.sampleText || '',
      direction: 'auto',
      fontFamily: obj.fontFamily || 'DINNextArabic-Bold',
      fontSize: maxSize,
      minFontSize: minSize,
      lineHeight: Number(obj.lineHeight) || 1.22,
      color: obj.color || '#FFFFFF',
      align: obj.align || 'right',
      autoShrink: true,
      opacity: 100,
      hidden: usePreviewVisibility ? Boolean(obj.previewHidden) : false,
      visible: true,
    });
  }

  const serializedObjects = [];
  for (let i = 0; i < objects.length; i += 1) {
    const item = objects[i];
    if (!item) continue;
    serializedObjects.push({
      ...item,
      sampleImageElement: undefined,
      assetImageElement: undefined,
    });
  }

  const meta = {
    name: s.templateId || 'custom-post-template',
    id: s.templateId || 'custom-post-template',
    title: s.nameAr || 'قالب منشور جديد',
    titleEn: s.nameEn || s.nameAr || 'New Post Template',
    nameAr: s.nameAr || 'قالب منشور جديد',
    nameEn: s.nameEn || 'New Post Template',
    categoryGroup: s.categoryGroup || '51',
    categoryAr: s.categoryAr || 'العام والأقسام',
    categoryEn: s.categoryEn || 'General & Sections',
    background: 'background.png',
    canvas: { width: 1080, height: 1350 },
    width: 1080,
    height: 1350,
    protection,
    fields,
    source: {
      tool: 'post-template-builder',
      builder: 'post-template-builder',
      workspaceWidth: 1080,
      workspaceHeight: 1350,
      layers,
    },
    builderState: {
      bgMode: s.bgMode || 'preset',
      bgFitMode: s.bgFitMode || 'cover',
      bgColor: s.bgColor || '#8A1538',
      bgGradientEnd: s.bgGradientEnd || '#5A0C23',
      bgPresetUrl: s.bgPresetUrl || '/sos-qna-editor/templates/new-templates-51/assets/51_main_bg.png',
      protection,
      objects: serializedObjects,
    },
  };

  return {
    meta,
    previewValues,
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildPostBuilderMetaPayload = buildPostBuilderMetaPayload;
}
