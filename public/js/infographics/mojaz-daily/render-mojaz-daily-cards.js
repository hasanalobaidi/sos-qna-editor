// Renders the headline, date, and dynamic-height (2..10 lines) news cards for «موجز الأخبار»
// at FIXED InDesign reference font sizes, Naskh Kashida (كشيدة) full-justified Arabic lines
// (with right-aligned last line and tight natural word spaces), and strict bottom protection above
// the ships on both 1080×1350 and 1080×1920 Story.
// One function per file (Rule A1).

import alignTextToBaseline from '../baseline/align-text-to-baseline.js';

export default function renderMojazDailyCards(values) {
  const vals = (values && typeof values === 'object') ? values : {};
  const tpl = (typeof document !== 'undefined' && document.documentElement.dataset.template) || '';
  const isStory = tpl === 'infographic-mojaz-daily-story';
  const isExportRender = new URLSearchParams(location.search).get('renderMode') === '1';

  const headlineEl = document.querySelector('.mojaz-headline[data-field="headline"]');
  if (headlineEl) {
    const rawHeadline = vals.headline !== undefined ? String(vals.headline) : 'موجز لأهم أخبار أمس';
    headlineEl.style.fontSize = '50.03px';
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
    dateEl.style.fontSize = '31px';
    dateEl.textContent = rawDate;
    if (rawDate) {
      alignTextToBaseline(dateEl, parseFloat(dateEl.dataset.baseline));
    }
  }

  const root = document.getElementById('mojazCardsRoot');
  if (!root) {
    console.warn('[QNA] renderMojazDailyCards: #mojazCardsRoot missing');
    return;
  }

  root.dataset.gridSnap = vals.gridSnap === '0' ? '0' : '1';
  if (!isExportRender) {
    root.style.pointerEvents = 'auto';
    if (window.QNA && typeof window.QNA.installMojazCanvasDrag === 'function') {
      window.QNA.installMojazCanvasDrag(root);
    }
  }

  const parseFn = window.QNA && window.QNA.parseMojazItems;
  const previewTextFn = window.QNA && window.QNA.getMojazPreviewText;
  const normFn = window.QNA && window.QNA.normalizeMojazBodyText;
  const buildLinesFn = window.QNA && window.QNA.buildMojazJustifiedLines;
  const measureHFn = window.QNA && window.QNA.measureMojazCardHeight;
  const layoutFn = window.QNA && window.QNA.computeMojazAutoLayout;
  const fitFn = window.QNA && window.QNA.fitMojazCardElements;
  if (!parseFn || !layoutFn) {
    console.warn('[QNA] renderMojazDailyCards: mojaz layout helpers missing');
    return;
  }

  const previewSample = typeof previewTextFn === 'function' ? previewTextFn() : '';
  const rawItems = parseFn(vals.itemsJson);
  let items = rawItems.map((it, i) => { // v3.14.86: let (the preview may shorten empty boxes)
    const hasUserText = Boolean(it && it.text && String(it.text).trim() !== '');
    const hasUserCity = Boolean(it && it.city && String(it.city).trim() !== '');
    if (hasUserText) {
      return Object.assign({}, it, { __isPreviewBody: false, __isPreviewCity: false });
    }
    if (!isExportRender && previewSample) {
      return Object.assign({}, it, {
        city: hasUserCity ? it.city : 'المدينة',
        text: previewTextFn(i + 1), // v3.14.278: the box number, as in «صندوق #1»
        __isPreviewBody: true,
        __isPreviewCity: !hasUserCity
      });
    }
    // Rule C6: on renderMode=1 (official PNG export), NEVER render preview filler text or empty cards.
    return Object.assign({}, it, { city: '', text: '', __isPreviewBody: true, __isPreviewCity: true });
  });
  let heights = items.map(it => (typeof measureHFn === 'function' ? measureHFn(it.text) : { cardHeight: 135.8, lines: 4 }));
  let placements = layoutFn(items, heights, isStory, vals.alignMode || 'top');
  // v3.14.86 wiring — editor preview: empty boxes show a short sample when the long one would not fit above the ships.
  if (placements && placements.fits === false && !isExportRender && window.QNA && typeof window.QNA.shrinkMojazPreviewItems === 'function') {
    items = window.QNA.shrinkMojazPreviewItems(items);
    heights = items.map(it => (typeof measureHFn === 'function' ? measureHFn(it.text) : { cardHeight: 135.8, lines: 4 }));
    placements = layoutFn(items, heights, isStory, vals.alignMode || 'top');
  }

  root.replaceChildren();
  if (!placements.length) return;

  const borderMode = vals.cardBorder === 'none' ? 'none' : 'gold';

  placements.forEach(pl => {
    const cardEl = document.createElement('div');
    cardEl.className = 'mojaz-card' + (borderMode === 'gold' ? ' has-gold-border' : '') + (!isExportRender ? ' is-draggable' : '');
    cardEl.dataset.cardIndex = String(pl.index);
    cardEl.dataset.lines = String(pl.lines);
    cardEl.style.left = pl.x + 'px';
    cardEl.style.top = pl.y + 'px';
    cardEl.style.width = pl.width + 'px';
    cardEl.style.height = pl.height + 'px';

    const cityVal = pl.item.city ? String(pl.item.city).trim() : '';
    if (cityVal) {
      const tabEl = document.createElement('div');
      tabEl.className = 'mojaz-city-tab' + (pl.item.__isPreviewCity ? ' is-preview' : '');
      const tabText = document.createElement('span');
      tabText.className = 'mojaz-city-tab-text';
      tabText.textContent = cityVal;
      tabEl.appendChild(tabText);
      cardEl.appendChild(tabEl);
    }

    const bodyEl = document.createElement('div');
    bodyEl.className = 'mojaz-card-body' + (pl.item.__isPreviewBody ? ' is-preview' : '');
    const innerEl = document.createElement('div');
    innerEl.className = 'mojaz-card-body-inner';

    const justifiedLines = typeof buildLinesFn === 'function'
      ? buildLinesFn(pl.item.text, 365.0).slice(0, 10)
      : [];

    if (justifiedLines.length > 0) {
      justifiedLines.forEach((lnObj, lnIdx) => {
        const isFinal = lnIdx === justifiedLines.length - 1;
        const lineEl = document.createElement('div');
        lineEl.className = 'mojaz-card-line ' + (isFinal ? 'is-last' : 'is-justified');
        lineEl.textContent = isFinal ? lnObj.plainText : lnObj.text;
        innerEl.appendChild(lineEl);
      });
    } else {
      const cleanParagraph = typeof normFn === 'function'
        ? normFn(pl.item.text, false)
        : String(pl.item.text || '').replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim();
      if (cleanParagraph) {
        const lineEl = document.createElement('div');
        lineEl.className = 'mojaz-card-line is-last';
        lineEl.textContent = cleanParagraph;
        innerEl.appendChild(lineEl);
      }
    }

    bodyEl.appendChild(innerEl);
    cardEl.appendChild(bodyEl);
    root.appendChild(cardEl);

    // DOM sub-pixel guard: if OpenType shaping ever makes a justified line 0.5px wider than 366px,
    // peel off one tatweel at a time until it sits on a single 25.95px visual line.
    const renderedJustified = innerEl.querySelectorAll('.mojaz-card-line.is-justified');
    for (let j = 0; j < renderedJustified.length; j++) {
      const lEl = renderedJustified[j];
      let guard = 0;
      while (guard < 16 && lEl.getBoundingClientRect().height > 32 && lEl.textContent.includes('ـ')) {
        const lastTat = lEl.textContent.lastIndexOf('ـ');
        lEl.textContent = lEl.textContent.slice(0, lastTat) + lEl.textContent.slice(lastTat + 1);
        guard++;
      }
    }
  });

  if (typeof fitFn === 'function') {
    fitFn(root);
  }
}
