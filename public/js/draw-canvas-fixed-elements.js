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
