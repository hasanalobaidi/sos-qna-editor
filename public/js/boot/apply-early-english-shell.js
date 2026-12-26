// Synchronously translates initial shell [data-i18n] nodes, language chips, and #systemUpdateBadge
// during HTML parsing when the user opens in English/LTR mode, eliminating any brief Arabic text flash.
window.QNA = window.QNA || {};

window.QNA.applyEarlyEnglishShell = function applyEarlyEnglishShell() {
  var bootState = (window.QNA && window.QNA.__earlyBootLangState) || null;
  var uiLang = bootState ? bootState.uiLang : (document.documentElement && document.documentElement.lang);
  if (uiLang !== 'en') return false;

  var foreignLang = bootState ? String(bootState.foreignLang || '') : '';
  var FOREIGN_NAMES = {
    fr: 'الفرنسية',
    de: 'الألمانية',
    es: 'الإسبانية',
    ru: 'الروسية'
  };
  var EN = {
    pwaInstallButton: '📥 Install App',
    pwaInstallTitle: 'Install QNA Post Editor as a desktop app',
    template: 'Post Templates:',
    infographicsLabel: 'Infographics:',
    exportMethod1: 'Export / Save',
    experimentalExportTitle: 'Experimental Export',
    exportMethod2: 'Method 2 · Native (no lib)',
    exportMethod3: 'Method 3 · Server v2',
    exportMethod4: 'Method 4 · snapDOM',
    exportMethod5: 'Method 5 · html2canvas',
    exportMethod6: 'Method 6 · html-to-image',
    exportMethod7: 'Method 7 · Server Playwright',
    exportMethod8: 'Method 8 · Verified snapshot ✓',
    copyPost: 'Copy Post (Experimental)',
    exportLocalPng: 'Export (Client-side Canvas)',
    exportPng: 'Experimental export (Server Puppeteer)',
    reset: 'Reset',
    adminMonitor: '📊 QNA Admin Monitor',
    signOut: 'Sign out',
    identityTitle: 'User details',
    identitySubtitle: 'Choose your approved name. Password is required for admin only. Add QNA email only for first registration.',
    chooseFixedName: 'Choose your name',
    selectedName: 'Selected:',
    noneSelected: 'None',
    workEmail: 'Work email (registration only)',
    password: 'Password',
    passwordPlaceholder: 'Password',
    identityEmailHint: 'Email is required only for first registration. Office-registered users can continue by choosing their name.',
    continue: 'Continue',
    dailyConfirmTitle: 'Confirm user details',
    dailyConfirmGreeting: 'Hello,',
    fieldName: 'Name:',
    fieldEmail: 'Email:',
    dailyConfirmNote: 'This confirmation appears once a day, after 7:00 am',
    confirmContinue: 'Confirm and continue',
    signOutNewUser: 'Sign out / register a new user',
    imageLayoutTitle: 'Image display format:',
    logoLayout: 'Logo format',
    defaultLayout: 'Default format',
    websiteSidesTitle: 'Photo order:',
    websiteSidesRtl: 'Right to left',
    websiteSidesLtr: 'Left to right',
    xPostLink: 'X post link',
    xPostHint: 'imports text and photo',
    import: 'Import',
    logosPanelTitle: '🏛️ Logos / Ministries / Other',
    chooseCategory: 'Choose category...',
    chooseGovLogo: 'Choose logo...',
    officialPhotosTitle: '🖼️ Official Photos',
    officialPhotoActive: '✓ Active',
    chooseOfficialPhoto: 'Choose official photo...',
    officialPhotoQualityHint: 'High-resolution official photo',
    portraitsPanelTitle: '🧑 Officials and leaders',
    choosePortraitCountry: 'Choose country...',
    choosePortrait: 'Choose the official...',
    amirOfficialPhotoTitle: '👑 Amir · PM · Defence',
    amirOfficialPhotoTitleAmirOnly: '👑 The Amir — official photo',
    amirOfficialPhotoTitleMinisters: '🖼️ PM · Defence',
    insertOfficialPortrait: 'Insert',
    amirOfficialPhotoActive: '✓ Active',
    applyAmirOfficialPhoto: 'Insert Amir Official Photo',
    photo: 'Photo',
    photoHint: 'drop, paste, or click',
    dropImage: 'Drop one or more images here',
    dropImageHint: 'or click to choose · or paste from clipboard',
    imageUnavailable: 'Image not available',
    remove: '✕ Delete image',
    useSuggestedLogo: 'Use suggested logo',
    chooseLogo: 'Choose another logo',
    chooseLogoPlaceholder: 'Choose logo...',
    customLogoHint: 'For a custom logo, paste or drop it in the image box above.',
    picSize: 'Image size control',
    photoHeight: 'Frame height',
    imageFullSize: 'Show Full Image',
    centerImageVertically: 'Center image vertically',
    logoVariant: 'QNA Logo color',
    logoAnabi: 'Anabi',
    logoWhite: 'White',
    logoGray: 'Gray',
    qnaLogoVisibility: 'Show / Hide QNA logo',
    qnaLogoShow: 'Show',
    qnaLogoHide: 'Hide',
    logoEditor: 'Design Studio',
    swimmingLogosEffect: '✨ QND 2026',
    superQnaGame: '🎮 Super QNA Adventure',
    livePreview: 'Live preview · 1080 × 1350',
    imagePositionX: 'Move image horizontally',
    imagePosition: 'Move image vertically',
    alertCropped: 'Parts of the image are not visible',
    alertLowHeight: 'Image height is low · please review the settings',
    alertCenterMode: 'Vertical centering mode is on<br>Please use this option as a last resort<br>when people are in shot and the image cannot be cropped',
    alertLogoProcessing: 'Processing<br>the logo',
    progressProcessing: 'Processing and saving',
    progressUploading: 'Uploading the image',
    betaNotice: 'The post editor is still in its beta stage',
    contentLanguage: 'Text language (LTR)',
    contentLanguageHint: 'direction of the post text (LTR)',
    t2Text: 'Subtitle Text',
    t2Placeholder: 'Subtitle',
    t2Size: 'Subtitle font size',
    t2YOffset: 'Vertical alignment of Subtitle',
    callerPanelTitle: 'Second party:',
    callerT1: 'Title',
    callerT1Placeholder: 'His Excellency',
    callerT2: 'Name',
    callerT2Placeholder: 'Full name',
    callerT3: 'Official position',
    callerT3Placeholder: 'Official position and country',
    headline: 'Headline',
    headlinePlaceholder: 'Write the main headline here...',
    textSize: 'Main font size',
    defaultTextSize: 'Default Size 13',
    lineSpacing: 'Line spacing',
    headlineYOffset: 'Vertical alignment of Main text',
    textGap: 'Text gap',
    openArchivePageText: 'Posts Archive Desk',
    openInfographicsArchivePageText: 'Infographics Archive Desk',
    openVideoArchivePageText: 'Video Archive Desk', // v3.14.171
    openWebsiteArchivePageText: 'Website Archive',
    date: 'Date',
    today: 'Today',
    templateDisabledTitle: 'Editing not allowed',
    templateDisabledLine1: 'This post uses a template the administrator has disabled for your section.',
    templateDisabledLine2: 'It cannot be opened for editing. Please contact the system administrator if you need it.',
    ok: 'OK',
    modalLowHeightLine1: 'Image height is low · the image was cropped on both sides',
    modalLowHeightLine2: 'Please review and adjust the image settings before exporting',
    modalLowHeightLine3: 'Move the image horizontally or vertically, or change the frame height',
    modalWarningTitle: 'Warning!',
    modalCroppedSides: 'The image is cropped on both sides',
    modalReviewedExport: 'Reviewed / export',
    modalReturnToEdit: 'Do not export · return to editing',
    modalLowHeightShort: 'Image height is low',
    modalEmptySpaceBelow: 'Empty space was left below the image',
    modalAdjustOrReplace: 'Please adjust the image settings appropriately, or replace the image',
    modalBigGap: 'There is a large gap between the bottom of the image and the subtitle',
    modalCannotExport: 'The post cannot be saved or exported!',
    modalAdjustOrReplaceShort: 'Please adjust the image appropriately, or replace it',
    modalCheckImageSettings: 'Please check the image settings'
  };

  var formatEarlyBadgeEn = function (isoStr) {
    if (!isoStr) return '';
    var d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '';
    try {
      var formatted = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Qatar',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).format(d);
      return 'Last System update: ' + formatted;
    } catch (_) {
      return '';
    }
  };

  var patchElement = function (el) {
    if (!el || el.nodeType !== 1) return;
    var ds = el.dataset || {};
    if (ds.i18n && EN[ds.i18n]) el.textContent = EN[ds.i18n];
    if (ds.i18nPlaceholder && EN[ds.i18nPlaceholder]) el.placeholder = EN[ds.i18nPlaceholder];
    if (ds.i18nTitle && EN[ds.i18nTitle]) el.title = EN[ds.i18nTitle];
    if (ds.i18nHtml && EN[ds.i18nHtml]) el.innerHTML = EN[ds.i18nHtml];
    if (el.hasAttribute('data-ui-dir')) el.dir = 'ltr';
    if (ds.langChoice) {
      el.classList.toggle('is-active', !foreignLang && ds.langChoice === 'en');
    }
    if (el.id === 'btnForeignLangToggle' && foreignLang && FOREIGN_NAMES[foreignLang]) {
      el.classList.add('is-active');
      var lbl = el.querySelector('.foreign-lang-label');
      if (lbl) lbl.textContent = 'وحدة اللغات (' + FOREIGN_NAMES[foreignLang] + ')';
    }
    if (el.classList && el.classList.contains('foreign-lang-label') && foreignLang && FOREIGN_NAMES[foreignLang]) {
      el.textContent = 'وحدة اللغات (' + FOREIGN_NAMES[foreignLang] + ')';
      if (el.parentElement && el.parentElement.id === 'btnForeignLangToggle') {
        el.parentElement.classList.add('is-active');
      }
    }
    if (el.id === 'systemUpdateBadge') {
      var bootStamp = ds.bootUpdatedAt
        || (document.getElementById('brandVersion') && document.getElementById('brandVersion').dataset
          ? document.getElementById('brandVersion').dataset.bootUpdatedAt
          : '');
      var enBadge = formatEarlyBadgeEn(bootStamp);
      if (enBadge) {
        el.textContent = enBadge;
        el.hidden = false;
      }
    }
    if (el.id === 'templateSelect' && el.options && el.options.length === 1 && el.options[0].value === 'post') {
      el.options[0].textContent = 'General';
    }
    if (el.classList && el.classList.contains('content-language-field')) {
      el.hidden = false;
    }
  };

  var patchSubtree = function (node) {
    if (!node || node.nodeType !== 1) return;
    patchElement(node);
    if (!node.querySelectorAll) return;
    var nodes = node.querySelectorAll(
      '[data-i18n],[data-i18n-placeholder],[data-i18n-title],[data-i18n-html],[data-ui-dir],[data-lang-choice],#btnForeignLangToggle,.foreign-lang-label,#systemUpdateBadge,#templateSelect,.content-language-field'
    );
    for (var i = 0; i < nodes.length; i += 1) {
      patchElement(nodes[i]);
    }
  };

  if (document.body) patchSubtree(document.body);
  if (typeof MutationObserver === 'function' && document.documentElement) {
    var obs = new MutationObserver(function (records) {
      for (var r = 0; r < records.length; r += 1) {
        var added = records[r].addedNodes;
        for (var j = 0; j < added.length; j += 1) {
          patchSubtree(added[j]);
        }
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    var stop = function () {
      obs.disconnect();
      if (document.body) patchSubtree(document.body);
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', stop, { once: true });
    } else {
      stop();
    }
  }
  return true;
};

window.QNA.applyEarlyEnglishShell();
