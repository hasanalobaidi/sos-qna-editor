/* global window, document */
// v3.13.56 — One function: openAdminNewPostTemplateFullscreenPreview(getState).
// Opens a full-screen 1080×1350 live preview modal for «👁️ معاينة حية للقالب» in
// /post-templates-settings so Admin can inspect all layout details at true scale
// (photo frame y=190 / height=588, stroke width px, corner radius px, T2 badge,
// headline, date at y=1266, and November 2026 QNA footer at y=1272 on the left in
// Arabic RTL x=40 and on the right in LTR x=486/487), with Arabic/LTR language
// switching and Fit-to-Screen vs 100% (1080×1350) zoom modes.
(function () {
  function openAdminNewPostTemplateFullscreenPreview(getState) {
    if (typeof document === 'undefined' || !document.body) {
      console.warn('[QNA] openAdminNewPostTemplateFullscreenPreview: document.body missing');
      return;
    }
    const existing = document.getElementById('nptFullscreenModal');
    if (existing) existing.remove();

    const state0 = (typeof getState === 'function' ? getState() : getState) || {};
    let currentLang = state0.lang === 'en' ? 'en' : 'ar';
    let zoomMode = 'fit'; // 'fit' | '100'

    const el = (tag, cls, text) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined) n.textContent = text;
      return n;
    };

    const modal = el('div', 'npt-admin__fs-modal');
    modal.id = 'nptFullscreenModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'معاينة حية للقالب بملء الشاشة 1080×1350');
    modal.dir = 'rtl';

    const header = el('div', 'npt-admin__fs-header');
    const titleWrap = el('div', 'npt-admin__fs-title-wrap');
    const titleBadge = el('div', 'npt-admin__section-legend npt-admin__fs-title', '👁️ معاينة حية بملء الشاشة (1080×1350)');
    const subTitle = el('div', 'npt-admin__fs-subtitle');
    titleWrap.append(titleBadge, subTitle);

    const specsBar = el('div', 'npt-admin__fs-specs');

    const controls = el('div', 'npt-admin__fs-controls');

    const langGroup = el('div', 'npt-admin__btn-group');
    const langArBtn = el('button', 'npt-admin__btn is-small', '🇦🇪 عربي (RTL — الفوتر يسار)');
    langArBtn.type = 'button';
    langArBtn.id = 'nptFsLangAr';
    const langEnBtn = el('button', 'npt-admin__btn is-small', '🇬🇧 LTR / EN (الفوتر يمين)');
    langEnBtn.type = 'button';
    langEnBtn.id = 'nptFsLangEn';
    langGroup.append(langArBtn, langEnBtn);

    const zoomGroup = el('div', 'npt-admin__btn-group');
    const zoomFitBtn = el('button', 'npt-admin__btn is-small', '📐 احتواء الشاشة (Fit)');
    zoomFitBtn.type = 'button';
    zoomFitBtn.id = 'nptFsZoomFit';
    const zoom100Btn = el('button', 'npt-admin__btn is-small', '🔍 الحجم الحقيقي 100% (1080×1350)');
    zoom100Btn.type = 'button';
    zoom100Btn.id = 'nptFsZoom100';
    zoomGroup.append(zoomFitBtn, zoom100Btn);

    const closeBtn = el('button', 'npt-admin__btn is-danger', '✕ إغلاق (Esc)');
    closeBtn.type = 'button';
    closeBtn.id = 'nptFsClose';

    controls.append(langGroup, zoomGroup, closeBtn);
    header.append(titleWrap, specsBar, controls);

    const stage = el('div', 'npt-admin__fs-stage');
    const scaleBox = el('div', 'npt-admin__fs-scale-box');
    const canvas = el('div', 'npt-admin__fs-canvas');
    canvas.id = 'nptFullscreenCanvas';

    const fsBg = el('img', 'npt-admin__fs-bg');
    fsBg.alt = '';
    const fsFrame = el('div', 'npt-admin__fs-frame');
    const fsFrameInfo = el('div', 'npt-admin__fs-frame-info');
    fsFrame.appendChild(fsFrameInfo);
    const fsBadge = el('div', 'npt-admin__fs-badge');
    const fsBadgeText = el('span', '');
    fsBadge.appendChild(fsBadgeText);
    const fsHead = el('div', 'npt-admin__fs-head');
    const fsDate = el('div', 'npt-admin__fs-date');
    const fsFooter = el('img', 'npt-admin__fs-footer');
    fsFooter.alt = '';

    canvas.append(fsBg, fsFrame, fsBadge, fsHead, fsDate, fsFooter);
    scaleBox.appendChild(canvas);
    stage.appendChild(scaleBox);
    modal.append(header, stage);
    document.body.appendChild(modal);

    const renderState = () => {
      const st = (typeof getState === 'function' ? getState() : getState) || {};
      const isLtr = currentLang === 'en';
      const frameTop = Number(st.frameTop) === 210 ? 210 : 190;
      const frameHeight = frameTop === 190 ? 588 : 568;
      const bw = Math.min(20, Math.max(0, Math.round(Number(st.borderWidth) || 0)));
      const fr = Math.min(80, Math.max(0, Math.round(Number(st.frameRadius) || 0)));
      const frameColor = st.frameColor || st.t2Bg || '#2B7CD3';
      const t2BgColor = st.t2Bg || '#2B7CD3';
      const t2TextColor = st.t2Text || '#FFFFFF';
      const footerMode = st.footer || 'background';
      const footerSrc = st.footerSrc || '';
      const footerWidth = footerMode === 'white' ? 549 : 550;
      const footerLeft = isLtr ? (1080 - 44 - footerWidth) : 40;
      const dateLeft = isLtr ? 50 : 740;

      const bgUrl = isLtr
        ? (st.bgEnUrl || st.bgArUrl || '')
        : (st.bgArUrl || '');

      subTitle.textContent = (st.nameAr || 'قالب منشور جديد') + (st.nameEn ? ' · ' + st.nameEn : '');

      fsBg.hidden = !bgUrl;
      if (bgUrl) fsBg.src = bgUrl;
      else fsBg.removeAttribute('src');

      fsFrame.style.left = '35px';
      fsFrame.style.top = frameTop + 'px';
      fsFrame.style.width = '1010px';
      fsFrame.style.height = frameHeight + 'px';
      fsFrame.style.borderColor = frameColor;
      fsFrame.style.borderWidth = bw + 'px';
      fsFrame.style.borderStyle = bw > 0 ? 'solid' : 'none';
      fsFrame.style.borderRadius = fr + 'px';
      fsFrameInfo.textContent = `📷 منطقة الصورة (1010×${frameHeight} · y=${frameTop}) · السمك ${bw}px · الزوايا ${fr}px`;

      fsBadge.style.left = '257px';
      fsBadge.style.top = '743px';
      fsBadge.style.width = '566px';
      fsBadge.style.height = '69px';
      fsBadge.style.background = t2BgColor;
      fsBadge.style.color = t2TextColor;
      fsBadge.style.direction = isLtr ? 'ltr' : 'rtl';
      fsBadgeText.textContent = isLtr ? 'Subtitle (T2)' : 'التمهيدي';

      fsHead.style.left = '60px';
      fsHead.style.top = '888px';
      fsHead.style.width = '960px';
      fsHead.style.direction = isLtr ? 'ltr' : 'rtl';
      fsHead.textContent = isLtr
        ? 'Main News Headline Preview Line\nMain News Headline Preview Line'
        : 'العنوان الرئيسي العنوان الرئيسي\nالعنوان الرئيسي العنوان الرئيسي';

      fsDate.style.left = dateLeft + 'px';
      fsDate.style.top = '1266px';
      fsDate.style.width = '290px';
      fsDate.style.height = '35px';
      fsDate.style.textAlign = isLtr ? 'left' : 'right';
      fsDate.style.direction = isLtr ? 'ltr' : 'rtl';
      fsDate.textContent = st.dateText || '04 / 11 / 2026';

      fsFooter.hidden = !footerSrc;
      if (footerSrc) {
        fsFooter.src = footerSrc;
        fsFooter.style.left = footerLeft + 'px';
        fsFooter.style.top = '1272px';
        fsFooter.style.width = footerWidth + 'px';
        fsFooter.style.height = '24px';
      }

      langArBtn.classList.toggle('is-active', !isLtr);
      langEnBtn.classList.toggle('is-active', isLtr);
      zoomFitBtn.classList.toggle('is-active', zoomMode === 'fit');
      zoom100Btn.classList.toggle('is-active', zoomMode === '100');

      const footerDesc = footerMode === 'anabi'
        ? `فوتر نوفمبر 2026 عنابي (${isLtr ? 'يمين x=' + footerLeft : 'يسار x=40'}, y=1272)`
        : footerMode === 'white'
          ? `فوتر نوفمبر 2026 أبيض (${isLtr ? 'يمين x=' + footerLeft : 'يسار x=40'}, y=1272)`
          : 'الفوتر مدمج في الخلفية';

      specsBar.innerHTML = '';
      const addSpec = (label, colorHex) => {
        const pill = el('span', 'npt-admin__spec-pill');
        if (colorHex) {
          const sw = el('span', 'npt-admin__swatch');
          sw.style.background = colorHex;
          pill.appendChild(sw);
        }
        pill.appendChild(document.createTextNode(label));
        specsBar.appendChild(pill);
      };
      addSpec(`T2 خلفية ${t2BgColor}`, t2BgColor);
      addSpec(`T2 نص ${t2TextColor}`, t2TextColor);
      addSpec(`إطار ${frameColor} · ${bw}px · R${fr}px`, frameColor);
      addSpec(footerDesc, null);
      addSpec(`التاريخ (${isLtr ? 'يسار x=50' : 'يمين x=740'}, y=1266)`, null);

      const vw = Math.max(360, window.innerWidth - 48);
      const vh = Math.max(360, window.innerHeight - (header.offsetHeight || 96) - 48);
      const scale = zoomMode === '100'
        ? 1
        : Math.max(0.25, Math.min(1, vw / 1080, vh / 1350));

      scaleBox.style.width = Math.round(1080 * scale) + 'px';
      scaleBox.style.height = Math.round(1350 * scale) + 'px';
      canvas.style.transform = `scale(${scale})`;
      stage.classList.toggle('is-zoom-100', zoomMode === '100');

      if (typeof st.onLangChange === 'function') {
        st.onLangChange(currentLang);
      }
    };

    const cleanup = () => {
      window.removeEventListener('resize', renderState);
      window.removeEventListener('keydown', onKeyDown);
      modal.remove();
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        cleanup();
      }
    };

    langArBtn.addEventListener('click', () => { currentLang = 'ar'; renderState(); });
    langEnBtn.addEventListener('click', () => { currentLang = 'en'; renderState(); });
    zoomFitBtn.addEventListener('click', () => { zoomMode = 'fit'; renderState(); });
    zoom100Btn.addEventListener('click', () => { zoomMode = '100'; renderState(); });
    closeBtn.addEventListener('click', cleanup);
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target === stage) cleanup();
    });
    window.addEventListener('resize', renderState);
    window.addEventListener('keydown', onKeyDown);

    renderState();
  }

  window.QNA = window.QNA || {};
  window.QNA.openAdminNewPostTemplateFullscreenPreview = openAdminNewPostTemplateFullscreenPreview;
})();
