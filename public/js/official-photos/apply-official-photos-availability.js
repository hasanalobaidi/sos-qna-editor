// Updates the visibility of #officialPhotosSection based on current template
// and synchronizes the active badge and preview box with state.imageUrl.
function applyOfficialPhotosAvailability(template) {
  const currentTemplate = template
    || (typeof window !== 'undefined' && window.state && window.state.template)
    || (typeof document !== 'undefined' && document.body && document.body.dataset && document.body.dataset.template)
    || (typeof document !== 'undefined' && document.getElementById('templateSelect') && document.getElementById('templateSelect').value)
    || '';
  const isAnyCall = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isCallTemplate === 'function' && window.QNA.isCallTemplate(currentTemplate))
    || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isExcellencyCallTemplate === 'function' && window.QNA.isExcellencyCallTemplate(currentTemplate))
    || currentTemplate === 'phone-call-post'
    || currentTemplate === 'amir-call-post'
    || currentTemplate === 'excellency-call-post';

  const isInfographic = typeof window !== 'undefined' && window.QNA && typeof window.QNA.isInfographicTemplate === 'function'
    && window.QNA.isInfographicTemplate(currentTemplate);

  const isStatementWithoutPhoto = ['statements-post', 'statements-landscape-post', 'un-statement-portrait', 'un-statement-landscape'].includes(currentTemplate)
    || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isStatementPhotoOnlyTemplate === 'function' && window.QNA.isStatementPhotoOnlyTemplate(currentTemplate));

  // un-ameer-post strictly uses #unAmeerOfficialPhotoSection for the Amir image only.
  // amir-x-post is text-only (no image slot).
  // Templates that offer the «الصور الرسمية» picker (Doha Forum general news added 2026-12-05, Hasan).
  const showsOfficialPhotos = ['amir-post', 'amir-post-grey', 'un-npt-qnd2026-amir', 'un-npt-df2026-news', 'un-npt-qnd2026-news', 'un-news-blue', 'qnd2026-website-news', 'qnd2026-website-amir', 'website-general', 'website-amir'].includes(currentTemplate); // v3.14.160 + QND «قوالب الموقع»; v3.14.196 + Amir grey + QND «منشور الأمير» (Hasan: below the Amir image box)
  // v3.14.197 (Hasan): also every 51 post template (not the 51 statements, no photo there).
  const is51Post = currentTemplate.startsWith('new-templates-51') && !currentTemplate.includes('statements');
  const shouldHide = !(showsOfficialPhotos || is51Post) || isAnyCall || isInfographic || isStatementWithoutPhoto || currentTemplate === 'un-ameer-post' || currentTemplate === 'amir-x-post';

  const section = (typeof document !== 'undefined')
    ? (document.getElementById('officialPhotosSection') || document.querySelector('.official-photos-section'))
    : null;

  if (section) {
    section.hidden = shouldHide;
    section.style.display = shouldHide ? 'none' : '';
  }
  if (is51Post && typeof window !== 'undefined' && window.QNA && typeof window.QNA.placeOfficialPhotosPickerFor51 === 'function') {
    window.QNA.placeOfficialPhotosPickerFor51(currentTemplate);
  }

  // Active badge and preview synchronization
  const badge = (typeof document !== 'undefined') ? document.getElementById('officialPhotoActiveBadge') : null;
  const select = (typeof document !== 'undefined') ? document.getElementById('officialPhotoSelect') : null;
  const previewBox = (typeof document !== 'undefined') ? document.getElementById('officialPhotoPreviewBox') : null;
  const thumb = (typeof document !== 'undefined') ? document.getElementById('officialPhotoThumbnail') : null;
  const nameLabel = (typeof document !== 'undefined') ? document.getElementById('officialPhotoNameLabel') : null;

  if (typeof window !== 'undefined' && window.state) {
    const rawUrl = window.state.imageUrl || '';
    let decoded = '';
    try { decoded = decodeURIComponent(rawUrl); } catch (_) { decoded = rawUrl; }
    const isOfficial = decoded.includes('صور رسمية') || decoded.includes('/صور رسمية/');

    if (badge) {
      badge.style.display = isOfficial ? 'inline-block' : 'none';
    }

    if (isOfficial) {
      if (previewBox) previewBox.style.display = 'flex';
      if (thumb && rawUrl) thumb.src = rawUrl;
      if (select && select.options) {
        for (let i = 0; i < select.options.length; i++) {
          if (select.options[i].value === rawUrl) {
            select.selectedIndex = i;
            if (nameLabel) nameLabel.textContent = select.options[i].textContent;
            break;
          }
        }
      }
    } else {
      if (select && select.value && select.value === rawUrl) {
        select.value = '';
      }
      if (previewBox && !isOfficial) {
        previewBox.style.display = 'none';
      }
    }
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.applyOfficialPhotosAvailability = applyOfficialPhotosAvailability;
}
