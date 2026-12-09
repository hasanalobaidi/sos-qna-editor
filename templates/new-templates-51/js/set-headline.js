window.QNA.setHeadline = function setHeadline(text) {
  const userText = String(text || '');
  const hasUserText = userText.trim().length > 0;
  window.QNA.currentHeadlineText = hasUserText ? userText : '';

  // Font-aware wrapping: canvas measureText silently falls back to sans-serif
  // when DINNextArabic-Regular has not loaded yet (cold cache / first visit),
  // baking wrong line breaks that overflow the mainbox once the real font
  // arrives. If the font is not ready, schedule ONE re-wrap after fonts load.
  // Fonts cached (normal case) → check passes instantly, zero delay.
  if (document.fonts && typeof document.fonts.check === 'function'
      && !document.fonts.check('300 20px DINNextArabic-Regular')
      && !window.QNA._headlineFontRewrapDone) {
    if (!window.QNA._headlineFontRewrapScheduled) {
      window.QNA._headlineFontRewrapScheduled = true;
      document.fonts.ready.then(() => {
        window.QNA._headlineFontRewrapDone = true; // retry at most once
        setHeadline(window.QNA.currentHeadlineText);
      }).catch(() => {});
    }
  }
  
  const headlineText = document.getElementById('headlineText');
  headlineText.innerHTML = '';
  headlineText.classList.toggle('is-preview', !hasUserText);
  
  const rawText = hasUserText
    ? window.QNA.currentHeadlineText
    : window.QNA.getHeadlinePreviewText();
  
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  // Get the base font size from the #headline element (slider-selected font size)
  const baseFontSizeStr = getComputedStyle(document.getElementById('headline')).fontSize || '54px';
  const baseFontSize = parseFloat(baseFontSizeStr) || 54;
  
  const wrapWidth = 859.501; // 935.501 - 76
  const maxHeight = 336; // 370px height - 34px padding (16px top + 18px bottom)
  const minFontSize = 24;
  const step = 1;
  
  let fontSize = baseFontSize;
  let lines = [];
  let isLastLineOfPara = [];
  
  const paragraphs = rawText.split(/\n/);
  
  // Dynamically reduce font size if the text doesn't fit in the fixed height box
  while (fontSize > minFontSize) {
    ctx.font = `300 ${fontSize}px DINNextArabic-Regular, sans-serif`;
    const lineHeight = fontSize * 1.6;
    
    lines = [];
    isLastLineOfPara = [];
    
    paragraphs.forEach(paragraph => {
      const pLines = window.wrapTextLines(ctx, paragraph.trim(), wrapWidth);
      pLines.forEach((line, idx) => {
        lines.push(line);
        isLastLineOfPara.push(idx === pLines.length - 1);
      });
    });
    
    const totalHeight = lines.length * lineHeight;
    if (totalHeight <= maxHeight) {
      break;
    }
    fontSize -= step;
  }
  
  if (fontSize < minFontSize) {
    fontSize = minFontSize;
    // Re-wrap one last time at minFontSize
    ctx.font = `300 ${fontSize}px DINNextArabic-Regular, sans-serif`;
    lines = [];
    isLastLineOfPara = [];
    paragraphs.forEach(paragraph => {
      const pLines = window.wrapTextLines(ctx, paragraph.trim(), wrapWidth);
      pLines.forEach((line, idx) => {
        lines.push(line);
        isLastLineOfPara.push(idx === pLines.length - 1);
      });
    });
  }
  
  // Set the actual font size on the headlineText element so child elements use it
  headlineText.style.fontSize = fontSize + 'px';
  
  // Set the context font for kashida justification to match the optimal font size
  ctx.font = `300 ${fontSize}px DINNextArabic-Regular, sans-serif`;
  
  // Justification is script-specific. Arabic stretches a line by inserting
  // kashida (tatweel) characters between joinable letters; that would print
  // literal "ـ" marks through English words, so Latin lines are stretched by
  // widening the gaps between words instead. The Arabic branch below is
  // untouched, so Arabic output is identical to before English support existed.
  const isLtr = window.QNA.isLtrContent && window.QNA.isLtrContent(window.QNA.contentLang);

  lines.forEach((line, index) => {
    const isLast = isLastLineOfPara[index];
    let renderedLine = line;

    if (!isLast && !isLtr && typeof window.justifyLineWithKashidas === 'function') {
      renderedLine = window.justifyLineWithKashidas(ctx, line, wrapWidth);
    }

    const lineDiv = document.createElement('div');
    lineDiv.className = 'headline-line';
    if (isLtr) {
      lineDiv.classList.add('is-ltr');
    }
    if (isLast) {
      lineDiv.classList.add('is-last');
    }
    lineDiv.textContent = renderedLine;
    headlineText.appendChild(lineDiv);
  });
  
  window.QNA.applyHeadlineBoxLayout();
};
