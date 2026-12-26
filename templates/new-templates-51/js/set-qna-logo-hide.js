window.QNA = window.QNA || {};

window.QNA.setQnaLogoHide = function setQnaLogoHide(hide) {
  // The 51 templates (including القالب الرمادي) carry the QNA mark as their own
  // <img class="qna-logo"> elements, so visibility is a plain style toggle here.
  // Templates that paint the mark into background.png have no element to hide.
  const logos = document.querySelectorAll('.qna-logo');
  if (!logos.length) return;

  // Main posts hide on all 51 sections (colored + القالب الرمادي). Secondary
  // (image-only) pages hide ONLY on the 7 colored 51 sections; القالب الرمادي
  // secondary pages always keep the QNA mark visible.
  const hideRequested = (hide === true || hide === '1' || hide === 'true');
  const canvas = document.getElementById('canvas');
  if (canvas) {
    canvas.dataset.qnaLogoHide = hideRequested ? '1' : '0';
  }
  const isSecondaryPage = Boolean(canvas && canvas.classList.contains('secondary-page'));
  const rawSection = (document.body && document.body.dataset && 'section' in document.body.dataset)
    ? document.body.dataset.section
    : (canvas && canvas.classList.contains('section-gray') ? 'gray' : 'local');
  const isColoredSection = typeof window.QNA.isColored51Section === 'function'
    ? window.QNA.isColored51Section(rawSection)
    : false;

  const shouldHide = (!isSecondaryPage || isColoredSection) && hideRequested;
  if (canvas) {
    canvas.dataset.qnaLogoHidden = shouldHide ? '1' : '0';
  }

  for (const logo of logos) {
    // Clearing the inline style (rather than forcing 'block') hands control back to
    // the cascade, which re-selects the correct عنابي / أبيض / رمادي variant.
    logo.style.display = shouldHide ? 'none' : '';
  }
};
