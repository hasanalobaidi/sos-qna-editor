;try {
// Determines whether a given template ID is an Amir template entitled to the Amir Official Photo feature.
// Scoped to un-ameer-post (UN Amir Post), amir-post (Amir Anabi Post / الأمير ومعاليه والعائلة الحاكمة),
// and amir-post-grey (Amir Gray Post / قالب الأمير رمادي).
function isAmirOfficialPhotoTemplate(templateId) {
  const id = String(templateId || '').trim();
  return id === 'un-ameer-post' || id === 'un-npt-df2026-amir' || id === 'un-npt-qnd2026-amir' || id === 'amir-post' || id === 'amir-post-grey'; // v3.14.95 + Doha Forum Amir
}

if (typeof window !== 'undefined') {
  window.isAmirOfficialPhotoTemplate = isAmirOfficialPhotoTemplate;
  window.QNA = window.QNA || {};
  window.QNA.isAmirOfficialPhotoTemplate = isAmirOfficialPhotoTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = isAmirOfficialPhotoTemplate;
}

;if (typeof isAmirOfficialPhotoTemplate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isAmirOfficialPhotoTemplate')) window.isAmirOfficialPhotoTemplate = isAmirOfficialPhotoTemplate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-post/is-amir-official-photo-template.js:", qnaErr); }
;try {
// Returns the canonical static URL for His Highness the Amir official photo
// from the government logos archive (صور رسمية / الامير رسمية.jpeg).
function getUnAmirOfficialPhotoUrl() {
  return '/sos-qna-editor/gov-logos-static/%D8%B5%D9%88%D8%B1%20%D8%B1%D8%B3%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%A7%D9%85%D9%8A%D8%B1%20%D8%B1%D8%B3%D9%85%D9%8A%D8%A9.jpeg';
}

if (typeof window !== 'undefined') {
  window.getUnAmirOfficialPhotoUrl = getUnAmirOfficialPhotoUrl;
  window.QNA = window.QNA || {};
  window.QNA.getUnAmirOfficialPhotoUrl = getUnAmirOfficialPhotoUrl;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getUnAmirOfficialPhotoUrl;
}

;if (typeof getUnAmirOfficialPhotoUrl === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getUnAmirOfficialPhotoUrl')) window.getUnAmirOfficialPhotoUrl = getUnAmirOfficialPhotoUrl; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/get-un-amir-official-photo-url.js:", qnaErr); }
;try {
// Applies His Highness the Amir official photo to the current UN Amir post template.
// Handled through the standard applyImageUrl pipeline to maintain consistent preview,
// canvas rendering, scaling, auto height, activity logging, and export.
async function applyUnAmirOfficialPhoto() {
  const getUrl = (typeof window !== 'undefined' && window.QNA && window.QNA.getUnAmirOfficialPhotoUrl)
    || (typeof window !== 'undefined' && window.getUnAmirOfficialPhotoUrl);
  const url = getUrl ? getUrl() : '/sos-qna-editor/gov-logos-static/%D8%B5%D9%88%D8%B1%20%D8%B1%D8%B3%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%A7%D9%85%D9%8A%D8%B1%20%D8%B1%D8%B3%D9%85%D9%8A%D8%A9.jpeg';

  if (typeof window !== 'undefined' && window.QNA && typeof window.QNA.applyImageUrl === 'function') {
    await window.QNA.applyImageUrl(url, { autoHeight: true, skipLogoCheck: true });
  }

  if (typeof window !== 'undefined' && window.state) {
    window.state.logoMode = false;
    window.state.photoHeightManual = false;
  }

  if (typeof window !== 'undefined') {
    if (typeof window.setImageX === 'function') window.setImageX(50);
    if (typeof window.setImageY === 'function') window.setImageY(0);
    if (typeof window.setPicScale === 'function') window.setPicScale(100);
    if (typeof window.logActivity === 'function') {
      window.logActivity('amir_official_photo_applied', {
        template: (window.state && window.state.template) || 'un-ameer-post',
        url
      });
    }
    if (typeof window.setStatus === 'function') {
      const isAr = (window.uiLang || 'ar') === 'ar';
      window.setStatus(isAr ? 'تم إدراج الصورة الرسمية لسمو الأمير بنجاح' : 'Amir official photo applied successfully', 'success');
    }
    if (window.QNA && typeof window.QNA.applyUnAmirOfficialPhotoAvailability === 'function') {
      window.QNA.applyUnAmirOfficialPhotoAvailability(window.state && window.state.template);
    }
    if (typeof window.syncPreview === 'function') {
      window.syncPreview();
    }
  }
}

if (typeof window !== 'undefined') {
  window.applyUnAmirOfficialPhoto = applyUnAmirOfficialPhoto;
  window.QNA = window.QNA || {};
  window.QNA.applyUnAmirOfficialPhoto = applyUnAmirOfficialPhoto;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyUnAmirOfficialPhoto;
}

;if (typeof applyUnAmirOfficialPhoto === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyUnAmirOfficialPhoto')) window.applyUnAmirOfficialPhoto = applyUnAmirOfficialPhoto; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/apply-un-amir-official-photo.js:", qnaErr); }
;try {
// Controls the availability of the Amir Official Photo section in the sidebar.
// Visible on un-ameer-post, amir-post (Amir Anabi / الأمير ومعاليه والعائلة الحاكمة), and amir-post-grey.
// Strictly hidden on all other templates.
// Also synchronizes the active badge when the official photo is currently active.
function applyUnAmirOfficialPhotoAvailability(template) {
  const currentTemplate = template || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  // v3.14.157: the box now holds the three official portraits → the wider template list.
  const isEligible = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isOfficialPortraitsTemplate === 'function')
    ? window.QNA.isOfficialPortraitsTemplate(currentTemplate)
    : (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isAmirOfficialPhotoTemplate === 'function')
    ? window.QNA.isAmirOfficialPhotoTemplate(currentTemplate)
    : (currentTemplate === 'un-ameer-post' || currentTemplate === 'un-npt-df2026-amir' || currentTemplate === 'un-npt-qnd2026-amir' || currentTemplate === 'amir-post' || currentTemplate === 'amir-post-grey');
  const section = (typeof document !== 'undefined')
    ? (document.getElementById('unAmeerOfficialPhotoSection') || document.querySelector('.un-ameer-official-photo-section'))
    : null;

  if (section) {
    section.hidden = !isEligible;
    section.style.display = isEligible ? '' : 'none';
  }
  // v3.14.194: QND general news → box below the photo upload; QND Amir → Amir card only.
  if (isEligible && typeof window !== 'undefined' && window.QNA && typeof window.QNA.applyOfficialPortraitsLayout === 'function') {
    window.QNA.applyOfficialPortraitsLayout(currentTemplate);
  }

  const badge = (typeof document !== 'undefined') ? document.getElementById('amirOfficialPhotoActiveBadge') : null;
  if (badge) {
    const currentUrl = (typeof window !== 'undefined' && window.state && window.state.imageUrl) || '';
    let decoded = '';
    try {
      decoded = decodeURIComponent(currentUrl);
    } catch (_) {
      decoded = currentUrl;
    }
    const fileName = decoded.split('/').pop() || '';
    const isPortrait = window.QNA && typeof window.QNA.isOfficialPortraitPhoto === 'function'
      ? window.QNA.isOfficialPortraitPhoto(fileName)
      : (decoded.includes('الامير') && decoded.includes('رسمية'));
    const isActive = isEligible && decoded.includes('صور رسمية') && isPortrait;
    badge.hidden = !isActive;
    badge.style.display = isActive ? 'inline-block' : 'none';
  }
}

if (typeof window !== 'undefined') {
  window.applyUnAmirOfficialPhotoAvailability = applyUnAmirOfficialPhotoAvailability;
  window.QNA = window.QNA || {};
  window.QNA.applyUnAmirOfficialPhotoAvailability = applyUnAmirOfficialPhotoAvailability;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyUnAmirOfficialPhotoAvailability;
}

;if (typeof applyUnAmirOfficialPhotoAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyUnAmirOfficialPhotoAvailability')) window.applyUnAmirOfficialPhotoAvailability = applyUnAmirOfficialPhotoAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/apply-un-amir-official-photo-availability.js:", qnaErr); }
;try {
// Initializes the UN Amir Official Photo section event listeners.
// Wires the button to insert His Highness the Amir official photo.
function installUnAmirOfficialPhotoSection() {
  const button = document.getElementById('btnApplyAmirOfficialPhoto');
  if (!button) return;

  button.addEventListener('click', async () => {
    const applyFn = (typeof window !== 'undefined' && window.QNA && window.QNA.applyUnAmirOfficialPhoto)
      || (typeof window !== 'undefined' && window.applyUnAmirOfficialPhoto);
    if (typeof applyFn === 'function') {
      await applyFn();
    }
  });
}

if (typeof window !== 'undefined') {
  window.installUnAmirOfficialPhotoSection = installUnAmirOfficialPhotoSection;
  window.QNA = window.QNA || {};
  window.QNA.installUnAmirOfficialPhotoSection = installUnAmirOfficialPhotoSection;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installUnAmirOfficialPhotoSection;
}

;if (typeof installUnAmirOfficialPhotoSection === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installUnAmirOfficialPhotoSection')) window.installUnAmirOfficialPhotoSection = installUnAmirOfficialPhotoSection; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/install-un-amir-official-photo-section.js:", qnaErr); }
;try {
// v3.14.157 — true for the three official PORTRAITS (الأمير، معاليه، وزير الدفاع).
// Hasan, 2026-12-11: these three live together in the «👑 الصور الرسمية» portraits box, so the
// upper «🖼️ الصور الرسمية» dropdown leaves them out. Matched by name (NFC), so the old uploaded
// copies with the same names are caught too.
function isOfficialPortraitPhoto(name) {
  const n = String(name || '').normalize('NFC').replace(/\.[a-z]+$/i, '').trim();
  return n === 'الامير رسمية'
    || n.startsWith('معالي الشيخ محمد بن عبد الرحمن'.normalize('NFC'))
    || n.startsWith('الشيخ سعود بن عبدالرحمن'.normalize('NFC'));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isOfficialPortraitPhoto = isOfficialPortraitPhoto;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = isOfficialPortraitPhoto;
}

;if (typeof isOfficialPortraitPhoto === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isOfficialPortraitPhoto')) window.isOfficialPortraitPhoto = isOfficialPortraitPhoto; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/official-photos/is-official-portrait-photo.js:", qnaErr); }
;try {
// v3.14.157 — templates that show the «👑 الصور الرسمية» portraits box (الأمير، معاليه، وزير الدفاع).
// = the Amir templates (the old Amir box) + the templates whose upper «الصور الرسمية» dropdown
// used to offer معاليه / وزير الدفاع, so no editor loses a portrait they had before.
function isOfficialPortraitsTemplate(templateId) {
  const id = String(templateId || '').trim();
  return ['un-ameer-post', 'un-npt-df2026-amir', 'un-npt-qnd2026-amir', 'amir-post', 'amir-post-grey',
    'un-npt-df2026-news', 'un-npt-qnd2026-news', 'un-news-blue',
    'qnd2026-website-news', 'qnd2026-website-amir', 'website-general', 'website-amir',
    'un-qnd-statement-portrait', 'un-qnd-statement-landscape'].includes(id); // v3.14.160 QND «قوالب الموقع» (Hasan: keep the Amir / PM / defence minister box)
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isOfficialPortraitsTemplate = isOfficialPortraitsTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = isOfficialPortraitsTemplate;
}
// v3.14.199 (Hasan): QND «تصريح / حوار» (portrait + landscape) get معاليه + وزير الدفاع.

;if (typeof isOfficialPortraitsTemplate === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'isOfficialPortraitsTemplate')) window.isOfficialPortraitsTemplate = isOfficialPortraitsTemplate; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/is-official-portraits-template.js:", qnaErr); }
;try {
// v3.14.194 (Hasan, 2026-12-18) — where the «👑 الصور الرسمية» portraits box sits and which cards it shows.
// Hasan: «the QND Amir post template with the Amir, معاليه / وزير الدفاع with the general QND template».
// - QND «أخبار عامة» (un-npt-qnd2026-news): the box moves BELOW the photo upload frame («الصورة»),
//   with معاليه + وزير الدفاع only (no Amir card).
// - QND «منشور الأمير» (un-npt-qnd2026-amir): only the Amir card (معاليه / وزير الدفاع hidden).
// - The «🖼️ الصور الرسمية» picker always follows right below this box (v3.14.196).
// - v3.14.205 (Hasan, 2026-12-21: «Amir with amir web post only, the other 2 with regular web post only»):
//   «قوالب الموقع» صورة سمو الأمير (website-amir) = Amir card only; صورة عامة (website-general) = معاليه + وزير الدفاع only.
//   The box stays in its usual place.
// - Every other template: the box stays in its usual place (above the photo frame) with all three cards.
function applyOfficialPortraitsLayout(templateId) {
  if (typeof document === 'undefined') return;
  const id = String(templateId || '').trim();
  const section = document.getElementById('unAmeerOfficialPhotoSection');
  if (!section) { console.warn('[QNA] official portraits box missing'); return; }

  // A fixed marker remembers the box's usual place, so it can always go back there.
  let home = document.getElementById('officialPortraitsHome');
  if (!home) {
    home = document.createElement('span');
    home.id = 'officialPortraitsHome';
    home.hidden = true;
    section.parentNode.insertBefore(home, section);
  }

  // v3.14.199: QND «تصريح / حوار» (portrait + landscape): معاليه + وزير الدفاع too, right ABOVE «استوديو التصميم».
  const statementTemplates = ['un-qnd-statement-portrait', 'un-qnd-statement-landscape'];
  const ministersTemplates = ['un-npt-qnd2026-news'].concat(statementTemplates);
  const photoFrame = document.querySelector('.image-section-frame');
  const studio = document.querySelector('.panel-image-settings .logo-editor-section');
  if (statementTemplates.includes(id) && studio) {
    if (studio.previousElementSibling !== section) studio.insertAdjacentElement('beforebegin', section);
  } else if (id === 'un-npt-qnd2026-news' && photoFrame) {
    const next = photoFrame.nextElementSibling; // v3.14.230: the AI box may stand between them
    if ((next && next.id === 'logoRemoverSection' ? next.nextElementSibling : next) !== section) photoFrame.insertAdjacentElement('afterend', section);
  } else if (home.nextElementSibling !== section) {
    home.insertAdjacentElement('afterend', section);
  }
  // v3.14.196 (Hasan): the «🖼️ الصور الرسمية» picker sits right below this box on every template that shows both.
  const picker = document.getElementById('officialPhotosSection');
  if (picker && !statementTemplates.includes(id) && section.nextElementSibling !== picker) section.insertAdjacentElement('afterend', picker); // hidden on «حوار»

  const amirOnly = id === 'un-npt-qnd2026-amir' || id === 'website-amir';
  const ministersOnly = ministersTemplates.includes(id) || id === 'website-general';
  const showCard = (card, show) => { if (card) { card.hidden = !show; card.style.display = show ? 'flex' : 'none'; } };
  const amirButton = document.getElementById('btnApplyAmirOfficialPhoto');
  showCard(amirButton && amirButton.closest('.official-portrait-card'), !ministersOnly);
  section.querySelectorAll('.btn-apply-official-portrait').forEach((button) => {
    showCard(button.closest('.official-portrait-card'), !amirOnly);
  });
  const titles = {
    amirOfficialPhotoTitle: !amirOnly && !ministersOnly,
    amirOfficialPhotoTitleAmirOnly: amirOnly,
    amirOfficialPhotoTitleMinisters: ministersOnly
  };
  Object.keys(titles).forEach((key) => {
    const el = section.querySelector(`[data-i18n="${key}"]`);
    if (el) el.hidden = !titles[key];
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyOfficialPortraitsLayout = applyOfficialPortraitsLayout;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyOfficialPortraitsLayout;
}

;if (typeof applyOfficialPortraitsLayout === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyOfficialPortraitsLayout')) window.applyOfficialPortraitsLayout = applyOfficialPortraitsLayout; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/apply-official-portraits-layout.js:", qnaErr); }
;try {
// v3.14.195 (Hasan, 2026-12-18) — «رابط منشور X» moves to the BOTTOM of the right panel on the
// 51 templates (new-templates-51…) and every QND template: right BELOW «استوديو التصميم» (Hasan:
// «let it be below استوديو التصميم»). v3.14.198: also the Anabi post template (amir-post).
// Every other template keeps it at the top.
function applyXPostSectionPlace(templateId) {
  if (typeof document === 'undefined') return;
  const id = String(templateId || '').trim();
  const section = document.getElementById('xPostSection');
  if (!section) { console.warn('[QNA] X post section missing'); return; }

  // A fixed marker remembers the usual place (top of the panel), so it can always go back there.
  let home = document.getElementById('xPostSectionHome');
  if (!home) {
    home = document.createElement('span');
    home.id = 'xPostSectionHome';
    home.hidden = true;
    section.parentNode.insertBefore(home, section);
  }

  const atBottom = id.startsWith('new-templates-51')
    || id === 'amir-post' // v3.14.198 (Hasan): the Anabi post template too, like the 51 posts
    || id.startsWith('un-npt-qnd2026-')
    || id.startsWith('un-qnd-')
    || id.startsWith('qnd2026-');
  const tools = document.querySelector('.panel-image-settings .logo-editor-section');
  if (atBottom && tools && tools.parentNode === home.parentNode) {
    if (tools.nextElementSibling !== section) tools.insertAdjacentElement('afterend', section);
  } else if (home.nextElementSibling !== section) {
    home.insertAdjacentElement('afterend', section);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyXPostSectionPlace = applyXPostSectionPlace;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyXPostSectionPlace;
}

;if (typeof applyXPostSectionPlace === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyXPostSectionPlace')) window.applyXPostSectionPlace = applyXPostSectionPlace; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/x-post/apply-x-post-section-place.js:", qnaErr); }
;try {
// v3.14.157 — inserts one official portrait (معاليه / وزير الدفاع) from the portraits box.
// Same pipeline as the Amir button (applyUnAmirOfficialPhoto): applyImageUrl with auto height,
// photo mode, centred, 100 %, logged, then the box's ✓ badge is refreshed.
async function applyOfficialPortraitPhoto(url, label) {
  if (!url || typeof window === 'undefined') return;
  if (window.QNA && typeof window.QNA.applyImageUrl === 'function') {
    await window.QNA.applyImageUrl(url, { autoHeight: true, skipLogoCheck: true });
  }
  if (window.state) {
    window.state.logoMode = false;
    window.state.photoHeightManual = false;
  }
  if (typeof window.setImageX === 'function') window.setImageX(50);
  if (typeof window.setImageY === 'function') window.setImageY(0);
  if (typeof window.setPicScale === 'function') window.setPicScale(100);
  if (typeof window.logActivity === 'function') {
    window.logActivity('official_portrait_applied', { template: (window.state && window.state.template) || '', name: label || '', url });
  }
  if (typeof window.setStatus === 'function') {
    const isAr = (window.uiLang || 'ar') === 'ar';
    window.setStatus(isAr ? `تم إدراج الصورة الرسمية: ${label || ''}` : 'Official portrait applied', 'success');
  }
  if (window.QNA && typeof window.QNA.applyUnAmirOfficialPhotoAvailability === 'function') {
    window.QNA.applyUnAmirOfficialPhotoAvailability(window.state && window.state.template);
  }
  if (typeof window.syncPreview === 'function') window.syncPreview();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyOfficialPortraitPhoto = applyOfficialPortraitPhoto;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyOfficialPortraitPhoto;
}

;if (typeof applyOfficialPortraitPhoto === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyOfficialPortraitPhoto')) window.applyOfficialPortraitPhoto = applyOfficialPortraitPhoto; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/apply-official-portrait-photo.js:", qnaErr); }
;try {
// v3.14.157 — wires the «إدراج» buttons of معاليه / وزير الدفاع in the portraits box.
// (The Amir card keeps its own #btnApplyAmirOfficialPhoto, wired by installUnAmirOfficialPhotoSection.)
function installOfficialPortraitButtons() {
  document.querySelectorAll('.btn-apply-official-portrait').forEach((button) => {
    button.addEventListener('click', async () => {
      const fn = window.QNA && window.QNA.applyOfficialPortraitPhoto;
      if (typeof fn === 'function') await fn(button.dataset.portraitUrl, button.dataset.portraitName);
    });
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installOfficialPortraitButtons = installOfficialPortraitButtons;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installOfficialPortraitButtons;
}

;if (typeof installOfficialPortraitButtons === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installOfficialPortraitButtons')) window.installOfficialPortraitButtons = installOfficialPortraitButtons; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/un-group/install-official-portrait-buttons.js:", qnaErr); }
;try {
// Fetches the list of official high-resolution photos from /api/official-photos
// and stores the result in window.QNA.officialPhotosData.
async function fetchOfficialPhotos(options) {
  const force = Boolean(options && options.force);
  const qna = typeof window !== 'undefined' ? (window.QNA = window.QNA || {}) : null;
  const loadPhotos = async () => {
    const res = await fetch('/api/official-photos');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    return Array.isArray(data.photos) ? data.photos : [];
  };
  try {
    const photos = qna && typeof qna.runCoalescedBootFetch === 'function'
      ? await qna.runCoalescedBootFetch('official-photos', loadPhotos, { force })
      : await loadPhotos();
    if (qna) qna.officialPhotosData = photos;
    return photos;
  } catch (err) {
    console.error('Failed to fetch official photos:', err);
    return [];
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.fetchOfficialPhotos = fetchOfficialPhotos;
}

;if (typeof fetchOfficialPhotos === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'fetchOfficialPhotos')) window.fetchOfficialPhotos = fetchOfficialPhotos; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/official-photos/fetch-official-photos.js:", qnaErr); }
;try {
// Populates the #officialPhotoSelect element with official photo options,
// preserving or setting the selected photo URL if provided.
function populateOfficialPhotosDropdown(photos, selectedUrl) {
  const select = document.getElementById('officialPhotoSelect');
  if (!select) return;

  // v3.14.157: الأمير / معاليه / وزير الدفاع live in the «👑» portraits box, not in this dropdown
  // (one place, so every caller — boot, editor.js refresh — leaves them out).
  const isPortrait = typeof window !== 'undefined' && window.QNA && window.QNA.isOfficialPortraitPhoto;
  const list = (Array.isArray(photos) ? photos : []).filter(p => !(typeof isPortrait === 'function' && isPortrait(p && p.name)));
  const placeholderText = (typeof window !== 'undefined' && typeof window.t === 'function')
    ? window.t('chooseOfficialPhoto')
    : 'اختر الصورة الرسمية...';

  select.innerHTML = '';
  const defaultOpt = document.createElement('option');
  defaultOpt.value = '';
  defaultOpt.textContent = placeholderText;
  select.appendChild(defaultOpt);

  list.forEach(photo => {
    const opt = document.createElement('option');
    opt.value = photo.url;
    opt.textContent = photo.name;
    opt.dataset.fileName = photo.fileName;
    select.appendChild(opt);
  });

  if (selectedUrl) {
    select.value = selectedUrl;
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.populateOfficialPhotosDropdown = populateOfficialPhotosDropdown;
}

;if (typeof populateOfficialPhotosDropdown === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'populateOfficialPhotosDropdown')) window.populateOfficialPhotosDropdown = populateOfficialPhotosDropdown; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/official-photos/populate-official-photos-dropdown.js:", qnaErr); }
;try {
// Applies the selected official photo to the canvas / photo frame as a full-bleed photo (logoMode = false).
async function applyOfficialPhoto(photoUrl, photoName) {
  const badge = document.getElementById('officialPhotoActiveBadge');
  const previewBox = document.getElementById('officialPhotoPreviewBox');
  const thumb = document.getElementById('officialPhotoThumbnail');
  const nameLabel = document.getElementById('officialPhotoNameLabel');

  if (!photoUrl) {
    if (previewBox) previewBox.style.display = 'none';
    if (badge) badge.style.display = 'none';
    return;
  }

  if (typeof window !== 'undefined' && window.state) {
    window.state.logoMode = false;
    window.state.photoHeightManual = false;
  }

  if (window.QNA && typeof window.QNA.applyImageUrl === 'function') {
    await window.QNA.applyImageUrl(photoUrl, { autoHeight: true, skipLogoCheck: true });
  } else if (typeof window.applyImageUrl === 'function') {
    await window.applyImageUrl(photoUrl, { autoHeight: true, skipLogoCheck: true });
  }

  if (typeof window !== 'undefined' && window.state) {
    window.state.logoMode = false;
  }

  if (typeof window.setImageX === 'function') window.setImageX(50);
  if (typeof window.setImageY === 'function') window.setImageY(0);
  if (typeof window.setPicScale === 'function') window.setPicScale(100);

  if (previewBox) previewBox.style.display = 'flex';
  if (thumb) thumb.src = photoUrl;
  if (nameLabel) nameLabel.textContent = photoName || '';
  if (badge) badge.style.display = 'inline-block';

  if (typeof window.logActivity === 'function' && window.state) {
    window.logActivity('official_photo_selected', {
      template: window.state.template,
      photoName: photoName || '',
      photoUrl
    });
  }

  if (typeof window.applyTemplateUi === 'function') {
    window.applyTemplateUi();
  }
  if (typeof window.syncPreview === 'function') {
    window.syncPreview();
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.applyOfficialPhoto = applyOfficialPhoto;
}

;if (typeof applyOfficialPhoto === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyOfficialPhoto')) window.applyOfficialPhoto = applyOfficialPhoto; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/official-photos/apply-official-photo.js:", qnaErr); }
;try {
// v3.14.197 (Hasan, 2026-12-18): on the 51 post templates the «🖼️ الصور الرسمية» picker sits
// right above «استوديو التصميم» (.logo-editor-section) in the right panel.
// Other templates are placed by applyOfficialPortraitsLayout (right below the portraits box).
function placeOfficialPhotosPickerFor51(templateId) {
  if (typeof document === 'undefined') return;
  const id = String(templateId || '').trim();
  if (!id.startsWith('new-templates-51')) return;
  const picker = document.getElementById('officialPhotosSection');
  const tools = document.querySelector('.panel-image-settings .logo-editor-section');
  if (!picker || !tools) return;
  if (tools.previousElementSibling !== picker) tools.insertAdjacentElement('beforebegin', picker);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.placeOfficialPhotosPickerFor51 = placeOfficialPhotosPickerFor51;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = placeOfficialPhotosPickerFor51;
}

;if (typeof placeOfficialPhotosPickerFor51 === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'placeOfficialPhotosPickerFor51')) window.placeOfficialPhotosPickerFor51 = placeOfficialPhotosPickerFor51; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/official-photos/place-official-photos-picker-for-51.js:", qnaErr); }
;try {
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

;if (typeof applyOfficialPhotosAvailability === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyOfficialPhotosAvailability')) window.applyOfficialPhotosAvailability = applyOfficialPhotosAvailability; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/official-photos/apply-official-photos-availability.js:", qnaErr); }
;try {
// Initializes the official photos section: loads photos, populates dropdown, attaches change listener.
function installOfficialPhotosSection() {
  const select = document.getElementById('officialPhotoSelect');
  if (!select) return;

  select.addEventListener('change', async () => {
    const photoUrl = select.value;
    const chosen = select.selectedIndex >= 0 ? select.options[select.selectedIndex] : null;
    const photoName = chosen ? chosen.textContent : '';

    if (window.QNA && typeof window.QNA.applyOfficialPhoto === 'function') {
      await window.QNA.applyOfficialPhoto(photoUrl, photoName);
    }
  });

  if (window.QNA && typeof window.QNA.fetchOfficialPhotos === 'function') {
    window.QNA.fetchOfficialPhotos().then(photos => {
      if (window.QNA && typeof window.QNA.populateOfficialPhotosDropdown === 'function') {
        const currentUrl = (typeof window !== 'undefined' && window.state) ? window.state.imageUrl : '';
        window.QNA.populateOfficialPhotosDropdown(photos, currentUrl);
      }
      if (window.QNA && typeof window.QNA.applyOfficialPhotosAvailability === 'function') {
        window.QNA.applyOfficialPhotosAvailability();
      }
    });
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.installOfficialPhotosSection = installOfficialPhotosSection;
}

;if (typeof installOfficialPhotosSection === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installOfficialPhotosSection')) window.installOfficialPhotosSection = installOfficialPhotosSection; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/official-photos/install-official-photos-section.js:", qnaErr); }
;try {
// ============================================================================
// QNA Post Editor — Slow Swimming Magic QNA Logos (Black & White Page Blur)
// Single-function file: Installs a requestAnimationFrame canvas-based QNA logo
// swimming effect. Triggers after 5 minutes of idle time, or immediately from the
// sidebar button. Logos float and swim in slow motion upright (no rotation).
// Turns the editor page Black & White + Blurred while active, with a smooth 1-second
// fade-out + unblur transition on mouse movement.
// ============================================================================

(function installMagicQnaCursorTrail() {
  if (window.QNA_MAGIC_TRAIL_INSTALLED) return;
  window.QNA_MAGIC_TRAIL_INSTALLED = true;

  // 1. Create fixed full-screen particle canvas overlay
  const canvas = document.createElement('canvas');
  canvas.id = 'qnaMagicCanvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:99999;display:block;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = window.devicePixelRatio || 1;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  // 2. Preload transparent QNA emblem image
  const logoImg = new Image();
  logoImg.src = '/sos-qna-editor/public/qna-magic-logo-ui.png'; // v3.13.42: 160 px copy (drawn at 18–72 px); was the 1024 px / 128 KB original
  let logoLoaded = false;
  logoImg.onload = () => { logoLoaded = true; };

  // 3. Particle Pool & Configuration Parameters
  const particles = [];
  let mouseX = -100;
  let mouseY = -100;
  let idleTimer = null;
  let isIdleMagicActive = false;
  let fadeOutStartTime = 0;
  let isFadingOut = false;
  let isAnimationRunning = false;
  let spawnIntervalId = null;
  let dismissAllowedAt = 0;

  const IDLE_DELAY_MS = 300000;        // 5 minutes idle trigger
  const FADE_OUT_DURATION_MS = 1000;    // 1 second smooth fade out on mouse move
  // When the effect is started from the sidebar button the pointer is by definition
  // moving, so the very next mousemove would fade it out before a single logo was
  // visible. This grace period lets the effect actually play before any dismissal.
  const MANUAL_TRIGGER_GRACE_MS = 1500;
  const MAX_ACCUMULATED_PARTICLES = 100; // Capped strictly at 100 logos max

  // Spawn slow swimming particle directly from cursor location (upright logo angle, continuous motion)
  function spawnCursorSwimmingLogo(originX, originY) {
    if (particles.length >= MAX_ACCUMULATED_PARTICLES) return;

    const sizes = [18, 24, 32, 44, 58, 72];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    
    // Position: directly around mouse cursor location
    const spawnX = originX + (Math.random() - 0.5) * 80;
    const spawnY = originY + (Math.random() - 0.5) * 40;

    particles.push({
      x: spawnX,
      y: spawnY,
      swimSpeedY: Math.random() * 0.6 + 0.3,       // Slow gentle downward float speed
      swayAmp: Math.random() * 1.4 + 0.6,          // Amplitude of swimming sway
      sineOffset: Math.random() * Math.PI * 2,     // Unique swimming phase
      size: size,
      rotation: 0,                                 // Upright angle (no rotation or twisting)
      scale: 0.1,
      targetScale: 1.0 + (Math.random() - 0.5) * 0.2,
      sparkleHue: Math.random() < 0.35 ? 'gold' : 'maroon'
    });
  }

  // 4. 60fps Continuous Swimming Physics & Render Loop
  function renderLoop() {
    if (particles.length === 0 && !isIdleMagicActive) {
      ctx.clearRect(0, 0, width, height);
      isAnimationRunning = false;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Calculate global 1-second fade out factor on mouse movement
    let globalFadeFactor = 1.0;
    if (isFadingOut) {
      const elapsed = Date.now() - fadeOutStartTime;
      globalFadeFactor = Math.max(0, 1 - (elapsed / FADE_OUT_DURATION_MS));
      if (elapsed >= FADE_OUT_DURATION_MS) {
        isFadingOut = false;
        isIdleMagicActive = false;
        particles.length = 0; // Clear all logos after 1s fade out
        document.body.classList.remove('qna-space-flight-active');
        if (spawnIntervalId) {
          clearInterval(spawnIntervalId);
          spawnIntervalId = null;
        }
      }
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Smooth scale up on spawn
      if (p.scale < p.targetScale) {
        p.scale += (p.targetScale - p.scale) * 0.1;
      }

      // Continuous non-stop swimming motion
      p.y += p.swimSpeedY;
      p.x += Math.sin((p.y * 0.015) + p.sineOffset) * p.swayAmp;

      // Wrap around when swimming off the bottom of the screen (non-stop floating loop)
      if (p.y > height + p.size) {
        p.y = -p.size;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      // Maintained upright in original angle (0° rotation)
      ctx.globalAlpha = globalFadeFactor;

      const drawWidth = p.size * p.scale;
      const drawHeight = p.size * p.scale;

      if (logoLoaded) {
        ctx.shadowColor = p.sparkleHue === 'gold' ? '#f0d7a8' : '#8a1538';
        ctx.shadowBlur = 8;
        ctx.drawImage(logoImg, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
      } else {
        ctx.fillStyle = p.sparkleHue === 'gold' ? '#f0d7a8' : '#8a1538';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(0, 0, drawWidth / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    requestAnimationFrame(renderLoop);
  }

  function startAnimationLoop() {
    if (!isAnimationRunning) {
      isAnimationRunning = true;
      requestAnimationFrame(renderLoop);
    }
  }

  // 5. Start Slow Swimming Magic Mode (with Black & White + Blur editor page filter)
  function startIdleMagicMode() {
    if (isIdleMagicActive && !isFadingOut) return;
    isIdleMagicActive = true;
    isFadingOut = false;

    // Apply Black & White + Blur filter to editor page
    document.body.classList.add('qna-space-flight-active');

    // Spawn loop: logos spawn from cursor location and swim non-stop across screen
    if (spawnIntervalId) clearInterval(spawnIntervalId);
    spawnIntervalId = setInterval(() => {
      if (isIdleMagicActive && !isFadingOut && particles.length < MAX_ACCUMULATED_PARTICLES) {
        const posX = mouseX > 0 ? mouseX : width / 2;
        const posY = mouseY > 0 ? mouseY : height / 2;

        spawnCursorSwimmingLogo(posX, posY);
        spawnCursorSwimmingLogo(posX, posY);
        startAnimationLoop();
      }
    }, 200);
  }

  // v3.14.93 (Hasan, 2026-12-01): during the National Day dates (10–20 Dec) the 5-minute idle screen is the
  // National Day splash instead of the swimming logos (outside the dates, or no splash: logos as before).
  const startIdleScreen = () => {
    // v3.14.165 (Hasan: the splash showed again after switching to an archive): a hidden tab is not «idle» — the timer
    // ran on while the user worked in an archive tab, so the splash / logos were waiting on return. Wait, re-arm instead.
    if (document.hidden) { if (idleTimer) clearTimeout(idleTimer); idleTimer = setTimeout(startIdleScreen, IDLE_DELAY_MS); return; }
    if (window.QNA && window.QNA.showNationalDaySplash && window.QNA.showNationalDaySplash('idle')) return;
    startIdleMagicMode();
  };

  // 6. Reset Idle Timer & 1-Second Smooth Disappear + Unblur on Mouse Movement
  function resetIdleTimer(e) {
    if (e && e.clientX) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }

    // If swimming logos are active, start 1-second smooth fade out + unblur on mouse move
    if (isIdleMagicActive && !isFadingOut && Date.now() >= dismissAllowedAt) {
      isFadingOut = true;
      fadeOutStartTime = Date.now();
      document.body.classList.remove('qna-space-flight-active'); // Triggers CSS 1s smooth unblur & color restoral
    }

    // Reset 30-second idle timer
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(startIdleScreen, IDLE_DELAY_MS);
  }

  window.addEventListener('mousemove', resetIdleTimer, { passive: true });
  window.addEventListener('scroll', resetIdleTimer, { passive: true });
  window.addEventListener('keydown', resetIdleTimer, { passive: true });
  // v3.14.165 — coming back to the editor tab starts a fresh 5-minute idle wait.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) resetIdleTimer(); });

  // Initial 30s idle timer kick-off
  idleTimer = setTimeout(startIdleScreen, IDLE_DELAY_MS);

  // 7. Manual Button Trigger
  // Both entry points open a short grace window first, otherwise the mousemove
  // that accompanies the click would immediately fade the effect back out.
  window.QNA = window.QNA || {};
  window.QNA.triggerMagicQnaTrail = function() {
    dismissAllowedAt = Date.now() + MANUAL_TRIGGER_GRACE_MS;
    startIdleMagicMode();
  };

  document.addEventListener('DOMContentLoaded', () => {
    const magicBtn = document.getElementById('btnQnaMagicTrail');
    if (magicBtn) {
      magicBtn.addEventListener('click', () => {
        // v3.14.93 (Hasan, 2026-12-01): «QND 2026» button shows the National Day splash; logos only as fallback
        if (window.QNA.showNationalDaySplash && window.QNA.showNationalDaySplash('button')) return;
        window.QNA.triggerMagicQnaTrail();
      });
    }
  });
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-magic-qna-cursor-trail.js:", qnaErr); }
;try {
// ============================================================================
// QNA Post Editor — Chrome PWA Desktop App Installation
// Single-function file: Registers the Service Worker and enables installing
// the editor directly from Chrome (Address Bar icon & Topbar button).
// ============================================================================

(function installPwaAppButton() {
  if (window.QNA_PWA_INSTALLED) return;
  window.QNA_PWA_INSTALLED = true;

  let deferredPrompt = null;

  // 1. Register Service Worker for PWA compliance.
  // The worker must be served from the site root, not /public/, because a worker
  // registered under /public/sw.js only gets scope /public/ and therefore cannot
  // control start_url "/" - without that, Chrome never fires beforeinstallprompt
  // and the install button below would stay hidden forever. server.js serves the
  // same file at /sw.js precisely so the scope covers the whole app.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sos-qna-editor/sw.js', { scope: '/' }).catch((err) => {
        console.warn('PWA ServiceWorker registration notice:', err);
      });
    });
  }

  // 2. Listen for Chrome's native beforeinstallprompt event
  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent Chrome 67 and earlier from automatically showing the prompt
    e.preventDefault();
    deferredPrompt = e;

    // Reveal the topbar Install App button if present
    const btn = document.getElementById('btnInstallPwa');
    if (btn) {
      btn.style.display = 'inline-flex';
    }
  });

  // 3. Handle App Installation Trigger
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btnInstallPwa');
    if (btn) {
      btn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          const choiceResult = await deferredPrompt.userChoice;
          if (choiceResult.outcome === 'accepted') {
            console.log('User accepted the QNA Editor PWA installation');
            btn.style.display = 'none';
          }
          deferredPrompt = null;
        } else {
          // Falls back to the shared I18N table in editor.js so the hint follows
          // the interface language instead of being pinned to Arabic.
          alert(typeof t === 'function'
            ? t('pwaInstallHint')
            : 'To install the app on your desktop:\n1. Click the install icon in the browser address bar\nor\n2. Open the browser menu ➔ More tools ➔ Install app.');
        }
      });
    }
  });

  // 4. Hide install button if app is already running in standalone app mode
  window.addEventListener('appinstalled', () => {
    console.log('QNA Post Editor PWA was successfully installed');
    const btn = document.getElementById('btnInstallPwa');
    if (btn) btn.style.display = 'none';
  });
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-pwa-app-button.js:", qnaErr); }
;try {
// ============================================================================
// QNA Post Editor — Chat Window Open Blur & Focus Effect
// Single-function file: Blurs the editor layout when the chat window opens
// and restores 100% crisp focus when the chat window is closed.
// ============================================================================

(function installChatBlurFocus() {
  if (window.QNA_CHAT_BLUR_INSTALLED) return;
  window.QNA_CHAT_BLUR_INSTALLED = true;

  function updateChatBlurState() {
    const chatWin = document.getElementById('chatWindow');
    if (chatWin && !chatWin.hidden && chatWin.style.display !== 'none') {
      document.body.classList.add('chat-open-blur-active');
    } else {
      document.body.classList.remove('chat-open-blur-active');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const chatWin = document.getElementById('chatWindow');
    if (chatWin) {
      const observer = new MutationObserver(updateChatBlurState);
      observer.observe(chatWin, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
    }

    // Direct event listener fallback for floating chat button & close controls
    document.addEventListener('click', (e) => {
      setTimeout(updateChatBlurState, 50);
    });
  });
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/install-chat-blur-focus.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.installQnaLogoXOffsetSlider = function installQnaLogoXOffsetSlider(state, syncPreview) {
  const slider = document.getElementById('qnaLogoXOffset');
  const label = document.getElementById('qnaLogoXOffsetVal');
  if (!slider) return;

  slider.addEventListener('input', () => {
    const val = parseInt(slider.value, 10) || 0;
    state.qnaLogoXOffset = val;
    if (label) {
      label.textContent = (val > 0 ? '+' : '') + val + ' px';
    }
    syncPreview();
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-qna-logo-x-offset-slider.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.resetQnaLogoXOffset = function resetQnaLogoXOffset(state) {
  state.qnaLogoXOffset = 0;
  const slider = document.getElementById('qnaLogoXOffset');
  const label = document.getElementById('qnaLogoXOffsetVal');
  if (slider) slider.value = 0;
  if (label) label.textContent = '0 px';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/reset-qna-logo-x-offset.js:", qnaErr); }
;try {
// Turns a language code into the name an admin reading the log will recognise.
//
// The foreign desks are named in their own language (Deutsch, Español) because that is
// how they appear in the وحدة اللغات menu the editor actually clicked — a log that calls
// it "German" when the button said "الألمانية (German)" is one more thing to translate
// in your head.
(function () {
  const NAMES = {
    ar: 'Arabic',
    en: 'English',
    fr: 'French (Français)',
    de: 'German (Deutsch)',
    es: 'Spanish (Español)',
    ru: 'Russian (Русский)'
  };

  function getLanguageDisplayName(code) {
    const key = String(code || '').toLowerCase();
    return NAMES[key] || key || 'unknown';
  }

  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.getLanguageDisplayName = getLanguageDisplayName;
  }
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-language-display-name.js:", qnaErr); }
;try {
// Logs it when an editor CHOOSES a language, so the admin log shows who switched the
// interface or the post language, from what to what.
//
// Two separate actions, because they are genuinely different questions:
//   ui_language_changed      — the interface (العربية ⇄ English)
//   content_language_changed — the post's own language, including the foreign desks
//
// Bound as ONE delegated listener on the document rather than by editing the existing
// handlers in editor.js. Those handlers already do a lot; adding a log call to each of
// them would mean touching three places and missing the fourth. This also means a
// language control added later is covered as long as it carries one of these attributes.
//
// ONLY a real click is logged. Applying a language at startup, or restoring the language
// of an archived post, is not the editor choosing anything — logging those would put a
// meaningless language line in every single session, which is exactly the noise that
// makes a log stop being read.
//
// The value is read BEFORE the click and again on the next tick, and nothing is logged
// unless it actually changed. Clicking "العربية" while already in Arabic is not a switch.
(function () {
  function installLanguageChangeLogging() {
    const readUi = () => String(document.documentElement.lang || '').toLowerCase();
    const readContent = () => String((window.QNA && window.QNA.contentLang) || '').toLowerCase();

    document.addEventListener('click', (event) => {
      const target = event.target && event.target.closest
        ? event.target.closest('[data-lang-choice], [data-foreign-lang], [data-content-lang-choice]')
        : null;
      if (!target) return;

      const isUi = target.hasAttribute('data-lang-choice');
      const before = isUi ? readUi() : readContent();

      // The editor's own handler runs on this same click and changes the language
      // synchronously; reading on the next tick is what makes "from → to" possible
      // without wrapping or re-implementing any of it.
      setTimeout(() => {
        const after = isUi ? readUi() : readContent();
        if (!after || after === before) return;

        const log = window.QNA && window.QNA.logActivity;
        if (typeof log !== 'function') return;
        const name = (window.QNA && window.QNA.getLanguageDisplayName) || ((c) => c);

        log(isUi ? 'ui_language_changed' : 'content_language_changed', {
          from: before,
          to: after,
          fromName: name(before),
          toName: name(after),
          template: (window.QNA && window.QNA.state && window.QNA.state.template) || ''
        });
      }, 0);
    }, true);
  }

  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.installLanguageChangeLogging = installLanguageChangeLogging;
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', installLanguageChangeLogging);
    } else {
      installLanguageChangeLogging();
    }
  }
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-language-change-logging.js:", qnaErr); }
;try {
// Holds activity events raised BEFORE the editor finished starting up.
//
// Why this exists: `activityEnabled` is false until the very end of the startup routine,
// but opening a post from the archive happens DURING startup — the pen icon in the
// archive navigates to /?editCloud=…, so loadArchivedPostIntoEditor runs about 150 lines
// before activity is switched on. logActivity's `if (!activityEnabled) return` then threw
// the event away without a trace, which is why "opened from archive" never reached
// Telegram while every later edit did.
//
// Dropping the event is the wrong response to "not ready yet". Holding it is.
//
// Capped, because anything unbounded that fills before a flush is a leak: if startup
// never completes there is no one to drain this.
(function () {
  const queue = [];
  const LIMIT = 50;

  function getPendingActivityQueue() {
    return { queue, limit: LIMIT };
  }

  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.getPendingActivityQueue = getPendingActivityQueue;
  }
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-pending-activity-queue.js:", qnaErr); }
;try {
// Sends everything that was raised before the editor was ready, in the order it happened.
//
// Called once, immediately after activityEnabled becomes true. The queue is drained
// before sending so a handler that logs something new cannot re-enter this and send the
// same event twice.
//
// The identity payload is attached by logActivity at SEND time, not at call time, so a
// queued event still carries the editor's name and email — which are themselves only
// known once startup has resolved the profile. Flushing late is what makes that work.
(function () {
  function flushPendingActivity(send) {
    if (typeof send !== 'function') return 0;
    const store = window.QNA && typeof window.QNA.getPendingActivityQueue === 'function'
      ? window.QNA.getPendingActivityQueue()
      : null;
    if (!store || !store.queue.length) return 0;

    const pending = store.queue.splice(0, store.queue.length);
    for (const item of pending) {
      try {
        send(item.action, item.data, item.opts);
      } catch (error) {
        // One bad event must not strand the rest of the queue.
        console.warn('could not flush activity:', item.action, error);
      }
    }
    return pending.length;
  }

  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.flushPendingActivity = flushPendingActivity;
  }
})();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/flush-pending-activity.js:", qnaErr); }
;try {
// Records that this editing session began from an ARCHIVED post rather than a new
// one, so the admin Telegram log can tell the two apart.
//
// Called from inside loadArchivedPostIntoEditor rather than from its callers:
// there are three separate entry points (the archive list button, the ?edit=
// parameter, and the device-archive path) and logging at each would drift.
//
// The languages come from the archived metadata, not from the editor's current
// state, because the point is to report the interface the post was ORIGINALLY
// edited in — which is exactly what reopening it restores.
function logArchivedPostOpened(metadata) {
  if (!metadata) return null;
  const log = window.QNA && window.QNA.logActivity;
  if (typeof log !== 'function') return null;
  const payload = {
    template: metadata.template || '',
    headline: metadata.headline || '',
    archivedFilename: metadata.filename || metadata.savedUrl || '',
    postUiLang: metadata.uiLang || '',
    postContentLang: metadata.contentLang || ''
  };
  log('archived_post_opened', payload);
  return payload;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.logArchivedPostOpened = logArchivedPostOpened;
}

;if (typeof logArchivedPostOpened === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'logArchivedPostOpened')) window.logArchivedPostOpened = logArchivedPostOpened; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/log-archived-post-opened.js:", qnaErr); }
;try {
// The two languages a post was produced in, captured at export time so the
// archive can reopen it exactly as it was authored.
//
// They are separate on purpose: uiLang is the interface the editor was working
// in, contentLang is the language of the post text (and therefore of the printed
// date and the text direction). An editor can write an Arabic post from an
// English interface, so restoring one without the other would reopen the post
// wrong.
function getCurrentPostLanguages() {
  let uiLang = '';
  try {
    uiLang = String(localStorage.getItem('qnaEditorLang') || '').toLowerCase();
  } catch (_) {
    // Blocked storage: fall back to what the document is actually showing.
  }
  if (uiLang !== 'ar' && uiLang !== 'en') {
    uiLang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }
  const getContent = window.QNA && window.QNA.getContentLanguage;
  const contentLang = String((typeof getContent === 'function' ? getContent() : '') || '').toLowerCase();
  return { uiLang, contentLang };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getCurrentPostLanguages = getCurrentPostLanguages;
}

;if (typeof getCurrentPostLanguages === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getCurrentPostLanguages')) window.getCurrentPostLanguages = getCurrentPostLanguages; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/get-current-post-languages.js:", qnaErr); }
;try {
// v3.10.96 — when the editor opens with ?editCloud= (✏️ from the archive page), remember the
// editor's own UI / content language BEFORE the archived post's languages are applied, so an
// LTR translator can be kept in LTR (see keep-amir-x-archive-ltr-languages.js).
window.QNA = window.QNA || {};
window.QNA.captureEditCloudBootLanguages = function captureEditCloudBootLanguages() {
  try {
    if (window.location && window.location.search && window.location.search.includes('editCloud=')) {
      window.QNA._bootEditCloudUiLang = localStorage.getItem('qnaEditorLang') || '';
      window.QNA._bootEditCloudContentLang = localStorage.getItem('qnaContentLang') || '';
    }
  } catch (_) { /* storage blocked: nothing to remember */ }
};
window.QNA.captureEditCloudBootLanguages();

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/capture-edit-cloud-boot-languages.js:", qnaErr); }
;try {
// v3.10.96 — auto-rendered Amir X posts are archived in Arabic. When an editor who works in the
// English UI opens one from the archive to translate it, keep the English UI and an LTR content
// language instead of switching the whole editor to Arabic. Returns the languages to apply.
window.QNA = window.QNA || {};
window.QNA.keepAmirXArchiveLtrLanguages = function keepAmirXArchiveLtrLanguages(metadata, uiLang, contentLang) {
  const VALID_CONTENT = ['ar', 'en', 'fr', 'de', 'es', 'ru'];
  const bootUiLang = String(window.QNA._bootEditCloudUiLang || '').toLowerCase();
  const bootContentLang = String(window.QNA._bootEditCloudContentLang || '').toLowerCase();
  window.QNA._bootEditCloudUiLang = '';
  window.QNA._bootEditCloudContentLang = '';
  if (!metadata || metadata.template !== 'amir-x-post') return { uiLang, contentLang };
  let storedUi = '';
  try { storedUi = localStorage.getItem('qnaEditorLang') || ''; } catch (_) { storedUi = ''; }
  const editorInEnUi = bootUiLang === 'en' || storedUi === 'en'
    || (document.body && document.body.classList.contains('ui-en'));
  if (!editorInEnUi || (uiLang && uiLang !== 'ar') || (contentLang && contentLang !== 'ar')) return { uiLang, contentLang };
  const currentContent = typeof window.QNA.getContentLanguage === 'function'
    ? String(window.QNA.getContentLanguage() || '').toLowerCase() : '';
  const preferred = (VALID_CONTENT.includes(currentContent) && currentContent !== 'ar')
    ? currentContent
    : ((VALID_CONTENT.includes(bootContentLang) && bootContentLang !== 'ar') ? bootContentLang : 'en');
  return { uiLang: 'en', contentLang: preferred };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/keep-amir-x-archive-ltr-languages.js:", qnaErr); }
;try {
// Reopens an archived post in the languages it was authored in.
//
// Order matters and is not interchangeable: setUiLanguage() runs
// applyUiLanguageToContentToggle(), which re-derives the content language from
// localStorage. Restoring the content language first would therefore be undone a
// moment later. UI first, then content.
//
// Posts archived before these fields existed carry neither value; they are left
// on whatever the editor is currently using rather than being forced to a guess.
function applyArchivedPostLanguages(metadata, onContentLanguageChanged) {
  if (!metadata) return null;
  const VALID_UI = ['ar', 'en'];
  const VALID_CONTENT = ['ar', 'en', 'fr', 'de', 'es', 'ru'];
  let uiLang = String(metadata.uiLang || '').toLowerCase();
  let contentLang = String(metadata.contentLang || '').toLowerCase();

  // v3.10.96: an LTR editor re-opening an Arabic Amir X post stays in LTR (logic in its own file).
  if (window.QNA && typeof window.QNA.keepAmirXArchiveLtrLanguages === 'function') {
    ({ uiLang, contentLang } = window.QNA.keepAmirXArchiveLtrLanguages(metadata, uiLang, contentLang));
  }

  let appliedUi = '';
  if (VALID_UI.includes(uiLang) && window.QNA && typeof window.QNA.setUiLanguage === 'function') {
    window.QNA.setUiLanguage(uiLang);
    appliedUi = uiLang;
  }

  let appliedContent = '';
  if (VALID_CONTENT.includes(contentLang) && window.QNA && typeof window.QNA.setContentLanguage === 'function') {
    // An Arabic interface forces Arabic content, so a post authored as Arabic
    // text under an English interface is only restorable once the UI is set.
    window.QNA.setContentLanguage(contentLang, onContentLanguageChanged);
    appliedContent = contentLang;
  }

  return { uiLang: appliedUi, contentLang: appliedContent };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyArchivedPostLanguages = applyArchivedPostLanguages;
}

;if (typeof applyArchivedPostLanguages === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'applyArchivedPostLanguages')) window.applyArchivedPostLanguages = applyArchivedPostLanguages; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-archived-post-languages.js:", qnaErr); }
;try {
// Clicking a UI language chip (العربية / English) must also drop an active
// Languages Unit selection.
//
// The click handler already calls updateForeignLangUiState(''), but that only
// clears the VISUAL state — the chip highlight and the "وحدة اللغات (Deutsch)"
// label. The chosen language stays in qnaContentLang, so applyLanguage() reads it
// straight back through getDefaultContentLanguage() (fr/de/es/ru are all valid LTR
// values) and the post keeps printing its date in German, Spanish, French or
// Russian while the interface claims to be English.
//
// Only a FOREIGN selection is cleared. An 'en' or 'ar' content language is left
// exactly as it is, so the deliberate independence of the two languages — writing
// an Arabic post from an English interface — is untouched.
function clearForeignContentLanguageOnUiChoice(uiLang, onChanged) {
  const FOREIGN_LANGS = ['fr', 'de', 'es', 'ru'];
  const getCurrent = window.QNA && window.QNA.getContentLanguage;
  const current = String((typeof getCurrent === 'function' ? getCurrent() : '') || '').toLowerCase();
  if (!FOREIGN_LANGS.includes(current)) return current;
  const next = uiLang === 'ar' ? 'ar' : 'en';
  return window.QNA.setContentLanguage(next, onChanged);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.clearForeignContentLanguageOnUiChoice = clearForeignContentLanguageOnUiChoice;
}

;if (typeof clearForeignContentLanguageOnUiChoice === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'clearForeignContentLanguageOnUiChoice')) window.clearForeignContentLanguageOnUiChoice = clearForeignContentLanguageOnUiChoice; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/clear-foreign-content-language-on-ui-choice.js:", qnaErr); }
;try {
function setQnaLogoHideState(hide, opts = {}) {
  state.qnaLogoHide = hide === true || hide === '1' || hide === 'true';
  document.querySelectorAll('[data-qna-logo-hide]').forEach(btn => {
    btn.classList.toggle('is-active', (btn.dataset.qnaLogoHide === '1') === state.qnaLogoHide);
  });
  syncPreview();
  // opts.user marks a real user click on the إظهار / إخفاء chips; reset and archive
  // load are tagged auto so admin Telegram alerts only show user edits.
  logActivity('qna_logo_hide_changed', { qnaLogoHide: state.qnaLogoHide, template: state.template, ...(opts.user ? {} : { auto: true }) }, opts.user ? { user: true } : {});
}

;if (typeof setQnaLogoHideState === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'setQnaLogoHideState')) window.setQnaLogoHideState = setQnaLogoHideState; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/set-qna-logo-hide-state.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.installQnaLogoHideToggle = function installQnaLogoHideToggle(setHideState) {
  for (const btn of document.querySelectorAll('[data-qna-logo-hide]')) {
    btn.addEventListener('click', () => {
      setHideState(btn.dataset.qnaLogoHide === '1', { user: true });
    });
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-qna-logo-hide-toggle.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.resetQnaLogoHide = function resetQnaLogoHide(state) {
  // A new post always starts with the QNA mark visible.
  state.qnaLogoHide = false;
  for (const btn of document.querySelectorAll('[data-qna-logo-hide]')) {
    btn.classList.toggle('is-active', btn.dataset.qnaLogoHide === '0');
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/reset-qna-logo-hide.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Whether an archived post may be reopened, given the template availability the
// admin set for this editor's content language.
//
// The archive lists every post ever exported, including ones made on templates the
// admin has since disabled for a section. Restoring one would put the editor on a
// template that is not in their dropdown — they could edit and re-export a post
// they are no longer permitted to produce, and could not switch away without
// losing the work.
//
// The same matrix and the same lookup the template dropdown uses, so a post is
// blocked exactly when its template is absent from that editor's list. Anything
// unknown resolves to allowed: availability defaults to enabled everywhere, and a
// missing matrix must never lock editors out of their own archive.
window.QNA.isArchivedTemplateAllowed = function isArchivedTemplateAllowed(metadata) {
  const base = String((metadata && metadata.template) || '').trim();
  if (!base) return true;

  // The admin panel toggles the 51 templates PER SECTION
  // (new-templates-51-local, -gray, -sports, …), but archive metadata stores
  // template: 'new-templates-51' with the section in its own field. Looking up the
  // bare id would miss every matrix key and silently allow posts the admin had
  // disabled, so the section-qualified id is composed here — exactly as
  // loadArchivedPostIntoEditor composes it for the dropdown.
  const section = String((metadata && metadata.section) || '').trim();
  const templateId = (base === 'new-templates-51' && section)
    ? `new-templates-51-${section}`
    : base;

  const matrix = window.QNA.templateAvailabilityMatrix;
  if (!matrix) return true;

  const contentLang = (window.QNA.getContentLanguage && window.QNA.getContentLanguage())
    || window.QNA.contentLang || 'ar';

  const check = window.QNA.filterAvailableTemplatesForLang;
  if (typeof check !== 'function') return true;
  return check(templateId, contentLang, matrix) !== false;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/is-archived-template-allowed.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Explains why an archived post could not be reopened, naming the template so the
// editor knows which post they are looking at rather than only that "something"
// was refused.
window.QNA.showTemplateDisabledModal = function showTemplateDisabledModal(templateLabel) {
  const modal = document.getElementById('templateDisabledModal');
  if (!modal) return false;
  const slot = document.getElementById('templateDisabledName');
  if (slot) slot.textContent = templateLabel || '';
  modal.style.display = 'flex';
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/show-template-disabled-modal.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Shows the QNA logo settings box when ANY control inside it applies.
//
// The box holds three settings with two different availability rules: colour and
// show/hide belong to the 51 templates outside logo mode, while the horizontal
// offset also applies to post-image. Gating the box on the colour rule alone would
// hide the offset slider on post-image, where it is still valid — so the box
// follows the union, and each row keeps its own rule.
window.QNA.applyQnaLogoSettingsBoxAvailability = function applyQnaLogoSettingsBoxAvailability(meta, template, logoMode) {
  const box = document.getElementById('qnaLogoSettingsSection');
  if (!box) return false;

  const colourApplies = Boolean(meta && meta.variant === 'newTemplates51') && !logoMode;
  const offsetApplies = Boolean(template) &&
    (String(template).startsWith('new-templates-51') || template === 'post-image');

  const available = colourApplies || offsetApplies;
  box.hidden = !available;
  return available;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-qna-logo-settings-box-availability.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.applyQnaLogoXOffsetAvailability = function applyQnaLogoXOffsetAvailability(template) {
  const section = document.getElementById('qnaLogoXOffsetSection');
  if (!section) return;
  const isAvailable = template && (template.startsWith('new-templates-51') || template === 'post-image');
  section.hidden = !isAvailable;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/apply-qna-logo-x-offset-availability.js:", qnaErr); }
;try {
// Single-function module: synchronizes and restores call templates editor UI
// whenever the UI language or content language changes, preventing generic translations
// from overwriting call-specific labels and inputs.
window.QNA = window.QNA || {};
window.QNA.syncCallTemplatesUiOnLanguageChange = function(state, uiLang, contentLang) {
  try {
    if (!state || !state.template) return;
    const templateId = state.template;
    const isAmir = templateId === 'amir-call-post';
    const isExcellency = templateId === 'excellency-call-post';
    const isPhone = templateId === 'phone-call-post';

    if (!isAmir && !isExcellency && !isPhone) return;

    if (window.QNA.applyTemplateBodyAttribute) {
      window.QNA.applyTemplateBodyAttribute(templateId);
    }

    const currentUiLang = uiLang || (window.QNA.getUiLanguage ? window.QNA.getUiLanguage() : 'ar');
    const currentContentLang = contentLang || (window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar');

    if (isAmir && typeof window.QNA.applyAmirCallEditorUi === 'function') {
      window.QNA.applyAmirCallEditorUi(state, window.activeTemplateMeta || {}, currentUiLang);
    } else if (isExcellency && typeof window.QNA.applyExcellencyEditorUi === 'function') {
      window.QNA.applyExcellencyEditorUi(state, window.activeTemplateMeta || {}, currentUiLang);
    }

    if (isAmir && typeof window.QNA.applyAmirCallOfficialPositionVisibility === 'function') {
      window.QNA.applyAmirCallOfficialPositionVisibility(templateId, currentContentLang);
    }
  } catch (err) {
    if (window.console && console.warn) {
      console.warn('syncCallTemplatesUiOnLanguageChange error:', err);
    }
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/sync-call-templates-ui-on-language-change.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Renders a version string as THREE components, always: 3.00.0, never 3.00.
//
// The stored value carries the meaning - major.minor for a capability, a third digit for a
// patch - but a version that appears as two components one release and three the next looks
// like a different scheme each time, and an editor comparing "is my copy current?" against a
// number that changes shape cannot answer it at a glance.
//
// Padding here rather than at the source means every historic value renders consistently too,
// and a future release that forgets the third digit still displays correctly.
window.QNA.formatVersionDisplay = function formatVersionDisplay(version) {
  const raw = String(version == null ? '' : version).trim();
  if (!raw) return '';

  const parts = raw.split('.');
  // Anything that is not a plain dotted number is shown untouched - a build label or a suffix
  // is meaningful as written, and padding it would corrupt it.
  if (!parts.every(part => /^\d+$/.test(part))) return raw;

  while (parts.length < 3) parts.push('0');
  return parts.slice(0, 3).join('.');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/format-version-display.js:", qnaErr); }
;try {
// Keeps every text box in the post editor on Western digits, whatever is pasted into it.
//
// QNA publishes 0123456789 in Arabic as in every other language, but a headline copied from a
// wire story or a Word document carries Arabic-Indic (٠١٢٣) or Persian (۰۱۲۳) characters — which
// are different code points, not a font setting, so they survive into the post and the PNG.
//
// ONE delegated listener rather than a handler on each field. The editor has the headline, the
// subtitle, three caller lines for اتصال الأمير and three more for اتصال معاليه, plus whatever is
// added later; hooking each means touching eight and missing the ninth. This also covers fields
// that do not exist yet, which is the same reasoning that put language logging on one delegated
// listener in v2.72.
//
// It runs in the CAPTURE phase, so the value is corrected before the editor's own input handlers
// read it — otherwise the state would take the pasted digits and only the box would be fixed.
//
// The substitution is one character for one, so the selection offsets stay valid and the caret
// does not jump while typing. It rewrites only when something actually changed.
function installWesternDigitsInput() {
  const convert = (value) => (window.QNA && window.QNA.toWesternDigits)
    ? window.QNA.toWesternDigits(value)
    : String(value);

  document.addEventListener('input', (event) => {
    const el = event.target;
    if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA')) return;
    if (el.type && !['text', 'search', 'textarea', ''].includes(el.type.toLowerCase())) return;

    const current = el.value;
    const western = convert(current);
    if (western === current) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    el.value = western;
    // Safe because the length is unchanged: the caret belongs exactly where it was.
    if (start != null) el.setSelectionRange(start, end);
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installWesternDigitsInput = installWesternDigitsInput;
}

;if (typeof installWesternDigitsInput === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installWesternDigitsInput')) window.installWesternDigitsInput = installWesternDigitsInput; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/install-western-digits-input.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.13 — the line under the first notification (Hasan 2026-10-17):
// «⏳ جاري تنفيذ البوست آلياً .. يرجى الانتظار ثم فتح المنشور من أرشيف المنشورات Desk».
// Only when the editor WILL make the post: the alarm carries the post's text. A post with no text
// (photo / video only) is not made automatically, so promising it would be wrong — no line then.
// Returns the element (id amirAutoPostPendingNote) or null.
window.QNA.createAmirAutoPostPendingNote = function createAmirAutoPostPendingNote(alert) {
  const text = String((alert && (alert.postText || (alert.post && alert.post.text))) || '').trim();
  if (!text) return null;
  // v3.11.14 — and only when the SERVER says it will make the post (alert.autoPost), not guessed.
  if (!alert || alert.autoPost !== true) return null;
  const note = document.createElement('div');
  note.id = 'amirAutoPostPendingNote';
  note.style.cssText = 'margin-top:6px;padding:4px 10px;border-radius:6px;background:rgba(255,255,255,.16);'
    + 'font-size:13.5px;font-weight:700;display:inline-block';
  note.textContent = '⏳ جاري تنفيذ البوست آلياً .. يرجى الانتظار ثم فتح المنشور من أرشيف المنشورات Desk';
  return note;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/create-amir-auto-post-pending-note.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.13 — when the auto-made post is saved (second notification arrives), the first banner's
// «⏳ جاري تنفيذ البوست آلياً…» line turns into «✅ تم تنفيذ البوست — في أرشيف المنشورات Desk».
// Does nothing when the banner or its line is not on the page. Returns true when updated.
window.QNA.markAmirAutoPostReadyOnBanner = function markAmirAutoPostReadyOnBanner() {
  const note = document.getElementById('amirAutoPostPendingNote');
  if (!note) return false;
  note.dataset.state = 'ready';
  note.textContent = '✅ تم تنفيذ البوست — جاهز في أرشيف المنشورات Desk';
  note.style.background = 'rgba(255,255,255,.28)';
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/mark-amir-auto-post-ready-on-banner.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.14 — the server could not make the Amir X post: the first banner's «⏳ جاري تنفيذ البوست
// آلياً…» line says so, so nobody keeps waiting for the archive. Returns true when updated.
window.QNA.markAmirAutoPostFailedOnBanner = function markAmirAutoPostFailedOnBanner() {
  const note = document.getElementById('amirAutoPostPendingNote');
  if (!note) return false;
  note.dataset.state = 'failed';
  note.textContent = '⚠️ تعذّر تنفيذ البوست آلياً — يرجى تصميمه يدوياً من «قوالب المنشورات»';
  note.style.background = 'rgba(0,0,0,.28)';
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/mark-amir-auto-post-failed-on-banner.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.14 — safety net for the first banner's «⏳ جاري تنفيذ البوست آلياً…» line: if neither
// «تم التنفيذ» nor «تعذّر» has arrived after 3 minutes (the server restarted mid-render, the page
// lost its connection…), the line stops promising and says what to do. A normal render takes
// about 10 s. Returns the timer id.
window.QNA.startAmirAutoPostPendingTimeout = function startAmirAutoPostPendingTimeout(note, ms) {
  if (!note) return null;
  note.dataset.state = 'pending';
  return setTimeout(function () {
    if (!note.isConnected || note.dataset.state !== 'pending') return;
    note.dataset.state = 'late';
    note.textContent = '⏳ تأخّر التنفيذ الآلي — افتح أرشيف المنشورات Desk بعد قليل، أو صمّم المنشور يدوياً';
  }, typeof ms === 'number' ? ms : 3 * 60 * 1000);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/start-amir-auto-post-pending-timeout.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// The alert as the editor sees it: a banner at the top of the page that stays until it is
// dismissed.
//
// IT DOES NOT AUTO-HIDE. A toast that fades after five seconds is missed by anyone who was
// looking at the canvas, and being missed is the one failure this whole feature exists to
// prevent. It is dismissed by hand, or by following the link.
//
// Built in JS rather than placed in the HTML because it has to appear on the post editor, the
// admin page and Design Studio alike, and three copies of the same markup would drift.
window.QNA.showAmirAlertBanner = function showAmirAlertBanner(alert) {
  if (!alert) return null;

  const existing = document.getElementById('amirAlertBanner');
  if (existing) existing.remove();

  const banner = document.createElement('div');
  banner.id = 'amirAlertBanner';
  banner.dir = 'rtl';
  banner.setAttribute('role', 'alert');
  banner.style.cssText = [
    'position:fixed', 'top:0', 'left:0', 'right:0', 'z-index:2147483600',
    'display:flex', 'align-items:center', 'gap:14px',
    'padding:14px 20px', 'box-sizing:border-box',
    // QNA maroon, so it is unmistakably an agency alert and not a browser notice.
    'background:linear-gradient(90deg,#8a1538,#a81a45)', 'color:#fff',
    "font-family:'Noto Kufi Arabic','Segoe UI',sans-serif", 'font-size:15px',
    'box-shadow:0 4px 18px rgba(0,0,0,.35)',
    'animation:amirAlertIn .35s ease-out'
  ].join(';');

  if (!document.getElementById('amirAlertBannerStyle')) {
    const style = document.createElement('style');
    style.id = 'amirAlertBannerStyle';
    style.textContent = '@keyframes amirAlertIn{from{transform:translateY(-100%);opacity:0}'
      + 'to{transform:translateY(0);opacity:1}}'
      + '#amirAlertBanner a.amir-open{background:#fff;color:#8a1538;text-decoration:none;'
      + 'padding:7px 16px;border-radius:6px;font-weight:700;white-space:nowrap}'
      + '#amirAlertBanner button.amir-preview-btn{background:#fff;color:#8a1538;border:0;'
      + 'padding:7px 16px;border-radius:6px;font-weight:700;white-space:nowrap;cursor:pointer;font:inherit}'
      + '#amirAlertBanner button.amir-design-btn{background:#fff;color:#8a1538;border:2px solid #fff;'
      + 'padding:7px 18px;border-radius:6px;font-weight:800;white-space:nowrap;cursor:pointer;font:inherit;box-shadow:0 2px 8px rgba(0,0,0,.25)}'
      + '#amirAlertBanner button.amir-design-btn:hover{background:#fdf2f4;color:#700f2c}'
      + '#amirAlertBanner button.amir-close{background:transparent;border:1px solid rgba(255,255,255,.5);'
      + 'color:#fff;width:30px;height:30px;border-radius:6px;cursor:pointer;font-size:17px;line-height:1}';
    document.head.appendChild(style);
  }

  const bell = document.createElement('span');
  bell.textContent = alert.isTest ? '🧪' : '🔔';
  bell.style.cssText = 'font-size:22px;flex:0 0 auto';

  const body = document.createElement('div');
  body.style.cssText = 'flex:1 1 auto;min-width:0';
  const title = document.createElement('div');
  title.style.cssText = 'font-weight:700;margin-bottom:2px';
  title.textContent = alert.title || 'منشور جديد من حساب الأمير';
  const meta = document.createElement('div');
  meta.style.cssText = 'font-size:12.5px;opacity:.9';
  meta.textContent = ['@' + (alert.handle || 'TamimBinHamad'), alert.time || ''].filter(Boolean).join(' · ');
  body.appendChild(title);
  body.appendChild(meta);
  // v3.11.13 — «⏳ جاري تنفيذ البوست آلياً…» (only when the post will be made automatically).
  const pendingNote = typeof window.QNA.createAmirAutoPostPendingNote === 'function'
    ? window.QNA.createAmirAutoPostPendingNote(alert) : null;
  if (pendingNote) body.appendChild(pendingNote);
  // v3.11.14 — the line never promises forever: «تأخّر التنفيذ الآلي…» after 3 minutes.
  if (pendingNote && typeof window.QNA.startAmirAutoPostPendingTimeout === 'function') {
    window.QNA.startAmirAutoPostPendingTimeout(pendingNote);
  }

  const open = document.createElement('a');
  open.className = 'amir-open';
  open.href = alert.link || 'https://x.com/TamimBinHamad';
  open.target = '_blank';
  open.rel = 'noopener noreferrer';
  open.textContent = 'فتح الحساب';

  const close = document.createElement('button');
  close.className = 'amir-close';
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  close.textContent = '×';
  close.addEventListener('click', () => banner.remove());

  // Opening the preview is what the editor actually wants next, so it sits before the link to
  // X - reading the post inside the editor is the reason the preview exists.
  const preview = document.createElement('button');
  preview.type = 'button';
  preview.className = 'amir-open amir-preview-btn';
  preview.textContent = 'عرض المنشور';
  preview.addEventListener('click', () => {
    if (typeof window.QNA.openAmirPostPreview === 'function') window.QNA.openAmirPostPreview(true);
  });

  const design = document.createElement('button');
  design.type = 'button';
  design.className = 'amir-open amir-design-btn';
  design.textContent = 'تصميم المنشور في المحرر';
  design.addEventListener('click', () => {
    banner.remove();
    // v3.11.10 — opens THIS alarm's post text, never "the latest" post (which may be another).
    const alertText = String((alert && (alert.postText || (alert.post && alert.post.text))) || '');
    if (typeof window.QNA.openAmirXInCurrentEditor === 'function') {
      window.QNA.openAmirXInCurrentEditor(alertText, { noLatestImport: true });
    }
  });

  banner.appendChild(bell);
  banner.appendChild(body);
  // v3.11.11 — no «تصميم المنشور في المحرر» button (Hasan 2026-10-17): this banner only announces
  // the new post. The ready, editable post comes with the second notification (archive toast).
  if (typeof window.QNA.openAmirPostPreview === 'function') banner.appendChild(preview);
  banner.appendChild(open);
  banner.appendChild(close);
  document.body.appendChild(banner);
  return banner;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/show-amir-alert-banner.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// A short two-tone chime, synthesised rather than loaded from a file: no asset to ship, no
// request to fail, and nothing to go missing from the cloud build.
//
// Browsers refuse to make sound until the user has interacted with the page. That refusal is
// caught and ignored - an alert that cannot be heard must still be SEEN, so the banner never
// depends on this succeeding.
window.QNA.playAmirAlertSound = function playAmirAlertSound() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    const ctx = new Ctx();
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();

    [[880, 0], [1174, 0.16]].forEach(([freq, at]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      // Eased down rather than cut, because an abruptly stopped tone clicks.
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + at);
      gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + at);
      osc.stop(ctx.currentTime + at + 0.24);
    });

    setTimeout(() => { try { ctx.close(); } catch (_) { /* already closed */ } }, 1200);
    return true;
  } catch (_) {
    return false;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/play-amir-alert-sound.js:", qnaErr); }
;try {
window.QNA.openAmirXAlertWindow = function openAmirXAlertWindow(alert) {
  if(!alert||!Number.isFinite(alert.count)||!alert.delta||String(alert.handle||'').toLowerCase()!=='tamimbinhamad')return;
  const key='qna-amir-x-opened-'+alert.count;
  if(sessionStorage.getItem(key))return;
  sessionStorage.setItem(key,'1');
  const url='/?amirX=1&amirCount='+encodeURIComponent(alert.count);
  const child=window.open(url,'_blank');
  if(child){child.opener=null;return;}
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener';
  link.className='btn btn-primary';link.textContent='فتح منشور الأمير الجديد في نافذة مستقلة';
  link.style.cssText='position:fixed;bottom:24px;left:24px;z-index:100000;padding:18px';
  link.id='amirXBlockedWindowLink';document.getElementById(link.id)?.remove();document.body.appendChild(link);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/open-amir-x-alert-window.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.56 — true when a message on 'amir:new-post' is NOT a post but a notice about the
// monitor itself (تعذر الفحص / ما زالت متوقفة / توقفت / عادت للعمل / ارتفع العدد ولم يُحدَّد).
//
// The server marks those with isHealth:true. The kinds are checked as well so that a notice is
// still recognised if a future server forgets the flag: treating a health notice as a post
// opens the Amir X template with the LAST (old) post and rings the alarm - a false Amir alert.
window.QNA.isAmirHealthNotice = function isAmirHealthNotice(alert) {
  if (!alert || typeof alert !== 'object') return false;
  if (alert.isHealth === true) return true;
  return ['broken', 'still-broken', 'stalled', 'recovered', 'unidentified'].includes(String(alert.kind || ''));
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/is-amir-health-notice.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.56 — how the editor shows a notice about the Amir X MONITOR (not about a post):
// a small, quiet card in the corner. No sound, no template switch, no «تصميم المنشور» button.
//
// It must never look like the maroon post banner: a health notice read as "the Amir posted"
// is exactly the false alarm this release removes. Grey/dark card, its own id, so it never
// replaces a real post banner that may be on screen at the same moment.
//
// «عادت للعمل» closes itself after 20 seconds (good news, nothing to do); a breakage stays until
// closed by hand, because that one the admin has to know about.
// Only the admin receives these (server: broadcast-amir-health-notice.js).
window.QNA.showAmirHealthNotice = function showAmirHealthNotice(notice) {
  if (!notice || !document.body) {
    console.warn('[QNA] Amir health notice: nothing to show or no <body>');
    return null;
  }

  const existing = document.getElementById('amirHealthNotice');
  if (existing) existing.remove();

  const isRecovered = notice.kind === 'recovered';
  const card = document.createElement('div');
  card.id = 'amirHealthNotice';
  card.dir = 'rtl';
  card.setAttribute('role', 'status');
  card.style.cssText = [
    'position:fixed', 'bottom:18px', 'left:18px', 'z-index:2147483500',
    'max-width:360px', 'box-sizing:border-box', 'padding:12px 14px',
    'border-radius:10px', 'color:#fff', 'font-size:13px', 'line-height:1.7',
    "font-family:'Noto Kufi Arabic','Segoe UI',sans-serif",
    'box-shadow:0 6px 20px rgba(0,0,0,.3)',
    isRecovered ? 'background:#2f5d3a' : 'background:#3a3f47'
  ].join(';');

  const head = document.createElement('div');
  head.style.cssText = 'display:flex;align-items:flex-start;gap:8px;font-weight:700';
  const title = document.createElement('span');
  title.style.cssText = 'flex:1 1 auto';
  title.textContent = String(notice.text || notice.title || 'تنبيه حول مراقبة حساب الأمير').split('\n')[0];
  const close = document.createElement('button');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  close.textContent = '×';
  close.style.cssText = 'background:transparent;border:0;color:#fff;font-size:18px;line-height:1;cursor:pointer;padding:0 2px';
  close.addEventListener('click', () => card.remove());
  head.appendChild(title);
  head.appendChild(close);

  const body = document.createElement('div');
  body.style.cssText = 'font-weight:400;opacity:.9;white-space:pre-line;margin-top:4px';
  body.textContent = String(notice.text || '').split('\n').slice(1).filter(line => line.trim()).join('\n')
    + '\n(تنبيه للمدير فقط — حالة المراقبة، وليس منشوراً جديداً)';

  card.appendChild(head);
  card.appendChild(body);
  document.body.appendChild(card);

  if (isRecovered) setTimeout(() => { if (card.isConnected) card.remove(); }, 20000);
  return card;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/show-amir-health-notice.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.10 — may a new-post alarm switch THIS editor to the Amir X template by itself?
// v3.11.11 — NO, on every page, the admin's included (Hasan 2026-10-17). The first notification
// only ANNOUNCES the new post. The editor makes the post by itself and saves it in أرشيف
// المنشورات; the second notification («🤖 تغريدة الأمير — في أرشيف المنشورات», with ✏️ فتح
// للمراجعة) is where it is reviewed / edited. Kept as a function so the listener's wiring stays
// one place to change if Hasan ever wants it back.
window.QNA.shouldAutoOpenAmirXAlert = function shouldAutoOpenAmirXAlert() {
  return false;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/should-auto-open-amir-x-alert.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Listens on the socket the chat widget already opened and shows the banner when the server
// says the Amir has posted.
//
// It REUSES that connection rather than opening a second one: the chat socket is already
// authenticated, already carries this user's name and role, and already reconnects itself when
// the network drops. A second socket would double every reconnection and prove nothing extra.
//
// If the socket does not exist yet - the chat widget loads a moment later on a slow page - it
// is retried a few times and then given up on quietly.
window.QNA.installAmirAlertListener = function installAmirAlertListener() {
  if (window.QNA.amirAlertInstalled) return true;

  const attach = (socket) => {
    if (!socket || window.QNA.amirAlertInstalled) return false;
    window.QNA.amirAlertInstalled = true;
    socket.on('amir:new-post', (alert) => {
      // v3.10.56 — a notice about the MONITOR (disconnected / reconnected) is not a post: show the
      // quiet card only - never open the Amir X template, never ring the alarm.
      const isHealthNotice = typeof window.QNA.isAmirHealthNotice === 'function'
        ? window.QNA.isAmirHealthNotice(alert)
        : Boolean(alert && alert.isHealth);
      // v3.11.05 — monitor notices now have their own event ('amir:watch-health',
      // install-amir-watch-health-listener.js). One arriving here (an older server) is dropped:
      // never shown, never treated as a post.
      if (isHealthNotice) {
        console.warn('[QNA] Amir watch notice on the post channel ignored');
        return;
      }
      const isRtlOrArabic = document.documentElement.dir === 'rtl'
        || (document.documentElement.lang && document.documentElement.lang.startsWith('ar'))
        || (window.QNA && typeof window.QNA.getContentLanguage === 'function' && window.QNA.getContentLanguage() === 'ar')
        || (window.QNA && window.QNA.editorProfile && window.QNA.editorProfile.section === 'editors');

      const postText = (alert && (alert.postText || (alert.post && alert.post.text))) || '';

      // v3.11.10 — the editor switches to the Amir X template by itself ONLY on the admin's page
      // (should-auto-open-amir-x-alert.js). A user keeps the post he is working on; the banner's
      // «تصميم المنشور في المحرر» opens it when he is ready. Never imports "the latest" post.
      const autoOpen = typeof window.QNA.shouldAutoOpenAmirXAlert === 'function'
        ? window.QNA.shouldAutoOpenAmirXAlert()
        : false;
      if (autoOpen && isRtlOrArabic && typeof window.QNA.openAmirXInCurrentEditor === 'function') {
        window.QNA.openAmirXInCurrentEditor(postText, { noLatestImport: true });
      } else if (autoOpen && window.QNA.openAmirXAlertWindow) {
        window.QNA.openAmirXAlertWindow(alert);
      }

      if (typeof window.QNA.showAmirAlertBanner === 'function') window.QNA.showAmirAlertBanner(alert);
      if (alert && alert.sound !== false && typeof window.QNA.playAmirAlertSound === 'function') {
        window.QNA.playAmirAlertSound();
      }
    });
    return true;
  };

  const getSocket = () => {
    if (window.QNA.chatSocket) return window.QNA.chatSocket;
    if (typeof window.QNA.createChatSocketConnection === 'function' && typeof io === 'function') {
      try { return window.QNA.createChatSocketConnection(); } catch (e) {}
    }
    return null;
  };

  const current = getSocket();
  if (current) return attach(current);

  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    const socket = getSocket();
    if (socket) {
      clearInterval(timer);
      attach(socket);
    } else if (tries >= 40) {
      clearInterval(timer);
    }
  }, 500);
  return false;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/install-amir-alert-listener.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.05 — second lock, in the page itself: a notice about the Amir X MONITOR is shown only on
// the admin's own page (the server already sends it to the admin only). On the cloud that is
// Hasan's admin email (not «Admin TEST»); on the local Mac, a page opened on the Mac itself.
// Anyone else: the notice is dropped silently — never shown to a user, in any scenario.
window.QNA.isAmirWatchHealthViewer = function isAmirWatchHealthViewer() {
  const host = String((window.location && window.location.hostname) || '');
  if (host === '127.0.0.1' || host === 'localhost' || host === '::1' || host === '[::1]') return true;
  const profile = window.QNA.editorProfile || {};
  const email = String(profile.email || '').trim().toLowerCase();
  const name = String(profile.name || '').trim();
  return email === 'h.hussein@qna.org.qa' && name !== 'Admin TEST';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/is-amir-watch-health-viewer.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.05 — the chat widget's socket (already signed in), or null while the widget is still
// loading. Used by the Amir watch-health listener; the post listener keeps its own copy.
window.QNA.getAmirChatSocket = function getAmirChatSocket() {
  if (window.QNA.chatSocket) return window.QNA.chatSocket;
  if (typeof window.QNA.createChatSocketConnection === 'function' && typeof io === 'function') {
    try { return window.QNA.createChatSocketConnection(); } catch (e) { return null; }
  }
  return null;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/get-amir-chat-socket.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.05 — listens for notices about the Amir X MONITOR on their own event, 'amir:watch-health'
// (separate from the new-post alert, 'amir:new-post' — Hasan 2026-10-17). Shows the quiet grey
// card only on the admin's page (isAmirWatchHealthViewer); every other page drops it. Reuses the
// chat socket (get-amir-chat-socket.js); retried while the chat widget is still loading.
window.QNA.installAmirWatchHealthListener = function installAmirWatchHealthListener(attempt) {
  if (window.QNA.amirWatchHealthInstalled) return true;
  const socket = typeof window.QNA.getAmirChatSocket === 'function' ? window.QNA.getAmirChatSocket() : null;
  if (!socket) {
    const tries = (attempt || 0) + 1;
    if (tries < 40) setTimeout(function () { window.QNA.installAmirWatchHealthListener(tries); }, 500);
    else console.warn('[QNA] Amir watch-health listener: no chat socket');
    return false;
  }
  window.QNA.amirWatchHealthInstalled = true;
  socket.on('amir:watch-health', function (notice) {
    const allowed = typeof window.QNA.isAmirWatchHealthViewer === 'function' && window.QNA.isAmirWatchHealthViewer();
    if (!allowed) {
      console.warn('[QNA] Amir watch notice dropped: admin only');
      return;
    }
    if (typeof window.QNA.showAmirHealthNotice === 'function') window.QNA.showAmirHealthNotice(notice);
  });
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/install-amir-watch-health-listener.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.07 — toast for an Amir X post the server made BY ITSELF and saved in أرشيف المنشورات
// (Hasan 2026-10-17): users know it is done automatically, where to find it, and that it must be
// checked before publishing. Age line «… منذ ١٥ دقيقة» like the infographic toast. Stays 30
// minutes (× closes it at once); a newer one replaces it. v3.11.12: big — about a quarter of the
// screen (46 % of the width, up to 680 px; Hasan 2026-10-17). Own markup and inline styles — Post
// section code, no infographics CSS. Text goes in with textContent (post text is never HTML).
window.QNA.showAmirXArchiveToast = function showAmirXArchiveToast(item) {
  if (!item || !document.body) {
    console.warn('[QNA] Amir X archive toast: nothing to show or no <body>');
    return null;
  }
  const old = document.getElementById('qnaAmirXArchiveToast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.id = 'qnaAmirXArchiveToast';
  toast.dir = 'rtl';
  toast.setAttribute('role', 'alert');
  toast.style.cssText = ['position:fixed', 'top:84px', 'right:18px', 'z-index:2147483400', 'width:clamp(360px, 46vw, 680px)', 'max-width:calc(100vw - 36px)', 'max-height:calc(100vh - 100px)', 'overflow:auto',
    'box-sizing:border-box', 'padding:18px 22px', 'border-radius:16px', 'background:#8A1538', 'color:#fff',
    'box-shadow:0 10px 30px rgba(0,0,0,.35)', 'font-size:16px', 'line-height:1.75', 'font-family:inherit'].join(';');
  toast.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:800;font-size:21px">
      <span>🤖 <span data-f="headline"></span> — في أرشيف المنشورات</span>
      <button type="button" data-f="close" aria-label="إغلاق" style="background:none;border:0;color:#fff;font-size:30px;cursor:pointer;line-height:1">&times;</button>
    </div>
    <div style="display:flex;gap:16px;margin-top:14px">
      <img data-f="thumb" alt="" style="width:clamp(120px, 14vw, 200px);aspect-ratio:4 / 5;height:auto;object-fit:cover;border-radius:10px;background:rgba(255,255,255,.12);flex:none">
      <div style="min-width:0">
        <div data-f="note" style="font-weight:800;font-size:17px;background:rgba(255,255,255,.16);border-radius:8px;padding:4px 10px;display:inline-block"></div>
        <div data-f="excerpt" style="margin-top:8px;opacity:.95;max-height:8.75em;overflow:hidden"></div>
        <div data-f="age" style="margin-top:8px;font-size:15px;font-weight:700;opacity:.9"></div>
      </div>
    </div>
    <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
      <a data-f="download" style="flex:1;text-align:center;background:#fff;color:#8A1538;border-radius:10px;padding:10px 12px;font-size:17px;font-weight:800;text-decoration:none">⬇️ تنزيل للنشر</a>
      <a data-f="edit" style="flex:1;text-align:center;border:1px solid rgba(255,255,255,.7);color:#fff;border-radius:10px;padding:10px 12px;font-size:17px;font-weight:800;text-decoration:none">✏️ تعديل</a>
      <a href="/archive" style="flex:1;text-align:center;border:1px solid rgba(255,255,255,.7);color:#fff;border-radius:10px;padding:10px 12px;font-size:17px;font-weight:800;text-decoration:none">📂 أرشيف المنشورات</a>
    </div>`;
  toast.querySelector('[data-f="headline"]').textContent = item.headline || 'تغريدة الأمير';
  toast.querySelector('[data-f="note"]').textContent = item.note || 'تم التنفيذ آلياً، يرجى المراجعة قبل النشر';
  toast.querySelector('[data-f="excerpt"]').textContent = item.excerpt || '';
  const thumb = toast.querySelector('[data-f="thumb"]');
  if (item.imageUrl) thumb.src = item.imageUrl; else thumb.style.display = 'none';
  thumb.onerror = function () { thumb.style.display = 'none'; };
  toast.querySelector('[data-f="edit"]').href = item.editUrl || '/archive';
  // v3.11.11 — the post is ready: after checking it, the user downloads it and publishes, no
  // template needed (Hasan 2026-10-17). ✏️ تعديل only when something must change.
  const download = toast.querySelector('[data-f="download"]');
  if (item.imageUrl) {
    download.href = item.imageUrl;
    download.setAttribute('download', item.fileName || 'amir-x-post.png');
  } else {
    download.style.display = 'none';
  }
  // v3.11.15 — 30 minutes from when the post was SAVED (a late opener sees it for the time left);
  // × remembers this post so a reload doesn't bring it back.
  const savedAt = Date.parse(item.ts || '');
  const left = Number.isNaN(savedAt) ? 30 * 60 * 1000 : Math.max(60 * 1000, 30 * 60 * 1000 - (Date.now() - savedAt));
  const autoClose = setTimeout(function () { toast.remove(); }, left);
  toast.querySelector('[data-f="close"]').addEventListener('click', function () {
    clearTimeout(autoClose);
    toast.remove();
    try { localStorage.setItem('qnaAmirXToastClosed', String(item.id || '')); } catch (_) {}
  });

  document.body.appendChild(toast);
  if (typeof window.QNA.startNotificationAgeTimer === 'function') {
    window.QNA.startNotificationAgeTimer(toast.querySelector('[data-f="age"]'), item.ts,
      'في أرشيف المنشورات', 'تم الحفظ في أرشيف المنشورات الآن');
  }
  return toast;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/show-amir-x-archive-toast.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.07 — listens for 'amir:archive-new' (an auto-made Amir X post saved in the posts archive)
// and shows its toast. The server decides who gets it (the Admin panel's new-post audience).
// Reuses the chat socket (get-amir-chat-socket.js); retried while the chat widget is loading.
window.QNA.installAmirXArchiveListener = function installAmirXArchiveListener(attempt) {
  if (window.QNA.amirXArchiveListenerInstalled) return true;
  const socket = typeof window.QNA.getAmirChatSocket === 'function' ? window.QNA.getAmirChatSocket() : null;
  if (!socket) {
    const tries = (attempt || 0) + 1;
    if (tries < 40) setTimeout(function () { window.QNA.installAmirXArchiveListener(tries); }, 500);
    else console.warn('[QNA] Amir X archive listener: no chat socket');
    return false;
  }
  window.QNA.amirXArchiveListenerInstalled = true;
  // v3.11.14 — the auto post could not be made: say so on the first banner.
  socket.on('amir:archive-failed', function () {
    if (typeof window.QNA.markAmirAutoPostFailedOnBanner === 'function') window.QNA.markAmirAutoPostFailedOnBanner();
  });
  socket.on('amir:archive-new', function (item) {
    if (typeof window.QNA.showAmirXArchiveToast === 'function') window.QNA.showAmirXArchiveToast(item);
    // v3.11.13 — the first banner's «جاري تنفيذ البوست» line becomes «تم تنفيذ البوست».
    if (typeof window.QNA.markAmirAutoPostReadyOnBanner === 'function') window.QNA.markAmirAutoPostReadyOnBanner();
  });
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/install-amir-x-archive-listener.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.15 — on page load: if the server made an Amir X post in the last 30 minutes and this user
// is in its audience, show its «تغريدة الأمير» notification now (with its true age, «منذ … دقيقة»).
// Not shown again after the user closed it with × (remembered per browser, best-effort) or when a
// live one is already on screen. Returns the toast or null.
window.QNA.showRecentAmirXAutoPost = async function showRecentAmirXAutoPost() {
  if (document.getElementById('qnaAmirXArchiveToast')) return null;
  let item = null;
  try {
    const res = await fetch('/api/amir-x/recent-auto-post', { cache: 'no-store' });
    if (!res.ok) return null;
    item = (await res.json()).item;
  } catch (err) {
    console.warn('[QNA] recent Amir X post check failed:', err.message);
    return null;
  }
  if (!item) return null;
  let dismissed = '';
  try { dismissed = localStorage.getItem('qnaAmirXToastClosed') || ''; } catch (_) {}
  if (dismissed === item.id) return null;
  return typeof window.QNA.showAmirXArchiveToast === 'function' ? window.QNA.showAmirXArchiveToast(item) : null;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/show-recent-amir-x-auto-post.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Draws the Amir's latest X post into the preview window.
//
// LAID OUT BY US, not a screenshot and not an embed. The editor needs to READ the words to
// write from them - selecting a sentence out of a picture is impossible, and an embed would
// load scripts from X into the editor. Everything here is text and images we already hold.
//
// The date is shown in Western digits, per the standing rule. Copying the text sits here beside
// the text it copies; every other action belongs in the window's own row, where the editor
// looks for buttons - actions scattered between the content and the frame get missed.
window.QNA.renderAmirPostPreview = function renderAmirPostPreview(container, data) {
  if (!container) return;

  const esc = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  if (!data || !data.ok) {
    const reason = esc((data && data.reason) || 'تعذر تحميل المنشور');
    container.innerHTML = `<div class="amir-preview-error">
        <div class="amir-preview-error-title">تعذر تحميل منشور الأمير</div>
        <div class="amir-preview-error-reason">${reason}</div>
        <a class="amir-preview-open" href="https://x.com/TamimBinHamad" target="_blank" rel="noopener noreferrer">فتح الحساب على إكس</a>
      </div>`;
    return;
  }

  const post = data.post || {};
  const when = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('ar-QA-u-nu-latn', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    });
  };

  const photos = (post.photos || []).slice(0, 4);
  const photoHtml = photos.length
    ? `<div class="amir-preview-photos${photos.length > 1 ? ' is-grid' : ''}">${photos.map((url, i) =>
        `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="amir-preview-photo">
           <img src="${esc(url)}" alt="صورة ${i + 1}" loading="lazy">
         </a>`).join('')}</div>`
    : '';

  // A stale preview says so at the top. An editor reading yesterday's post believing it is
  // today's is worse than an editor told the refresh failed.
  const staleHtml = data.stale
    ? `<div class="amir-preview-stale">⚠️ تعذر تحديث المنشور، هذا آخر منشور تم تحميله${
        data.refreshError ? ` — ${esc(String(data.refreshError).slice(0, 120))}` : ''}</div>`
    : '';

  container.innerHTML = `
    ${staleHtml}
    <div class="amir-preview-head">
      <div class="amir-preview-author">${esc(post.authorName || 'تميم بن حمد')}</div>
      <div class="amir-preview-handle" dir="ltr">@${esc(post.authorHandle || 'TamimBinHamad')}</div>
    </div>
    ${post.text ? `<div class="amir-preview-text">${esc(post.text)}</div>` : ''}
    ${photoHtml}
    <div class="amir-preview-foot">
      <span class="amir-preview-date">${esc(when(post.createdAt))}</span>
      <span class="amir-preview-actions">
        <button type="button" class="amir-preview-copy">نسخ النص</button>
      </span>
    </div>`;

  const copy = container.querySelector('.amir-preview-copy');
  if (copy) {
    copy.addEventListener('click', () => {
      // The clipboard is refused without a secure context or a user gesture in some browsers,
      // so the failure is shown on the button rather than thrown away.
      const done = (text) => { copy.textContent = text; setTimeout(() => { copy.textContent = 'نسخ النص'; }, 1800); };
      if (!navigator.clipboard) return done('غير متاح');
      navigator.clipboard.writeText(post.text || '').then(() => done('تم النسخ')).catch(() => done('تعذر النسخ'));
    });
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/render-amir-post-preview.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Fetches the latest Amir post and hands it to the renderer.
//
// The loading state is shown FIRST and unconditionally. A refresh opens a real browser on X and
// can take several seconds; a window that sits unchanged for that long looks broken, and the
// editor clicks again - which starts a second scrape.
window.QNA.loadAmirPostPreview = function loadAmirPostPreview(container, options) {
  if (!container) return Promise.resolve(null);
  const force = Boolean(options && options.force);

  container.innerHTML = '<div class="amir-preview-loading">'
    + (force ? 'جارٍ قراءة آخر منشور من إكس…' : 'جارٍ التحميل…')
    + '</div>';

  return fetch(`/api/amir-x/latest-post${force ? '?refresh=1' : ''}`, { credentials: 'same-origin' })
    .then(res => res.json())
    .then(data => {
      window.QNA.renderAmirPostPreview(container, data);
      return data;
    })
    .catch(err => {
      window.QNA.renderAmirPostPreview(container, { ok: false, reason: err.message });
      return null;
    });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/load-amir-post-preview.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// The Amir post preview, as a floating window that covers the editor.
//
// A modal, not a panel pinned into the page. An editor opens it to READ, decides what they are
// doing, and returns to work - so it takes the whole screen for that moment and then gets out
// of the way completely. A permanent panel would have to live somewhere, and wherever it lived
// it would cover something an editor was using.
//
// RETURNING TO WORK IS THE POINT OF "موافق". It closes the window and puts the cursor back in
// whatever field the editor was typing in when they opened it. Losing your place mid-sentence
// because you glanced at a preview is exactly the friction that stops people using a tool.
//
// The action row is built to be extended: more options are coming, and they belong beside these
// rather than in a second row that has to be designed later.
window.QNA.installAmirPostPreview = function installAmirPostPreview() {
  if (document.getElementById('amirPostPreviewOverlay')) return true;

  const overlay = document.createElement('div');
  overlay.id = 'amirPostPreviewOverlay';
  overlay.dir = 'rtl';
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML = `
    <div class="amir-modal" role="document">
      <div class="amir-modal-bar">
        <span class="amir-modal-title">📣 آخر منشور من حساب الأمير</span>
        <button type="button" class="amir-modal-x" id="amirPreviewClose" aria-label="إغلاق">✕</button>
      </div>
      <div class="amir-modal-body" id="amirPostPreviewBody"></div>
      <div class="amir-modal-actions" id="amirPreviewActions">
        <button type="button" id="amirPreviewDesign" class="amir-btn-primary" style="background:#700f2c;border-color:#700f2c">تصميم المنشور في المحرر</button>
        <button type="button" id="amirPreviewOk" class="amir-btn-plain">موافق</button>
        <a id="amirPreviewPost" class="amir-btn-plain" hidden
           target="_blank" rel="noopener noreferrer">فتح المنشور على إكس</a>
        <a id="amirPreviewAccount" class="amir-btn-plain"
           href="https://x.com/TamimBinHamad" target="_blank" rel="noopener noreferrer">فتح حساب الأمير على إكس</a>
        <button type="button" id="amirPreviewRefresh" class="amir-btn-plain">تحديث</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  const body = overlay.querySelector('#amirPostPreviewBody');
  let returnFocusTo = null;

  const close = () => {
    overlay.hidden = true;
    document.body.classList.remove('amir-modal-open');
    // Back to the exact field they left. Checked for isConnected because the editor may have
    // rebuilt that part of the page while the window was open.
    if (returnFocusTo && returnFocusTo.isConnected && typeof returnFocusTo.focus === 'function') {
      returnFocusTo.focus();
    }
    returnFocusTo = null;
  };

  const open = (force) => {
    returnFocusTo = document.activeElement;
    overlay.hidden = false;
    // The page behind is frozen while the window is up, so a stray scroll does not move the
    // editor out from under the editor.
    document.body.classList.add('amir-modal-open');
    // The post link is only known once the post has loaded, so the button stays hidden until
    // there is somewhere for it to go - a button that leads nowhere is worse than no button.
    const postLink = overlay.querySelector('#amirPreviewPost');
    const accountLink = overlay.querySelector('#amirPreviewAccount');
    postLink.hidden = true;
    let loadedPostText = '';
    const designBtn = overlay.querySelector('#amirPreviewDesign');
    window.QNA.loadAmirPostPreview(body, { force: Boolean(force) }).then((data) => {
      const post = (data && data.post) || null;
      if (post && post.text) loadedPostText = post.text;
      if (post && post.link) {
        postLink.href = post.link;
        postLink.hidden = false;
      }
      if (post && post.authorHandle) {
        accountLink.href = `https://x.com/${encodeURIComponent(post.authorHandle)}`;
      }
    });
    if (designBtn) {
      designBtn.onclick = () => {
        close();
        if (typeof window.QNA.openAmirXInCurrentEditor === 'function') {
          window.QNA.openAmirXInCurrentEditor(loadedPostText);
        }
      };
    }
    const ok = overlay.querySelector('#amirPreviewOk');
    if (ok) ok.focus();
  };

  overlay.querySelector('#amirPreviewOk').addEventListener('click', close);
  overlay.querySelector('#amirPreviewClose').addEventListener('click', close);
  // A forced refresh is the only path that opens a browser on X, so it stays a deliberate press.
  overlay.querySelector('#amirPreviewRefresh').addEventListener('click', () => open(true));

  // Clicking the darkened area behind the window closes it, as every dialog does - but only the
  // backdrop itself, never a click that happened to start inside the window and drift out.
  overlay.addEventListener('mousedown', (event) => { if (event.target === overlay) close(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !overlay.hidden) close();
  });

  window.QNA.openAmirPostPreview = open;
  window.QNA.closeAmirPostPreview = close;
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/amir-x/install-amir-post-preview.js:", qnaErr); }
;try {
// v3.10.32 — The update banner at the top of the editor (Hasan 2026-10-01).
//   'prewarn'    maroon: the admin's message (default «يرجى حفظ التصميم الحالي .. سيتم تحديث البرنامج خلال ٣ دقائق»)
//   'restarting' maroon: «⏳ جاري التحديث .. يرجى الانتظار» + «تحديث الصفحة» button — exporting is paused
//                        (v3.10.37: also shown when the connection is lost for ANY reason — watch-editor-connection.js)
//   'back'       green : «✅ تم التحديث» + «إعادة التحميل» button — the editor reloads when THEY choose
//                        (never forced: the editor has no draft autosave).
//   'reconnected' green: «✅ عاد الاتصال» — hides itself after 5 s (v3.10.37)
// One function per file (QNA rule).

function showServerUpdateBanner(state, options) {
  var opts = options || {};
  var old = document.getElementById('qnaServerUpdateBanner');
  if (state === 'hide') { if (old) old.remove(); return null; }
  var box = old || document.createElement('div');
  box.id = 'qnaServerUpdateBanner';
  box.setAttribute('role', 'status');
  box.dir = 'rtl';
  var green = state === 'back' || state === 'reconnected';
  box.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:100001;padding:12px 16px;text-align:center;' +
    'font-weight:700;font-size:15px;line-height:1.6;font-family:inherit;color:#fff;box-shadow:0 3px 14px rgba(0,0,0,.25);' +
    'background:' + (green ? '#0e703c' : '#8A1538') + ';';
  var text = state === 'prewarn'
    ? '⚠️ ' + (opts.message || 'يرجى حفظ التصميم الحالي .. سيتم تحديث البرنامج خلال ٣ دقائق')
    : state === 'restarting'
      ? '⏳ جاري التحديث .. يرجى الانتظار — لا تغلق الصفحة؛ عملك باقٍ فيها. التصدير متوقف مؤقتاً.'
      : state === 'reconnected'
        ? '✅ عاد الاتصال'
        : '✅ تم التحديث' + (opts.version ? ' (الإصدار ' + opts.version + ')' : '') + ' — احفظ عملك ثم أعد تحميل الصفحة متى شئت.';
  box.textContent = text;
  if (state === 'restarting') {
    // v3.10.37 — «تحديث الصفحة»: the editor may reload whenever they want (Hasan).
    var refresh = document.createElement('button');
    refresh.type = 'button';
    refresh.textContent = 'تحديث الصفحة';
    refresh.style.cssText = 'margin-inline-start:12px;padding:4px 14px;border-radius:8px;border:0;background:#fff;color:#8A1538;font-weight:700;cursor:pointer';
    refresh.onclick = function () { window.location.reload(); };
    box.appendChild(refresh);
  }
  if (state === 'reconnected') {
    setTimeout(function () {
      var cur = document.getElementById('qnaServerUpdateBanner');
      if (cur && cur.dataset.state === 'reconnected') cur.remove();
    }, 5000);
  }
  box.dataset.state = state;
  if (state === 'back') {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'إعادة التحميل';
    btn.style.cssText = 'margin-inline-start:12px;padding:4px 14px;border-radius:8px;border:0;background:#fff;color:#0e703c;font-weight:700;cursor:pointer';
    btn.onclick = function () { window.location.reload(); };
    box.appendChild(btn);
  }
  if (state !== 'restarting') {
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', 'إغلاق');
    close.style.cssText = 'position:absolute;top:6px;left:12px;border:0;background:transparent;color:#fff;font-size:20px;cursor:pointer';
    close.onclick = function () { box.remove(); };
    box.appendChild(close);
  }
  if (!old) document.body.appendChild(box);
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showServerUpdateBanner = showServerUpdateBanner;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showServerUpdateBanner;

;if (typeof showServerUpdateBanner === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'showServerUpdateBanner')) window.showServerUpdateBanner = showServerUpdateBanner; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/update-notice/show-server-update-banner.js:", qnaErr); }
;try {
// v3.10.32 — While the server is restarting for an update, export buttons do nothing but point at the
// banner (an export started now would fail half-way). Installed once; checks window.QNA.serverUpdateState.
// One function per file (QNA rule).

function blockExportWhileUpdating() {
  if (window.QNA.exportBlockForUpdateInstalled) return true;
  window.QNA.exportBlockForUpdateInstalled = true;
  document.addEventListener('click', function (event) {
    if (window.QNA.serverUpdateState !== 'restarting') return;
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"], .btn-export, [data-export-action]') : null;
    if (!target) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var banner = document.getElementById('qnaServerUpdateBanner');
    if (banner && banner.animate) banner.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(4px)' }, { transform: 'translateY(0)' }], { duration: 300 });
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.blockExportWhileUpdating = blockExportWhileUpdating;
}
if (typeof module !== 'undefined' && module.exports) module.exports = blockExportWhileUpdating;

;if (typeof blockExportWhileUpdating === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'blockExportWhileUpdating')) window.blockExportWhileUpdating = blockExportWhileUpdating; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/update-notice/block-export-while-updating.js:", qnaErr); }
;try {
// v3.10.32 — Listens for 'qna:server-update' on the editor's Socket.IO connection (same socket the chat
// uses) and drives the banner: prewarn → admin's message; restarting → pause exports and check
// /api/version every 5 s; when it answers again → green «✅ تم التحديث» with a reload button.
// v3.13.39 — polls /api/version-lite (≈80 bytes) instead of the 195 KB /api/version; same behaviour.
// One function per file (QNA rule).

function installServerUpdateListener() {
  if (window.QNA.serverUpdateListenerInstalled) return true;
  if (typeof window.QNA.blockExportWhileUpdating === 'function') window.QNA.blockExportWhileUpdating();

  var show = function (state, opts) {
    window.QNA.serverUpdateState = state;
    if (typeof window.QNA.showServerUpdateBanner === 'function') window.QNA.showServerUpdateBanner(state, opts);
  };
  var waitForNewVersion = function (oldVersion) {
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      fetch('/api/version-lite', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (info) {
        if (!info || !info.version) return;
        clearInterval(timer);
        show('back', { version: info.version !== oldVersion ? info.version : '' });
      }).catch(function () {});
      if (tries >= 120) clearInterval(timer); // give up after 10 minutes; the banner stays
    }, 5000);
  };
  var attach = function (socket) {
    if (!socket || window.QNA.serverUpdateListenerInstalled) return false;
    window.QNA.serverUpdateListenerInstalled = true;
    socket.on('qna:server-update', function (notice) {
      if (!notice) return;
      if (notice.kind === 'prewarn') {
        if (window.QNA.serverUpdateState !== 'restarting') show('prewarn', { message: notice.message });
        return;
      }
      show('restarting', {});
      waitForNewVersion(notice.version || '');
    });
    return true;
  };
  var getSocket = function () {
    if (window.QNA.chatSocket) return window.QNA.chatSocket;
    if (typeof window.QNA.createChatSocketConnection === 'function' && typeof io === 'function') {
      try { return window.QNA.createChatSocketConnection(); } catch (_) {}
    }
    return null;
  };
  if (attach(getSocket())) return true;
  var tries = 0;
  var timer = setInterval(function () {
    tries += 1;
    if (attach(getSocket()) || tries >= 40) clearInterval(timer);
  }, 250);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installServerUpdateListener = installServerUpdateListener;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installServerUpdateListener;

;if (typeof installServerUpdateListener === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installServerUpdateListener')) window.installServerUpdateListener = installServerUpdateListener; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/update-notice/install-server-update-listener.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.13.40 — «Bandwidth saver» (Hasan, 3 Nov 2026: when the Render bill reaches the limit, slow the background checks
// only — exports, publishing and editing are never blocked). Each repeating check calls this first:
//   saver OFF → always false (the check runs exactly as before);
//   saver ON  → true (skip) unless `saverEveryMs` has passed since this check last ran, so a 10–20 s check runs
//               only every 1–5 min. Live Socket.IO pushes (chat, approvals, archive) still arrive at once.
// The saver flag (window.QNA.bandwidthSaver) comes from /api/version-lite (connection watch, or
// watch-bandwidth-saver-flag.js on pages without it). One function per file (QNA rule).
window.QNA.shouldSkipBackgroundCheck = function shouldSkipBackgroundCheck(key, saverEveryMs) {
  const QNA = window.QNA;
  if (!QNA.bandwidthSaver) return false;
  const lastRun = QNA.backgroundCheckLastRun || (QNA.backgroundCheckLastRun = {});
  const now = Date.now();
  if (now - (lastRun[key] || 0) < (Number(saverEveryMs) || 5 * 60 * 1000)) return true;
  lastRun[key] = now;
  return false;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/bandwidth/should-skip-background-check.js:", qnaErr); }
;try {
// v3.10.37 — The editor watches its own connection (Hasan 2026-10-01). If the server cannot be reached
// for more than 5 seconds — for ANY reason (update, server down, crash, the user's internet) — the banner
// «⏳ جاري التحديث .. يرجى الانتظار» with a «تحديث الصفحة» button appears and exporting pauses.
// When the server answers again: same version → green «✅ عاد الاتصال» (hides after 5 s, no reload, no
// work lost); new version → green «✅ تم التحديث» + «إعادة التحميل».
// Signals: the Socket.IO link (disconnect / connect) and a light /api/version check (every 20 s while
// fine, every 5 s while down). Leaves an announced restart to install-server-update-listener.js.
// v3.13.39 — the check now calls /api/version-lite (≈80 bytes) instead of /api/version (195 KB compressed, the
// whole version.json): same answer field (version), same timings, same banners — only the download is tiny.
// One function per file (QNA rule).

function watchEditorConnection() {
  if (window.QNA.connectionWatchInstalled) return true;
  window.QNA.connectionWatchInstalled = true;
  var startVersion = '';
  var downSince = 0;
  var shown = false;
  var timer = null;
  var show = function (state, opts) {
    window.QNA.serverUpdateState = state === 'reconnected' ? '' : state;
    if (typeof window.QNA.showServerUpdateBanner === 'function') window.QNA.showServerUpdateBanner(state, opts || {});
  };
  var check = function () {
    fetch('/api/version-lite', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (info) {
      var v = (info && info.version) || '';
      window.QNA.bandwidthSaver = Boolean(info && info.saver); // v3.13.39 — «bandwidth saver» (Render bill watch)
      if (!startVersion) startVersion = v;
      downSince = 0;
      if (shown) {
        shown = false;
        if (v && startVersion && v !== startVersion) show('back', { version: v });
        else show('reconnected');
      }
      schedule(20000);
    }).catch(function () {
      if (!downSince) downSince = Date.now();
      if (!shown && Date.now() - downSince >= 5000 && window.QNA.serverUpdateState !== 'restarting') {
        shown = true;
        show('restarting');
      } else if (!shown && window.QNA.serverUpdateState === 'restarting') {
        shown = true; // an announced update already shows the banner; we only handle the way back
      }
      schedule(downSince && Date.now() - downSince < 5000 ? 2500 : 5000);
    });
  };
  var schedule = function (ms) { clearTimeout(timer); timer = setTimeout(check, ms); };
  var hook = function () {
    var socket = window.QNA.chatSocket;
    if (!socket || typeof socket.on !== 'function' || socket.__qnaConnWatch) return !!(socket && socket.__qnaConnWatch);
    socket.__qnaConnWatch = true;
    socket.on('disconnect', function () { if (!downSince) downSince = Date.now(); schedule(5200); });
    socket.on('connect', function () { if (downSince || shown) schedule(0); });
    return true;
  };
  var tries = 0;
  var hookTimer = setInterval(function () { tries += 1; if (hook() || tries > 40) clearInterval(hookTimer); }, 500);
  window.addEventListener('offline', function () { if (!downSince) downSince = Date.now(); schedule(5200); });
  window.addEventListener('online', function () { schedule(0); });
  check();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.watchEditorConnection = watchEditorConnection;
}
if (typeof module !== 'undefined' && module.exports) module.exports = watchEditorConnection;

;if (typeof watchEditorConnection === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'watchEditorConnection')) window.watchEditorConnection = watchEditorConnection; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/update-notice/watch-editor-connection.js:", qnaErr); }
;try {
// v3.10.94 — One planned-maintenance note as a maroon bar at the BOTTOM of the editor (the top is kept for the
// live update banner). Arabic or English by the editor's UI language; «×» hides it for this note only
// (remembered in this browser). Returns the element, or null when it was hidden before.
function renderScheduledMaintenanceBanner(notice) {
  if (!notice || !notice.id) { console.warn('[QNA] maintenance notice missing'); return null; }
  const key = `qnaMaintenanceNoticeHidden:${notice.id}`;
  try { if (localStorage.getItem(key) === '1') return null; } catch (_) { /* storage blocked: just show it */ }
  let lang = 'ar';
  try { lang = localStorage.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar'; } catch (_) { lang = 'ar'; }
  const old = document.getElementById(`qnaMaintenanceNotice-${notice.id}`);
  if (old) old.remove();
  const box = document.createElement('div');
  box.id = `qnaMaintenanceNotice-${notice.id}`;
  box.className = 'qna-maintenance-notice';
  box.setAttribute('role', 'note');
  box.dir = lang === 'en' ? 'ltr' : 'rtl';
  box.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:100000;padding:10px 44px;text-align:center;'
    + 'font-weight:700;font-size:14px;line-height:1.6;font-family:inherit;color:#fff;background:#8A1538;box-shadow:0 -3px 14px rgba(0,0,0,.25);';
  box.textContent = lang === 'en' ? notice.en : notice.ar;
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', lang === 'en' ? 'Close' : 'إغلاق');
  close.style.cssText = `position:absolute;top:6px;${lang === 'en' ? 'right' : 'left'}:12px;border:0;background:transparent;color:#fff;font-size:20px;cursor:pointer`;
  close.onclick = () => {
    try { localStorage.setItem(key, '1'); } catch (_) { /* ignore */ }
    box.remove();
  };
  box.appendChild(close);
  document.body.appendChild(box);
  return box;
}

window.QNA = window.QNA || {};
window.QNA.renderScheduledMaintenanceBanner = renderScheduledMaintenanceBanner;

;if (typeof renderScheduledMaintenanceBanner === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'renderScheduledMaintenanceBanner')) window.renderScheduledMaintenanceBanner = renderScheduledMaintenanceBanner; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/maintenance-notice/render-scheduled-maintenance-banner.js:", qnaErr); }
;try {
// v3.10.94 — Asks the server for the planned-maintenance notes once the editor is ready and shows each one;
// removes a note by itself when its end time passes while the page stays open.
async function installScheduledMaintenanceNotice() {
  if (!window.QNA || typeof window.QNA.renderScheduledMaintenanceBanner !== 'function') {
    console.warn('[QNA] maintenance notice renderer missing');
    return;
  }
  try {
    const res = await fetch(`/api/maintenance-notices?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    (Array.isArray(data && data.notices) ? data.notices : []).forEach((notice) => {
      const box = window.QNA.renderScheduledMaintenanceBanner(notice);
      const left = Date.parse(notice.endsAt) - Date.now();
      if (box && left > 0 && left < 7 * 24 * 3600 * 1000) setTimeout(() => box.remove(), left);
    });
  } catch (error) {
    console.warn('[QNA] maintenance notices could not load', error);
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installScheduledMaintenanceNotice);
else installScheduledMaintenanceNotice();

;if (typeof installScheduledMaintenanceNotice === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installScheduledMaintenanceNotice')) window.installScheduledMaintenanceNotice = installScheduledMaintenanceNotice; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/maintenance-notice/install-scheduled-maintenance-notice.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Plays a soft 3-tone chime for an incoming infographic archive addition.
// Synthesized via Web Audio API so no external audio asset is required and failures are caught quietly.
window.QNA.playInfographicNotificationSound = function playInfographicNotificationSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!window.QNA._infographicAudioCtx) {
      window.QNA._infographicAudioCtx = new AudioCtx();
    }
    const ctx = window.QNA._infographicAudioCtx;
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    // Ascending melodic triad: C5 (523Hz), E5 (659Hz), G5 (784Hz)
    const notes = [
      { freq: 523.25, time: 0, dur: 0.16 },
      { freq: 659.25, time: 0.11, dur: 0.16 },
      { freq: 783.99, time: 0.22, dur: 0.26 }
    ];

    notes.forEach(note => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now + note.time);

      const start = now + note.time;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.22, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + note.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + note.dur + 0.02);
    });

    return true;
  } catch (_) {
    return false;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/notifications/play-infographic-notification-sound.js:", qnaErr); }
;try {
// v3.11.03 — how long the «إنفوجرافيك جديد في الأرشيف» toast stays on screen before it hides
// itself. Hasan (2026-10-06): it "show and hide very quickly, let it stay like 30 minutes then
// hide, with the same close button" — it was 10 seconds. The × button still closes it at once.
function getInfographicToastLifetimeMs() {
  return 30 * 60 * 1000;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicToastLifetimeMs = getInfographicToastLifetimeMs;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getInfographicToastLifetimeMs;
}

;if (typeof getInfographicToastLifetimeMs === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'getInfographicToastLifetimeMs')) window.getInfographicToastLifetimeMs = getInfographicToastLifetimeMs; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/notifications/get-infographic-toast-lifetime-ms.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.07 — 15 → ١٥, for Arabic notification text («منذ ١٥ دقيقة»). Non-digits are kept.
window.QNA.toArabicIndicDigits = function toArabicIndicDigits(value) {
  return String(value === undefined || value === null ? '' : value).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/notifications/to-arabic-indic-digits.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.07 — how long ago a notification arrived, in Arabic, for the age line under a toast
// (Hasan 2026-10-17: «… في الأرشيف منذ ١٥ دقيقة»). Counts from the SERVER's time stamp of the
// event, so a page opened later still shows the true age. Arabic number forms:
// دقيقة / دقيقتين / ٣–١٠ دقائق / ١١+ دقيقة (same for ساعة). Returns '' for under a minute.
window.QNA.formatArabicElapsedTime = function formatArabicElapsedTime(sinceIso, nowMs) {
  const since = Date.parse(sinceIso || '');
  if (Number.isNaN(since)) return '';
  const now = typeof nowMs === 'number' ? nowMs : Date.now();
  const minutes = Math.max(0, Math.floor((now - since) / 60000));
  if (minutes < 1) return '';
  const digits = typeof window.QNA.toArabicIndicDigits === 'function' ? window.QNA.toArabicIndicDigits : String;
  if (minutes < 60) {
    if (minutes === 1) return 'منذ دقيقة';
    if (minutes === 2) return 'منذ دقيقتين';
    return `منذ ${digits(minutes)} ${minutes <= 10 ? 'دقائق' : 'دقيقة'}`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours === 1) return 'منذ ساعة';
  if (hours === 2) return 'منذ ساعتين';
  return `منذ ${digits(hours)} ${hours <= 10 ? 'ساعات' : 'ساعة'}`;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/notifications/format-arabic-elapsed-time.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.07 — writes one toast age line: `justNow` in the first minute, then
// «<prefix> منذ ١٥ دقيقة». Returns false once the line is no longer on the page (toast closed),
// so the caller can stop its timer.
window.QNA.paintNotificationAge = function paintNotificationAge(el, sinceIso, prefix, justNow) {
  if (!el || !el.isConnected) return false;
  const ago = typeof window.QNA.formatArabicElapsedTime === 'function' ? window.QNA.formatArabicElapsedTime(sinceIso) : '';
  el.textContent = ago ? `${prefix} ${ago}` : justNow;
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/notifications/paint-notification-age.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.11.07 — keeps a toast's age line current (paint-notification-age.js), refreshed every 20 s,
// counted from the server's time stamp of the event. Stops by itself when the toast is closed.
// Call it AFTER the toast is on the page. Returns the interval id.
window.QNA.startNotificationAgeTimer = function startNotificationAgeTimer(el, sinceIso, prefix, justNow) {
  if (!el || typeof window.QNA.paintNotificationAge !== 'function') {
    console.warn('[QNA] notification age line or painter missing');
    return null;
  }
  const at = sinceIso || new Date().toISOString();
  window.QNA.paintNotificationAge(el, at, prefix, justNow);
  const timer = setInterval(function () {
    if (!window.QNA.paintNotificationAge(el, at, prefix, justNow)) clearInterval(timer);
  }, 20000);
  return timer;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/notifications/start-notification-age-timer.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.13.03 — Text from an export (headline, editor name, file address) put into a notification's HTML: «<», «>», «&»,
// quotes become entities, so a headline like «أرباح > 5%» shows as typed and can never run as code in staff browsers.
// One function per file (Rule A1).
window.QNA.escapeNotificationHtml = function escapeNotificationHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"'`]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' })[ch]);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/notifications/escape-notification-html.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.13.03 — Hasan (2026-11-01): never show one notification twice. The first caller in this browser (any tab — the list is
// in localStorage, shared by every tab) gets true and the id is remembered; every later caller (another tab, the 3-hour
// catch-up, a reconnect) gets false. Ids are kept 6 hours (longer than the 3-hour catch-up), at most 300.
// No id → true (nothing to compare). Storage blocked → true (show it rather than lose it). One function per file (Rule A1).
window.QNA.claimNotificationOnce = function claimNotificationOnce(id, nowMs) {
  if (!id) return true;
  const KEY = 'qnaSeenNotifications';
  const now = typeof nowMs === 'number' ? nowMs : Date.now();
  let map = {};
  try { map = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { map = {}; }
  if (map[id]) return false;
  for (const key of Object.keys(map)) if (!(now - Number(map[key]) < 6 * 3600 * 1000)) delete map[key];
  map[id] = now;
  const keys = Object.keys(map).sort((a, b) => map[a] - map[b]);
  while (keys.length > 300) delete map[keys.shift()];
  try { localStorage.setItem(KEY, JSON.stringify(map)); } catch (_) { /* storage blocked: still shown once in this tab */ }
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/notifications/claim-notification-once.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.13.03 / v3.14.32 — Missed notifications panel (last 3 hours, newest first).
// Built with textContent only (never innerHTML). Groups multi-clip weather runs into ONE detailed card
// showing all finished clips and both archive page names & links («أرشيف الفيديو (العربي والإنجليزي)» + «ارشيف فيديوهات اللغات»).
// One function per file (Rule A1).
window.QNA.showMissedNotificationsPanel = function showMissedNotificationsPanel(items) {
  const rawList = (Array.isArray(items) ? items : []).filter((item) => item && item.id);
  if (!rawList.length) return null;
  const Q = window.QNA;
  let panel = document.getElementById('qnaMissedNotificationsPanel');
  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'qnaMissedNotificationsPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'إشعارات فاتتك');
    panel.dir = 'rtl';
    panel.style.cssText = 'position:fixed;left:20px;bottom:20px;z-index:10050;width:410px;max-width:calc(100vw - 40px);max-height:72vh;overflow:auto;background:#ffffff;border:1px solid #8A1538;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);font-family:inherit;color:#222';
    const head = document.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;background:#8A1538;color:#fff;border-radius:11px 11px 0 0;position:sticky;top:0';
    const title = document.createElement('strong');
    title.id = 'qnaMissedNotificationsTitle';
    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'إغلاق');
    close.textContent = '×';
    close.style.cssText = 'background:transparent;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer';
    close.addEventListener('click', () => panel.remove());
    head.append(title, close);
    const body = document.createElement('div');
    body.id = 'qnaMissedNotificationsList';
    panel.append(head, body);
    document.body.appendChild(panel);
  }

  const vLabels = {
    'insta-ar': { order: 1, lang: 'ar', label: 'العربية (إنستا و X)', short: 'العربية' },
    'story-ar': { order: 2, lang: 'ar', label: 'العربية (ستوري)', short: 'العربية' },
    'insta-en': { order: 3, lang: 'en', label: 'الإنجليزية (English)', short: 'الإنجليزية' },
    'story-en': { order: 4, lang: 'en', label: 'الإنجليزية — ستوري (English Story)', short: 'الإنجليزية' },
    'insta-fr': { order: 5, lang: 'fr', label: 'الفرنسية (Français)', short: 'الفرنسية' },
    'insta-de': { order: 6, lang: 'de', label: 'الألمانية (Deutsch)', short: 'الألمانية' },
    'insta-es': { order: 7, lang: 'es', label: 'الإسبانية (Español)', short: 'الإسبانية' }
  };

  const resolveClipPresentation = (it) => {
    if (typeof Q.describeVideoNotificationMeta === 'function') return Q.describeVideoNotificationMeta(it);
    const probe = String(it.id || '') + ' ' + String(it.savedUrl || '').split('/').pop();
    const rawVar = String(it.clipVariant || '').trim().toLowerCase();
    let vKey = Object.prototype.hasOwnProperty.call(vLabels, rawVar) ? rawVar : '';
    if (!vKey) {
      const m = /-(insta-ar|story-ar|insta-en|story-en|insta-fr|insta-de|insta-es)(?=-re-\d+|\.mp4|\b)/i.exec(probe);
      if (m) vKey = m[1].toLowerCase();
      else if (/video-weather-(?:morning|evening)-\d{4}-\d{2}-\d{2}(?:-re-\d+|\.mp4|$)/i.test(probe)) vKey = 'insta-ar';
    }
    const vInfo = vKey ? vLabels[vKey] : null;
    const lang = vInfo ? vInfo.lang : String(it.lang || '').trim().toLowerCase();
    const clipLanguageLabel = String(it.clipLanguageLabel || (vInfo && vInfo.label) || '').trim();
    const isLanguagesArchive = lang === 'fr' || lang === 'de' || lang === 'es' || String(it.desk || '').includes('ارشيف فيديوهات اللغات') || String(it.archiveUrl || '').includes('page=languages');
    const baseVideoName = /\bvideo-weather-evening\b/i.test(probe) || it.period === 'evening'
      ? 'حالة الطقس مسائي'
      : (/\bvideo-weather-morning\b/i.test(probe) || it.period === 'morning'
        ? 'حالة الطقس صباحي'
        : String(it.videoName || it.headline || it.template || '').trim());
    const rawHead = String(it.headline || '').trim();
    const displayTitle = clipLanguageLabel
      ? (!rawHead || rawHead === baseVideoName ? baseVideoName + ' — ' + clipLanguageLabel : (rawHead.includes((vInfo && vInfo.short) || clipLanguageLabel) ? rawHead : rawHead + ' — ' + clipLanguageLabel))
      : (rawHead || baseVideoName);
    return {
      clipVariant: vKey,
      lang,
      clipLanguageLabel,
      isLanguagesArchive,
      baseVideoName,
      missedHeader: isLanguagesArchive ? '🌐 فيديو جديد في ارشيف فيديوهات اللغات' : '🎬 فيديو جديد في أرشيف الفيديو (العربي والإنجليزي)',
      missedOpenLabel: isLanguagesArchive ? '🌐 فتح ارشيف فيديوهات اللغات' : '🎬 فتح أرشيف الفيديو (العربي والإنجليزي)',
      archiveUrl: isLanguagesArchive ? '/video-archive?page=languages' : '/video-archive',
      displayTitle
    };
  };

  const getWeatherBatchGroupKey = (it) => {
    if (!it || it.kind !== 'clip' || it.sentByAdmin || it.customMessage) return '';
    const probe = [it.template, it.id, it.savedUrl].filter(Boolean).join(' ');
    let period = String(it.period || '').trim().toLowerCase();
    if (period !== 'morning' && period !== 'evening') {
      const pm = /video-weather-(morning|evening)/i.exec(probe);
      if (pm) period = pm[1].toLowerCase();
    }
    if (period !== 'morning' && period !== 'evening') return '';
    let day = String(it.date || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) {
      const dm = /(\d{4}-\d{2}-\d{2})/.exec(probe);
      if (dm) day = dm[1];
    }
    const dayOrLabel = day || String(it.dateLabel || '').trim();
    return dayOrLabel ? (period + '|' + dayOrLabel) : '';
  };

  // Retroactively collapse multiple auto weather clip items of the same (period, date) into 1 detailed summary card
  const groupedBuckets = new Map();
  for (const it of rawList) {
    const gKey = getWeatherBatchGroupKey(it);
    if (!gKey) continue;
    if (!groupedBuckets.has(gKey)) groupedBuckets.set(gKey, []);
    groupedBuckets.get(gKey).push(it);
  }

  const emittedGroupKeys = new Set();
  const list = [];
  for (const it of rawList) {
    const gKey = getWeatherBatchGroupKey(it);
    const bucket = gKey ? groupedBuckets.get(gKey) : null;
    if (!bucket || (bucket.length === 1 && !it.isBatchSummary)) {
      list.push(it);
      continue;
    }
    if (emittedGroupKeys.has(gKey)) continue;
    emittedGroupKeys.add(gKey);
    const existingSummary = bucket.find((x) => x.isBatchSummary);
    if (existingSummary && bucket.length === 1) {
      list.push(existingSummary);
      continue;
    }
    const newest = bucket.slice().sort((a, b) => Date.parse(b.ts || 0) - Date.parse(a.ts || 0))[0];
    const mainEntries = [];
    const langEntries = [];
    if (existingSummary) {
      if (existingSummary.mainClipsText) {
        for (const lbl of String(existingSummary.mainClipsText).split(' · ').map((s) => s.trim()).filter(Boolean)) {
          mainEntries.push({ order: 50, label: lbl });
        }
      }
      if (existingSummary.languagesClipsText) {
        for (const lbl of String(existingSummary.languagesClipsText).split(' · ').map((s) => s.trim()).filter(Boolean)) {
          langEntries.push({ order: 50, label: lbl });
        }
      }
    }
    for (const member of bucket) {
      if (member.isBatchSummary) continue;
      const mMeta = resolveClipPresentation(member);
      const ord = (mMeta.clipVariant && vLabels[mMeta.clipVariant] && vLabels[mMeta.clipVariant].order) || 99;
      const lbl = mMeta.clipLanguageLabel || (mMeta.isLanguagesArchive ? 'لغات أخرى' : 'العربية / الإنجليزية');
      const targetArr = mMeta.isLanguagesArchive ? langEntries : mainEntries;
      if (!targetArr.some((e) => e.label === lbl)) targetArr.push({ order: ord, label: lbl });
    }
    mainEntries.sort((a, b) => a.order - b.order);
    langEntries.sort((a, b) => a.order - b.order);
    const firstMeta = resolveClipPresentation(newest);
    const nonBatchCount = bucket.filter((x) => !x.isBatchSummary).length;
    const totalCount = existingSummary && existingSummary.totalClipsCount
      ? Math.max(Number(existingSummary.totalClipsCount) || 0, nonBatchCount)
      : (nonBatchCount || mainEntries.length + langEntries.length);
    list.push({
      ...newest,
      id: (existingSummary && existingSummary.id) || newest.id,
      kind: 'clip',
      isBatchSummary: true,
      videoName: (existingSummary && existingSummary.videoName) || firstMeta.baseVideoName || newest.videoName || 'حالة الطقس',
      headline: (existingSummary && existingSummary.videoName) || firstMeta.baseVideoName || newest.headline || 'حالة الطقس',
      dateLabel: (existingSummary && existingSummary.dateLabel) || newest.dateLabel || '',
      hasMainArchive: mainEntries.length > 0,
      hasLanguagesArchive: langEntries.length > 0,
      mainArchiveName: 'أرشيف الفيديو (العربي والإنجليزي)',
      mainArchiveUrl: '/video-archive',
      languagesArchiveName: 'ارشيف فيديوهات اللغات',
      languagesArchiveUrl: '/video-archive?page=languages',
      mainClipsText: mainEntries.map((e) => e.label).join(' · '),
      languagesClipsText: langEntries.map((e) => e.label).join(' · '),
      totalClipsCount: totalCount
    });
  }

  const body = panel.querySelector('#qnaMissedNotificationsList');
  const digits = typeof Q.toArabicIndicDigits === 'function' ? Q.toArabicIndicDigits : String;
  const sorted = list.slice().sort((a, b) => Date.parse(b.ts || 0) - Date.parse(a.ts || 0));
  for (const item of sorted.reverse()) {
    if (body.querySelector('[data-notification-id="' + CSS.escape(String(item.id)) + '"]')) continue;
    const kind = item.kind === 'clip' ? 'clip' : (item.sentByAdmin ? 'admin' : 'info');
    const isBatchClip = Boolean(kind === 'clip' && item.isBatchSummary);
    const clipMeta = kind === 'clip' ? resolveClipPresentation(item) : null;
    const row = document.createElement('div');
    row.dataset.notificationId = String(item.id);
    row.style.cssText = 'padding:10px 14px;border-bottom:1px solid #eee';

    const what = document.createElement('div');
    what.style.cssText = 'font-size:12px;color:#8A1538;font-weight:700';
    if (isBatchClip) {
      const cntTxt = item.totalClipsCount ? ' (' + digits(String(item.totalClipsCount)) + ' مقاطع)' : '';
      what.textContent = (item.hasMainArchive && item.hasLanguagesArchive)
        ? '🎬🌐 مقاطع الطقس جاهزة — جميع اللغات' + cntTxt
        : (item.hasLanguagesArchive
          ? '🌐 مقاطع الطقس جاهزة في ارشيف فيديوهات اللغات' + cntTxt
          : '🎬 مقاطع الطقس جاهزة في أرشيف الفيديو (العربي والإنجليزي)' + cntTxt);
    } else {
      what.textContent = kind === 'clip'
        ? clipMeta.missedHeader
        : (kind === 'admin' ? '📣 تنبيه من الأدمن' : '📊 إنفوجرافيك جديد في الأرشيف');
    }

    const name = document.createElement('div');
    name.style.cssText = 'font-weight:700;margin-top:3px';
    const headlineText = isBatchClip
      ? String(item.videoName || item.headline || clipMeta.baseVideoName || 'حالة الطقس').trim()
      : (kind === 'clip' ? clipMeta.displayTitle : String(item.headline || item.videoName || item.template || '').trim());
    name.textContent = headlineText + (item.dateLabel ? ' — ' + item.dateLabel : '');
    row.append(what, name);

    if (isBatchClip && (item.hasMainArchive || item.hasLanguagesArchive)) {
      const detailsBox = document.createElement('div');
      detailsBox.className = 'qna-missed-batch-details';
      detailsBox.style.cssText = 'margin-top:6px;padding:7px 9px;background:#faf6f7;border:1px solid rgba(138,21,56,.2);border-radius:8px;font-size:12.5px;line-height:1.55';
      if (item.hasMainArchive && item.mainClipsText) {
        const mainLine = document.createElement('div');
        const mainStrong = document.createElement('strong');
        mainStrong.style.color = '#8A1538';
        mainStrong.textContent = '🎬 ' + (item.mainArchiveName || 'أرشيف الفيديو (العربي والإنجليزي)') + ': ';
        const mainSpan = document.createElement('span');
        mainSpan.textContent = String(item.mainClipsText);
        mainLine.append(mainStrong, mainSpan);
        detailsBox.appendChild(mainLine);
      }
      if (item.hasLanguagesArchive && item.languagesClipsText) {
        const langLine = document.createElement('div');
        if (item.hasMainArchive && item.mainClipsText) langLine.style.marginTop = '4px';
        const langStrong = document.createElement('strong');
        langStrong.style.color = '#1b4f72';
        langStrong.textContent = '🌐 ' + (item.languagesArchiveName || 'ارشيف فيديوهات اللغات') + ': ';
        const langSpan = document.createElement('span');
        langSpan.textContent = String(item.languagesClipsText);
        langLine.append(langStrong, langSpan);
        detailsBox.appendChild(langLine);
      }
      row.appendChild(detailsBox);
    }

    if (item.customMessage) {
      const msg = document.createElement('div');
      msg.style.cssText = 'margin-top:3px;font-size:13px';
      msg.textContent = '💬 ' + item.customMessage;
      row.append(msg);
    }

    const age = document.createElement('div');
    age.className = 'qna-missed-age';
    age.style.cssText = 'margin-top:4px;font-size:12px;color:#555';
    let clock = '';
    try { clock = new Date(item.ts).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Qatar' }); } catch (_) { clock = ''; }
    const issued = clock ? 'صدر الساعة ' + digits(clock) : 'صدر';
    row.append(age);

    const url = String(item.savedUrl || '');
    const defaultClipHref = kind === 'clip' ? '/video-archive' : (url.startsWith('/') ? url : '/infographics-archive');
    if (isBatchClip && (item.hasMainArchive || item.hasLanguagesArchive)) {
      const linksWrap = document.createElement('div');
      linksWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;margin-top:6px';
      if (item.hasMainArchive) {
        const mainLink = document.createElement('a');
        mainLink.href = item.mainArchiveUrl || defaultClipHref;
        mainLink.target = '_blank';
        mainLink.rel = 'noopener noreferrer';
        mainLink.textContent = '🎬 فتح ' + (item.mainArchiveName || 'أرشيف الفيديو (العربي والإنجليزي)');
        mainLink.style.cssText = 'display:inline-block;font-size:12.5px;color:#8A1538;font-weight:700';
        linksWrap.appendChild(mainLink);
      }
      if (item.hasLanguagesArchive) {
        const langLink = document.createElement('a');
        langLink.href = item.languagesArchiveUrl || '/video-archive?page=languages';
        langLink.target = '_blank';
        langLink.rel = 'noopener noreferrer';
        langLink.textContent = '🌐 فتح ' + (item.languagesArchiveName || 'ارشيف فيديوهات اللغات');
        langLink.style.cssText = 'display:inline-block;font-size:12.5px;color:#1b4f72;font-weight:700';
        linksWrap.appendChild(langLink);
      }
      row.appendChild(linksWrap);
    } else {
      const link = document.createElement('a');
      link.href = kind === 'clip' ? (clipMeta.archiveUrl || defaultClipHref) : defaultClipHref;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = kind === 'clip' ? clipMeta.missedOpenLabel : '👁️ عرض';
      link.style.cssText = 'display:inline-block;margin-top:6px;font-size:13px;color:#8A1538;font-weight:700';
      row.append(link);
    }

    body.prepend(row);
    if (typeof Q.startNotificationAgeTimer === 'function') Q.startNotificationAgeTimer(age, item.ts, issued + ' —', issued + ' — الآن');
    else age.textContent = issued;
  }
  const count = body.children.length;
  const countText = count === 1 ? 'إشعار واحد' : (count === 2 ? 'إشعاران' : digits(String(count)) + (count <= 10 ? ' إشعارات' : ' إشعاراً'));
  panel.querySelector('#qnaMissedNotificationsTitle').textContent = 'فاتك ' + countText + ' خلال آخر ٣ ساعات';
  return panel;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/notifications/show-missed-notifications-panel.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.13.03 — Hasan (2026-11-01): when the QNA editor opens (and after the connection comes back), ask the server for the last
// 3 hours of notifications this person may see («notifications:recent», server/recent-notifications/) and show the ones this
// browser has NOT shown yet (claimNotificationOnce — shared by all tabs, so nothing appears twice, live or caught up) in one
// list panel (showMissedNotificationsPanel), with one chime at most. A hidden tab waits until it is looked at, so the tab the
// person is using shows them. Installed once. One function per file (Rule A1).
window.QNA.installMissedNotificationsCatchUp = function installMissedNotificationsCatchUp() {
  const Q = window.QNA;
  if (Q.missedNotificationsCatchUpInstalled) return true;
  const attach = (socket) => {
    if (!socket || Q.missedNotificationsCatchUpInstalled) return false;
    Q.missedNotificationsCatchUpInstalled = true;
    socket.on('notifications:recent', (reply) => {
      const items = reply && Array.isArray(reply.items) ? reply.items : [];
      const show = () => {
        const fresh = items.filter((item) => item && item.id && (typeof Q.claimNotificationOnce !== 'function' || Q.claimNotificationOnce(item.id)));
        if (!fresh.length) return;
        if (typeof Q.showMissedNotificationsPanel === 'function') Q.showMissedNotificationsPanel(fresh);
        if (fresh.some((item) => item.sound !== false) && typeof Q.playInfographicNotificationSound === 'function') {
          try { Q.playInfographicNotificationSound(); } catch (_) { /* autoplay may be blocked before the first click */ }
        }
      };
      if (document.visibilityState === 'hidden') {
        const onVisible = () => {
          if (document.visibilityState !== 'visible') return;
          document.removeEventListener('visibilitychange', onVisible);
          show();
        };
        document.addEventListener('visibilitychange', onVisible);
      } else {
        show();
      }
    });
    const ask = () => socket.emit('notifications:recent');
    socket.on('connect', ask);
    if (socket.connected) ask();
    return true;
  };
  const getSocket = () => {
    if (Q.chatSocket) return Q.chatSocket;
    if (typeof Q.createChatSocketConnection === 'function' && typeof io === 'function') {
      try { return Q.createChatSocketConnection(); } catch (_) { return null; }
    }
    return null;
  };
  if (attach(getSocket())) return true;
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    if (attach(getSocket()) || tries >= 40) clearInterval(timer);
  }, 250);
  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/notifications/install-missed-notifications-catch-up.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Displays an animated floating toast notification in the corner of the screen when a new infographic is archived.
// Includes a thumbnail preview, the template/headline, author name, and a direct link to view it.
window.QNA.showInfographicToastBanner = function showInfographicToastBanner(item) {
  if (!item) return null;

  let container = document.getElementById('qnaInfographicToastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'qnaInfographicToastContainer';
    container.className = 'qna-infographic-toast-container';
    document.body.appendChild(container);
  }

  // Limit stacked notifications to prevent screen flooding
  while (container.children.length >= 3) {
    container.removeChild(container.firstChild);
  }

  const toast = document.createElement('div');
  toast.className = 'qna-infographic-toast';
  toast.setAttribute('role', 'alert');
  toast.setAttribute('dir', 'rtl');

  const headline = String(item.headline || item.template || 'إنفوجرافيك جديد').trim();
  const author = item.editorName ? `بواسطة ${item.editorName}` : '';
  // v3.13.03 — everything from the export is escaped before it goes into the HTML below (escape-notification-html.js).
  const esc = typeof window.QNA.escapeNotificationHtml === 'function' ? window.QNA.escapeNotificationHtml : (v) => String(v == null ? '' : v).replace(/[&<>"'`]/g, '');
  const isTest = item.isTest ? '<span class="qna-toast-badge-test">تجربة</span>' : '';
  const safeUrl = (u) => (/^\/(?!\/)/.test(String(u || '')) ? String(u) : ''); // v3.13.03: own-site addresses only
  const imgUrl = safeUrl(item.imageUrl || item.savedUrl);
  const viewUrl = safeUrl(item.savedUrl) || '/infographics-archive';
  const showPermBtn = 'Notification' in window && Notification.permission === 'default';

  toast.innerHTML = `
    <div class="qna-toast-header">
      <div class="qna-toast-badge">
        <span class="qna-toast-icon">📊</span>
        <span>إنفوجرافيك جديد في الأرشيف</span>
        ${isTest}
      </div>
      <button type="button" class="qna-toast-close" aria-label="إغلاق">&times;</button>
    </div>
    <div class="qna-toast-body">
      ${imgUrl ? `<img src="${esc(imgUrl)}" class="qna-toast-thumb" alt="Thumbnail" onerror="this.style.display='none'">` : ''}
      <div class="qna-toast-info">
        <div class="qna-toast-title">${esc(headline)}</div>
        ${author ? `<div class="qna-toast-author">${esc(author)}</div>` : ''}
        <div class="qna-toast-age" style="margin-top:4px;font-size:12px;font-weight:600;opacity:0.85"></div>
      </div>
    </div>
    <div class="qna-toast-actions">
      <a href="${esc(viewUrl)}" target="_blank" rel="noopener noreferrer" class="qna-toast-btn-view">
        👁️ عرض الإنفوجرافيك
      </a>
      <a href="/infographics-archive" class="qna-toast-btn-archive">
        📂 فتح الأرشيف
      </a>
      ${showPermBtn ? '<button type="button" class="qna-toast-btn-perm">🔔 تفعيل إشعارات سطح المكتب</button>' : ''}
    </div>
  `;

  const closeBtn = toast.querySelector('.qna-toast-close');
  const dismiss = () => {
    toast.classList.add('is-dismissing');
    setTimeout(() => {
      if (toast.parentElement) toast.parentElement.removeChild(toast);
    }, 300);
  };

  closeBtn.addEventListener('click', dismiss);

  const permBtn = toast.querySelector('.qna-toast-btn-perm');
  if (permBtn) {
    permBtn.addEventListener('click', async () => {
      if (typeof window.QNA.requestInfographicNotificationPermission === 'function') {
        const granted = await window.QNA.requestInfographicNotificationPermission();
        if (granted) {
          permBtn.textContent = '✅ تم التفعيل';
          permBtn.disabled = true;
          if (typeof window.QNA.showInfographicDesktopNotification === 'function') {
            window.QNA.showInfographicDesktopNotification(item);
          }
        } else {
          permBtn.style.display = 'none';
        }
      }
    });
  }

  // Hides itself after 30 minutes (v3.11.03, was 10 seconds); the × button closes it at once.
  const lifetimeMs = typeof window.QNA.getInfographicToastLifetimeMs === 'function'
    ? window.QNA.getInfographicToastLifetimeMs()
    : 30 * 60 * 1000;
  const autoTimer = setTimeout(dismiss, lifetimeMs);
  toast.addEventListener('mouseenter', () => clearTimeout(autoTimer));

  container.appendChild(toast);
  // Trigger slide-in animation
  requestAnimationFrame(() => toast.classList.add('is-visible'));

  // v3.11.07 — age line: «تم حفظ … في الأرشيف» then «… في الأرشيف منذ ١٥ دقيقة» (Hasan 2026-10-17).
  if (typeof window.QNA.startNotificationAgeTimer === 'function') {
    window.QNA.startNotificationAgeTimer(toast.querySelector('.qna-toast-age'), item.ts,
      `«${headline}» في الأرشيف`, `تم حفظ «${headline}» في الأرشيف الآن`);
  }

  return toast;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/notifications/show-infographic-toast-banner.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Shows a native browser/OS desktop notification for a newly archived infographic.
// Requires Notification.permission === 'granted'. Clicking the notification focuses the window.
window.QNA.showInfographicDesktopNotification = function showInfographicDesktopNotification(item) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return null;
    if (!item) return null;

    const headline = String(item.headline || item.template || 'إنفوجرافيك جديد').trim();
    const title = `📊 إنفوجرافيك جديد: ${headline}`;
    const author = item.editorName ? `بواسطة ${item.editorName} · ` : '';
    const body = `${author}تمت الإضافة إلى أرشيف الإنفوجرافيك`;

    const notification = new Notification(title, {
      body,
      icon: '/sos-qna-editor/public/qna-logo.jpeg?v=20260704_qna_icon_1',
      tag: `qna-infographic-${item.id || Date.now()}`,
      silent: false
    });

    notification.onclick = () => {
      try {
        window.focus();
        if (item.savedUrl && window.location.pathname !== '/infographics-archive') {
          window.open(item.savedUrl, '_blank', 'noopener,noreferrer');
        }
      } catch (_) {}
      notification.close();
    };

    return notification;
  } catch (_) {
    return null;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/notifications/show-infographic-desktop-notification.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Requests browser notification permission if not already determined.
// Returns a Promise resolving to true if granted, false otherwise.
window.QNA.requestInfographicNotificationPermission = async function requestInfographicNotificationPermission() {
  try {
    if (!('Notification' in window)) return false;
    if (Notification.permission === 'granted') return true;
    if (Notification.permission === 'denied') return false;

    const res = await Notification.requestPermission();
    return res === 'granted';
  } catch (_) {
    return false;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/notifications/request-infographic-notification-permission.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Temporarily prefixes the browser tab title with a new infographic indicator when the tab is inactive.
// Automatically restores the original document title as soon as the user returns to the tab.
window.QNA.updateInfographicTabBadge = function updateInfographicTabBadge(titleText) {
  try {
    if (document.hasFocus && document.hasFocus()) return;

    if (!window.QNA._infographicOriginalTitle) {
      window.QNA._infographicOriginalTitle = document.title;
    }

    const base = window.QNA._infographicOriginalTitle;
    const prefix = '(📊 جديد) ';
    document.title = `${prefix}${base}`;

    const onFocus = () => {
      document.title = window.QNA._infographicOriginalTitle || base;
      window.removeEventListener('focus', onFocus);
    };
    window.addEventListener('focus', onFocus);
  } catch (_) {}
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/notifications/update-infographic-tab-badge.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Installs the real-time listener for newly archived infographics on the active Socket.IO connection.
// Coordinates sound chime, floating toast notification, OS desktop banner, and tab unread indicator.
window.QNA.installInfographicNotificationListener = function installInfographicNotificationListener() {
  if (window.QNA.infographicNotificationInstalled) return true;

  const attach = (socket) => {
    if (!socket || window.QNA.infographicNotificationInstalled) return false;
    window.QNA.infographicNotificationInstalled = true;

    socket.on('infographic:archive-new', (incoming) => {
      if (!incoming) return;
      // v3.13.04 — every open tab still refreshes its archive list (an archive page must show the new card even when
      // another tab of this browser showed the toast). Only the toast / sound / desktop / badge are once per browser.
      if (typeof window.loadInfographicsArchive === 'function') {
        try { window.loadInfographicsArchive(); } catch (_) {}
      }
      // v3.13.03 — shown ONCE per browser: the first tab claims the id (claim-notification-once.js); other tabs and the
      // 3-hour catch-up skip it. A hidden tab waits 600 ms so the tab the person is looking at claims it first.
      const show = () => {
        if (typeof window.QNA.claimNotificationOnce === 'function' && !window.QNA.claimNotificationOnce(incoming.id)) return;
        handle(incoming);
      };
      if (document.visibilityState === 'hidden') setTimeout(show, 600);
      else show();
    });

    const handle = (item) => {

      if (typeof window.QNA.showInfographicToastBanner === 'function') {
        window.QNA.showInfographicToastBanner(item);
      }

      if (item.sound !== false && typeof window.QNA.playInfographicNotificationSound === 'function') {
        window.QNA.playInfographicNotificationSound();
      }

      if (item.desktop !== false && typeof window.QNA.showInfographicDesktopNotification === 'function') {
        window.QNA.showInfographicDesktopNotification(item);
      }

      if (typeof window.QNA.updateInfographicTabBadge === 'function') {
        window.QNA.updateInfographicTabBadge(item.headline);
      }

    };

    return true;
  };

  const getSocket = () => {
    if (window.QNA.chatSocket) return window.QNA.chatSocket;
    if (typeof window.QNA.createChatSocketConnection === 'function' && typeof io === 'function') {
      try { return window.QNA.createChatSocketConnection(); } catch (_) {}
    }
    return null;
  };

  const current = getSocket();
  if (current) return attach(current);

  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    const socket = getSocket();
    if (socket) {
      clearInterval(timer);
      attach(socket);
    } else if (tries >= 40) {
      clearInterval(timer);
    }
  }, 250);

  return true;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/notifications/install-infographic-notification-listener.js:", qnaErr); }
;try {
// v3.11.38 — Puts the admin's custom message inside a «إنفوجرافيك جديد في الأرشيف» toast (under the title,
// framed in Anabi #8A1538). Text only (no HTML from the message). v3.11.39 (Hasan): no «من الأدمن» tag.
// One function per file (QNA rule).
function addCustomMessageToInfographicToast(toast, item) {
  if (!toast || !item || !item.customMessage) return false;
  const info = toast.querySelector('.qna-toast-info') || toast.querySelector('.qna-toast-body') || toast;
  const box = document.createElement('div');
  box.className = 'qna-toast-custom-message';
  box.style.cssText = 'margin-top:6px;padding:6px 8px;border-inline-start:3px solid #8A1538;background:rgba(138,21,56,.08);border-radius:4px;font-size:13px;font-weight:700;line-height:1.5;white-space:pre-wrap';
  box.textContent = `📣 ${item.customMessage}`;
  const title = info.querySelector('.qna-toast-title');
  if (title && title.nextSibling) info.insertBefore(box, title.nextSibling);
  else info.appendChild(box);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.addCustomMessageToInfographicToast = addCustomMessageToInfographicToast;
}
if (typeof module !== 'undefined' && module.exports) module.exports = addCustomMessageToInfographicToast;

;if (typeof addCustomMessageToInfographicToast === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'addCustomMessageToInfographicToast')) window.addCustomMessageToInfographicToast = addCustomMessageToInfographicToast; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/admin-notify/add-custom-message-to-infographic-toast.js:", qnaErr); }
;try {
// v3.11.38 — Wiring only: wraps QNA.showInfographicToastBanner and QNA.showInfographicDesktopNotification so an
// admin-sent notification (item.customMessage) shows the message; every other notification is unchanged.
// Load after both. One function per file (QNA rule).
function installInfographicToastCustomMessage() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.infographicToastCustomMessageInstalled) return true;
  QNA.infographicToastCustomMessageInstalled = true;
  if (typeof QNA.showInfographicToastBanner === 'function') {
    const originalToast = QNA.showInfographicToastBanner;
    QNA.showInfographicToastBanner = function (item) {
      const toast = originalToast.apply(this, arguments);
      try { if (item && item.customMessage && typeof QNA.addCustomMessageToInfographicToast === 'function') QNA.addCustomMessageToInfographicToast(toast, item); } catch (_) {}
      return toast;
    };
  }
  if (typeof QNA.showInfographicDesktopNotification === 'function') {
    const originalDesktop = QNA.showInfographicDesktopNotification;
    QNA.showInfographicDesktopNotification = function (item) {
      if (!item || !item.customMessage) return originalDesktop.apply(this, arguments);
      const headline = String(item.headline || item.template || '').trim();
      return originalDesktop.call(this, { ...item, headline: `${headline}${headline ? ' — ' : ''}📣 ${item.customMessage}`.slice(0, 180) });
    };
  }
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicToastCustomMessage = installInfographicToastCustomMessage;
  installInfographicToastCustomMessage();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicToastCustomMessage;

;if (typeof installInfographicToastCustomMessage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'installInfographicToastCustomMessage')) window.installInfographicToastCustomMessage = installInfographicToastCustomMessage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/infographics/admin-notify/install-infographic-toast-custom-message.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.47 — reads the admin's export-format settings ({ format, showPicker }).
// Returns null on any network/server error so the caller keeps the safe default (PNG, picker hidden).
window.QNA.fetchExportFormatSettings = async function fetchExportFormatSettings() {
  try {
    const res = await fetch('/api/export-format/settings', {
      headers: { Accept: 'application/json' },
      cache: 'no-store'
    });
    if (!res.ok) {
      console.warn('[QNA] export format settings: HTTP ' + res.status + ' — keeping PNG');
      return null;
    }
    const data = await res.json();
    return (data && data.settings) || null;
  } catch (err) {
    console.warn('[QNA] export format settings could not be loaded — keeping PNG', err);
    return null;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-format/fetch-export-format-settings.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.47 — applies the admin's export-format settings to the top bar.
// The format chips stay in the page (experimentalExportConfig() reads the active one), but the
// picker is hidden by CSS unless the admin turned «showPicker» on. Unknown format → PNG.
window.QNA.applyExportFormatSettings = function applyExportFormatSettings(settings) {
  const picker = document.getElementById('experimentalFormat');
  if (!picker) {
    console.warn('[QNA] export format picker #experimentalFormat missing');
    return;
  }
  const allowed = ['png', 'jpg', 'webp'];
  const wanted = settings && allowed.includes(settings.format) ? settings.format : 'png';
  const chips = picker.querySelectorAll('.chip[data-exp-format]');
  let matched = false;
  chips.forEach((chip) => {
    const on = chip.dataset.expFormat === wanted;
    chip.classList.toggle('is-active', on);
    if (on) matched = true;
  });
  if (!matched) {
    console.warn('[QNA] export format chip for "' + wanted + '" missing — falling back to PNG');
    chips.forEach((chip) => chip.classList.toggle('is-active', chip.dataset.expFormat === 'png'));
  }
  document.body.classList.toggle('qna-show-export-format-picker', !!(settings && settings.showPicker === true));
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-format/apply-export-format-settings.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.47 — applies the admin's new export-format choice to pages that are already open
// (server event «export-format:settings-changed»). Waits up to 10 s for the chat socket.
window.QNA.listenExportFormatSettingsChanges = function listenExportFormatSettingsChanges() {
  if (window.QNA.exportFormatListenerInstalled) return;
  const attach = (socket) => {
    if (!socket || typeof socket.on !== 'function' || window.QNA.exportFormatListenerInstalled) return false;
    window.QNA.exportFormatListenerInstalled = true;
    socket.on('export-format:settings-changed', (settings) => {
      if (typeof window.QNA.applyExportFormatSettings === 'function') window.QNA.applyExportFormatSettings(settings);
    });
    return true;
  };
  if (attach(window.QNA.chatSocket)) return;
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    if (attach(window.QNA.chatSocket) || tries >= 40) clearInterval(timer);
  }, 250);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-format/listen-export-format-settings-changes.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// v3.10.47 — on page load: PNG is already the active chip in index.html and the picker is
// hidden by CSS, so nothing flashes. Then load the admin's choice and listen for changes.
window.QNA.installExportFormatSettings = async function installExportFormatSettings() {
  if (typeof window.QNA.listenExportFormatSettingsChanges === 'function') {
    window.QNA.listenExportFormatSettingsChanges();
  }
  if (typeof window.QNA.fetchExportFormatSettings !== 'function' ||
      typeof window.QNA.applyExportFormatSettings !== 'function') {
    console.warn('[QNA] export format helpers missing — keeping PNG');
    return;
  }
  const settings = await window.QNA.fetchExportFormatSettings();
  if (settings) window.QNA.applyExportFormatSettings(settings);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/export-format/install-export-format-settings.js:", qnaErr); }
//# sourceMappingURL=/sos-qna-editor/public/__bundle/editor-features-4.js.map?v=86ebf745cbca