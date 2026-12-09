function syncVideoArchiveSectionUi(options) {
  const opts = options && typeof options === 'object' ? options : {};
  const $ = typeof opts.$ === 'function' ? opts.$ : (id => (typeof document !== 'undefined' ? document.getElementById(id) : null));
  const latn = typeof opts.latn === 'function'
    ? opts.latn
    : (s => String(s ?? '').replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 1632).replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 1776));

  if (opts.action === 'readUrlSection') {
    try {
      const search = typeof opts.search === 'string'
        ? opts.search
        : (typeof window !== 'undefined' && window.location ? window.location.search : '');
      const params = new URLSearchParams(search || '');
      return params.get('page') === 'languages' ? 'languages' : 'main';
    } catch (_) {
      return 'main';
    }
  }

  const section = opts.section === 'languages' ? 'languages' : 'main';
  const mainBtn = $('archivePageMainBtn');
  const langBtn = $('archivePageLanguagesBtn');
  const mainCountEl = $('archivePageMainCount');
  const langCountEl = $('archivePageLanguagesCount');
  const bannerEl = $('languagesUnitBanner');
  const headingEl = $('archivePageHeading');
  const variantSel = $('clipVariantFilter');

  if (mainBtn) {
    if (section === 'main') mainBtn.setAttribute('aria-current', 'page');
    else mainBtn.removeAttribute('aria-current');
    mainBtn.classList.toggle('is-active', section === 'main');
  }
  if (langBtn) {
    if (section === 'languages') langBtn.setAttribute('aria-current', 'page');
    else langBtn.removeAttribute('aria-current');
    langBtn.classList.toggle('is-active', section === 'languages');
  }
  if (mainCountEl && typeof opts.mainCount === 'number') {
    mainCountEl.textContent = latn(opts.mainCount);
  }
  if (langCountEl && typeof opts.languagesCount === 'number') {
    langCountEl.textContent = latn(opts.languagesCount);
  }
  if (bannerEl) {
    bannerEl.hidden = section !== 'languages';
    bannerEl.style.display = section === 'languages' ? 'flex' : 'none';
  }
  if (headingEl) {
    headingEl.textContent = section === 'languages'
      ? '🌐 ارشيف فيديوهات اللغات'
      : '🎬 أرشيف الفيديو Desk';
  }
  if (typeof document !== 'undefined' && typeof document.title === 'string') {
    document.title = section === 'languages'
      ? 'ارشيف فيديوهات اللغات — QNA Video Archive'
      : 'أرشيف الفيديو Desk — QNA Video Archive Desk';
  }

  if (variantSel && variantSel.dataset.sectionMode !== section) {
    variantSel.dataset.sectionMode = section;
    const optionsSpec = section === 'languages'
      ? [
        ['', 'كل اللغات (الفرنسية / الألمانية / الإسبانية)'],
        ['insta-fr', 'French Insta and X Size (فرنسي 1080×1350)'],
        ['insta-de', 'German Insta and X Size (ألماني 1080×1350)'],
        ['insta-es', 'Spanish Insta and X Size (إسباني 1080×1350)']
      ]
      : [
        ['', 'الكل (All Sizes)'],
        ['insta-ar', 'Arabic Insta and X Size (إنستا و X عربي)'],
        ['insta-en', 'English Insta and X Size (إنستا و X إنجليزي)'],
        ['story-ar', 'Arabic Story Size (ستوري عربي)'],
        ['story-en', 'English Story Size (ستوري إنجليزي)']
      ];
    variantSel.replaceChildren(...optionsSpec.map(([val, label]) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = label;
      return o;
    }));
    variantSel.value = '';
  }

  if (opts.pushUrl && typeof window !== 'undefined' && window.history && typeof window.history.pushState === 'function') {
    const targetUrl = section === 'languages' ? '/video-archive?page=languages' : '/video-archive';
    const currentFull = window.location.pathname + window.location.search;
    if (currentFull !== targetUrl) {
      window.history.pushState({ section }, '', targetUrl);
    }
  }

  return section;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncVideoArchiveSectionUi = syncVideoArchiveSectionUi;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = syncVideoArchiveSectionUi;
}
