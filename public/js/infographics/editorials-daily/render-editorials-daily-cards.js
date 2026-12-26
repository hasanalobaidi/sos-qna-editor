// Renders the headline, date, vertical gold dividers, newspaper masthead logos, and Naskh-Kashida-justified
// editorial paragraphs for «افتتاحيات الصحف» (infographic-editorials-daily & infographic-editorials-daily-story).
// Enforces fixed reference font sizes (45px headline, 30px date, 27px gold prefix, 22px/30px body) and
// strict dual-zone skyline/newspapers + mahogany-desk protection.
// One function per file (Rule A1).

import alignTextToBaseline from '../baseline/align-text-to-baseline.js';

export default function renderEditorialsDailyCards(values) {
  const vals = (values && typeof values === 'object') ? values : {};
  const tpl = (typeof document !== 'undefined' && document.documentElement.dataset.template) || '';
  const isStory = tpl === 'infographic-editorials-daily-story';
  const isExportRender = new URLSearchParams(location.search).get('renderMode') === '1';

  const headlineEl = document.querySelector('.editorials-headline[data-field="headline"]');
  if (headlineEl) {
    const rawHeadline = vals.headline !== undefined ? String(vals.headline) : 'افتتاحيات الصحف القطرية';
    headlineEl.style.fontSize = '45px';
    headlineEl.textContent = rawHeadline;
    if (rawHeadline) {
      alignTextToBaseline(headlineEl, parseFloat(headlineEl.dataset.baseline));
    }
  }

  const dateEl = document.querySelector('[data-field="date"]');
  if (dateEl) {
    const autoDate = (typeof window !== 'undefined' && typeof window.getInfographicAutoDate === 'function')
      ? window.getInfographicAutoDate(tpl)
      : '';
    const rawDate = vals.date !== undefined && vals.date !== '' ? String(vals.date) : (vals.date === '' ? '' : autoDate);
    dateEl.style.fontSize = '30px';
    dateEl.textContent = rawDate;
    if (rawDate) {
      alignTextToBaseline(dateEl, parseFloat(dateEl.dataset.baseline));
    }
  }

  const root = document.getElementById('editorialsBlocksRoot');
  if (!root) {
    console.warn('[QNA] renderEditorialsDailyCards: #editorialsBlocksRoot missing');
    return;
  }

  root.dataset.gridSnap = vals.gridSnap === '0' ? '0' : '1';
  if (!isExportRender) {
    root.style.pointerEvents = 'auto';
    if (window.QNA && typeof window.QNA.installEditorialsCanvasDrag === 'function') {
      window.QNA.installEditorialsCanvasDrag(root);
    }
  }

  const catalogFn = window.QNA && window.QNA.getEditorialsNewspapersCatalog;
  const parseFn = window.QNA && window.QNA.parseEditorialsItems;
  const previewTextFn = window.QNA && window.QNA.getEditorialsPreviewText;
  const buildLinesFn = window.QNA && window.QNA.buildEditorialsJustifiedLines;
  const measureHFn = window.QNA && window.QNA.measureEditorialsBlockHeight;
  const layoutFn = window.QNA && window.QNA.computeEditorialsAutoLayout;
  if (!parseFn || !layoutFn) {
    console.warn('[QNA] renderEditorialsDailyCards: editorials layout helpers missing');
    return;
  }

  const catalog = typeof catalogFn === 'function' ? catalogFn() : [];
  const catalogById = {};
  catalog.forEach(entry => { catalogById[entry.id] = entry; });

  const rawItems = parseFn(vals.itemsJson);
  // v3.14.78 — once any block was moved by hand, the export lays out exactly like the editor (empty newspapers keep
  // their place as hidden blocks) so the PNG, Story and archive keep the user's arrangement and newspaper order.
  const keepEditorLayout = isExportRender && rawItems.some(it => it && (it.customX !== null || it.customY !== null));
  const items = rawItems.map(it => {
    const hasUserText = Boolean(it && it.text && String(it.text).trim() !== '');
    if (hasUserText) {
      return Object.assign({}, it, { __isPreview: false });
    }
    const previewSample = typeof previewTextFn === 'function' ? previewTextFn(it && it.paperId) : ''; // v3.14.270: each newspaper's own name
    if (keepEditorLayout && previewSample) {
      return Object.assign({}, it, { text: previewSample, __isPreview: true, __hideInExport: true });
    }
    if (!isExportRender && previewSample) {
      return Object.assign({}, it, { text: previewSample, __isPreview: true });
    }
    // Rule C6: on renderMode=1 (official PNG export), NEVER render preview filler text when empty.
    return Object.assign({}, it, { prefix: '', text: '', __isPreview: true });
  });
  const heights = items.map(it => (typeof measureHFn === 'function'
    ? measureHFn(it.prefix, it.text)
    : { blockHeight: 228.0, textHeight: 150.0, lines: 5 }));
  const layoutRes = layoutFn(items, heights, isStory);
  const hiddenPl = (layoutRes.placements || []).filter(pl => pl.item && pl.item.__hideInExport);
  const placements = (layoutRes.placements || []).filter(pl => !(pl.item && pl.item.__hideInExport));
  // A divider belongs to a pair row; drop it when one block of that row is a hidden empty newspaper.
  const logoZoneH = 78.0;
  const dividers = (layoutRes.dividers || []).filter(dv => !hiddenPl.some(pl => Math.abs(pl.y + logoZoneH - dv.y) < 1.0));

  root.replaceChildren();
  if (!placements.length) return;

  const showDividers = vals.showDivider !== '0';
  if (showDividers) {
    dividers.forEach(dv => {
      const divEl = document.createElement('div');
      divEl.className = 'editorials-col-divider';
      divEl.style.left = dv.x + 'px';
      divEl.style.top = dv.y + 'px';
      divEl.style.height = dv.height + 'px';
      root.appendChild(divEl);
    });
  }

  const lastAlignClass = vals.lastLineAlign === 'right' ? 'is-last-right' : 'is-last-center';

  placements.forEach(pl => {
    const blockEl = document.createElement('div');
    blockEl.className = 'editorials-block' + (!isExportRender ? ' is-draggable' : '');
    blockEl.dataset.blockIndex = String(pl.index);
    blockEl.dataset.paperId = String(pl.item.paperId || 'sharq');
    blockEl.dataset.lines = String(pl.lines);
    blockEl.style.left = pl.x + 'px';
    blockEl.style.top = pl.y + 'px';
    blockEl.style.width = pl.width + 'px';
    blockEl.style.height = pl.height + 'px';

    const paperMeta = catalogById[pl.item.paperId] || catalog[0] || null;
    // v3.14.85 bug fix: «بدون شعار (مؤقتاً)» (paperId 'none') and a custom logo not uploaded yet show NO logo — before,
    // they fell back to the first newspaper (الشرق), so the page looked like it had the same logo twice.
    const noLogoYet = pl.item.paperId === 'none' || (pl.item.paperId === 'custom' && !pl.item.customLogoUrl);
    const logoSrc = noLogoYet ? '' : ((pl.item.paperId === 'custom' && pl.item.customLogoUrl)
      ? pl.item.customLogoUrl
      : (paperMeta ? paperMeta.logoUrl : ''));
    if (noLogoYet && !isExportRender) {
      const holder = document.createElement('div');
      holder.className = 'editorials-logo-wrap';
      holder.innerHTML = '<div style="width:150px;height:44px;border:2px dashed rgba(138,21,56,0.45);border-radius:8px;display:flex;align-items:center;justify-content:center;font:700 17px dinbld,din,sans-serif;color:rgba(138,21,56,0.7)">شعار الصحيفة</div>';
      blockEl.appendChild(holder);
    }

    if (logoSrc) {
      const logoWrap = document.createElement('div');
      logoWrap.className = 'editorials-logo-wrap';
      const logoImg = document.createElement('img');
      logoImg.className = 'editorials-logo-img';
      logoImg.src = logoSrc;
      logoImg.alt = paperMeta ? paperMeta.labelAr : '';
      if (paperMeta && pl.item.paperId !== 'custom') {
        logoImg.style.width = paperMeta.logoWidth + 'px';
        logoImg.style.height = paperMeta.logoHeight + 'px';
      }
      logoWrap.appendChild(logoImg);
      blockEl.appendChild(logoWrap);
    }

    const bodyEl = document.createElement('div');
    bodyEl.className = 'editorials-body' + (pl.item.__isPreview ? ' is-preview' : '');
    bodyEl.style.fontSize = '22px';
    bodyEl.style.lineHeight = '30px';

    const justifiedLines = typeof buildLinesFn === 'function'
      ? buildLinesFn(pl.item.prefix, pl.item.text, 429.0).slice(0, 10)
      : [];

    justifiedLines.forEach((lnObj, lnIdx) => {
      const isFinal = lnIdx === justifiedLines.length - 1;
      const lineEl = document.createElement('div');
      lineEl.className = 'editorials-line ' + (isFinal ? lastAlignClass : 'is-justified');

      if (lnObj.prefix) {
        const prefSpan = document.createElement('span');
        prefSpan.className = 'editorials-prefix';
        prefSpan.textContent = lnObj.prefix;
        lineEl.appendChild(prefSpan);
        const bodyPart = isFinal ? lnObj.plainText : lnObj.text;
        if (bodyPart) {
          lineEl.appendChild(document.createTextNode(' '));
          const bodySpan = document.createElement('span');
          bodySpan.className = 'editorials-line-body';
          bodySpan.textContent = bodyPart;
          lineEl.appendChild(bodySpan);
        }
      } else {
        const bodySpan = document.createElement('span');
        bodySpan.className = 'editorials-line-body';
        bodySpan.textContent = isFinal ? lnObj.plainText : lnObj.text;
        lineEl.appendChild(bodySpan);
      }
      bodyEl.appendChild(lineEl);
    });

    blockEl.appendChild(bodyEl);
    root.appendChild(blockEl);

    // DOM sub-pixel guard: ensure every justified line stays strictly 1 visual line (<= 36px height)
    const renderedJustified = bodyEl.querySelectorAll('.editorials-line.is-justified');
    for (let j = 0; j < renderedJustified.length; j++) {
      const lEl = renderedJustified[j];
      const bSpan = lEl.querySelector('.editorials-line-body');
      let guard = 0;
      while (guard < 16 && bSpan && lEl.getBoundingClientRect().height > 36 && bSpan.textContent.includes('ـ')) {
        const lastTat = bSpan.textContent.lastIndexOf('ـ');
        bSpan.textContent = bSpan.textContent.slice(0, lastTat) + bSpan.textContent.slice(lastTat + 1);
        guard++;
      }
    }
  });
}
