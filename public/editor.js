/* QNA Post Editor — frontend logic
   The preview <iframe> exposes window.QNA on its contentWindow.
   We push state into it whenever an input changes. */

const $ = (id) => document.getElementById(id);
const previewFrame = $('previewFrame');
const previewWrap = $('previewWrap');
const previewStage = $('previewStage');
const status = $('status');
let previewZoomPercent = 100;
let xImportedImages = [];
let activeTemplateMeta = null;
let editorProfile = { known: false, name: '', email: '', ip: '' };
window.QNA = window.QNA || {};
window.QNA.editorProfile = editorProfile;
let activityTimers = {};
let activityEnabled = false;
let multiImages = [];
let uiLang = getDefaultUiLanguage(localStorage);
let availableTemplates = [];
let last51TemplateLayoutSettings = null;
let logoEntries = [];
let suggestedLogo = null;
let lowHeightCenterNoticeTimer = 0;
let autoImageFormatNoticeTimer = 0;
let logoProcessingNoticeTimer = 0;
const ADMIN_EMAILS = new Set(['h.hussein@qna.org.qa']);
const ADMIN_FIXED_NAMES = new Set(['ADMIN حسن العبيدي']);
const CLOUD_DAILY_CONFIRMATION_STORAGE_PREFIX = 'qnaCloudDailyConfirmed';

const I18N = {
  en: {
    template: 'Post Templates:',
    infographicsLabel: 'Infographics:',
    identityTitle: 'User details',
    identitySubtitle: 'Choose your approved name. Password is required for admin only. Add QNA email only for first registration.',
    name: 'Name',
    namePlaceholder: 'Name',
    chooseFixedName: 'Choose your name',
    selectedName: 'Selected:',
    noneSelected: 'None',
    workEmail: 'Work email (registration only)',
    password: 'Password',
    passwordPlaceholder: 'Password',
    passwordRequired: 'Password must be at least 6 characters.',
    identityEmailHint: 'Email is required only for first registration. Office-registered users can continue by choosing their name.',
    fixedNameRequired: 'Choose your name from the approved list.',
    qnaEmailInvalid: 'If you add an email, use your QNA work email, like name@qna.org.qa',
    signedInAs: 'Signed in as',
    signOut: 'Sign out',
    continue: 'Continue',
    xPostLink: 'X post link',
    xPostHint: 'imports text and photo',
    import: 'Import',
    photo: 'Photo',
    photoHint: 'drop, paste, or click',
    logoPhoto: 'Logo',
    logoPhotoHint: 'suggest, choose, paste, or upload',
    dropImage: 'Drop one or more images here',
    dropImageHint: 'or click to choose · or paste from clipboard',
    dropLogo: 'Drop custom logo here',
    dropLogoHint: 'or choose a suggested logo below',
    chooseLogo: 'Choose another logo',
    chooseLogoPlaceholder: 'Choose logo...',
    useSuggestedLogo: 'Use suggested logo',
    suggestedLogo: 'Suggested:',
    noLogoSuggestion: 'No logo suggestion yet',
    customLogoHint: 'For a custom logo, paste or drop it in the image box above.',
    remove: '✕ Delete image',
    photoHeight: 'Frame height',
    imageFullSize: 'Show Full Image',
    imagePosition: 'Move image vertically',
    imagePositionX: 'Move image horizontally',
    left: 'Left',
    right: 'Right',
    mainboxPosition: 'Text group vertical position',
    up40: 'Up 40',
    positionReset: 'Reset',
    down40: 'Down 40',
    top: 'Top',
    center: 'Center',
    bottom: 'Bottom',
    picSize: 'Image size control',
    headline: 'Headline',
    textGap: 'Text gap',
    textSize: 'Main font size',
    headlineYOffset: 'Vertical alignment of Main text',
    t2Size: 'Subtitle font size',
    date: 'Date',
    today: 'Today',
    archive: 'Archive',
    refresh: 'Refresh',
    livePreview: 'Live preview · 1080 × 1350',
    copyPost: 'Copy Post (Experimental)',
    reset: 'Reset',
    adminMonitor: '📊 QNA Admin Monitor',
    exportPng: 'Experimental export (Server Puppeteer)',
    exportLocalPng: 'Export (Client-side Canvas)',
    newExportMethods: 'New export methods (testing)',
    exportMethod1: 'Export / Save',
    experimentalExportTitle: 'Experimental Export',
    exportMethod2: 'Method 2 · Native (no lib)',
    exportMethod3: 'Method 3 · Server v2',
    exportMethod4: 'Method 4 · snapDOM',
    exportMethod5: 'Method 5 · html2canvas',
    exportMethod6: 'Method 6 · html-to-image',
    exportMethod7: 'Method 7 · Server Playwright',
    exportMethod8: 'Method 8 · Verified snapshot ✓',
    chars: 'chars',
    empty: '(empty)',
    ready: 'Ready.',
    nameRequired: 'Name is required.',
    qnaEmailRequired: 'Use your QNA work email, like name@qna.org.qa',
    resetConfirm: 'Reset all fields?',
    uploadFailed: 'Upload failed',
    exportFailed: 'Export failed',
    copyFailed: 'Copy failed',
    copyBlockedHttp: 'Chrome blocks direct Copy Post on the internal HTTP IP. Right-click the opened image and choose Copy image, or use Export PNG.',
    copyFallbackTitle: 'Copy Post from internal IP',
    copyFallbackHelp: 'Right-click the image and choose Copy image. Automatic copy works from the HTTPS address.',
    close: 'Close',
    ok: 'OK',
    exportReadyTitle: 'Export is ready',
    exportReadyHelp: 'If Chrome did not ask where to save, click the button below.',
    exportPreviewHelp: 'Right-click each preview and choose Save image as. Main post appears first, then image-only posts.',
    downloadPng: 'Download PNG',
    downloadZip: 'Download ZIP',
    downloadAllPngs: 'Download next PNG',
    downloadDone: 'All PNGs downloaded'
    ,noExports: 'No exports yet.'
    ,archiveLoadFailed: 'Could not load archive.'
    ,logoVariant: 'QNA Logo color'
    ,logoAnabi: 'Anabi'
    ,logoWhite: 'White'
    ,logoGray: 'Gray'
    ,qnaLogoVisibility: 'Show / Hide QNA logo'
    ,templateDisabledTitle: 'Editing not allowed'
    ,templateDisabledLine1: 'This post uses a template the administrator has disabled for your section.'
    ,templateDisabledLine2: 'It cannot be opened for editing. Please contact the system administrator if you need it.'
    ,qnaLogoShow: 'Show'
    ,qnaLogoHide: 'Hide'
    ,t2Text: 'Subtitle Text'
    ,t2Placeholder: 'Subtitle'
    ,t2YOffset: 'Vertical alignment of Subtitle'
    ,t2Hide: 'Hide Subtitle'
    ,defaultTextSize: 'Default Size 13'
    ,logoEditor: 'Design Studio'
    ,swimmingLogosEffect: '✨ QND 2026'
    ,superQnaGame: '🎮 Super QNA Adventure'
    ,pwaInstallButton: '📥 Install App'
    ,pwaInstallTitle: 'Install QNA Post Editor as a desktop app'
    ,pwaInstallHint: 'To install the app on your desktop:\n1. Click the install icon in the browser address bar\nor\n2. Open the browser menu ➔ More tools ➔ Install app.'
    ,lastSystemUpdate: 'Last System update:'
    ,imageUnavailable: 'Image not available'
    ,contentLanguage: 'Text language (LTR)'
    ,contentLanguageHint: 'direction of the post text (LTR)'
    ,logosPanelTitle: '🏛️ Logos / Ministries / Other'
    ,chooseCategory: 'Choose category...'
    ,chooseGovLogo: 'Choose logo...'
    ,amirOfficialPhotoTitle: '👑 Amir · PM · Defence'
    ,amirOfficialPhotoTitleAmirOnly: '👑 The Amir — official photo'
    ,amirOfficialPhotoTitleMinisters: '🖼️ PM · Defence'
    ,applyAmirOfficialPhoto: 'Insert Amir Official Photo'
    ,insertOfficialPortrait: 'Insert'
    ,amirOfficialPhotoActive: '✓ Active'
    ,officialPhotosTitle: '🖼️ Official Photos'
    ,chooseOfficialPhoto: 'Choose official photo...'
    ,officialPhotoActive: '✓ Active'
    ,officialPhotoQualityHint: 'High-resolution official photo'
    ,portraitsPanelTitle: '🧑 Officials and leaders'
    ,choosePortraitCountry: 'Choose country...'
    ,choosePortrait: 'Choose the official...'
    ,imageLayoutTitle: 'Image display format:'
    ,logoLayout: 'Logo format'
    ,defaultLayout: 'Default format'
    ,websiteSidesTitle: 'Photo order:'
    ,websiteSidesRtl: 'Right to left'
    ,websiteSidesLtr: 'Left to right'
    ,betaNotice: 'The post editor is still in its beta stage'
    ,welcome: 'Welcome'
    ,callerPanelTitle: 'Second party:'
    ,callerT1: 'Title'
    ,callerT2: 'Name'
    ,callerT3: 'Official position'
    ,headlinePlaceholder: 'Write the main headline here...'
    ,confirmContinue: 'Confirm and continue'
    ,signOutNewUser: 'Sign out / register a new user'
    ,alertCropped: 'Parts of the image are not visible'
    ,alertLowHeight: 'Image height is low · please review the settings'
    ,alertCenterMode: 'Vertical centering mode is on<br>Please use this option as a last resort<br>when people are in shot and the image cannot be cropped'
    ,alertLogoProcessing: 'Processing<br>the logo'
    ,progressProcessing: 'Processing and saving'
    ,progressUploading: 'Uploading the image'
    ,centerImageVertically: 'Center image vertically'
    ,lineSpacing: 'Line spacing'
    ,modalWarningTitle: 'Warning!'
    ,modalLowHeightLine1: 'Image height is low · the image was cropped on both sides'
    ,modalLowHeightLine2: 'Please review and adjust the image settings before exporting'
    ,modalLowHeightLine3: 'Move the image horizontally or vertically, or change the frame height'
    ,modalCroppedSides: 'The image is cropped on both sides'
    ,modalReviewedExport: 'Reviewed / export'
    ,modalReturnToEdit: 'Do not export · return to editing'
    ,modalLowHeightShort: 'Image height is low'
    ,modalEmptySpaceBelow: 'Empty space was left below the image'
    ,modalAdjustOrReplace: 'Please adjust the image settings appropriately, or replace the image'
    ,modalBigGap: 'There is a large gap between the bottom of the image and the subtitle'
    ,modalCannotExport: 'The post cannot be saved or exported!'
    ,modalAdjustOrReplaceShort: 'Please adjust the image appropriately, or replace it'
    ,modalCheckImageSettings: 'Please check the image settings'
    ,dailyConfirmTitle: 'Confirm user details'
    ,dailyConfirmGreeting: 'Hello,'
    ,dailyConfirmNote: 'This confirmation appears once a day, after 7:00 am'
    ,fieldName: 'Name:'
    ,fieldEmail: 'Email:'
    ,logoProcessing: 'Centering and resizing the logo...'
    ,logoProcessDone: '✓ Logo centered and resized to Full HD'
    ,logoProcessFailed: 'Logo processing failed'
    ,logoContentNotFound: 'No logo content was found inside the image.'
    ,logoProcessError: 'An error occurred while processing the logo.'
    ,defaultLayoutEnabled: 'Default format enabled'
    ,archiveLoaded: '✓ Post loaded from the archive'
    ,imageCenteredIn: '✓ Image centered vertically within'
    ,notRegistered: 'Not registered'
    ,inactivityTitle: 'Inactivity notice'
    ,inactivityBody: 'You have been inactive for a while. You can create a new post or open Posts Archive Desk or Infographics Archive Desk.'
    ,inactivityCurrentUser: 'Currently registered user:'
    ,inactivityEnterName: 'Enter the user name:'
    ,inactivityArchive: 'Posts Archive Desk'
    ,inactivityInfographicsArchive: 'Infographics Archive Desk'
    ,inactivityNewDesign: 'New Post'
    ,inactivityNewInfographic: 'New Infographic'
    ,emailPlaceholder: 'Email address'
    ,archiveEditTitle: 'Edit this post'
    ,archiveViewTitle: 'View the full image'
    ,archiveDeleteTitle: 'Delete this post'
    ,callerT1Placeholder: 'His Excellency'
    ,callerT2Placeholder: 'Full name'
    ,callerT3Placeholder: 'Official position and country'
    ,openArchivePageText: 'Posts Archive Desk'
    ,openInfographicsArchivePageText: 'Infographics Archive Desk'
    ,openVideoArchivePageText: 'Video Archive Desk' // v3.14.171 (Hasan: archive names in the English interface)
    ,openWebsiteArchivePageText: 'Website Archive'
  },
  ar: {
    template: 'قوالب المنشورات:',
    infographicsLabel: 'الانفوجرافيك:',
    identityTitle: 'بيانات المستخدم',
    identitySubtitle: 'اختر اسمك من القائمة المعتمدة. كلمة المرور مطلوبة للمدير فقط. أضف البريد الرسمي عند التسجيل لأول مرة فقط.',
    name: 'الاسم',
    namePlaceholder: 'الاسم',
    chooseFixedName: 'اختر اسمك',
    selectedName: 'تم اختيار:',
    noneSelected: 'لم يتم الاختيار',
    workEmail: 'البريد الرسمي (للتسجيل فقط)',
    password: 'كلمة المرور',
    passwordPlaceholder: 'كلمة المرور',
    passwordRequired: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.',
    identityEmailHint: 'البريد الرسمي مطلوب فقط عند التسجيل لأول مرة. المستخدمون المسجلون في نسخة المكتب يمكنهم المتابعة باختيار الاسم.',
    fixedNameRequired: 'يرجى اختيار الاسم من القائمة المعتمدة.',
    qnaEmailInvalid: 'إذا أضفت البريد، استخدم البريد الرسمي في قنا مثل name@qna.org.qa',
    signedInAs: 'مسجل الدخول',
    signOut: 'تسجيل الخروج',
    continue: 'متابعة',
    xPostLink: 'رابط منشور X',
    xPostHint: 'استيراد النص والصورة',
    import: 'استيراد',
    photo: 'الصورة',
    photoHint: 'اسحب، الصق، أو اضغط',
    logoPhoto: 'الشعار',
    logoPhotoHint: 'اقتراح، اختيار، لصق، أو رفع',
    dropImage: 'ضع صورة واحدة أو أكثر',
    dropImageHint: 'أو اضغط للاختيار · أو الصق من الحافظة',
    dropLogo: 'ضع شعارا مخصصا هنا',
    dropLogoHint: 'أو اختر شعارا مقترحا بالأسفل',
    chooseLogo: 'اختر شعارا آخر',
    chooseLogoPlaceholder: 'اختر الشعار...',
    useSuggestedLogo: 'استخدم الشعار المقترح',
    suggestedLogo: 'المقترح:',
    noLogoSuggestion: 'لا يوجد اقتراح شعار بعد',
    customLogoHint: 'للشعار المخصص، الصقه أو اسحبه في مربع الصورة أعلاه.',
    remove: '✕ حذف الصور / ة',
    photoHeight: 'ارتفاع الإطار',
    imageFullSize: 'إظهار الصورة كاملة',
    imagePosition: 'تحريك الصورة عموديا',
    imagePositionX: 'تحريك الصورة أفقياً',
    left: 'يسار',
    right: 'يمين',
    mainboxPosition: 'تحريك مجموعة النص عموديا',
    up40: 'أعلى 40',
    positionReset: 'إعادة',
    down40: 'أسفل 40',
    top: 'أعلى',
    center: 'وسط',
    bottom: 'أسفل',
    picSize: 'مساحة الصورة',
    headline: 'العنوان الرئيسي',
    textGap: 'المسافة بين الصورة والنص',
    textSize: 'مقاس الرئيسي',
    headlineYOffset: 'تحريك النص الرئيسي عمودياً',
    t2Size: 'مقاس التمهيدي',
    date: 'التاريخ',
    today: 'اليوم',
    archive: 'الأرشيف',
    refresh: 'تحديث',
    livePreview: 'المعاينة المباشرة · 1080 × 1350',
    copyPost: 'نسخ البوست · تجريبي',
    reset: 'تفريغ الحقول / منشور جديد',
    adminMonitor: '📊 لوحة تحكم الإدارة',
    exportPng: 'تصدير تجريبي · server Puppeteer',
    exportLocalPng: 'تصدير · تجريبي · client-side <canvas>',
    newExportMethods: 'طرق تصدير جديدة (تجريبي)',
    exportMethod1: 'تصدير / حفظ',
    experimentalExportTitle: 'تصدير تجريبي',
    exportMethod2: 'الطريقة ٢ · أصلية (بدون مكتبة)',
    exportMethod3: 'الطريقة ٣ · الخادم v2',
    exportMethod4: 'الطريقة ٤ · snapDOM',
    exportMethod5: 'الطريقة ٥ · html2canvas',
    exportMethod6: 'الطريقة ٦ · html-to-image',
    exportMethod7: 'الطريقة ٧ · الخادم Playwright',
    exportMethod8: 'الطريقة ٨ · لقطة موثّقة ✓',
    chars: 'حرف',
    empty: '(فارغ)',
    ready: 'جاهز.',
    nameRequired: 'الاسم مطلوب.',
    qnaEmailRequired: 'استخدم البريد الرسمي في قنا مثل name@qna.org.qa',
    resetConfirm: 'إعادة ضبط كل الحقول؟',
    uploadFailed: 'فشل رفع الصورة',
    exportFailed: 'فشل التصدير',
    copyFailed: 'فشل النسخ',
    copyBlockedHttp: 'Chrome يمنع نسخ البوست مباشرة على رابط IP الداخلي. اضغط بالزر الأيمن على الصورة واختر نسخ الصورة، أو استخدم تصدير PNG.',
    copyFallbackTitle: 'نسخ البوست من الرابط الداخلي',
    copyFallbackHelp: 'اضغط بالزر الأيمن على الصورة واختر نسخ الصورة. النسخ التلقائي يعمل من رابط HTTPS.',
    close: 'إغلاق',
    ok: 'موافق',
    exportReadyTitle: 'التصدير جاهز',
    exportReadyHelp: 'إذا لم يسألك Chrome عن مكان الحفظ، اضغط الزر بالأسفل.',
    exportPreviewHelp: 'اضغط بالزر الأيمن على كل معاينة واختر حفظ الصورة باسم. المنشور الرئيسي يظهر أولا، ثم منشورات الصور فقط.',
    downloadPng: 'تحميل PNG',
    downloadZip: 'تحميل ZIP',
    downloadAllPngs: 'تحميل PNG التالي',
    downloadDone: 'تم تحميل كل ملفات PNG'
    ,noExports: 'لا توجد صادرات بعد.'
    ,archiveLoadFailed: 'تعذر تحميل الأرشيف.'
    ,logoVariant: 'لون شعار قنا'
    ,logoAnabi: 'عنابي'
    ,logoWhite: 'أبيض'
    ,logoGray: 'رمادي'
    ,qnaLogoVisibility: 'إظهار / إخفاء شعار قنا'
    ,templateDisabledTitle: 'غير مسموح بالتعديل'
    ,templateDisabledLine1: 'هذا المنشور يستخدم قالباً تم تعطيله لقسمك من قبل مدير النظام.'
    ,templateDisabledLine2: 'لا يمكن فتح هذا المنشور للتعديل. يرجى التواصل مع مدير النظام إذا كنت بحاجة إليه.'
    ,qnaLogoShow: 'إظهار'
    ,qnaLogoHide: 'إخفاء'
    ,t2Text: 'التمهيدي'
    ,t2Placeholder: 'التمهيدي'
    ,t2YOffset: 'محاذاة النص التمهيدي عمودياً'
    ,t2Hide: 'إخفاء التمهيدي'
    ,defaultTextSize: 'المقاس الافتراضي 13'
    ,logoEditor: 'استوديو التصميم (Design Studio)'
    ,swimmingLogosEffect: '✨ QND 2026'
    ,superQnaGame: '🎮 Super QNA Adventure'
    ,pwaInstallButton: '📥 تثبيت التطبيق'
    ,pwaInstallTitle: 'تثبيت محرر منشورات قنا كتطبيق على سطح المكتب'
    ,pwaInstallHint: 'لتثبيت التطبيق على سطح المكتب:\n1. اضغط على أيقونة التثبيت في شريط عنوان المتصفح\nأو\n2. افتح قائمة المتصفح ➔ المزيد من الأدوات ➔ تثبيت التطبيق.'
    ,lastSystemUpdate: 'آخر تحديث للنظام:'
    ,imageUnavailable: 'الصورة غير متوفرة'
    ,contentLanguage: 'لغة النص (LTR)'
    ,contentLanguageHint: 'اتجاه نص المنشور (LTR)'
    ,logosPanelTitle: '🏛️ الشعارات / الوزارات / أخرى'
    ,chooseCategory: 'اختر التصنيف...'
    ,chooseGovLogo: 'اختر الشعار...'
    ,amirOfficialPhotoTitle: '👑 الأمير · معاليه · وزير الدفاع'
    ,amirOfficialPhotoTitleAmirOnly: '👑 الصورة الرسمية لسمو الأمير'
    ,amirOfficialPhotoTitleMinisters: '🖼️ معاليه · وزير الدفاع'
    ,applyAmirOfficialPhoto: 'إدراج الصورة الرسمية لسمو الأمير'
    ,insertOfficialPortrait: 'إدراج'
    ,amirOfficialPhotoActive: '✓ مفعلة'
    ,officialPhotosTitle: '🖼️ الصور الرسمية'
    ,chooseOfficialPhoto: 'اختر الصورة الرسمية...'
    ,officialPhotoActive: '✓ مفعلة'
    ,officialPhotoQualityHint: 'صورة رسمية عالية الدقة'
    ,portraitsPanelTitle: '🧑 مسؤولون وقادة'
    ,choosePortraitCountry: 'اختر الدولة...'
    ,choosePortrait: 'اختر المسؤول...'
    ,imageLayoutTitle: 'تنسيق عرض الصورة:'
    ,logoLayout: 'تنسيق الشعارات'
    ,defaultLayout: 'التنسيق الافتراضي'
    ,websiteSidesTitle: 'اتجاه الصور:'
    ,websiteSidesRtl: 'من اليمين لليسار'
    ,websiteSidesLtr: 'من اليسار لليمين'
    ,betaNotice: 'برنامج تحرير المنشورات (البوستات) مازال في المرحلة التجريبية'
    ,welcome: 'مرحبا'
    ,callerPanelTitle: 'الطرف الثاني :'
    ,callerT1: 'اللقب'
    ,callerT2: 'الاسم'
    ,callerT3: 'الصفة الرسمية'
    ,headlinePlaceholder: 'اكتب العنوان الرئيسي هنا...'
    ,confirmContinue: 'تأكيد ومتابعة'
    ,signOutNewUser: 'تسجيل الخروج / تسجيل مستخدم جديد'
    ,alertCropped: 'يوجد أجزاء غير مرئية من الصورة'
    ,alertLowHeight: 'الصورة قليلة الارتفاع .. يرجى مراجعة الاعدادات ..'
    ,alertCenterMode: 'تم تفعيل وضع "توسيط الصورة عموديًا"<br>يرجى استخدام هذا الخيار كحل أخير ..<br>في حالة وجود أشخاص وعدم إمكانية قطع الصورة'
    ,alertLogoProcessing: 'جاري معالجة<br>الشعار / اللوجو'
    ,progressProcessing: 'جاري المعالجة والحفظ'
    ,progressUploading: 'جاري رفع الصورة'
    ,centerImageVertically: 'توسيط الصورة عمودياً'
    ,lineSpacing: 'المسافة بين الأسطر'
    ,callerXOffset: 'تحريك اسم وصفة الطرف الثاني أفقيا'
    ,qnaLogoXOffset: 'تحريك شعار قنا أفقياً'
    ,modalWarningTitle: 'تنبيه !'
    ,modalLowHeightLine1: 'الصورة قليلة الارتفاع .. تم قطع الصورة من الجانبين'
    ,modalLowHeightLine2: 'يرجى مراجعة وتعديل إعدادات الصورة قبل التصدير'
    ,modalLowHeightLine3: 'استخدم تحريك الصورة أفقيًا أو عموديًا .. أو تغيير ارتفاع الإطار'
    ,modalCroppedSides: 'الصورة مقطوعة من الجانبين ،،'
    ,modalReviewedExport: 'تمت المراجعة / تصدير'
    ,modalReturnToEdit: 'عدم التصدير .. العودة إلى وضع التحرير'
    ,modalLowHeightShort: 'الصورة قليلة الارتفاع ..'
    ,modalEmptySpaceBelow: 'تم ترك مساحة فارغة أسفل الصورة ..'
    ,modalAdjustOrReplace: 'يرجى ضبط اعدادات الصورة بشكل مناسب ، أو استبدالها'
    ,modalBigGap: 'يوجد فراغ كبير بين أسفل الصورة والعنوان التمهيدي ..'
    ,modalCannotExport: 'لا يمكن حفظ أو تصدير المنشور !!'
    ,modalAdjustOrReplaceShort: 'يرجى ضبط الصورة بشكل مناسب .. أو استبدالها'
    ,modalCheckImageSettings: 'يرجى التأكد من إعدادات الصورة'
    ,dailyConfirmTitle: 'تأكيد بيانات المستخدم ..'
    ,dailyConfirmGreeting: 'السلام عليكم ورحمة الله،'
    ,dailyConfirmNote: 'سيظهر هذا التأكيد مرة واحدة يومياً بعد الساعة 7:00 صباحاً'
    ,fieldName: 'الاسم:'
    ,fieldEmail: 'البريد الإلكتروني:'
    ,logoProcessing: 'جاري تعديل الشعار وتوسيطه...'
    ,logoProcessDone: '✓ تم تعديل الشعار وتوسيطه بمقاس Full HD بنجاح!'
    ,logoProcessFailed: 'فشل تعديل الشعار'
    ,logoContentNotFound: 'لم يتم العثور على محتوى الشعار داخل الصورة.'
    ,logoProcessError: 'حدث خطأ أثناء تعديل الشعار.'
    ,defaultLayoutEnabled: 'تم تفعيل التنسيق الافتراضي'
    ,archiveLoaded: '✓ تم تحميل المنشور من الأرشيف بنجاح'
    ,imageCenteredIn: '✓ تم توسيط الصورة عمودياً داخل مساحة'
    ,notRegistered: 'غير مسجل'
    ,inactivityTitle: 'تنبيه عدم النشاط'
    ,inactivityBody: 'لقد كنت غير نشط لفترة من الوقت. يمكنك بدء منشور "بوست" جديد أو فتح ارشيف المنشورات "البوستات" Desk أو ارشيف الانفوجرافيك Desk.'
    ,inactivityCurrentUser: 'المستخدم الحالي المسجل:'
    ,inactivityEnterName: 'ادخال اسم المستخدم :'
    ,inactivityArchive: 'ارشيف المنشورات "البوستات" Desk'
    ,inactivityInfographicsArchive: 'ارشيف الانفوجرافيك Desk'
    ,inactivityNewDesign: 'منشور "بوست" جديد'
    ,inactivityNewInfographic: 'إنفوجرافيك جديد'
    ,emailPlaceholder: 'البريد الالكتروني'
    ,archiveEditTitle: 'تعديل هذا المنشور'
    ,archiveViewTitle: 'عرض الصورة الكاملة'
    ,archiveDeleteTitle: 'حذف المنشور'
    ,callerT1Placeholder: 'دولة السيد'
    ,callerT2Placeholder: 'محمد شهباز شريف'
    ,callerT3Placeholder: 'رئيس وزراء جمهورية باكستان الإسلامية'
    ,openArchivePageText: 'ارشيف المنشورات "البوستات" Desk'
    ,openInfographicsArchivePageText: 'ارشيف الانفوجرافيك Desk'
    ,openVideoArchivePageText: 'أرشيف الفيديو Desk' // v3.14.171
    ,openWebsiteArchivePageText: 'ارشيف الموقع'
  }
};

function t(key) {
  return (I18N[uiLang] && I18N[uiLang][key]) || I18N.en[key] || key;
}

// Everything the post has to redo when the content language changes. Shared by
// the toggle itself and by the interface-language rule that can override it.
let contentToggleInstalled = false;
function onContentLanguageChanged(nextLang) {
  // An untouched default subtitle is ours, so it follows the language; one the
  // editor typed is theirs and is left alone.
  const nextT2 = window.QNA.syncDefaultSubtitleLanguage(nextLang);
  if (nextT2 !== null && typeof setT2State === 'function') setT2State(nextT2);
  // Refresh template options when content language changes
  if (typeof renderTemplateOptions === 'function') renderTemplateOptions();
  // Restore call template UI if active
  if (window.QNA && typeof window.QNA.syncCallTemplatesUiOnLanguageChange === 'function') {
    window.QNA.syncCallTemplatesUiOnLanguageChange(state, uiLang, nextLang);
  }
  // If active template is generated, synchronize fields and editor panel to new language
  if (typeof activeTemplateMeta !== 'undefined' && activeTemplateMeta && activeTemplateMeta.variant === 'generated') {
    if (window.QNA && typeof window.QNA.syncGeneratedFieldsOnLanguageChange === 'function') {
      window.QNA.syncGeneratedFieldsOnLanguageChange(activeTemplateMeta, nextLang, syncPreview);
    } else {
      import('/sos-qna-editor/public/js/generated-template/sync-generated-fields-on-language-change.js?v=20261016_amir_x_ltr_1')
        .then(({ syncGeneratedFieldsOnLanguageChange }) => {
          syncGeneratedFieldsOnLanguageChange(activeTemplateMeta, nextLang, syncPreview);
        })
        .catch(err => console.error('Failed to sync generated fields on language change:', err));
    }
  }
  // v3.14.105 — the main-text minimum may differ by language (Doha Forum LTR 6 pt, Arabic 10 pt): re-clamp the size
  // and the slider's lowest stop for the new language.
  if (typeof setTextSize === 'function') setTextSize(state.textSize);
  // applyDateState regenerates the printed date in the new language and calls
  // syncPreview itself, so the whole post follows in one step.
  if (typeof applyDateState === 'function') applyDateState();
  else if (typeof syncPreview === 'function') syncPreview();
  if (window.QNA && typeof window.QNA.switchFixedInfographicLanguage === 'function') {
    window.QNA.switchFixedInfographicLanguage(state, nextLang);
  }
  if (window.QNA && typeof window.QNA.switchGeneralInfographicLanguage === 'function') {
    window.QNA.switchGeneralInfographicLanguage(state, nextLang);
  }
}
if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.onContentLanguageChanged = onContentLanguageChanged;
}

function applyLanguage(lang = uiLang) {
  uiLang = lang === 'ar' ? 'ar' : 'en';
  localStorage.setItem('qnaEditorLang', uiLang);
  document.documentElement.lang = uiLang;
  document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('ui-ar', uiLang === 'ar');
  document.body.classList.toggle('ui-en', uiLang === 'en');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  // A few strings carry their own line breaks (the multi-line preview alerts),
  // so they are applied as markup rather than text. The value still comes from
  // the same I18N table - only the assignment differs.
  // Containers that were authored RTL-only: their direction follows the
  // interface language, not the post text.
  document.querySelectorAll('[data-ui-dir]').forEach(el => {
    el.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  // A generated template's panel preserves whatever text the editor typed or pasted across UI language switches.
  // Harvest any live DOM values and ensure pendingGeneratedFields is armed so nothing is wiped.
  if (typeof activeTemplateMeta !== 'undefined' && activeTemplateMeta
    && activeTemplateMeta.variant === 'generated'
    && window.QNA) {
    const generatedSection = document.getElementById('generatedFieldsSection');
    let currentVals = window.QNA.getGeneratedFieldValuesForArchive ? (window.QNA.getGeneratedFieldValuesForArchive() || {}) : {};
    if (generatedSection && typeof window.QNA.harvestGeneratedFieldDomValues === 'function') {
      window.QNA.harvestGeneratedFieldDomValues(generatedSection, currentVals);
    }
    if (window.QNA.pendingGeneratedFields) {
      window.QNA.pendingGeneratedFields.values = currentVals;
    }
    if (!contentToggleInstalled && typeof window.QNA.syncGeneratedFieldsOnLanguageChange === 'function') {
      window.QNA.syncGeneratedFieldsOnLanguageChange(activeTemplateMeta, uiLang === 'en' ? 'en' : 'ar', syncPreview);
    }
  }
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  // Tooltips follow the interface language too, so hover text never falls back
  // to whichever language the markup happened to be authored in.
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.dataset.i18nTitle);
  });
  document.querySelectorAll('[data-lang-choice]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.langChoice === uiLang);
  });
  // A chat window already on screen keeps its markup from install time, so its
  // fixed labels are retranslated here. Messages are never touched - they are
  // what people actually said.
  if (window.QNA.applyChatLanguage) window.QNA.applyChatLanguage();
  // The content-language toggle is an English-interface control. Hiding it also
  // forces content to Arabic, so nobody is left producing English posts with no
  // visible way to change it. The saved choice is preserved, not overwritten.
  if (window.QNA.applyUiLanguageToContentToggle && contentToggleInstalled) {
    window.QNA.applyUiLanguageToContentToggle(uiLang, onContentLanguageChanged);
  }
  renderTemplateOptions();
  renderLogoControls();
  renderSystemUpdateBadge();
  if (imageYVal) imageYVal.textContent = imageYLabel(state.imageY);
  const currentContentLang = window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : (uiLang === 'en' ? 'en' : 'ar');
  if (window.QNA && typeof window.QNA.applyContentLanguageToInputs === 'function') {
    window.QNA.applyContentLanguageToInputs(currentContentLang);
  }
  if (window.QNA && typeof window.QNA.syncCallTemplatesUiOnLanguageChange === 'function') {
    window.QNA.syncCallTemplatesUiOnLanguageChange(state, uiLang, currentContentLang);
  }
  if (window.QNA && typeof window.QNA.switchFixedInfographicLanguage === 'function') {
    window.QNA.switchFixedInfographicLanguage(state, uiLang);
  }
  if (window.QNA && typeof window.QNA.switchGeneralInfographicLanguage === 'function') {
    window.QNA.switchGeneralInfographicLanguage(state, currentContentLang);
  }
}

function setupLanguageSwitcher() {
  window.QNA = window.QNA || {};
  window.QNA.setUiLanguage = applyLanguage;
  window.QNA.applyLanguage = applyLanguage;

  document.querySelectorAll('[data-lang-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.QNA && typeof window.QNA.updateForeignLangUiState === 'function') {
        window.QNA.updateForeignLangUiState('');
      }
      // updateForeignLangUiState only clears the VISUAL foreign-language state.
      // The stored language must be cleared too, or applyLanguage() reads it back
      // and the post keeps its German / Spanish / French / Russian date under an
      // English interface.
      if (window.QNA && typeof window.QNA.clearForeignContentLanguageOnUiChoice === 'function') {
        window.QNA.clearForeignContentLanguageOnUiChoice(btn.dataset.langChoice, onContentLanguageChanged);
      }
      applyLanguage(btn.dataset.langChoice);
    });
  });
  applyLanguage(uiLang);
}

// ---- System version + last update badge ----
let systemVersionInfo = null;

function renderSystemUpdateBadge() {
  const badge = $('systemUpdateBadge');
  if (!badge || !systemVersionInfo) return;
  const formatted = window.QNA.formatLastSystemUpdate
    ? window.QNA.formatLastSystemUpdate(systemVersionInfo.updatedAt, uiLang)
    : '';
  if (!formatted) return;
  badge.textContent = `${t('lastSystemUpdate')} ${formatted}`;
  badge.hidden = false;
  const versionEl = $('brandVersion');
  if (versionEl && systemVersionInfo.version) {
    // Always three components. The formatter pads a two-part value rather than the source
    // being trusted to carry one, so historic versions render consistently too.
    versionEl.textContent = `v${window.QNA && window.QNA.formatVersionDisplay
      ? window.QNA.formatVersionDisplay(systemVersionInfo.version)
      : systemVersionInfo.version}`;
  }
}

async function loadSystemVersionInfo() {
  try {
    const versionEl = $('brandVersion');
    if (versionEl && versionEl.dataset && versionEl.dataset.bootVersion) {
      systemVersionInfo = {
        version: versionEl.dataset.bootVersion,
        updatedAt: versionEl.dataset.bootUpdatedAt || ''
      };
      renderSystemUpdateBadge();
      return;
    }
    // v3.13.39 — the badge needs only version + updatedAt: /api/version-lite (≈80 bytes, not 195 KB).
    const res = await fetch('/api/version-lite', { cache: 'no-store' });
    if (!res.ok) return;
    systemVersionInfo = await res.json();
    renderSystemUpdateBadge();
  } catch (_) { /* badge is optional; never block the editor */ }
}

// ---- State ----
const state = {
  template: 'new-templates-51-general-intl',     // current template id — عام / دولي is the default
  imageUrl: '',         // server URL of uploaded image (e.g. /uploads/abc.jpg)
  imageWidth: 0,
  imageHeight: 0,
  imageAspectRatio: 0,
  photoBaseHeight: 655,
  picScale: 100,
  imageY: 0,
  imageX: 50,
  mainboxY: 0,
  textGap: 50,
  textSize: 13,
  headlineYOffset: 0,  // Manual vertical offset of main headline text in px
  t2Size: 45,
  headline: '',
  date: '',             // formatted Arabic string sent to template
  dateOffset: 0,        // 0 = today
  pickedDate: null,     // YYYY-MM-DD if user used date input
  photoHeight: 655,     // unscaled image-frame height in px (top edge fixed)
  frameColor: '#ffffff', // «الأمير ومعاليه» image-frame colour (border + backing)
  frameOffsetY: 0,      // px the whole image frame moves from its designed top of 174
  logoVariant: 'anabi', // logo color ('anabi' or 'white')
  t2: '',  // T2 Text — placeholder is handled via HTML placeholder attribute
  logoMode: false,      // Logo layout mode (white background + shifted + feathered)
  hasShownLogoModalForCurrent: false, // To prevent duplicate modal pops on the same image
  imageFormatVerified: false,
  imageFormatKind: '',
  isLowHeightImage: false,
  lowHeightRawFrameHeight: 0,
  pendingLowHeightWarning: false,
  lowHeightWarningShownForUrl: '',
  headlinePlatformYOffset: 7, // Windows/PC-only default main text correction
  t2YOffset: 0,         // Vertical offset of T2 text in pt
  isLogoVariantManuallySet: false, // Flag to track if user manually clicked a logo variant button
  t2Hide: false,        // Flag to hide T2 text and background
  imageFit: 'cover',    // اتصال الأمير — 'contain' when إظهار الصورة كاملة is active
  exImageFit: 'cover',  // اتصال معاليه — its own fit flag
  callT1: '',           // اتصال الأمير — اللقب
  callT2: '',           // اتصال الأمير — الاسم
  callT3: '',           // اتصال الأمير — الصفة الرسمية
  exT1: '',             // اتصال معاليه — اللقب
  exT2: '',             // اتصال معاليه — الاسم
  exT3: '',             // اتصال معاليه — الصفة الرسمية
  callLineHeight: 1.4,  // اتصال الأمير — المسافة بين الأسطر (was 1.3, the PSD auto-leading; the lines read too tight)
  exLineHeight: 1.4,    // اتصال معاليه — same default, so both templates match
  callerXOffset: 0,     // اتصال الأمير — الإزاحة الأفقية لأسماء المتصل (-30px to +30px)
  exCallerXOffset: 0,   // اتصال معاليه — الإزاحة الأفقية لأسماء المتصل (-30px to +30px)
  qnaLogoXOffset: 0,    // تحريك شعار قنا أفقياً (-50px to +50px)
  qnaLogoHide: false    // إخفاء شعار قنا (51 templates only — the mark is an element there)
};
window.state = state;

const LOW_HEIGHT_LAYOUT_HEIGHT = 692;

const templateRules = {
  imageLeft: 17,
  imageTop: 179,
  imageWidth: 1045,
  photoHeightDefault: 655,
  photoHeightMin: 300,
  photoHeightMax: 900,
  picScaleMin: 100,
  picScaleMax: 200,
  headlineGap: 50,
  headlineGapMin: 10,
  headlineGapMax: 250,
  autoHeightFromImage: true
};
const imageOnlySafeFrame = {
  top: 195,
  bottom: 1155,
  minScale: 50
};

// ---- Post date formatting ----
// Moved to public/js/format-post-date.js so the Arabic and English day/month
// names live in one place. The Arabic wording still mirrors the original
// Bot_Prepare.jsx exactly.
function dateFromOffset(offset) {
  const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Qatar' }));
  d.setDate(d.getDate() + offset);
  return d;
}
function ymd(d) {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

// ---- Push state into the preview iframe ----
function syncPreview() {
  if (typeof window.QNA?.renderWebsiteSidesButtons === 'function') window.QNA.renderWebsiteSidesButtons(); // v3.14.269
  if (typeof window.QNA?.syncPostPhotoAdvice === 'function') window.QNA.syncPostPhotoAdvice();
  if (typeof window.QNA?.scheduleTextTemplateAdvice === 'function') window.QNA.scheduleTextTemplateAdvice();
  if (window.QNA && typeof window.QNA.isInfographicTemplate === 'function' && window.QNA.isInfographicTemplate(state.template)) {
    if (typeof window.syncInfographicFrame === 'function') {
      window.syncInfographicFrame();
    }
    return;
  }
  if (state.logoMode) {
    state.logoVariant = (typeof getCurrent51Section === 'function' && getCurrent51Section() === 'gray') ? 'white' : 'anabi';
    document.querySelectorAll('[data-logo-variant]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.logoVariant === state.logoVariant);
    });
  } else if (typeof runLogoVariantAutoDetection === 'function') {
    runLogoVariantAutoDetection();
  }
  const win = previewFrame.contentWindow;
  if (!win || !win.QNA || typeof win.QNA.setAll !== 'function') return;
  // Direction is pushed before the field values: templates that measure and wrap
  // their own text (the 51 headline) must know which script they are laying out
  // before setAll hands them the text to lay out.
  if (typeof win.QNA.setContentLanguage === 'function') {
    win.QNA.setContentLanguage(window.QNA.getContentLanguage());
  }
  win.QNA.setAll({
    image: state.imageUrl,
    headline: state.headline,
    date: state.date,
    contentLang: window.QNA.getContentLanguage(),
    lang: window.QNA.getContentLanguage(),
    photoHeight: state.photoHeight,
    photoHeightManual: Boolean(state.photoHeightManual),
    picScale: state.picScale,
    imageY: state.imageY,
    imageX: state.imageX,
    mainboxY: state.mainboxY,
    textGap: state.textGap,
    textSize: state.textSize,
    headlineYOffset: state.headlineYOffset,
    t2Size: state.t2Size,
    logoVariant: state.logoVariant,
    t2: state.t2,
    section: (typeof getCurrent51Section === 'function') ? getCurrent51Section() : '',
    logoMode: state.logoMode,
    t2YOffset: state.t2YOffset,
    t2Hide: state.t2Hide,
    qnaLogoXOffset: state.qnaLogoXOffset,
    qnaLogoHide: state.qnaLogoHide,
    secondary: !!state.secondary || state.logoMode === 'secondary',
    // اتصال الأمير contributes its own fields (public/js/amir-call-post/)
    ...(window.QNA && typeof window.QNA.collectAmirCallPreviewPayload === 'function'
      ? window.QNA.collectAmirCallPreviewPayload(state)
      : {}),
    // اتصال معاليه contributes its own fields (public/js/excellency-call-post/)
    ...(window.QNA && typeof window.QNA.collectExcellencyPreviewPayload === 'function'
      ? window.QNA.collectExcellencyPreviewPayload(state)
      : {}),
    // «الأمير ومعاليه والعائلة الحاكمة» contributes its frame colour and offset
    // (public/js/amir-post/). Returns {} for every other template.
    ...(window.QNA && typeof window.QNA.collectAmirFramePayload === 'function'
      ? window.QNA.collectAmirFramePayload(state)
      : {}),
    ...(window.QNA && typeof window.QNA.collectAmirFrameDefaultWidthPayload === 'function' ? window.QNA.collectAmirFrameDefaultWidthPayload(state) : {}), // v3.14.56 hook
    // A generated template contributes the fields its own design declared. Returns {} for every
    // built-in template, so their payload is unchanged.
    ...(window.QNA && typeof window.QNA.collectGeneratedFieldsPayload === 'function'
      ? window.QNA.collectGeneratedFieldsPayload(activeTemplateMeta)
      : {})
  });
  if (typeof updateLogoLayoutToggleUI === 'function') {
    updateLogoLayoutToggleUI();
  }
  if (window.QNA && typeof window.QNA.applyUnAmirOfficialPhotoAvailability === 'function') {
    window.QNA.applyUnAmirOfficialPhotoAvailability(state.template);
  }
}

function isImageOnlyTemplate() {
  return activeTemplateMeta && activeTemplateMeta.variant === 'imageOnly';
}

function isLogoTemplate() {
  return activeTemplateMeta && activeTemplateMeta.variant === 'logoPost';
}

function applyTemplateUi() {
  if (window.QNA.isStatementPhotoOnlyTemplate(state.template) && state.logoMode !== 'secondary') state.logoMode = false;
  // The portrait picker belongs to the call templates only.
  if (window.QNA && typeof window.QNA.applyPortraitPickerAvailability === 'function') {
    window.QNA.applyPortraitPickerAvailability(state.template);
  }
  // Keep <body data-template> in sync first — the CSS that hides panels which do not
  // apply to a template keys off it, and must not depend on the rest of this function.
  if (window.QNA && typeof window.QNA.applyTemplateBodyAttribute === 'function') {
    window.QNA.applyTemplateBodyAttribute(state.template);
  }
  const isPhoneCall = state.template === 'phone-call-post';
  const defaultSizeButton = document.querySelector('[data-i18n="defaultTextSize"]');
  if (defaultSizeButton) {
    const size = (state.template === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(state.template) : state.template === 'un-news-blue')) ? 12 : 13;
    defaultSizeButton.dataset.textSize = String(size);
    defaultSizeButton.textContent = uiLang === 'ar' ? `المقاس الافتراضي ${size}` : `Default Size ${size}`;
  }
  const isStatementTemplate = Boolean(
    state.template === 'un-statement-portrait' ||
    state.template === 'un-statement-landscape' ||
    state.template === 'un-df-statement-portrait' ||
    state.template === 'un-df-statement-landscape' ||
    state.template === 'un-qnd-statement-portrait' ||
    state.template === 'un-qnd-statement-landscape' ||
    state.template === 'statements-post' ||
    state.template === 'statements-landscape-post' ||
    (activeTemplateMeta && activeTemplateMeta.variant === 'generated' && activeTemplateMeta.fields && Object.keys(activeTemplateMeta.fields).length > 0)
  );
  const headlineSection = $('headlineSection');
  if (headlineSection) headlineSection.classList.toggle('is-hidden', isImageOnlyTemplate() || isStatementTemplate);
  const logoControls = $('logoControls');
  if (logoControls) logoControls.hidden = !isLogoTemplate();
  document.querySelectorAll('[data-template-control="image-adjust"]').forEach(el => {
    el.hidden = isLogoTemplate() || state.logoMode;
  });

  // Toggle visibility of preview overlay sliders (for regular image posts only, hide on logo posts).
  // Exception: the Amir templates (قالب الأمير / رمادي) keep the X/Y/frame-height sliders visible
  // even in logo mode so editors can fine-tune centered logos. 51 templates are untouched.
  const amirSlidersException = window.QNA && typeof window.QNA.isAmirLogoCenteringTemplate === 'function'
    && window.QNA.isAmirLogoCenteringTemplate(state.template);
  const hideSliders = (isLogoTemplate() || state.logoMode) && !amirSlidersException;
  const sliderX = document.querySelector('.preview-slider-x-container');
  const sliderY = document.querySelector('.preview-slider-y-container');
  const sliderHeight = document.querySelector('.preview-slider-height-container');
  if (sliderX) sliderX.style.display = hideSliders ? 'none' : 'flex';
  const showSliderY = window.QNA && typeof window.QNA.supportsVerticalImageSlider === 'function'
    ? window.QNA.supportsVerticalImageSlider(state.template)
    : (!isPhoneCall);
  if (sliderY) sliderY.style.display = (hideSliders || !showSliderY) ? 'none' : 'flex';
  if (sliderHeight) sliderHeight.style.display = (hideSliders || isPhoneCall || window.QNA.isStatementPhotoOnlyTemplate(state.template)) ? 'none' : 'flex';

  applyImageScaleAvailability(activeTemplateMeta);
  // The box wraps all three QNA logo settings, so it follows the UNION of their
  // rules; each row inside still applies its own.
  if (window.QNA && typeof window.QNA.applyQnaLogoSettingsBoxAvailability === 'function') {
    window.QNA.applyQnaLogoSettingsBoxAvailability(activeTemplateMeta, state.template, state.logoMode);
  }
  applyLogoVariantAvailability(activeTemplateMeta, state.logoMode);
  applyT2InputAvailability(activeTemplateMeta);
  if (typeof applyTextGapAvailability === 'function') {
    applyTextGapAvailability(activeTemplateMeta);
  }
  if (typeof applyHeadlineYOffsetAvailability === 'function') {
    applyHeadlineYOffsetAvailability(activeTemplateMeta);
  }
  if (window.QNA && typeof window.QNA.applyQnaLogoXOffsetAvailability === 'function') {
    window.QNA.applyQnaLogoXOffsetAvailability(state.template);
  }
  document.querySelectorAll('[data-i18n="photo"]').forEach(el => {
    if (isPhoneCall) {
      el.textContent = uiLang === 'ar' ? 'صورة العلم' : 'Flag Image';
    } else {
      el.textContent = isLogoTemplate() ? t('logoPhoto') : t('photo');
    }
  });
  document.querySelectorAll('[data-i18n="photoHint"]').forEach(el => {
    el.textContent = isLogoTemplate() ? t('logoPhotoHint') : t('photoHint');
  });
  document.querySelectorAll('[data-i18n="dropImage"]').forEach(el => {
    if (isPhoneCall) {
      el.textContent = uiLang === 'ar' ? 'ضع صورة العلم' : 'Place flag image here';
    } else {
      el.textContent = isLogoTemplate() ? t('dropLogo') : t('dropImage');
    }
  });
  document.querySelectorAll('[data-i18n="dropImageHint"]').forEach(el => {
    el.textContent = isLogoTemplate() ? t('dropLogoHint') : t('dropImageHint');
  });
  renderMultiImageQueue();
  renderLogoControls();
  // The box wraps all three QNA logo settings, so it follows the UNION of their
  // rules; each row inside still applies its own.
  if (window.QNA && typeof window.QNA.applyQnaLogoSettingsBoxAvailability === 'function') {
    window.QNA.applyQnaLogoSettingsBoxAvailability(activeTemplateMeta, state.template, state.logoMode);
  }
  applyLogoVariantAvailability(activeTemplateMeta, state.logoMode);
  // Normalize the QNA logo variant to the options offered per 51 section:
  // gray → أبيض/رمادي only (عنابي maps to أبيض); colored → أبيض/عنابي only (رمادي maps to عنابي).
  if (typeof getCurrent51Section === 'function') {
    const current51Section = getCurrent51Section();
    if (current51Section === 'gray' && state.logoVariant === 'anabi') {
      setLogoVariantState('white');
    } else if (current51Section && current51Section !== 'gray' && state.logoVariant === 'gray') {
      setLogoVariantState('anabi');
    }
  }
  document.querySelectorAll('[data-logo-variant]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.logoVariant === state.logoVariant);
  });

  // All Call templates (اتصال الأمير / اتصال معاليه / اتصال رمادي): hide X-post import and government-logos
  const isAnyCall = (window.QNA && typeof window.QNA.isCallTemplate === 'function' && window.QNA.isCallTemplate(state.template))
    || (window.QNA && typeof window.QNA.isExcellencyCallTemplate === 'function' && window.QNA.isExcellencyCallTemplate(state.template))
    || state.template === 'phone-call-post'
    || state.template === 'amir-call-post'
    || state.template === 'excellency-call-post';

  const xPostInputEl = document.getElementById('xPostInput');
  const xPostSection = $('xPostSection') || (xPostInputEl ? xPostInputEl.closest('section') : null);
  if (xPostSection) xPostSection.style.display = (isAnyCall || window.QNA.isStatementPhotoOnlyTemplate(state.template)) ? 'none' : '';
  // v3.14.195: «رابط منشور X» at the bottom of the right panel on the 51 + QND templates.
  if (window.QNA && typeof window.QNA.applyXPostSectionPlace === 'function') window.QNA.applyXPostSectionPlace(state.template);
  if (typeof applyGovernmentLogosAvailability === 'function') {
    applyGovernmentLogosAvailability(state.template);
  } else {
    const governmentLogosSection = $('governmentLogosSection') || document.querySelector('.government-logos-section');
    if (governmentLogosSection) governmentLogosSection.style.display = (isAnyCall || state.template === 'un-ameer-post') ? 'none' : '';
  }
  if (window.QNA && typeof window.QNA.applyUnAmirOfficialPhotoAvailability === 'function') {
    window.QNA.applyUnAmirOfficialPhotoAvailability(state.template);
  }
  // QND 2026: Arabic only for now — LTR language buttons inactive while a QND template is open (v3.14.122).
  if (window.QNA && typeof window.QNA.applyQndLtrLanguageLock === 'function') {
    window.QNA.applyQndLtrLanguageLock(state.template);
  }
  if (window.QNA && typeof window.QNA.applyOfficialPhotosAvailability === 'function') {
    window.QNA.applyOfficialPhotosAvailability(state.template);
  }
  if (window.QNA && typeof window.QNA.applyLogoRemoverAvailability === 'function') {
    window.QNA.applyLogoRemoverAvailability(state.template);
  }
  if (window.QNA && typeof window.QNA.applyAiTextEditorAvailability === 'function') window.QNA.applyAiTextEditorAvailability(state.template);

  // Phone Call / Gray (اتصال / رمادي): the main headline field becomes the call
  // text with a taller box; other templates keep the standard headline field.
  const headlineLabel = document.querySelector('[data-i18n="headline"]');
  const headlineInput = $('headlineInput');
  const textSizeLabel = document.querySelector('[data-i18n="textSize"]');
  if (isPhoneCall) {
    if (headlineLabel) headlineLabel.textContent = uiLang === 'ar' ? 'نص الاتصال' : 'Call Text';
    if (headlineInput) {
      headlineInput.placeholder = uiLang === 'ar' ? 'اكتب نص الاتصال هنا...' : 'Write call text here...';
      headlineInput.rows = 6;
      headlineInput.style.minHeight = '140px';
    }
    if (textSizeLabel) textSizeLabel.textContent = uiLang === 'ar' ? 'مقاس الحرف لنص الاتصال' : 'Font size for call text';
  } else {
    if (headlineLabel) headlineLabel.textContent = uiLang === 'ar' ? 'العنوان الرئيسي' : 'Headline';
    if (headlineInput) {
      headlineInput.placeholder = uiLang === 'ar' ? 'اكتب العنوان الرئيسي هنا...' : 'Write headline here...';
      headlineInput.rows = 3;
      headlineInput.style.minHeight = '';
    }
    if (textSizeLabel) textSizeLabel.textContent = uiLang === 'ar' ? 'مقاس الرئيسي' : 'Text size';
  }

  updateLowHeightLayoutOption();

  if (window.QNA && typeof window.QNA.applyCallFieldsAvailability === 'function') {
    window.QNA.applyCallFieldsAvailability(state.template, uiLang);
  }
  if (window.QNA && typeof window.QNA.applyExcellencyFieldsAvailability === 'function') {
    window.QNA.applyExcellencyFieldsAvailability(state.template, uiLang);
  }
  // After both call functions above, which re-add `multiple` for every template not theirs.
  if (window.QNA && typeof window.QNA.applyStatementSingleImage === 'function') {
    window.QNA.applyStatementSingleImage(state.template, uiLang);
  }
  // Each call template owns its editor UI. Called LAST and neither throws, so they can
  // neither skip nor break anything above.
  if (window.QNA && typeof window.QNA.applyAmirCallEditorUi === 'function') {
    window.QNA.applyAmirCallEditorUi(state, activeTemplateMeta, uiLang);
  }
  if (window.QNA && typeof window.QNA.applyExcellencyEditorUi === 'function') {
    window.QNA.applyExcellencyEditorUi(state, activeTemplateMeta, uiLang);
  }
  if (window.QNA && typeof window.QNA.applyInfographicsControlsAvailability === 'function') {
    window.QNA.applyInfographicsControlsAvailability(state.template, uiLang);
  }
}

function setEditorWelcome(name) {
  const el = $('editorWelcome');
  const email = editorProfile && editorProfile.email ? ` · ${editorProfile.email}` : '';
  // The admin link is provided by the styled #adminMonitorLink button in the topbar
  // (data-admin-only). The welcome message is plain name/greeting text only, to avoid
  // a duplicate admin link that used to be embedded here.
  if (el) {
    el.textContent = name && !isCloudEditorHost() ? `${t('welcome')} ${name}` : '';
    el.title = name ? `Editor: ${name}${email}` : '';
  }
  const banner = $('signedInBanner');
  const signedInName = $('signedInName');
  if (banner && signedInName) {
    signedInName.textContent = name || '';
    banner.title = name ? `Editor: ${name}${email}` : '';
    banner.hidden = !name;
  }
}

function isAdminEditor() {
  const normName = cleanProfileName(editorProfile ? editorProfile.name : '');
  if (normName === 'admin test' || normName === 'Admin TEST') return false;
  return ADMIN_EMAILS.has(cleanProfileEmail(editorProfile ? editorProfile.email : ''));
}

function selectedIdentityNeedsPassword(name, email) {
  if (window.QNA && typeof window.QNA.requiresEditorPassword === 'function') {
    return window.QNA.requiresEditorPassword(name, email);
  }
  return ADMIN_EMAILS.has(cleanProfileEmail(email)) || ADMIN_FIXED_NAMES.has(cleanProfileName(name));
}

function setPasswordRowState(rowId, inputId, visible) {
  const row = $(rowId);
  const input = $(inputId);
  if (row) row.hidden = !visible;
  if (input) {
    input.required = !!visible;
    input.disabled = !visible;
    if (!visible) input.value = '';
  }
}

function updateIdentityPasswordVisibility() {
  const name = cleanProfileName(($('identityName') && $('identityName').value) || '');
  const email = cleanProfileEmail(($('identityEmail') && $('identityEmail').value) || '');
  setPasswordRowState('identityPasswordRow', 'identityPassword', selectedIdentityNeedsPassword(name, email));
}

function updateDailyConfirmationPasswordVisibility() {
  const needsPassword = selectedIdentityNeedsPassword(editorProfile.name || '', editorProfile.email || '');
  setPasswordRowState('dailyConfirmationPasswordRow', 'dailyConfirmationPassword', needsPassword);
  return needsPassword;
}

function applyAdminUi() {
  document.querySelectorAll('[data-admin-only="true"]').forEach(el => {
    el.hidden = !isAdminEditor();
  });
}

function cleanProfileName(name) {
  return String(name || '').replace(/\s+/g, ' ').trim();
}

function cleanProfileEmail(email) {
  return String(email || '').replace(/\s+/g, '').trim().toLowerCase();
}

function isQnaEmail(email) {
  return /^[a-z0-9._%+-]+@qna\.org\.qa$/i.test(String(email || '').trim());
}

function normalizeFixedEditorName(name) {
  return cleanProfileName(name).toLowerCase();
}

function getFixedEditorNameCategories() {
  const categories = window.QNA && Array.isArray(window.QNA.fixedEditorNameCategories)
    ? window.QNA.fixedEditorNameCategories
    : [];
  if (categories.length) return categories;
  const names = window.QNA && Array.isArray(window.QNA.fixedEditorNames) ? window.QNA.fixedEditorNames : [];
  return names.length ? [{ id: 'approved', titleAr: 'المستخدمون', titleEn: 'Users', names }] : [];
}

function getFixedEditorNames() {
  if (window.QNA && Array.isArray(window.QNA.fixedEditorNames)) return window.QNA.fixedEditorNames;
  return getFixedEditorNameCategories().flatMap(category => Array.isArray(category.names) ? category.names : []);
}

function getApprovedFixedEditorName(name) {
  const target = normalizeFixedEditorName(name);
  if (!target) return '';
  return getFixedEditorNames().find(candidate => normalizeFixedEditorName(candidate) === target) || '';
}

function isAllowedFixedEditorName(name) {
  return !!getApprovedFixedEditorName(name);
}

function getSelectedIdentityName() {
  const nameInput = $('identityName');
  return nameInput ? nameInput.value : '';
}

function setSelectedIdentityName(name, activeSelect = null) {
  const approvedName = getApprovedFixedEditorName(name) || '';
  const nameInput = $('identityName');
  const selectedName = $('identitySelectedName');
  const emailInput = $('identityEmail');
  if (nameInput) nameInput.value = approvedName;
  if (selectedName) {
    selectedName.textContent = approvedName || t('noneSelected');
    selectedName.classList.toggle('is-empty', !approvedName);
  }

  const selects = Array.from(document.querySelectorAll('.identity-name-select'));
  if (activeSelect && selects.includes(activeSelect)) {
    const catId = activeSelect.getAttribute('data-category-id') || '';
    try {
      if (catId) sessionStorage.setItem('qnaSelectedCategoryId', catId);
      else sessionStorage.removeItem('qnaSelectedCategoryId');
    } catch (_) {}
    selects.forEach(select => {
      if (select !== activeSelect) select.value = '';
    });
  } else if (!approvedName) {
    try { sessionStorage.removeItem('qnaSelectedCategoryId'); } catch (_) {}
    selects.forEach(select => { select.value = ''; });
  } else {
    let alreadyMatched = false;
    selects.forEach(select => {
      if (!alreadyMatched && (select.value === approvedName || Array.from(select.options).some(opt => opt.value === approvedName))) {
        select.value = approvedName;
        alreadyMatched = true;
        const catId = select.getAttribute('data-category-id') || '';
        try { if (catId) sessionStorage.setItem('qnaSelectedCategoryId', catId); } catch (_) {}
      } else {
        select.value = '';
      }
    });
  }

  if (emailInput) {
    if (approvedName) {
      const cleanN = cleanProfileName(approvedName);
      if (cleanN === 'admin' || cleanN === 'ADMIN حسن العبيدي' || cleanN === 'حسن العبيدي' || cleanN === 'حسن قاسم العبيدي') {
        emailInput.value = 'h.hussein@qna.org.qa';
      } else {
        emailInput.value = '';
      }
    } else {
      emailInput.value = '';
    }
  }
  updateIdentityPasswordVisibility();
}

function renderIdentityNameCategories() {
  const wrap = $('identityNameCategories');
  if (!wrap || wrap.dataset.rendered === 'true') return;
  wrap.dataset.rendered = 'true';
  const categories = getFixedEditorNameCategories();
  wrap.innerHTML = '';
  categories.forEach(category => {
    const block = document.createElement('label');
    block.className = 'identity-name-category';
    const title = document.createElement('span');
    title.className = 'identity-name-category-title';
    title.textContent = category.titleAr || category.titleEn || '';
    const select = document.createElement('select');
    select.className = 'identity-name-select';
    select.setAttribute('aria-label', title.textContent);
    select.setAttribute('data-category-id', category.id || '');
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = title.textContent;
    select.appendChild(placeholder);
    (Array.isArray(category.names) ? category.names : []).forEach(name => {
      const option = document.createElement('option');
      option.value = name;
      option.textContent = name;
      select.appendChild(option);
    });
    select.addEventListener('change', () => {
      setSelectedIdentityName(select.value, select);
    });
    block.appendChild(title);
    block.appendChild(select);
    wrap.appendChild(block);
  });
  setSelectedIdentityName('');
}

function isCloudEditorHost() {
  return location.hostname.includes('onrender.com') || location.hostname.includes('qna-editor-cloud');
}

function readStoredProfile() {
  try {
    const prof = JSON.parse(localStorage.getItem('qnaEditorProfile') || '{}');
    if (prof && (prof.name === 'ADMIN حسن العبيدي' || prof.name === 'حسن العبيدي' || prof.name === 'حسن قاسم العبيدي')) {
      prof.email = 'h.hussein@qna.org.qa';
    }
    return prof;
  } catch (_) {
    return {};
  }
}

function storeProfile(profile, password = '') {
  const current = readStoredProfile();
  const pwdToSave = password || profile.password || current.password || '';
  const gameAccessToSave = profile.gameAccess !== undefined ? profile.gameAccess : current.gameAccess;
  localStorage.setItem('qnaEditorProfile', JSON.stringify({
    name: profile.name || '',
    email: profile.email || '',
    password: pwdToSave,
    gameAccess: gameAccessToSave,
    savedAt: new Date().toISOString()
  }));
  window.QNA.editorProfile = {
    ...(window.QNA.editorProfile || {}),
    name: profile.name || '',
    email: profile.email || '',
    password: pwdToSave,
    gameAccess: gameAccessToSave
  };
}

function clearStoredProfile() {
  localStorage.removeItem('qnaEditorProfile');
  editorProfile = { known: false, name: '', email: '', ip: '' };
  window.QNA.editorProfile = editorProfile;
  setEditorWelcome('');
  applyAdminUi();
}

function getCloudDailyConfirmationKeySafe() {
  if (window.QNA && typeof window.QNA.getCloudDailyConfirmationKey === 'function') {
    return window.QNA.getCloudDailyConfirmationKey();
  }
  if (window.QNA && typeof window.QNA.getQatarDateKey === 'function') {
    return window.QNA.getQatarDateKey();
  }
  return new Date().toISOString().slice(0, 10);
}

function getCloudDailyConfirmationStorageKey(profile = editorProfile) {
  const email = cleanProfileEmail(profile && profile.email);
  if (!email) return '';
  return `${CLOUD_DAILY_CONFIRMATION_STORAGE_PREFIX}:${email}:${getCloudDailyConfirmationKeySafe()}`;
}

function isCloudDailyConfirmationDue() {
  if (!isCloudEditorHost()) return false;
  if (!editorProfile || !editorProfile.known || !editorProfile.name || !editorProfile.email) return false;
  const key = getCloudDailyConfirmationStorageKey();
  return !!key && !localStorage.getItem(key);
}

function markCloudDailyConfirmationDone(profile = editorProfile) {
  const key = getCloudDailyConfirmationStorageKey(profile);
  if (key) localStorage.setItem(key, new Date().toISOString());
}

function updateDailyConfirmationDetails() {
  const nameEl = $('dailyConfirmationName');
  const emailEl = $('dailyConfirmationEmail');
  if (nameEl) nameEl.textContent = editorProfile.name || '';
  if (emailEl) emailEl.textContent = editorProfile.email || '';
}

function showCloudDailyConfirmationIfNeeded() {
  const gate = $('dailyConfirmationGate');
  if (!gate) return false;
  if (!isCloudDailyConfirmationDue()) {
    gate.hidden = true;
    return false;
  }
  const identityGate = $('identityGate');
  if (identityGate && !identityGate.hidden) return false;
  updateDailyConfirmationDetails();
  const needsPassword = updateDailyConfirmationPasswordVisibility();
  gate.hidden = false;
  const passwordInput = $('dailyConfirmationPassword');
  if (needsPassword && passwordInput) setTimeout(() => passwordInput.focus(), 50);
  return true;
}

async function signOutEditor() {
  try {
    sessionStorage.setItem('qna_just_logged_out', 'true');
    await fetch('/api/editor/logout', { method: 'POST' });
  } catch (_) {}
  clearStoredProfile();
  localStorage.removeItem('qnaEditorProfile');
  localStorage.removeItem('qna_user_export_count');
  const dailyGate = $('dailyConfirmationGate');
  if (dailyGate) dailyGate.hidden = true;
  const gate = $('identityGate');
  if (gate) {
    setSelectedIdentityName('');
    gate.hidden = false;
  }
  window.location.reload();
}

function identityPayload() {
  const selectedName = getSelectedIdentityName();
  const rawName = selectedName || ($('identityName') ? $('identityName').value : '');
  const rawEmail = $('identityEmail') ? $('identityEmail').value : '';
  const password = $('identityPassword') ? $('identityPassword').value : '';

  let name = cleanProfileName(rawName);
  let email = cleanProfileEmail(rawEmail);

  if (name === 'Admin TEST') {
    email = 'admintest@qna.org.qa';
  }

  return { name, email, password };
}

// Exposed so single-function modules outside editor.js (log-archived-post-opened.js)
// can record activity without each re-implementing the POST.
if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.logActivity = (action, data, opts) => logActivity(action, data, opts);
  // Exposed for the same reason logActivity is: a module outside this file must be able to
  // place an image through the one path that also handles fit, scale, logo detection and the
  // archive, rather than setting state.imageUrl and re-implementing the rest badly.
  window.QNA.applyImageUrl = (url, opts) => applyImageUrl(url, opts);
}
function logActivity(action, data = {}, opts = {}) {
  if (/^png_exported/.test(String(action)) && window.QNA && typeof window.QNA.isInfographicAdminHoldActive === 'function' && window.QNA.isInfographicAdminHoldActive()) return; // v3.11.92 not exported yet
  // "Not ready yet" is not the same as "throw this away". Opening a post from the archive
  // happens DURING startup — the pen icon navigates to /?editCloud=… — so this fired about
  // 150 lines before activityEnabled was set and the event vanished silently. That is why
  // "opened from archive" never reached Telegram while every later edit did.
  if (!activityEnabled || (state && state.isLoadingFromArchive)) {
    const canQueue = window.QNA && typeof window.QNA.shouldQueueBootActivity === 'function'
      ? window.QNA.shouldQueueBootActivity(action, opts, state, activityEnabled)
      : !String(action || '').endsWith('_changed');
    if (!canQueue) return;
    if (!activityEnabled) {
      const store = window.QNA && typeof window.QNA.getPendingActivityQueue === 'function'
        ? window.QNA.getPendingActivityQueue()
        : null;
      if (store && store.queue.length < store.limit) {
        store.queue.push({ action, data, opts });
      }
      return;
    }
  }
  const delay = opts.debounce || 0;
  const pageTemplate = (state && state.template) || ''; // v3.14.238: which Telegram bot gets it
  const send = () => {
    fetch('/api/activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // v3.10.60 — the saved profile as fallback identity (the sign-in form is empty after reload).
      body: JSON.stringify({ action, data: { ...(typeof window.QNA.getActivityIdentity === 'function' ? window.QNA.getActivityIdentity() : {}), ...identityPayload(), pageTemplate, ...data } })
    }).catch(() => {});
  };
  if (!delay) {
    send();
    return;
  }
  if (activityTimers[action]) clearTimeout(activityTimers[action]);
  activityTimers[action] = setTimeout(send, delay);
}

async function applyPendingOfficeCloudMigrationIfNeeded() {
  if (!isCloudEditorHost()) return false;
  const params = new URLSearchParams(window.location.search);
  const code = params.get('officeCode') || params.get('code');
  if (!code) return false;

  try {
    const res = await fetch(`/api/office-login?code=${encodeURIComponent(code)}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success || !data.user) {
      setStatus(data.error || 'فشلت عملية التحقق من كود المكتب', 'error');
      return false;
    }
    const saved = await saveEditorProfile(data.user.name, data.user.email, '');
    if (window.QNA && typeof window.QNA.clearOfficeMigrationQuery === 'function') {
      window.QNA.clearOfficeMigrationQuery();
    }
    setStatus(`${t('welcome')} ${saved.name}`, 'success');
    return true;
  } catch (err) {
    console.warn('could not apply office cloud migration:', err);
    return false;
  }
}

async function loadEditorProfile() {
  const justLoggedOut = sessionStorage.getItem('qna_just_logged_out') === 'true';
  if (justLoggedOut) {
    sessionStorage.removeItem('qna_just_logged_out');
    if (window.QNA && typeof window.QNA.fetchEditorProfileCached === 'function') {
      window.QNA.fetchEditorProfileCached({ invalidate: true, onlyInvalidate: true });
    }
    clearStoredProfile();
    if ($('identityGate')) {
      setSelectedIdentityName('');
      $('identityGate').hidden = false;
    }
    return;
  }

  const stored = readStoredProfile();
  if (stored && stored.name) {
    editorProfile = {
      ...editorProfile,
      known: true,
      name: cleanProfileName(stored.name),
      email: cleanProfileEmail(stored.email || ''),
      password: stored.password || '',
      role: (stored.email === 'h.hussein@qna.org.qa' || stored.name === 'ADMIN حسن العبيدي' || stored.name === 'حسن العبيدي' || stored.name === 'حسن قاسم العبيدي') ? 'admin' : (stored.role || 'editor'),
      gameAccess: stored.gameAccess !== undefined ? stored.gameAccess : undefined
    };
    window.QNA.editorProfile = editorProfile;
    setEditorWelcome(editorProfile.name || '');
    applyAdminUi();
    if (window.QNA && typeof window.QNA.applySportsDefaultTemplate === 'function') {
      if (window.QNA.applySportsDefaultTemplate(editorProfile, state, templateSelect, loadTemplateRules)) {
        syncPreview();
      }
    }
    if (window.QNA && typeof window.QNA.applyEnglishEditorDefaultUiLanguage === 'function') {
      window.QNA.applyEnglishEditorDefaultUiLanguage(editorProfile, applyLanguage, setContentLanguage);
    }
    if (window.QNA && typeof window.QNA.applyGameAccessVisibility === 'function') {
      window.QNA.applyGameAccessVisibility(editorProfile);
    }
  }

  try {
    const serverProfile = (window.QNA && typeof window.QNA.fetchEditorProfileCached === 'function')
      ? await window.QNA.fetchEditorProfileCached()
      : await fetch('/api/editor').then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); });

    window.QNA = window.QNA || {};
    window.QNA.isCloudServer = Boolean(serverProfile.cloud); // v3.14.246
    if (!serverProfile.known) {
      const storedLocal = readStoredProfile();
      if (storedLocal && storedLocal.name && window.QNA && typeof window.QNA.autoReauthenticateEditorProfile === 'function') {
        const autoData = await window.QNA.autoReauthenticateEditorProfile(storedLocal);
        if (autoData && autoData.known) {
          editorProfile = { ...autoData, password: storedLocal.password || '' };
          window.QNA.editorProfile = editorProfile;
          storeProfile(editorProfile, storedLocal.password || '');
          setEditorWelcome(editorProfile.name || '');
          applyAdminUi();
          if (window.QNA && typeof window.QNA.applySportsDefaultTemplate === 'function') {
            if (window.QNA.applySportsDefaultTemplate(editorProfile, state, templateSelect, loadTemplateRules)) {
              syncPreview();
            }
          }
          if (window.QNA && typeof window.QNA.applyEnglishEditorDefaultUiLanguage === 'function') {
            window.QNA.applyEnglishEditorDefaultUiLanguage(editorProfile, applyLanguage, setContentLanguage);
          }
          if (window.QNA && typeof window.QNA.applyGameAccessVisibility === 'function') {
            window.QNA.applyGameAccessVisibility(editorProfile);
          }
          if (window.QNA && typeof window.QNA.notifyProfileLoaded === 'function') {
            window.QNA.notifyProfileLoaded(editorProfile);
          }
          return;
        }
      }

      // FAIL-SAFE: If auto-reauth didn't succeed, but we have a stored profile in localStorage,
      // preserve the stored profile so the user STAYS logged in and NEVER sees identityGate!
      // v3.14.246 (Hasan: nobody may skip the login page): local server only — the cloud always asks for a real sign-in.
      if (!serverProfile.cloud && storedLocal && storedLocal.name) {
        editorProfile = {
          known: true,
          name: cleanProfileName(storedLocal.name),
          email: cleanProfileEmail(storedLocal.email || ''),
          password: storedLocal.password || '',
          role: (storedLocal.email === 'h.hussein@qna.org.qa' || storedLocal.name === 'ADMIN حسن العبيدي' || storedLocal.name === 'حسن العبيدي' || storedLocal.name === 'حسن قاسم العبيدي') ? 'admin' : 'editor',
          gameAccess: storedLocal.gameAccess !== undefined ? storedLocal.gameAccess : undefined
        };
        window.QNA.editorProfile = editorProfile;
        setEditorWelcome(editorProfile.name || '');
        applyAdminUi();
        if (window.QNA && typeof window.QNA.applySportsDefaultTemplate === 'function') {
          if (window.QNA.applySportsDefaultTemplate(editorProfile, state, templateSelect, loadTemplateRules)) {
            syncPreview();
          }
        }
        if (window.QNA && typeof window.QNA.applyEnglishEditorDefaultUiLanguage === 'function') {
          window.QNA.applyEnglishEditorDefaultUiLanguage(editorProfile, applyLanguage, setContentLanguage);
        }
        if (window.QNA && typeof window.QNA.applyGameAccessVisibility === 'function') {
          window.QNA.applyGameAccessVisibility(editorProfile);
        }
        if (window.QNA && typeof window.QNA.notifyProfileLoaded === 'function') {
          window.QNA.notifyProfileLoaded(editorProfile);
        }
        return;
      }

      // Nobody is signed in on the server → show identityGate
      if (serverProfile.cloud) { editorProfile = { known: false, name: '', email: '' }; window.QNA.editorProfile = editorProfile; }
      clearStoredProfile();
      if ($('identityGate')) {
        setSelectedIdentityName('');
        $('identityGate').hidden = false;
      }
      return;
    }

    if (serverProfile.cloud && serverProfile.known && window.QNA && typeof window.QNA.clearOfficeMigrationQuery === 'function') {
      window.QNA.clearOfficeMigrationQuery();
    }
    if (serverProfile.name) editorProfile.name = serverProfile.name;
    if (serverProfile.email) editorProfile.email = serverProfile.email;
    editorProfile.ip = serverProfile.ip || editorProfile.ip || '';
    editorProfile.known = true;
    editorProfile.role = serverProfile.role || editorProfile.role || 'editor';
    if (serverProfile.gameAccess !== undefined) {
      editorProfile.gameAccess = serverProfile.gameAccess;
    }
    window.QNA.editorProfile = editorProfile;
    storeProfile(editorProfile, (stored && stored.password) || '');
    setEditorWelcome(editorProfile.name || '');
    applyAdminUi();
    if (window.QNA && typeof window.QNA.applyGameAccessVisibility === 'function') {
      window.QNA.applyGameAccessVisibility(editorProfile);
    }
    if (editorProfile.name && isAllowedFixedEditorName(editorProfile.name)) {
      setSelectedIdentityName(editorProfile.name);
    } else if ($('identityName')) {
      $('identityName').value = '';
    }
    if ($('identityEmail') && editorProfile.email) $('identityEmail').value = editorProfile.email;
    updateIdentityPasswordVisibility();
    if (window.QNA && typeof window.QNA.applySportsDefaultTemplate === 'function') {
      if (window.QNA.applySportsDefaultTemplate(editorProfile, state, templateSelect, loadTemplateRules)) {
        syncPreview();
      }
    }
    if (window.QNA && typeof window.QNA.applyEnglishEditorDefaultUiLanguage === 'function') {
      window.QNA.applyEnglishEditorDefaultUiLanguage(editorProfile, applyLanguage, setContentLanguage);
    }
    if (window.QNA && typeof window.QNA.notifyProfileLoaded === 'function') {
      window.QNA.notifyProfileLoaded(editorProfile);
    }
    showCloudDailyConfirmationIfNeeded();
  } catch (err) {
    console.warn('could not load editor profile:', err);
    if (stored && stored.name) {
      editorProfile.known = true;
      window.QNA.editorProfile = editorProfile;
      setEditorWelcome(editorProfile.name || '');
      applyAdminUi();
      if (window.QNA && typeof window.QNA.applySportsDefaultTemplate === 'function') {
        if (window.QNA.applySportsDefaultTemplate(editorProfile, state, templateSelect, loadTemplateRules)) {
          syncPreview();
        }
      }
      if (window.QNA && typeof window.QNA.applyEnglishEditorDefaultUiLanguage === 'function') {
        window.QNA.applyEnglishEditorDefaultUiLanguage(editorProfile, applyLanguage, setContentLanguage);
      }
      if (window.QNA && typeof window.QNA.notifyProfileLoaded === 'function') {
        window.QNA.notifyProfileLoaded(editorProfile);
      }
    }
  }
}

async function saveEditorProfile(name, email, password = '') {
  const res = await fetch('/api/editor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  if (window.QNA && typeof window.QNA.fetchEditorProfileCached === 'function') {
    window.QNA.fetchEditorProfileCached({ invalidate: true, onlyInvalidate: true });
  }
  editorProfile = { ...data, password: password || '' };
  window.QNA.editorProfile = editorProfile;
  storeProfile(data, password);
  if (data && data.cloud) markCloudDailyConfirmationDone(data);
  setEditorWelcome(data.name || '');
  applyAdminUi();
  if (window.QNA && typeof window.QNA.applySportsDefaultTemplate === 'function') {
    if (window.QNA.applySportsDefaultTemplate(editorProfile, state, templateSelect, loadTemplateRules)) {
      if (!previewFrame.src || previewFrame.src.indexOf('/sos-qna-editor/preview/new-templates-51') === -1) {
        previewFrame.src = getTemplatePreviewUrl(state.template);
      } else {
        syncPreview();
      }
    }
  }
  if (window.QNA && typeof window.QNA.applyEnglishEditorDefaultUiLanguage === 'function') {
    window.QNA.applyEnglishEditorDefaultUiLanguage(editorProfile, applyLanguage, setContentLanguage);
  }
  if (window.QNA && typeof window.QNA.applyGameAccessVisibility === 'function') {
    window.QNA.applyGameAccessVisibility(editorProfile);
  }
  if (window.QNA && typeof window.QNA.notifyProfileLoaded === 'function') {
    window.QNA.notifyProfileLoaded(editorProfile);
  }
  return data;
}

async function ensureEditorProfile() {
  if (editorProfile && editorProfile.known && editorProfile.name) return editorProfile;
  const gate = $('identityGate');
  if (gate) {
    setSelectedIdentityName('');
    gate.hidden = false;
  }
  return null;
}

function setupIdentityForm() {
  const gate = $('identityGate');
  const form = $('identityForm');
  if (!gate || !form) return;
  const nameInput = $('identityName');
  const emailInput = $('identityEmail');
  const passwordInput = $('identityPassword');
  const error = $('identityError');
  renderIdentityNameCategories();
  setSelectedIdentityName('');
  if (emailInput) emailInput.addEventListener('input', updateIdentityPasswordVisibility);
  updateIdentityPasswordVisibility();
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = cleanProfileName(nameInput.value);
    const email = cleanProfileEmail(emailInput.value);
    const needsPassword = selectedIdentityNeedsPassword(name, email);
    const password = needsPassword && passwordInput ? String(passwordInput.value || '') : '';
    error.textContent = '';
    if (!name || !isAllowedFixedEditorName(name)) {
      error.textContent = t('fixedNameRequired');
      const firstSelect = form.querySelector('.identity-name-select');
      if (firstSelect) firstSelect.focus();
      return;
    }
    if (!email) {
      error.textContent = uiLang === 'ar' ? 'يرجى إدخال البريد الإلكتروني الرسمي (@qna.org.qa) لتوثيق التسجيل لهذا الاسم' : 'Work email (@qna.org.qa) is required to complete registration for this name';
      emailInput.focus();
      return;
    }
    if (!isQnaEmail(email)) {
      error.textContent = t('qnaEmailInvalid');
      emailInput.focus();
      return;
    }
    if (needsPassword && password.length < 6) {
      error.textContent = t('passwordRequired');
      if (passwordInput) passwordInput.focus();
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      const saved = await saveEditorProfile(name, email, password);
      gate.hidden = true;
      const dailyGate = $('dailyConfirmationGate');
      if (dailyGate) dailyGate.hidden = true;
      if (passwordInput) passwordInput.value = '';
      setStatus(`${t('welcome')} ${saved.name}`, 'success');
      logActivity('editor_opened', {
        template: state.template,
        ...(window.QNA && typeof window.QNA.getBrowserVersionInfo === 'function' ? window.QNA.getBrowserVersionInfo() : {})
      });
      if (window.QNA && typeof window.QNA.afterCloudSignIn === 'function') window.QNA.afterCloudSignIn(); // v3.12.02 sign-in lock: reload with the session
    } catch (err) {
      error.textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  });
}

function setupDailyConfirmationForm() {
  const gate = $('dailyConfirmationGate');
  const form = $('dailyConfirmationForm');
  const passwordInput = $('dailyConfirmationPassword');
  const error = $('dailyConfirmationError');
  const signOutBtn = $('dailyConfirmationSignOut');
  if (!gate || !form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const needsPassword = updateDailyConfirmationPasswordVisibility();
    const password = needsPassword && passwordInput ? String(passwordInput.value || '') : '';
    if (error) error.textContent = '';
    if (needsPassword && password.length < 6) {
      if (error) error.textContent = t('passwordRequired');
      if (passwordInput) passwordInput.focus();
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      const saved = await saveEditorProfile(editorProfile.name, editorProfile.email || '', password);
      markCloudDailyConfirmationDone(saved);
      gate.hidden = true;
      if (passwordInput) passwordInput.value = '';
      setStatus(`${t('welcome')} ${saved.name}`, 'success');
      logActivity('editor_opened', {
        template: state.template,
        cloudDailyConfirmation: true,
        ...(window.QNA && typeof window.QNA.getBrowserVersionInfo === 'function' ? window.QNA.getBrowserVersionInfo() : {})
      });
    } catch (err) {
      if (error) error.textContent = err.message;
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  if (signOutBtn) {
    signOutBtn.addEventListener('click', async () => {
      signOutBtn.disabled = true;
      await signOutEditor();
      signOutBtn.disabled = false;
    });
  }
}

function setupSignOutButton() {
  const btn = $('signOutBtn');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    await signOutEditor();
    btn.disabled = false;
  });
}

function triggerFileInput() {
  const fileInput = $('fileInput');
  if (fileInput) fileInput.click();
}
window.triggerFileInput = triggerFileInput;

function handlePhotoWrapClick(e) {
  if (e.currentTarget.classList.contains('no-image')) {
    triggerFileInput();
  }
}

// Image dragging inside preview iframe
let isDraggingImage = false;
let startDragX = 0;
let startDragY = 0;
let startImageX = 50;
let startImageY = 0;

function setupIframeImageDragging() {
  try {
    const iframeDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
    if (!iframeDoc) return;
    
    const photoWrap = iframeDoc.getElementById('photoWrap');
    if (!photoWrap) return;
    
    const userPhoto = iframeDoc.getElementById('userPhoto');
    if (userPhoto) {
      userPhoto.addEventListener('dragstart', (e) => e.preventDefault());
      photoWrap.style.cursor = 'grab';
    }
    
    photoWrap.removeEventListener('mousedown', onIframeMouseDown);
    photoWrap.addEventListener('mousedown', onIframeMouseDown);
    
    photoWrap.removeEventListener('touchstart', onIframeTouchStart, { passive: false });
    photoWrap.addEventListener('touchstart', onIframeTouchStart, { passive: false });
  } catch (err) {
    console.error('Error setting up iframe image dragging:', err);
  }
}

function onIframeMouseDown(e) {
  const photoWrap = e.currentTarget;
  if (photoWrap.classList.contains('no-image')) return;
  
  isDraggingImage = true;
  startDragX = e.screenX;
  startDragY = e.screenY;
  startImageX = parseFloat(state.imageX) || 50;
  startImageY = parseFloat(state.imageY) || 0;
  
  photoWrap.style.cursor = 'grabbing';
  
  const iframeDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
  
  iframeDoc.addEventListener('mousemove', onDragMove);
  iframeDoc.addEventListener('mouseup', onDragEnd);
  document.addEventListener('mousemove', onDragMove);
  document.addEventListener('mouseup', onDragEnd);
}

function onIframeTouchStart(e) {
  const photoWrap = e.currentTarget;
  if (photoWrap.classList.contains('no-image')) return;
  if (e.touches.length !== 1) return;
  
  isDraggingImage = true;
  const touch = e.touches[0];
  startDragX = touch.screenX;
  startDragY = touch.screenY;
  startImageX = parseFloat(state.imageX) || 50;
  startImageY = parseFloat(state.imageY) || 0;
  
  const iframeDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
  
  iframeDoc.addEventListener('touchmove', onTouchMove, { passive: false });
  iframeDoc.addEventListener('touchend', onTouchEnd);
  document.addEventListener('touchmove', onTouchMove, { passive: false });
  document.addEventListener('touchend', onTouchEnd);
  
  e.preventDefault();
}

function onDragMove(e) {
  if (!isDraggingImage) return;
  const dx = e.screenX - startDragX;
  const dy = e.screenY - startDragY;
  handleImageDrag(dx, dy);
}

function onTouchMove(e) {
  if (!isDraggingImage) return;
  if (e.touches.length !== 1) return;
  const touch = e.touches[0];
  const dx = touch.screenX - startDragX;
  const dy = touch.screenY - startDragY;
  handleImageDrag(dx, dy);
  e.preventDefault();
}

function onDragEnd() {
  if (!isDraggingImage) return;
  isDraggingImage = false;
  
  const iframeDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
  const photoWrap = iframeDoc ? iframeDoc.getElementById('photoWrap') : null;
  if (photoWrap) {
    photoWrap.style.cursor = 'grab';
  }
  
  if (iframeDoc) {
    iframeDoc.removeEventListener('mousemove', onDragMove);
    iframeDoc.removeEventListener('mouseup', onDragEnd);
  }
  document.removeEventListener('mousemove', onDragMove);
  document.removeEventListener('mouseup', onDragEnd);
  
  logActivity('image_position_changed', { imageY: state.imageY, imageX: state.imageX, template: state.template });
}

function onTouchEnd() {
  if (!isDraggingImage) return;
  isDraggingImage = false;
  
  const iframeDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
  if (iframeDoc) {
    iframeDoc.removeEventListener('touchmove', onTouchMove);
    iframeDoc.removeEventListener('touchend', onTouchEnd);
  }
  document.removeEventListener('touchmove', onTouchMove);
  document.removeEventListener('touchend', onTouchEnd);
  
  logActivity('image_position_changed', { imageY: state.imageY, imageX: state.imageX, template: state.template });
}

function is51Template() {
  return state.template && state.template.startsWith('new-templates-51');
}

function isUnTemplate(tpl = (state && state.template)) {
  return !!(tpl && (
    (window.QNA && typeof window.QNA.isUnTemplateName === 'function' && window.QNA.isUnTemplateName(tpl)) ||
    (window.QNA && typeof window.QNA.isUnTemplate === 'function' && window.QNA.isUnTemplate(tpl)) ||
    String(tpl).startsWith('un-')
  ));
}

function handleImageDrag(dx, dy) {
  let newY;
  if (is51Template() || isUnTemplate()) {
    newY = Math.max(-100, Math.min(100, Math.round(startImageY + dy)));
  } else {
    newY = Math.max(0, Math.min(100, Math.round(startImageY - dy)));
  }
  
  const isZoomed = (parseFloat(state.picScale) > 100);
  let newX = 50;
  if (isZoomed) {
    const iframeWidth = previewFrame.clientWidth || 750;
    const dxPercent = (dx / iframeWidth) * 100;
    newX = Math.max(0, Math.min(100, Math.round(startImageX - dxPercent)));
  }
  
  if (newY !== state.imageY) {
    setImageY(newY);
  }
  if (isZoomed && newX !== state.imageX) {
    setImageX(newX);
  }
}

function setupIframePlaceholderClick() {
  try {
    const iframeDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
    if (iframeDoc) {
      const photoWrap = iframeDoc.getElementById('photoWrap');
      if (photoWrap) {
        photoWrap.removeEventListener('click', handlePhotoWrapClick);
        photoWrap.addEventListener('click', handlePhotoWrapClick);
      }
    }
  } catch (err) {
    console.error('Error setting up iframe placeholder click:', err);
  }
}

// Keep retrying until the iframe finishes loading
previewFrame.addEventListener('load', () => {
  if (state.isExporting) return;
  
  let retries = 0;
  function trySync() {
    const iframeWin = previewFrame.contentWindow;
    if (iframeWin && iframeWin.QNA && typeof iframeWin.QNA.setAll === 'function') {
      if (typeof iframeWin.QNA.ready === 'function') {
        let resolved = false;
        const handleSync = () => {
          if (resolved) return;
          resolved = true;
          syncPreview();
          setupIframePlaceholderClick();
          setupIframeImageDragging();
        };
        iframeWin.QNA.ready().then(handleSync).catch(handleSync);
        // Safety timeout (500ms) to ensure we always sync
        setTimeout(handleSync, 500);
      } else {
        syncPreview();
        setupIframePlaceholderClick();
        setupIframeImageDragging();
      }
    } else if (retries < 10) {
      retries++;
      setTimeout(trySync, 50);
    } else {
      syncPreview();
      setupIframePlaceholderClick();
      setupIframeImageDragging();
    }
  }
  trySync();
});

// ---- Headline ----
const headlineInput = $('headlineInput');
const HEADLINE_BREAK_MARKER = 'QQQLINEBREAKTOKEN';
function markHeadlineBreaks(text) {
  return String(text || '')
    .replace(/\\n/g, HEADLINE_BREAK_MARKER)
    .replace(/\r\n|\r|\n/g, HEADLINE_BREAK_MARKER)
    .replace(/(^|[^/])\/([^/]|$)/g, (_, before, after) => `${before}${HEADLINE_BREAK_MARKER}${after}`);
}
function unmarkHeadlineBreaks(text, replacement = '\n') {
  return String(text || '').replace(new RegExp(HEADLINE_BREAK_MARKER, 'g'), replacement);
}
function setHeadlineFromInput(opts = {}) {
  // Convert bot-style slash markers and literal "\n" sequences into real newlines.
  let parsed = unmarkHeadlineBreaks(markHeadlineBreaks(headlineInput.value), '\n');
  if (window.QNA && typeof window.QNA.isUnTemplateName === 'function' && window.QNA.isUnTemplateName(state && state.template)) {
    if (typeof window.QNA.filterUnText === 'function') {
      parsed = window.QNA.filterUnText(parsed);
    }
  }
  state.headline = parsed;
  $('hLen').textContent = `${headlineInput.value.length} ${t('chars')}`;
  if (isUnTemplate() && !state.photoHeightManual && state.imageAspectRatio > 0.95 && window.QNA && typeof window.QNA.resolveUnAutoPhotoHeight === 'function') {
    const unHeight = window.QNA.resolveUnAutoPhotoHeight({
      headlineText: state.headline,
      textSize: state.textSize,
      imageWidth: state.imageWidth,
      imageHeight: state.imageHeight,
      imageAspectRatio: state.imageAspectRatio,
      textGap: state.textGap,
      isManual: false,
      requestedHeight: state.photoHeight,
      template: state.template
    });
    setPhotoHeight(unHeight, { source: 'auto' });
  } else {
    syncPreview();
  }
  if (isLogoTemplate()) suggestLogoFromText(state.headline);
  const isUserEdit = Boolean(opts && (opts.user === true || opts.isTrusted === true));
  logActivity('headline_changed', { headline: state.headline, template: state.template }, { debounce: 1800, ...(isUserEdit ? { user: true } : {}) });
}
function cleanHeadlineText(text) {
  return markHeadlineBreaks(text)
    .replace(/\x03/g, ' ')
    .replace(/https?:\/\/\S+/gi, '')
    .replace(/\b(?:www\.)\S+/gi, '')
    .replace(/\bbit\.ly\/\S+/gi, '')
    .replace(/https:\/\/\S*/gi, '')
    .replace(/http:\/\/\S*/gi, '')
    .replace(/https:\/\//gi, '')
    .replace(/http:\/\//gi, '')
    .replace(/#/g, '')
    .replace(/_/g, ' ')
    .replace(/[^\S\r\n]+/g, ' ')
    .replace(new RegExp(`\\s*${HEADLINE_BREAK_MARKER}\\s*`, 'g'), HEADLINE_BREAK_MARKER)
    .replace(new RegExp(`${HEADLINE_BREAK_MARKER}+`, 'g'), HEADLINE_BREAK_MARKER)
    .trim()
    .replace(new RegExp(`^${HEADLINE_BREAK_MARKER}|${HEADLINE_BREAK_MARKER}$`, 'g'), '')
    .replace(new RegExp(HEADLINE_BREAK_MARKER, 'g'), '\n');
}
function filenameFromHeadline(text) {
  const words = (text || '')
    .replace(/\\n/g, ' ')
    .replace(/[\r\n\x03]/g, ' ')
    .replace(/[\\/:*?"<>|]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, 5);
  return words.join(' ') || 'qna_post';
}
function filenameForExport(index = null) {
  const base = isImageOnlyTemplate() ? 'qna_image_post' : filenameFromHeadline(state.headline);
  if (index === null) return base;
  return `${base}_${String(index + 1).padStart(2, '0')}`;
}
function sameImageUrl(a, b) {
  return String(a || '').trim() === String(b || '').trim();
}
function xPackageExtraImages() {
  const isInfographic = typeof window.QNA?.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(state.template)
    : String(state.template || '').startsWith('infographic-');
  if (isInfographic) return [];
  if (window.QNA.isStatementPhotoOnlyTemplate(state.template)) return [];
  if (isImageOnlyTemplate() || isLogoTemplate() || !xImportedImages.length || !state.imageUrl) return [];
  return xImportedImages.filter(img => img && img.url && !sameImageUrl(img.url, state.imageUrl));
}
function manualPackageExtraImages() {
  const isInfographic = typeof window.QNA?.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(state.template)
    : String(state.template || '').startsWith('infographic-');
  if (isInfographic) return [];
  // The three تصريح / حوار templates make one post from one photo (apply-statement-single-image.js).
  if (window.QNA.isStatementPhotoOnlyTemplate(state.template)) return [];
  if (isImageOnlyTemplate() || isLogoTemplate() || !multiImages.length || !state.imageUrl) return [];
  return multiImages.filter(img => img && img.url && !sameImageUrl(img.url, state.imageUrl));
}
function extraImageOnlyItems() {
  const byUrl = new Map();
  manualPackageExtraImages().forEach(img => byUrl.set(img.url, img));
  xPackageExtraImages().forEach(img => byUrl.set(img.url, img));
  return Array.from(byUrl.values());
}
function buildExportItems() {
  const isInfographic = typeof window.QNA?.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(state.template)
    : String(state.template || '').startsWith('infographic-');

  // ---- Infographics workflow (الثوابت / عام / الاقتصاد / المحليات / الرياضة) ----
  // Infographics never have secondary image-only posts and never inherit Post photos/headlines.
  if (isInfographic) {
    const items = [{
      template: state.template,
      section: '',
      imageUrl: '',
      imageWidth: 0,
      imageHeight: 0,
      imageAspectRatio: 0,
      headline: '',
      photoHeightMode: 'state',
      picScale: 100,
      imageY: 0,
      imageX: 50,
      mainboxY: 0,
      textGap: state.textGap,
      textSize: state.textSize,
      headlineYOffset: 0,
      t2Size: state.t2Size,
      logoVariant: state.logoVariant,
      t2: '',
      logoMode: false,
      secondary: false,
      t2YOffset: 0,
      t2Hide: false,
      qnaLogoXOffset: 0,
      qnaLogoHide: false,
      contentLang: (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar'),
      filename: 'qna_post'
    }];

    if (window.QNA && typeof window.QNA.attachInfographicExportFields === 'function') {
      window.QNA.attachInfographicExportFields(items[0], state);
    }

    const generalItems = window.QNA?.getGeneralInfographicExportItems?.(items, state.template);
    if (generalItems) {
      generalItems.forEach(it => { if (it) { it.secondary = false; it.logoMode = false; } });
      return generalItems;
    }

    if (window.QNA && typeof window.QNA.isEnglishFixedTemplate === 'function' && window.QNA.isEnglishFixedTemplate(state.template)) {
      // v3.10.45 — English view: «النسخة الإنجليزية فقط» exports this image only; «جميع اللغات والمقاسات المرتبطة»
      // continues as an Arabic export (Arabic sizes + this English copy).
      if (window.QNA.fixedEnglishExportScope !== 'all' || typeof window.QNA.buildArabicItemsFromEnglishFixed !== 'function') return items;
      const arabicItems = window.QNA.buildArabicItemsFromEnglishFixed(items, state);
      if (arabicItems === items) return items;
      items.splice(0, items.length, ...arabicItems);
    }

    if (typeof window.QNA?.appendStockClosingStoryExport === 'function') {
      window.QNA.appendStockClosingStoryExport(items, state);
    }
    window.QNA?.appendQseClosingStoryExport?.(items, state);
    window.QNA?.appendQseIndexStoryExport?.(items, state);
    window.QNA?.appendQseIndexEnglishExport?.(items, state); // v3.12.97 «افتتاح البورصة» English Instagram
    window.QNA?.appendQseClosingEnglishExport?.(items, state); // v3.13.16 «اغلاق البورصة» English Instagram
    window.QNA?.appendQseWeeklyStoryExport?.(items, state); // «بورصة قطر في أسبوع» Story
    window.QNA?.appendQseWeeklyEnglishExport?.(items, state); // «بورصة قطر في أسبوع» English Instagram
    // v3.13.62: Story OFF until Hasan's redesigned Story files (the old Story has the buy/sell design)
    // window.QNA?.appendMetalsWeeklyStoryExport?.(items, state); // «أسعار المعادن في الأسبوع» Story
    window.QNA?.prependMetalsWeeklyArabicFromEnglishExport?.(items, state); // v3.14.152 English view → Arabic copy first
    window.QNA?.appendMetalsWeeklyEnglishExport?.(items, state); // v3.14.151 «أسعار المعادن في الأسبوع» English Instagram «Weekly Metal Prices»
    window.QNA?.prependRealestateWeeklyArabicFromEnglishExport?.(items, state); // v3.14.188 English view → Arabic copy first
    window.QNA?.appendRealestateWeeklyEnglishExport?.(items, state); // v3.14.188 «التداولات العقارية الأسبوعية» English Instagram
    window.QNA?.appendCurrenciesDailyStoryExport?.(items, state); // v3.12.95 «أسعار أهم العملات» Story
    window.QNA?.appendCurrenciesDailyEnglishExport?.(items, state); // v3.12.95 «أسعار أهم العملات» English Instagram
    window.QNA?.appendMetalsDailyStoryExport?.(items, state); // v3.12.96 «أسعار المعادن اليوم» Story
    window.QNA?.appendMetalsDailyEnglishExport?.(items, state); // v3.12.96 «أسعار المعادن اليوم» English Instagram
    window.QNA?.appendFuelMonthlyEnglishExport?.(items, state); // v3.14.87 «أسعار الوقود» (الشهري) English Instagram
    window.QNA?.freezeMojazManualLayoutForExport?.(items); // v3.14.78 «موجز الأخبار» export keeps the editor's manual arrangement
    window.QNA?.appendMojazDailyStoryExport?.(items, state); // v3.14.62 «موجز الأخبار» Story (1080×1920)
    window.QNA?.appendEditorialsDailyStoryExport?.(items, state); // v3.14.66 «افتتاحيات الصحف» Story (1080×1920)
    if (typeof window.QNA?.appendStockOpeningStoryExport === 'function') {
      window.QNA.appendStockOpeningStoryExport(items, state);
    }
    if (typeof window.QNA?.appendMetalPricesStoryExport === 'function') {
      window.QNA.appendMetalPricesStoryExport(items, state);
    }
    if (typeof window.QNA?.appendFuelPricesStoryExport === 'function') {
      window.QNA.appendFuelPricesStoryExport(items, state);
    }
    if (typeof window.QNA?.appendEditedEnglishFixedExport === 'function') {
      window.QNA.appendEditedEnglishFixedExport(items, state);
    }
    if (typeof window.QNA?.appendFuelPricesEnglishExport === 'function') {
      window.QNA.appendFuelPricesEnglishExport(items, state);
    }
    if (typeof window.QNA?.appendMetalPricesEnglishExport === 'function') {
      window.QNA.appendMetalPricesEnglishExport(items, state);
    }
    if (typeof window.QNA?.appendStockOpeningEnglishExport === 'function') {
      window.QNA.appendStockOpeningEnglishExport(items, state);
    }
    if (typeof window.QNA?.appendStockClosingEnglishExport === 'function') {
      window.QNA.appendStockClosingEnglishExport(items, state);
    }
    // v3.10.51 — English الثوابت copies: numbers in English (LTR) order (sign before, % after)
    if (typeof window.QNA?.formatEnglishFixedExportItems === 'function') {
      window.QNA.formatEnglishFixedExportItems(items);
    }
    // v3.10.55 — افتتاحية البورصة: English Instagram copy next to the English Story (same English fields)
    if (typeof window.QNA?.appendStockOpeningEnglishInstaExport === 'function') {
      window.QNA.appendStockOpeningEnglishInstaExport(items);
    }

    items.forEach(it => {
      if (it) {
        it.secondary = false;
        it.logoMode = false;
      }
    });
    return items;
  }

  // ---- Posts workflow ----
  if (isImageOnlyTemplate() && multiImages.length > 1) {
    return multiImages.map((item, index) => ({
      template: 'post-image',
      contentLang: (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar'),
      imageUrl: item.url || state.imageUrl,
      headline: '',
      photoHeightMode: 'auto',
      picScale: state.picScale,
      imageY: state.imageY,
      imageX: state.imageX,
      mainboxY: 0,
      textGap: state.textGap,
      textSize: state.textSize,
      headlineYOffset: state.headlineYOffset,
      filename: filenameForExport(index)
    }));
  }

  const is51 = state.template.startsWith('new-templates-51');
  const section = is51 ? state.template.replace('new-templates-51-', '') : '';
  const baseName = filenameFromHeadline(state.headline);
  const items = [{
    template: state.template,
    section: section === 'new-templates-51' ? 'local' : section,
    imageUrl: state.imageUrl,
    imageWidth: state.imageWidth,
    imageHeight: state.imageHeight,
    imageAspectRatio: state.imageAspectRatio,
    headline: state.headline,
    photoHeightMode: 'state',
    picScale: state.picScale,
    imageY: state.imageY,
    imageX: state.imageX,
    mainboxY: state.mainboxY,
    textGap: state.textGap,
    textSize: state.textSize,
    headlineYOffset: state.headlineYOffset,
    t2Size: state.t2Size,
    logoVariant: state.logoMode && is51 && (section === 'gray') ? 'white' : state.logoVariant,
    t2: state.t2,
    logoMode: state.logoMode,
    t2YOffset: state.t2YOffset,
    t2Hide: state.t2Hide,
    callT1: state.callT1,
    callT2: state.callT2,
    callT3: state.callT3,
    exT1: state.exT1,
    exT2: state.exT2,
    exT3: state.exT3,
    imageFit: state.imageFit,
    exImageFit: state.exImageFit,
    callLineHeight: state.callLineHeight,
    exLineHeight: state.exLineHeight,
    callerXOffset: state.callerXOffset,
    exCallerXOffset: state.exCallerXOffset,
    qnaLogoXOffset: state.qnaLogoXOffset,
    qnaLogoHide: state.qnaLogoHide,
    contentLang: (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar'),
    filename: baseName
  }];

  if (state.template === 'amir-x-post') {
    items[0].headline = $('generatedFieldsSection')?.querySelector('textarea')?.value || '';
    items[0].filename = filenameFromHeadline(items[0].headline);
    items[0].imageUrl = '';
    items[0].logoMode = false;
    return items;
  }
  // QND 2026 text-only post (meta.textOnly): ONE slide, no picture — pictures queued on an earlier template never
  // become extra slides (Gemini 4 Carbon review, 2026-12-07).
  if (activeTemplateMeta && activeTemplateMeta.textOnly && activeTemplateMeta.name === state.template) {
    items[0].imageUrl = '';
    items[0].logoMode = true;
    return items;
  }

  extraImageOnlyItems().forEach((img, index) => {
    const imgW = img.width || (img.naturalWidth || 0);
    const imgH = img.height || (img.naturalHeight || 0);
    const imgAspect = (imgH && imgW) ? (imgH / imgW) : 0;
    const secondarySection = is51 ? (section === 'new-templates-51' ? 'local' : section) : '';
    const isColored51Secondary = is51 && (
      typeof window.QNA?.isColored51Section === 'function'
        ? window.QNA.isColored51Section(secondarySection)
        : ['local', 'general-intl', 'economy', 'culture', 'sports', 'tech', 'misc'].includes(secondarySection)
    );
    items.push({
      template: state.template === 'post' ? 'post-image' : state.template,
      section: secondarySection,
      imageUrl: img.url,
      imageWidth: imgW,
      imageHeight: imgH,
      imageAspectRatio: imgAspect,
      headline: '',
      photoHeightMode: 'auto',
      picScale: 100,
      imageY: 50,
      imageX: 50,
      mainboxY: 0,
      textGap: state.textGap,
      textSize: 13,
      headlineYOffset: 0,
      logoVariant: 'anabi',
      // Colored 51 secondary (image-only) slides inherit إخفاء شعار قنا from the main
      // post; القالب الرمادي (gray) and non-51 secondary slides always keep the QNA mark
      // (explicit false so `item.qnaLogoHide ?? state.qnaLogoHide` does not fall back).
      qnaLogoHide: isColored51Secondary ? Boolean(state.qnaLogoHide) : false,
      logoMode: false,
      // v3.14.98 — a post in «تنسيق الشعارات» shows its extra logos the same way on their own slides (no photo frame).
      secondaryLogo: state.logoMode === true,
      secondary: true,
      contentLang: (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar'),
      filename: `${baseName}_image_${String(index + 1).padStart(2, '0')}`
    });
  });

  return items;
}
function buildCurrentPreviewItem() {
  const isInfographic = typeof window.QNA?.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(state.template)
    : String(state.template || '').startsWith('infographic-');
  const is51 = state.template.startsWith('new-templates-51');
  const templateId = is51 ? 'new-templates-51' : state.template;
  const section = is51 ? state.template.replace('new-templates-51-', '') : '';

  const item = {
    template: templateId,
    section: section === 'new-templates-51' ? 'local' : section,
    imageUrl: isInfographic ? '' : state.imageUrl,
    imageWidth: isInfographic ? 0 : state.imageWidth,
    imageHeight: isInfographic ? 0 : state.imageHeight,
    imageAspectRatio: isInfographic ? 0 : state.imageAspectRatio,
    headline: (isInfographic || isImageOnlyTemplate()) ? '' : state.headline,
    photoHeightMode: 'state',
    picScale: state.picScale,
    imageY: state.imageY,
    imageX: state.imageX,
    mainboxY: state.mainboxY,
    textGap: state.textGap,
    textSize: state.textSize,
    headlineYOffset: state.headlineYOffset,
    t2Size: state.t2Size,
    logoVariant: state.logoMode && is51 && (section === 'gray') ? 'white' : state.logoVariant,
    t2: isInfographic ? '' : state.t2,
    logoMode: isInfographic ? false : state.logoMode,
    secondary: false,
    t2YOffset: state.t2YOffset,
    t2Hide: state.t2Hide,
    callT1: state.callT1,
    callT2: state.callT2,
    callT3: state.callT3,
    callLineHeight: state.callLineHeight,
    callerXOffset: state.callerXOffset,
    imageFit: state.imageFit,
    exT1: state.exT1,
    exT2: state.exT2,
    exT3: state.exT3,
    exLineHeight: state.exLineHeight,
    exCallerXOffset: state.exCallerXOffset,
    exImageFit: state.exImageFit,
    qnaLogoXOffset: state.qnaLogoXOffset,
    qnaLogoHide: isInfographic ? false : state.qnaLogoHide,
    filename: isInfographic ? 'qna_post' : filenameForExport()
  };
  if (isInfographic && window.QNA && typeof window.QNA.attachInfographicExportFields === 'function') {
    window.QNA.attachInfographicExportFields(item, state);
  }
  if (isInfographic) window.QNA?.freezeMojazManualLayoutForExport?.([item]); // v3.14.78 «موجز الأخبار»
  return item;
}
async function renderPngBlob(item) {
  const result = await renderPngResult(item);
  return result.blob;
}
async function renderPngResult(item) {
  const imageUrl = item.imageUrl || '';
  const exportFrame = imageUrl && item.photoHeightMode === 'auto'
    ? await autoFrameForExportImage(item, imageUrl)
    : { photoHeight: state.photoHeight, picScale: item.picScale };
  const res = await fetch('/api/render', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      template: (item.template && item.template.startsWith('new-templates-51')) ? 'new-templates-51' : item.template,
      section: item.section || '',
      headline: item.headline,
      date: state.date,
      contentLang: (item && item.contentLang) || (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar'),
      imageUrl,
      imageWidth: item.imageWidth || state.imageWidth,
      imageHeight: item.imageHeight || state.imageHeight,
      imageAspectRatio: item.imageAspectRatio || state.imageAspectRatio,
      photoHeight: exportFrame.photoHeight,
      picScale: exportFrame.picScale,
      imageY: item.imageY,
      imageX: item.imageX,
      mainboxY: item.mainboxY,
      textGap: item.textGap,
      textSize: item.textSize,
      headlineYOffset: getEffectiveHeadlineYOffset(item),
      t2Size: item.t2Size,
      logoVariant: item.logoVariant || 'anabi',
      t2: item.t2 || '',
      logoMode: item.logoMode,
      t2YOffset: item.t2YOffset,
      t2Hide: item.t2Hide,
      callT1: item.callT1 ?? state.callT1 ?? '',
      callT2: item.callT2 ?? state.callT2 ?? '',
      callT3: item.callT3 ?? state.callT3 ?? '',
      imageFit: item.imageFit ?? state.imageFit ?? 'cover',
      callLineHeight: item.callLineHeight ?? state.callLineHeight ?? 1.4,
      callerXOffset: item.callerXOffset ?? state.callerXOffset ?? 0,
      exT1: item.exT1 ?? state.exT1 ?? '',
      exT2: item.exT2 ?? state.exT2 ?? '',
      exT3: item.exT3 ?? state.exT3 ?? '',
      exImageFit: item.exImageFit ?? state.exImageFit ?? 'cover',
      exLineHeight: item.exLineHeight ?? state.exLineHeight ?? 1.4,
      exCallerXOffset: item.exCallerXOffset ?? state.exCallerXOffset ?? 0,
      qnaLogoHide: Boolean(item.qnaLogoHide ?? state.qnaLogoHide),
      filename: item.filename,
      secondary: item.secondary,
      // A generated template's own fields, or {} for the built-in templates. Without this the
      // server rendered «نسخ المنشور» and the older export buttons with empty text boxes.
      ...(item.generatedFields
        ? { generatedFields: item.generatedFields }
        : (window.QNA && typeof window.QNA.collectGeneratedFieldsPayload === 'function'
          ? (() => {
            const payload = window.QNA.collectGeneratedFieldsPayload(activeTemplateMeta);
            // v3.14.117: the hand-set «ارتفاع الإطار» flag belongs to the editor's picture only; an auto-sized export
            // picture (multi-image) keeps the auto frame, as before.
            if (item.photoHeightMode === 'auto' && payload && payload.generatedFields) payload.generatedFields.photoHeightManual = false;
            return payload;
          })()
          : {})),
      ...(window.QNA && typeof window.QNA.collectInfographicRenderPayload === 'function'
        ? window.QNA.collectInfographicRenderPayload(item)
        : {}),
      ...identityPayload()
    })
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(e.error || `HTTP ${res.status}`);
  }
  const blob = await res.blob();
  const savedUrl = res.headers.get('X-QNA-Saved-To') || '';
  return { blob, savedUrl };
}
function buildPreviewUrlForItem(item, exportFrame, renderMode = true) {
  const params = new URLSearchParams();
  const is51 = item.template && item.template.startsWith('new-templates-51');
  const templateId = is51 ? 'new-templates-51' : item.template;
  const section = is51 ? item.template.replace('new-templates-51-', '') : '';
  if (is51) {
    const rawSec = item.section || section;
    params.set('section', (!rawSec || rawSec === 'new-templates-51') ? 'local' : rawSec);
  }
  params.set('headline', item.headline || '');
  params.set('contentLang', item.contentLang || window.QNA.getContentLanguage());
  params.set('date', state.date || '');
  params.set('image', item.imageUrl || '');
  params.set('photoHeight', exportFrame.photoHeight);
  params.set('picScale', exportFrame.picScale);
  params.set('imageY', item.imageY ?? 50);
  params.set('imageX', item.imageX ?? 50);
  params.set('mainboxY', item.mainboxY ?? 0);
  params.set('textGap', item.textGap ?? state.textGap);
  params.set('textSize', item.textSize ?? state.textSize);
  params.set('headlineYOffset', item.headlineYOffset ?? state.headlineYOffset);
  params.set('t2Size', item.t2Size ?? state.t2Size);
  params.set('logoVariant', item.logoVariant || 'anabi');
  params.set('t2', item.t2 || '');
  params.set('logoMode', item.logoMode ? (item.logoMode === 'secondary' ? 'secondary' : '1') : '0');
  params.set('t2YOffset', item.t2YOffset ?? 0);
  params.set('t2Hide', item.t2Hide ? '1' : '0');
  // A generated template writes its field values as one JSON param; the shell reads them back.
  if (window.QNA && typeof window.QNA.writeGeneratedPreviewParams === 'function') {
    window.QNA.writeGeneratedPreviewParams(params, activeTemplateMeta, item);
  }
  // «الأمير ومعاليه» writes its frame params (public/js/amir-post/)
  if (window.QNA && typeof window.QNA.writeAmirFramePreviewParams === 'function') {
    window.QNA.writeAmirFramePreviewParams(params, item, state);
  }
  if (window.QNA && typeof window.QNA.writeAmirFrameDefaultWidthParam === 'function') window.QNA.writeAmirFrameDefaultWidthParam(params, item, state); // v3.14.56 hook
  // اتصال الأمير writes its own params (public/js/amir-call-post/)
  if (window.QNA && typeof window.QNA.writeAmirCallPreviewParams === 'function') {
    window.QNA.writeAmirCallPreviewParams(params, item, state);
  } else {
    if (item.callT1 ?? state.callT1) params.set('callT1', item.callT1 ?? state.callT1);
    if (item.callT2 ?? state.callT2) params.set('callT2', item.callT2 ?? state.callT2);
    if (item.callT3 ?? state.callT3) params.set('callT3', item.callT3 ?? state.callT3);
    if (item.imageFit ?? state.imageFit) params.set('imageFit', item.imageFit ?? state.imageFit);
    if (item.callLineHeight ?? state.callLineHeight) params.set('callLineHeight', item.callLineHeight ?? state.callLineHeight);
    if (item.callerXOffset ?? state.callerXOffset) params.set('callerXOffset', item.callerXOffset ?? state.callerXOffset);
  }
  // اتصال معاليه writes its own params (public/js/excellency-call-post/)
  if (window.QNA && typeof window.QNA.writeExcellencyPreviewParams === 'function') {
    window.QNA.writeExcellencyPreviewParams(params, item, state);
  } else {
    if (item.exT1 ?? state.exT1) params.set('exT1', item.exT1 ?? state.exT1);
    if (item.exT2 ?? state.exT2) params.set('exT2', item.exT2 ?? state.exT2);
    if (item.exT3 ?? state.exT3) params.set('exT3', item.exT3 ?? state.exT3);
    if (item.exImageFit ?? state.exImageFit) params.set('exImageFit', item.exImageFit ?? state.exImageFit);
    if (item.exLineHeight ?? state.exLineHeight) params.set('exLineHeight', item.exLineHeight ?? state.exLineHeight);
    if (item.exCallerXOffset ?? state.exCallerXOffset) params.set('exCallerXOffset', item.exCallerXOffset ?? state.exCallerXOffset);
  }
  if (item.qnaLogoXOffset ?? state.qnaLogoXOffset) params.set('qnaLogoXOffset', String(item.qnaLogoXOffset ?? state.qnaLogoXOffset));
  const rawQnaLogoHide = item.qnaLogoHide ?? state.qnaLogoHide;
  if (rawQnaLogoHide === true || rawQnaLogoHide === 1 || rawQnaLogoHide === '1' || rawQnaLogoHide === 'true') {
    params.set('qnaLogoHide', '1');
  }
  if (item.secondary) params.set('secondary', '1');
  if (renderMode) params.set('renderMode', '1');
  if (window.QNA && typeof window.QNA.writeInfographicPreviewParams === 'function') {
    window.QNA.writeInfographicPreviewParams(params, item, state);
  }
  params.set('cb', Date.now());
  return `/sos-qna-editor/preview/${encodeURIComponent(templateId || 'post')}?${params.toString()}`;
}
function waitForIframeLoad(frame, timeoutMs = 12000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error('Local preview timed out'));
    }, timeoutMs);
    const cleanup = () => {
      clearTimeout(timer);
      frame.removeEventListener('load', onLoad);
      frame.removeEventListener('error', onError);
    };
    const onLoad = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error('Local preview failed to load'));
    };
    frame.addEventListener('load', onLoad);
    frame.addEventListener('error', onError);
  });
}
function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('Could not read image'));
    reader.readAsDataURL(blob);
  });
}
async function urlToDataUrl(url, baseUrl = window.location.href) {
  const absoluteUrl = new URL(url, baseUrl).href;
  if (absoluteUrl.startsWith('data:')) return absoluteUrl;
  const res = await fetch(absoluteUrl, { cache: 'force-cache' });
  if (!res.ok) throw new Error(`Could not load image asset (${res.status})`);
  return blobToDataUrl(await res.blob());
}
async function inlineCssUrls(cssText, baseUrl) {
  const urlMatches = Array.from(String(cssText || '').matchAll(/url\((['"]?)([^'")]+)\1\)/g));
  const replacements = new Map();
  for (const match of urlMatches) {
    const rawUrl = match[2];
    if (!rawUrl || rawUrl.startsWith('data:') || replacements.has(rawUrl)) continue;
    replacements.set(rawUrl, await urlToDataUrl(rawUrl, baseUrl));
  }
  let nextCss = String(cssText || '');
  replacements.forEach((dataUrl, rawUrl) => {
    nextCss = nextCss.split(rawUrl).join(dataUrl);
  });
  return nextCss;
}
function svgTextEscape(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
function imageFromUrl(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load local render image'));
    img.src = url;
  });
}
let exportFontsReady = null;
let exportTemplateMetaCache = new Map();
function loadCanvasImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load image for local export'));
    img.src = new URL(src, window.location.href).href;
  });
}
async function ensureExportFonts() {
  if (!exportFontsReady) {
    exportFontsReady = Promise.all([
      new FontFace('DINNextArabic-Regular', 'url(/sos-qna-editor/fonts/din-next-lt-w23-regular.ttf)').load(),
      new FontFace('DINNextArabic-Bold', 'url(/sos-qna-editor/fonts/DIN_NEXT__ARABIC_bold.ttf)').load()
    ]).then(fonts => {
      fonts.forEach(font => document.fonts.add(font));
      return document.fonts.ready;
    });
  }
  return exportFontsReady;
}
async function getExportTemplateMeta(templateId) {
  const id = templateId || 'post';
  if (exportTemplateMetaCache.has(id)) return exportTemplateMetaCache.get(id);
  // v3.14.08 (+ QND general news, v3.14.174 «إخفاء التمهيدي»): the template changed after release; a browser-cached copy would export the old layout under a fresh preview.
  const res = await fetch(`/sos-qna-editor/templates/${encodeURIComponent(id)}/meta.json`, { cache: ['statements-landscape-post', 'un-npt-qnd2026-news'].includes(id) ? 'no-store' : 'force-cache' });
  if (!res.ok) throw new Error(`Could not load template metadata (${res.status})`);
  const meta = await res.json();
  exportTemplateMetaCache.set(id, meta);
  return meta;
}
function parseCornerRadius(value) {
  const parts = String(value || '0').match(/[\d.]+/g) || [0];
  const nums = parts.map(n => parseFloat(n) || 0);
  if (nums.length === 1) return [nums[0], nums[0], nums[0], nums[0]];
  if (nums.length === 2) return [nums[0], nums[1], nums[0], nums[1]];
  if (nums.length === 3) return [nums[0], nums[1], nums[2], nums[1]];
  return [nums[0], nums[1], nums[2], nums[3]];
}
function roundedRectPath(ctx, x, y, w, h, radii) {
  const [rtl, rtr, rbr, rbl] = radii.map(r => Math.max(0, Math.min(r, w / 2, h / 2)));
  ctx.beginPath();
  ctx.moveTo(x + rtl, y);
  ctx.lineTo(x + w - rtr, y);
  if (rtr) ctx.quadraticCurveTo(x + w, y, x + w, y + rtr); else ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h - rbr);
  if (rbr) ctx.quadraticCurveTo(x + w, y + h, x + w - rbr, y + h); else ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + rbl, y + h);
  if (rbl) ctx.quadraticCurveTo(x, y + h, x, y + h - rbl); else ctx.lineTo(x, y + h);
  ctx.lineTo(x, y + rtl);
  if (rtl) ctx.quadraticCurveTo(x, y, x + rtl, y); else ctx.lineTo(x, y);
  ctx.closePath();
}
function exportFrameForItem(meta, item, exportFrame) {
  const image = meta.fields && meta.fields.image ? meta.fields.image : {};
  const scale = image.type === 'logo' || image.fullWidth ? 1 : (parseFloat(exportFrame.picScale) || 100) / 100;
  const width = Math.round((image.width || templateRules.imageWidth) * scale);
  const height = Math.round((parseFloat(exportFrame.photoHeight) || image.height || templateRules.photoHeightDefault) * scale);
  const left = image.fullWidth ? 0 : Math.round((1080 - width) / 2);
  let top = parseFloat(image.top) || 0;
  if (image.centerVertically) top = Math.round((1350 - height) / 2);
  return { left, top, width, height, image };
}
function drawFrameImage(ctx, img, frame, imageY = 0, imageX = 50, templateId = '', logoMode = false, isSecondary = false, isGraySection = false) {
  const isSec = isSecondary || logoMode === 'secondary' || templateId === 'post-image';
  if ((logoMode || isSec) && templateId && (templateId.startsWith('new-templates-51') || templateId === 'post-image')) {
    if (img) {
      ctx.save();
      const canvasW = 1080;
      const fullCanvasH = 1350;
      const coloredLogoFrameHeight = (typeof getColored51LogoFrameHeight === 'function') ? getColored51LogoFrameHeight() : 577.5;
      let canvasH = (isGraySection && logoMode && !isSec) ? 595 : (logoMode && !isSec ? coloredLogoFrameHeight : 607.5);
      let destY = isSec ? 371.25 : ((isGraySection && logoMode) ? 140 : 87.75);
      let scale;
      if (isGraySection && logoMode && !isSec && typeof getGrayLogoFitScale === 'function') {
        scale = getGrayLogoFitScale(img.naturalWidth, canvasW);
      } else if (logoMode && !isSec && typeof getColored51LogoFitScale === 'function') {
        scale = getColored51LogoFitScale(img.naturalWidth, canvasW);
      } else {
        scale = Math.min(canvasW / img.naturalWidth, canvasH / img.naturalHeight);
      }

      if (isSec) {
        const widthFitHeight = canvasW * (img.naturalHeight / img.naturalWidth);
        if (widthFitHeight <= fullCanvasH) {
          canvasH = widthFitHeight;
          destY = (fullCanvasH - canvasH) / 2;
          scale = canvasW / img.naturalWidth;
        } else {
          canvasH = fullCanvasH;
          destY = 0;
          scale = Math.min(canvasW / img.naturalWidth, canvasH / img.naturalHeight);
        }
      }
      
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvasW;
      tempCanvas.height = canvasH;
      const tempCtx = tempCanvas.getContext('2d');
      
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const dx = (canvasW - drawW) / 2;
      const dy = (logoMode && !isSec && !isGraySection) ? 0 : (canvasH - drawH) / 2;
      
      tempCtx.drawImage(img, dx, dy, drawW, drawH);

      if (isGraySection && logoMode && !isSec && typeof getGrayLogoBackgroundVeilOpacity === 'function') {
        tempCtx.fillStyle = `rgba(95, 95, 95, ${getGrayLogoBackgroundVeilOpacity()})`;
        tempCtx.fillRect(0, 0, canvasW, canvasH);
      }
      
      tempCtx.globalCompositeOperation = 'destination-in';
      const grad = tempCtx.createLinearGradient(0, 0, 0, canvasH);
      const featherPx = (isGraySection && logoMode && !isSec) ? 80 : 40; // 30 pt = 40px in the regular 51 logo workflow
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(featherPx / canvasH, 'rgba(0,0,0,1)');
      grad.addColorStop(1 - featherPx / canvasH, 'rgba(0,0,0,1)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      tempCtx.fillStyle = grad;
      tempCtx.fillRect(0, 0, canvasW, canvasH);
      
      if (!window.QNA?.drawSecondaryPhotoWithFooterProtection?.(ctx, tempCanvas, destY, templateId, isSec)) {
        ctx.drawImage(tempCanvas, 0, destY);
      }
      ctx.restore();
    }
    return;
  }

  if (frame.image.feather && typeof drawDirectionalFeatherFrameImage === 'function') {
    drawDirectionalFeatherFrameImage(ctx, img, frame, imageY, imageX, templateId);
    return;
  }
  const fit = frame.image.fit || (frame.image.type === 'logo' ? 'contain' : 'cover');
  ctx.save();
  roundedRectPath(ctx, frame.left, frame.top, frame.width, frame.height, parseCornerRadius(frame.image.borderRadius || '48px 0 48px 0'));
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.clip();

  if (img) {
    let scale = templateId === 'phone-call-post'
      ? (frame.height / img.naturalHeight)
      : (fit === 'contain'
        ? Math.min(frame.width / img.naturalWidth, frame.height / img.naturalHeight)
        : Math.max(frame.width / img.naturalWidth, frame.height / img.naturalHeight));
    if (templateId === 'phone-call-post') {
      const userScale = (parseFloat(state.picScale) || 100) / 100;
      scale *= userScale;
    }
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const posX = (imageX !== undefined && imageX !== null && imageX !== '') ? parseFloat(imageX) : 50;
    const defaultY = templateId === 'phone-call-post' ? 50 : 0;
    const posY = (imageY !== undefined && imageY !== null && imageY !== '') ? parseFloat(imageY) : defaultY;

    const containerAspect = frame.width / frame.height;
    const imageAspect = img.naturalWidth / img.naturalHeight;
    let transY = 0;
    if (templateId !== 'phone-call-post' && containerAspect <= imageAspect) {
      transY = -posY * 4;
    }
    
    const dx = fit === 'contain'
      ? frame.left + (frame.width - drawW) / 2
      : frame.left + (frame.width - drawW) * ((isNaN(posX) ? 50 : posX) / 100);
    const dy = fit === 'contain'
      ? frame.top + (frame.height - drawH) / 2
      : frame.top + (frame.height - drawH) * ((isNaN(posY) ? 50 : posY) / 100) + transY;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }
  ctx.restore();

  const stroke = frame.image.stroke || (frame.image.type === 'logo' ? { width: 2, color: '#ffffff' } : {});
  const strokeWidth = parseFloat(stroke.width) || 0;
  if (strokeWidth > 0 || frame.image.type === 'logo') {
    ctx.save();
    ctx.lineWidth = strokeWidth || 2;
    ctx.strokeStyle = stroke.color || '#ffffff';
    roundedRectPath(ctx, frame.left, frame.top, frame.width, frame.height, parseCornerRadius(frame.image.borderRadius || '48px 0 48px 0'));
    ctx.stroke();
    ctx.restore();
  }
}
// wrapTextLines is loaded globally from public/js/wrap-text-lines.js
function drawHeadline(ctx, meta, item, frame) {
  const headline = meta.fields && meta.fields.headline ? meta.fields.headline : {};
  const text = String(item.headline || '').trim();
  if (!text || headline.enabled === false || headline.type === 'hidden') return;
  
  const baseFontSize = (parseFloat(headline.fontSize) || 54) * ((parseFloat(item.textSize) || 13) / 13);
  let fontSize = baseFontSize;
  
  let top = parseFloat(headline.top) || 0;
  let height = 0;
  if (meta.name === 'new-templates-51') {
    height = 370;
    top = 1185.257 - height;
  } else if (meta.name === 'phone-call-post') {
    top = parseFloat(headline.top) || 765;
  } else if (frame && frame.image && frame.image.type === 'logo') {
    top = (parseFloat(frame.image.top) || 172) + (parseFloat(frame.image.height) || 550) + (parseFloat(item.textGap) || 50);
  } else if (frame) {
    top = frame.top + frame.height + (parseFloat(item.textGap) || parseFloat(headline.gapFromImage) || 50);
  }

  let wrapWidth = parseFloat(headline.width) || 1000;
  if (meta.name === 'new-templates-51') {
    wrapWidth -= 76;
  }
  
  const paragraphs = String(text || '').split(/\n/);
  let lines = [];
  let isLastLineOfPara = [];

  // For amir-post & amir-post-grey, enforce protection area and dynamically reduce font size to fit available space
  if ((meta.name === 'amir-post' || meta.name === 'amir-post-grey') && frame && window.QNA && typeof window.QNA.calculateAmirCanvasHeadlineLayout === 'function') {
    const amirLayout = window.QNA.calculateAmirCanvasHeadlineLayout(ctx, item, frame, baseFontSize, wrapWidth, paragraphs, wrapTextLines);
    top = amirLayout.top;
    fontSize = amirLayout.fontSize;
  } else if (meta.name === 'new-templates-51') {
    const maxHeight = 336; // 370px height - 34px padding (16px top + 18px bottom)
    const minFontSize = 24;
    const step = 1;
    
    while (fontSize > minFontSize) {
      ctx.save();
      ctx.font = `300 ${fontSize}px DINNextArabic-Regular`;
      const lineHeight = fontSize * 1.6;
      
      const tempLines = [];
      paragraphs.forEach(paragraph => {
        const pLines = wrapTextLines(ctx, paragraph.trim(), wrapWidth);
        pLines.forEach(line => tempLines.push(line));
      });
      
      const totalHeight = tempLines.length * lineHeight;
      ctx.restore();
      
      if (totalHeight <= maxHeight) {
        break;
      }
      fontSize -= step;
    }
    if (fontSize < minFontSize) fontSize = minFontSize;
  }

  const lineHeight = fontSize * (parseFloat(headline.lineHeightFactor) || 1.6);

  const contentLang = (item && item.contentLang) || (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : state.contentLang);
  const isLtrContent = window.QNA && typeof window.QNA.isLtrContent === 'function'
    ? window.QNA.isLtrContent(contentLang)
    : (contentLang === 'en');

  ctx.save();
  ctx.font = `300 ${fontSize}px DINNextArabic-Regular`;
  ctx.direction = isLtrContent ? 'ltr' : (headline.direction || 'rtl');
  let align = isLtrContent ? 'left' : (headline.align || 'center');
  if (!isLtrContent && align === 'justify') align = 'right';
  ctx.textAlign = align;
  ctx.textBaseline = 'top';
  ctx.fillStyle = headline.color || '#ffffff';
  if (meta.name === 'new-templates-51') {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowOffsetY = 5;
    ctx.shadowBlur = 5;
  } else if (meta.name === 'phone-call-post') {
    ctx.shadowColor = 'transparent';
    ctx.shadowOffsetY = 0;
    ctx.shadowBlur = 0;
  } else {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.92)';
    ctx.shadowOffsetY = 5;
    ctx.shadowBlur = 0;
  }

  // Now wrap using the final optimal font size
  paragraphs.forEach(paragraph => {
    const pLines = wrapTextLines(ctx, paragraph.trim(), wrapWidth);
    pLines.forEach((line, idx) => {
      lines.push(line);
      isLastLineOfPara.push(idx === pLines.length - 1);
    });
  });

  const totalHeight = lines.length * lineHeight;
  
  let x = (parseFloat(headline.left) || 0) + (parseFloat(headline.width) || 1000) / 2;
  let boxHeight = parseFloat(headline.height) || totalHeight;
  if (meta.name === 'new-templates-51') {
    boxHeight = height;
  }
  let yStart = top + Math.max(0, (boxHeight - totalHeight) / 2);
  if (meta.name === 'new-templates-51') {
    if (isLtrContent) {
      x = (parseFloat(headline.left) || 72.944) + 38;
    } else {
      x = (parseFloat(headline.left) || 72.944) + (parseFloat(headline.width) || 935.501) - 38;
    }
    // v3.14.277: the middle of the panel drawn in draw-canvas-fixed-elements.js, as in the template
    yStart = window.QNA.center51CanvasText(ctx, lines, lineHeight, 758.709 + (parseFloat(item.mainboxY) || 0), 369.291)
      + getEffectiveHeadlineYOffset(item);
  }
  
  lines.forEach((line, index) => {
    const isLast = isLastLineOfPara[index];
    if (meta.name === 'new-templates-51') {
      let renderedLine = line;
      if (!isLtrContent && !isLast && typeof justifyLineWithKashidas === 'function') {
        renderedLine = justifyLineWithKashidas(ctx, line, wrapWidth);
      }
      if (!isLtrContent && !isLast && typeof drawJustifiedTextLine === 'function') {
        drawJustifiedTextLine(ctx, renderedLine, x, yStart + index * lineHeight, wrapWidth, true);
      } else {
        ctx.fillText(renderedLine, x, yStart + index * lineHeight);
      }
    } else {
      ctx.fillText(line, x, yStart + index * lineHeight);
    }
  });
  ctx.restore();
}
async function drawDate(ctx, meta, item) {
  const field = meta.fields && meta.fields.date ? meta.fields.date : {};
  if (field.enabled === false || field.type === 'hidden') return;
  const isAmir = meta.name === 'amir-post' || meta.name === 'amir-post-grey';
  const dateVal = String((item && item.date) || state.date || '').trim();
  const lines = isAmir
    ? (() => {
        const clean = dateVal.replace(/،/g, '').replace(/,/g, '');
        const parts = clean.split(/\s+/);
        return parts.length > 1 ? [parts.shift(), parts.join(' ')] : [dateVal];
      })()
    : [dateVal];
  const fontSize = parseFloat(field.fontSize) || (isAmir ? 20 : 19);
  const lineHeight = isAmir ? 29 : 22;
  
  let left = parseFloat(field.left) || 777;
  let top = parseFloat(field.top) || (isAmir ? 39 : 1263);
  if (meta.name === 'new-templates-51') {
    const mainboxY = parseFloat((item && item.mainboxY) || state.mainboxY || 0);
    top = 1126.332 + mainboxY;
    if (item && (item.secondary || item.logoMode === 'secondary')) {
      left = 829.653;
      top = 1126.332;
    }
  }
  if (typeof getAmirDateCoords === 'function') {
    left = getAmirDateCoords(meta, item, left);
  } else if (window.QNA && typeof window.QNA.getAmirDateCoords === 'function') {
    left = window.QNA.getAmirDateCoords(meta, item, left);
  }
  let width = parseFloat(field.width) || 166;
  if (meta.name === 'new-templates-51') { // v3.14.276: a long date widens its background instead of leaving it (as in the preview)
    ctx.save();
    ctx.font = `700 ${fontSize}px DINNextArabic-Bold`;
    const grow = Math.max(0, Math.ceil(ctx.measureText(dateVal).width + 30 - width));
    ctx.restore();
    if (item && (item.secondary || item.logoMode === 'secondary')) left -= grow;
    width += grow;
  }

  if (field.backgroundColor) {
    ctx.save();
    let bgColor = field.backgroundColor;
    
    if (meta.name === 'new-templates-51') {
      const section = item.section || 'local';
      const dateColors = {
        'local': '#621527',
        'general-intl': '#293982',
        'economy': '#0f3f48',
        'culture': '#544c28',
        'sports': '#3b852c',
        'tech': '#4b1758',
        'misc': '#b56330',
        'gray': '#3f3f3f'
      };
      bgColor = dateColors[section] || '#621527';
    }
    
    ctx.fillStyle = bgColor;
    const cornerRadius = meta.name === 'new-templates-51' ? '0px 0px 14px 14px' : (field.cornerRadius || '0');
    roundedRectPath(ctx, left, top, width, parseFloat(field.height) || 31.668, parseCornerRadius(cornerRadius));
    ctx.fill();
    ctx.restore();
  }
  
  ctx.save();
  ctx.font = `700 ${fontSize}px DINNextArabic-Bold`;
  const dateLang = (item && item.contentLang) || (window.QNA && window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar');
  const isDateLtr = window.QNA && typeof window.QNA.isLtrContent === 'function' ? window.QNA.isLtrContent(dateLang) : false;
  ctx.direction = isDateLtr ? 'ltr' : (field.direction || 'rtl');
  ctx.textAlign = field.align || 'center';
  ctx.textBaseline = 'top';
  let textTopOffset = field.backgroundColor ? top + 6 : top;
  if (meta.name === 'new-templates-51') { // v3.14.277: the digits in the middle of the seen part (the panel covers 1.66px), as in the template
    const covered = item && (item.secondary || item.logoMode === 'secondary') ? 0 : 1.66;
    textTopOffset = window.QNA.center51CanvasText(ctx, ['0'], 0, top + covered, (parseFloat(field.height) || 31.668) - covered);
  }
  ctx.fillStyle = field.color || '#ffffff';
  const x = left + width / 2;
  lines.forEach((line, index) => ctx.fillText(line, x, textTopOffset + index * lineHeight));
  ctx.restore();
}
async function renderClientPngBlob(item) {
  const imageUrl = item.imageUrl || '';
  const exportFrame = imageUrl && item.photoHeightMode === 'auto'
    ? await autoFrameForExportImage(item, imageUrl)
    : { photoHeight: state.photoHeight, picScale: item.picScale };
  const templateIdForMeta = (item.template && item.template.startsWith('new-templates-51')) ? 'new-templates-51' : item.template;
  const meta = await getExportTemplateMeta(templateIdForMeta);
  await ensureExportFonts();

  // A generated template composes its post through the SAME function its live preview uses,
  // which in turn is the compositor that drew the original design. Nothing below this line —
  // the hand-written drawing code that serves the eight built-in templates — runs for it, and
  // nothing here runs for them.
  if (meta.variant === 'generated') {
    const [{ composeGeneratedPostCanvas }, { getGeneratedFieldValues }] = await Promise.all([
      import('/sos-qna-editor/public/js/generated-template/compose-generated-post-canvas.js?v=20261226_v314272'), // v3.14.129: same key as the preview (browsers keep JS 10 min)
      import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js')
    ]);
    let imageAspectRatio = item.imageAspectRatio;
    let imageWidth = item.imageWidth;
    let imageHeight = item.imageHeight;
    if (imageUrl && !imageAspectRatio) {
      try {
        const size = await readImageSize(imageUrl);
        if (size && size.width && size.height) {
          imageWidth = size.width;
          imageHeight = size.height;
          imageAspectRatio = size.height / size.width;
        }
      } catch (_) {}
    }

    const values = {
      ...getGeneratedFieldValues(),
      date: item.date || state.date,
      secondary: item.secondary || false,
      logoMode: item.logoMode || false,
      photoHeight: item.photoHeight || state.photoHeight,
      photoHeightManual: item.photoHeightManual !== undefined ? item.photoHeightManual : (item.photoHeightMode === 'auto' ? false : Boolean(state.photoHeightManual)), // v3.14.117 (Carbon)
      picScale: item.picScale || state.picScale,
      imageY: item.imageY !== undefined ? item.imageY : state.imageY,
      imageX: item.imageX !== undefined ? item.imageX : state.imageX,
      imageWidth: imageWidth || (item.imageUrl === state.imageUrl ? state.imageWidth : 0),
      imageHeight: imageHeight || (item.imageUrl === state.imageUrl ? state.imageHeight : 0),
      imageAspectRatio: imageAspectRatio || (item.imageUrl === state.imageUrl ? state.imageAspectRatio : 0),
      textSize: item.textSize !== undefined ? item.textSize : state.textSize,
      t2Size: item.t2Size !== undefined ? item.t2Size : state.t2Size,
      t2YOffset: item.t2YOffset !== undefined ? item.t2YOffset : state.t2YOffset,
      t2Hide: item.t2Hide !== undefined ? item.t2Hide : state.t2Hide, // v3.14.103
      headline: item.headline !== undefined ? item.headline : state.headline,
      headlineYOffset: item.headlineYOffset !== undefined ? item.headlineYOffset : state.headlineYOffset,
      badge: item.t2 !== undefined ? item.t2 : state.t2
    };
    const lang = (window.QNA && typeof window.QNA.getContentLanguage === 'function')
      ? window.QNA.getContentLanguage() : 'ar';
    // v3.14.05: statements-landscape-post only — its red label comes from its own box + its Medium font is loaded.
    const [{ resolveGeneratedExportBadge }, { ensureGeneratedExportMediumFont }] = await Promise.all([
      import('/sos-qna-editor/public/js/generated-template/resolve-generated-export-badge.js'),
      import('/sos-qna-editor/public/js/generated-template/ensure-generated-export-medium-font.js')
    ]);
    await ensureGeneratedExportMediumFont(meta);
    values.badge = resolveGeneratedExportBadge(meta, getGeneratedFieldValues(), values.badge, lang);
    const firstSlot = (meta.source && meta.source.layers || [])
      .find(l => l.templateRole === 'image-slot');
    if (firstSlot && !values[firstSlot.fieldName] && imageUrl) values[firstSlot.fieldName] = imageUrl;
    const composed = await composeGeneratedPostCanvas(meta, values, { lang });
    return await new Promise((resolve, reject) => {
      composed.toBlob(b => (b ? resolve(b) : reject(new Error('Export PNG could not be encoded.'))),
                      'image/png');
    });
  }

  const canvas = document.createElement('canvas');
  canvas.width = meta.canvas && meta.canvas.width ? meta.canvas.width : 1080;
  canvas.height = meta.canvas && meta.canvas.height ? meta.canvas.height : 1350;
  const ctx = canvas.getContext('2d');
  let defaultBackgroundUrl = `/sos-qna-editor/templates/${encodeURIComponent(templateIdForMeta || 'post')}/${meta.background || 'background.png'}`;
  const resolveBgFn = typeof resolveBackgroundUrlForLanguage === 'function'
    ? resolveBackgroundUrlForLanguage
    : (window.QNA && window.QNA.resolveBackgroundUrlForLanguage);
  if (typeof resolveBgFn === 'function') {
    defaultBackgroundUrl = resolveBgFn(templateIdForMeta, item && item.contentLang, defaultBackgroundUrl);
  }
  if (templateIdForMeta === 'amir-post') {
    defaultBackgroundUrl += (defaultBackgroundUrl.includes('?') ? '&' : '?') + 'v=20261102_amir_footer23';
  }
  const isSecondary = item.secondary || item.template === 'post-image';
  const isGraySection = typeof isGray51Item === 'function' && isGray51Item(item);
  // Hasan's supplied colored 51 artwork; Gray and statement/interview templates keep their own assets.
  const colored51Section = String(item.section || (item.template === 'new-templates-51' ? 'local' : String(item.template || '').replace(/^new-templates-51-/, ''))).trim();
  if (templateIdForMeta === 'new-templates-51' && !isGraySection && ['local', 'general-intl', 'economy', 'culture', 'sports', 'tech', 'misc'].includes(colored51Section)) {
    defaultBackgroundUrl = '/sos-qna-editor/templates/new-templates-51/assets/' + (isSecondary ? '51_sec_bg.png' : '51_main_bg.png') + '?v=20261101_footer_19';
  }
  if (isGraySection) {
    try {
      const grayBackgroundUrl = isSecondary
        ? '/sos-qna-editor/templates/new-templates-51/assets/51_gray_secondary_bg.png?v=20260713_gray_secondary_1'
        : '/sos-qna-editor/templates/new-templates-51/assets/51_gray_bg.png?v=20260713_gray_logo_mode_4';
      background = await loadCanvasImage(grayBackgroundUrl);
    } catch (err) {
      background = await loadCanvasImage(defaultBackgroundUrl);
    }
  } else {
    background = await loadCanvasImage(defaultBackgroundUrl);
  }
  ctx.filter = item.template === 'amir-post-grey' ? 'grayscale(100%) brightness(2)' : 'none';
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
  ctx.filter = 'none';

  if (item.logoMode && item.template && item.template.startsWith('new-templates-51') && !isSecondary && !isGraySection) {
    const whiteBgHeight = typeof getColored51LogoWhiteBackgroundHeight === 'function'
      ? getColored51LogoWhiteBackgroundHeight()
      : 766;
    try {
      const whiteBacking = await loadCanvasImage('/sos-qna-editor/templates/new-templates-51/assets/whitebackground.png?v=20260713_restore_whitebackground_1');
      ctx.drawImage(whiteBacking, 0, 0, 1080, whiteBgHeight);
    } catch (err) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 1080, whiteBgHeight);
    }
  }

  const frame = exportFrameForItem(meta, item, exportFrame);
  if (item.template && (item.template.startsWith('new-templates-51') || item.template === 'post-image')) {
    if (isSecondary) {
      frame.top = 371.25;
      frame.height = 607.5;
    } else if (item.logoMode) {
      frame.top = isGraySection ? 140 : 87.75;
      frame.height = isGraySection ? 595 : ((typeof getColored51LogoFrameHeight === 'function') ? getColored51LogoFrameHeight() : 577.5);
    }
  } else if (item.template === 'amir-post' || item.template === 'amir-post-grey') {
    if (isSecondary) {
      frame.top = Math.round((1350 - frame.height) / 2);
    } else {
      const offset = Number((item && item.frameOffsetY) ?? (exportFrame && exportFrame.frameOffsetY) ?? (state && state.frameOffsetY) ?? 0);
      if (Number.isFinite(offset)) frame.top += offset;
    }
  }

  const photo = imageUrl ? await loadCanvasImage(imageUrl) : null;
  if (photo || frame.image.type === 'logo') {
    drawFrameImage(ctx, photo, frame, item.imageY, item.imageX, item.template, item.logoMode, isSecondary, isGraySection);
  }
  await drawCanvasFixedElements(ctx, meta, item);
  if (!isSecondary || (item.template !== 'amir-post' && item.template !== 'amir-post-grey')) {
    drawHeadline(ctx, meta, item, frame);
  }
  await drawDate(ctx, meta, item);
  return await new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('Local PNG render failed'));
    }, 'image/png');
  });
}
function downloadBlob(blob, filename) {
  if (window.QNA && typeof window.QNA.isInfographicAdminHoldActive === 'function' && window.QNA.isInfographicAdminHoldActive()) return; // v3.11.92 held for the admin
  const url = URL.createObjectURL(blob);
  triggerDownloadUrl(url, filename);
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}
async function saveExportToCloudArchive(blob, filename, item) {
  if (!blob) return null;
  try {
    const archiveItem = {
      ...(item || {}),
      editorName: editorProfile && editorProfile.name ? editorProfile.name : '',
      editorEmail: editorProfile && editorProfile.email ? editorProfile.email : ''
    };
    if (window.QNA && typeof window.QNA.routeArchiveExportUpload === 'function') {
      return await window.QNA.routeArchiveExportUpload(blob, filename, archiveItem, state);
    }
    if (window.QNA && window.QNA.cloudArchive) {
      return await window.QNA.cloudArchive.saveExport(blob, filename, archiveItem, state);
    }
    return null;
  } catch (error) {
    console.warn('Archive save failed:', error);
    setStatus(uiLang === 'ar' ? `⚠️ فشل الحفظ في الأرشيف: ${error.message}` : `⚠️ Archive save failed: ${error.message}`, 'error');
    return null;
  }
}
function triggerDownloadUrl(url, filename) {
  if (window.QNA && typeof window.QNA.isInfographicAdminHoldActive === 'function' && window.QNA.isInfographicAdminHoldActive()) return; // v3.11.92 held for the admin
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function showExportReadyDialog({ blob, filename, savedUrl = '', isZip = false }) {
  if (window.QNA && typeof window.QNA.isInfographicAdminHoldActive === 'function' && window.QNA.isInfographicAdminHoldActive()) return; // v3.11.92 held for the admin
  const existing = $('exportReadyOverlay');
  if (existing) existing.remove();

  const objectUrl = blob ? URL.createObjectURL(blob) : '';
  const downloadUrl = objectUrl || savedUrl;
  const overlay = document.createElement('div');
  overlay.id = 'exportReadyOverlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.style.cssText = [
    'position:fixed',
    'inset:0',
    'z-index:10000',
    'background:rgba(17,24,39,.66)',
    'display:flex',
    'align-items:center',
    'justify-content:center',
    'padding:24px',
    'pointer-events:auto'
  ].join(';');

  const panel = document.createElement('div');
  panel.style.cssText = [
    'width:min(440px,94vw)',
    'background:#fff',
    'border-radius:8px',
    'box-shadow:0 24px 80px rgba(0,0,0,.35)',
    'padding:22px',
    'text-align:center',
    'direction:' + (uiLang === 'ar' ? 'rtl' : 'ltr'),
    'pointer-events:auto'
  ].join(';');

  const title = document.createElement('h2');
  title.textContent = t('exportReadyTitle');
  title.style.cssText = 'font-size:22px;margin:0 0 8px;color:#171923';

  const help = document.createElement('p');
  help.textContent = t('exportPreviewHelp');
  help.style.cssText = 'font-size:15px;line-height:1.5;margin:0 0 16px;color:#5f6472';

  const img = document.createElement('img');
  img.src = objectUrl || savedUrl;
  img.alt = filename;
  img.style.cssText = [
    'display:block',
    'width:min(320px,100%)',
    'height:auto',
    'margin:0 auto 14px',
    'border:1px solid #d7dbe4',
    'border-radius:6px',
    'background:#fff'
  ].join(';');

  const download = document.createElement('button');
  download.type = 'button';
  download.className = 'btn btn-primary';
  download.dataset.exportAction = 'download-one';
  download.textContent = isZip ? t('downloadZip') : t('downloadPng');
  download.style.cursor = 'pointer';

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn btn-ghost';
  close.dataset.exportAction = 'close';
  close.textContent = t('close');
  close.style.cssText = 'margin-inline-start:10px';
  const closeDialog = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    overlay.remove();
  };
  close.style.cursor = 'pointer';

  const filenameText = document.createElement('div');
  filenameText.textContent = filename;
  filenameText.style.cssText = 'font-size:13px;color:#6b7280;word-break:break-word;margin-bottom:14px';

  const handleOverlayAction = (e) => {
    const actionEl = e.target.closest('[data-export-action]');
    if (!actionEl) {
      if (e.target === overlay) closeDialog(e);
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    if (actionEl.dataset.exportAction === 'close') {
      closeDialog(e);
    } else if (actionEl.dataset.exportAction === 'download-one') {
      triggerDownloadUrl(downloadUrl, filename);
    }
  };
  overlay.addEventListener('click', handleOverlayAction, true);
  overlay.addEventListener('pointerup', handleOverlayAction, true);

  panel.append(title, help, img, filenameText, download, close);
  overlay.appendChild(panel);
  document.body.appendChild(overlay);
}
function showMultiExportReadyDialog(files) {
  if (window.QNA && typeof window.QNA.isInfographicAdminHoldActive === 'function' && window.QNA.isInfographicAdminHoldActive()) return; // v3.11.92 held for the admin
  const existing = $('exportReadyOverlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'exportReadyOverlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.style.cssText = [
    'position:fixed',
    'inset:0',
    'z-index:10000',
    'background:rgba(17,24,39,.66)',
    'display:flex',
    'align-items:center',
    'justify-content:center',
    'padding:24px',
    'pointer-events:auto'
  ].join(';');

  const panel = document.createElement('div');
  panel.style.cssText = [
    'width:min(520px,94vw)',
    'max-height:86vh',
    'overflow:auto',
    'background:#fff',
    'border-radius:8px',
    'box-shadow:0 24px 80px rgba(0,0,0,.35)',
    'padding:22px',
    'text-align:center',
    'direction:' + (uiLang === 'ar' ? 'rtl' : 'ltr'),
    'pointer-events:auto'
  ].join(';');

  const title = document.createElement('h2');
  title.textContent = t('exportReadyTitle');
  title.style.cssText = 'font-size:22px;margin:0 0 8px;color:#171923';

  const help = document.createElement('p');
  help.textContent = t('exportPreviewHelp');
  help.style.cssText = 'font-size:15px;line-height:1.5;margin:0 0 16px;color:#5f6472';

  const all = document.createElement('button');
  all.type = 'button';
  all.className = 'btn btn-primary';
  all.dataset.exportAction = 'download-all';
  all.dataset.nextIndex = '0';
  all.textContent = `${t('downloadAllPngs')} 1/${files.length}`;
  all.style.cursor = 'pointer';

  const list = document.createElement('div');
  list.style.cssText = 'display:grid;gap:18px;margin:16px 0;text-align:center';
  files.forEach((file, index) => {
    let item;
    if (window.QNA && typeof window.QNA.renderMultiExportCard === 'function') {
      item = window.QNA.renderMultiExportCard(file, index, files.length, uiLang);
    } else {
      item = document.createElement('div');
      item.style.cssText = [
        'border:1px solid #d7dbe4',
        'border-radius:6px',
        'padding:10px',
        'background:#fff',
        'text-align:center'
      ].join(';');

      const label = document.createElement('div');
      label.textContent = `${index + 1}. ${file.name}`;
      label.style.cssText = 'color:#871943;font-weight:700;font-size:13px;line-height:1.35;word-break:break-word;margin-bottom:8px';

      const img = document.createElement('img');
      img.src = file.url;
      img.alt = file.name;
      img.style.cssText = [
        'display:block',
        'width:min(360px,100%)',
        'height:auto',
        'margin:0 auto',
        'border-radius:4px',
        'background:#fff'
      ].join(';');

      item.append(label, img);
    }
    list.appendChild(item);
  });

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn btn-ghost';
  close.dataset.exportAction = 'close';
  close.textContent = t('close');
  const closeDialog = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    files.forEach(file => {
      if (file.url && file.url.startsWith('blob:')) URL.revokeObjectURL(file.url);
    });
    overlay.remove();
  };
  close.style.cursor = 'pointer';
  const handleOverlayAction = (e) => {
    if (e.type === 'pointerup') return;
    const actionEl = e.target.closest('[data-export-action]');
    if (!actionEl) {
      if (e.target === overlay) closeDialog(e);
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    const action = actionEl.dataset.exportAction;
    if (action === 'close') {
      closeDialog(e);
    } else if (action === 'download-all') {
      const nextIndex = Math.max(0, Math.min(files.length - 1, parseInt(actionEl.dataset.nextIndex || '0', 10) || 0));
      const file = files[nextIndex];
      if (file) {
        triggerDownloadUrl(file.url || file.savedUrl, file.name);
        const following = nextIndex + 1;
        if (following >= files.length) {
          actionEl.textContent = t('downloadDone');
          actionEl.dataset.nextIndex = String(files.length - 1);
        } else {
          actionEl.dataset.nextIndex = String(following);
          actionEl.textContent = `${t('downloadAllPngs')} ${following + 1}/${files.length}`;
          const nextPreview = list.children[following];
          if (nextPreview && nextPreview.scrollIntoView) {
            nextPreview.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      }
    } else if (action === 'download-index') {
      const file = files[parseInt(actionEl.dataset.exportIndex, 10)];
      if (file) {
        triggerDownloadUrl(file.url || file.savedUrl, file.name);
      }
    }
  };
  overlay.addEventListener('click', handleOverlayAction, true);
  overlay.addEventListener('pointerup', handleOverlayAction, true);

  panel.append(title, help, all, list, close);
  overlay.appendChild(panel);
  document.body.appendChild(overlay);
}
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();
function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}
function writeUint16(out, value) {
  out.push(value & 0xff, (value >>> 8) & 0xff);
}
function writeUint32(out, value) {
  out.push(value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff);
}
function zipTimeParts(date = new Date()) {
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const day = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, day };
}
async function makeZipBlob(files) {
  const encoder = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  const { time, day } = zipTimeParts();

  for (const file of files) {
    const data = new Uint8Array(await file.blob.arrayBuffer());
    const nameBytes = encoder.encode(file.name);
    const crc = crc32(data);
    const local = [];
    writeUint32(local, 0x04034b50);
    writeUint16(local, 20);
    writeUint16(local, 0x0800);
    writeUint16(local, 0);
    writeUint16(local, time);
    writeUint16(local, day);
    writeUint32(local, crc);
    writeUint32(local, data.length);
    writeUint32(local, data.length);
    writeUint16(local, nameBytes.length);
    writeUint16(local, 0);
    chunks.push(new Uint8Array(local), nameBytes, data);

    const entry = [];
    writeUint32(entry, 0x02014b50);
    writeUint16(entry, 20);
    writeUint16(entry, 20);
    writeUint16(entry, 0x0800);
    writeUint16(entry, 0);
    writeUint16(entry, time);
    writeUint16(entry, day);
    writeUint32(entry, crc);
    writeUint32(entry, data.length);
    writeUint32(entry, data.length);
    writeUint16(entry, nameBytes.length);
    writeUint16(entry, 0);
    writeUint16(entry, 0);
    writeUint16(entry, 0);
    writeUint16(entry, 0);
    writeUint32(entry, 0);
    writeUint32(entry, offset);
    central.push(new Uint8Array(entry), nameBytes);

    offset += local.length + nameBytes.length + data.length;
  }

  const centralSize = central.reduce((sum, part) => sum + part.length, 0);
  const end = [];
  writeUint32(end, 0x06054b50);
  writeUint16(end, 0);
  writeUint16(end, 0);
  writeUint16(end, files.length);
  writeUint16(end, files.length);
  writeUint32(end, centralSize);
  writeUint32(end, offset);
  writeUint16(end, 0);
  return new Blob([...chunks, ...central, new Uint8Array(end)], { type: 'application/zip' });
}
function canWriteImageToClipboard() {
  return !!(window.isSecureContext && navigator.clipboard && window.ClipboardItem);
}
function showCopyFallback(blob) {
  const existing = $('copyFallbackOverlay');
  if (existing) existing.remove();

  const url = URL.createObjectURL(blob);
  const overlay = document.createElement('div');
  overlay.id = 'copyFallbackOverlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.style.cssText = [
    'position:fixed',
    'inset:0',
    'z-index:10000',
    'background:rgba(17,24,39,.72)',
    'display:flex',
    'align-items:center',
    'justify-content:center',
    'padding:24px'
  ].join(';');

  const panel = document.createElement('div');
  panel.style.cssText = [
    'width:min(520px,96vw)',
    'max-height:92vh',
    'overflow:auto',
    'background:#fff',
    'border-radius:8px',
    'box-shadow:0 24px 80px rgba(0,0,0,.35)',
    'padding:18px',
    'text-align:center',
    'direction:' + (uiLang === 'ar' ? 'rtl' : 'ltr')
  ].join(';');

  const title = document.createElement('h2');
  title.textContent = t('copyFallbackTitle');
  title.style.cssText = 'font-size:20px;margin:0 0 8px;color:#171923';

  const help = document.createElement('p');
  help.textContent = t('copyFallbackHelp');
  help.style.cssText = 'font-size:15px;line-height:1.5;margin:0 0 14px;color:#5f6472';

  const img = document.createElement('img');
  img.src = url;
  img.alt = 'Rendered QNA post';
  img.style.cssText = [
    'display:block',
    'width:100%',
    'height:auto',
    'border:1px solid #d7dbe4',
    'border-radius:6px',
    'background:#fff'
  ].join(';');

  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = t('close');
  close.className = 'btn btn-primary';
  close.style.cssText = 'margin-top:14px';
  close.addEventListener('click', () => {
    URL.revokeObjectURL(url);
    overlay.remove();
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close.click();
  });

  panel.append(title, help, img, close);
  overlay.appendChild(panel);
  document.body.appendChild(overlay);
}
headlineInput.addEventListener('input', setHeadlineFromInput);
headlineInput.addEventListener('paste', () => {
  requestAnimationFrame(() => {
    headlineInput.value = cleanHeadlineText(headlineInput.value);
    setHeadlineFromInput({ user: true });
  });
});

// ---- Date ----
const dateInput = $('dateInput');

function applyDateState() {
  let d;
  if (state.pickedDate) {
    d = new Date(state.pickedDate + 'T12:00:00');
  } else {
    d = dateFromOffset(state.dateOffset);
  }
  state.date = window.QNA.formatPostDate(d, window.QNA.getContentLanguage());
  dateInput.value = ymd(d);
  $('dateLive').textContent = state.date;
  syncPreview();
}

function refreshTodayDateState() {
  window.refreshInfographicAutoDate?.();
  if (state.pickedDate || state.dateOffset !== 0) return;
  applyDateState();
  logActivity('date_changed', { date: state.date, offset: state.dateOffset, autoRefresh: true, auto: true });
}

function ensureExportDateIsCurrent() {
  if (!window.QNA || typeof window.QNA.confirmExportDateIsCurrent !== 'function') {
    if (!state.pickedDate && state.dateOffset === 0) applyDateState();
    return true;
  }
  return window.QNA.confirmExportDateIsCurrent({
    pickedDate: state.pickedDate,
    dateOffset: state.dateOffset,
    dateInputValue: dateInput && dateInput.value,
    refreshToday: refreshTodayDateState
  });
}

document.querySelectorAll('.date-quick .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.date-quick .chip').forEach(b => b.classList.toggle('is-active', b === btn));
    state.dateOffset = parseInt(btn.dataset.offset, 10);
    state.pickedDate = null;
    applyDateState();
    logActivity('date_changed', { date: state.date, offset: state.dateOffset });
  });
});

dateInput.addEventListener('change', () => {
  state.pickedDate = dateInput.value;
  document.querySelectorAll('.date-quick .chip').forEach(b => b.classList.remove('is-active'));
  applyDateState();
  logActivity('date_changed', { date: state.date, pickedDate: state.pickedDate });
});

if (window.QNA && typeof window.QNA.refreshCurrentDateWhenDayChanges === 'function') {
  window.QNA.refreshCurrentDateWhenDayChanges({
    shouldRefresh: () => !state.pickedDate && state.dateOffset === 0 && !state.isExporting,
    refreshToday: refreshTodayDateState
  });
}

// ---- Image upload ----
const dropZone = $('dropZone');
const fileInput = $('fileInput');
const thumb = $('thumb');
const multiImageQueue = $('multiImageQueue');
const logoSelect = $('logoSelect');
const logoSuggest = $('logoSuggest');
const logoSuggestText = $('logoSuggestText');
const btnUseSuggestedLogo = $('btnUseSuggestedLogo');

function logoOptionLabel(entry) {
  return entry && entry.folder ? `${entry.folder} / ${entry.nameAr}` : (entry && entry.nameAr || '');
}

function renderLogoControls() {
  if (!logoSelect) return;
  const current = logoSelect.value;
  logoSelect.innerHTML = `<option value="">${t('chooseLogoPlaceholder')}</option>` + logoEntries.map(entry =>
    `<option value="${entry.url}">${logoOptionLabel(entry)}</option>`
  ).join('');
  if (current && logoEntries.some(entry => entry.url === current)) logoSelect.value = current;
  if (logoSuggest && logoSuggestText) {
    if (suggestedLogo) {
      logoSuggest.hidden = false;
      logoSuggestText.textContent = `${t('suggestedLogo')} ${suggestedLogo.nameAr}`;
    } else {
      logoSuggest.hidden = true;
      logoSuggestText.textContent = '';
    }
  }
}

async function loadLogoEntries(force) {
  try {
    const fetchLogos = async () => {
      const res = await fetch('/api/logos');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return Array.isArray(data.logos) ? data.logos : [];
    };
    logoEntries = window.QNA?.runCoalescedBootFetch
      ? await window.QNA.runCoalescedBootFetch('logos', fetchLogos, { force })
      : await fetchLogos();
    renderLogoControls();
  } catch (err) {
    console.warn('could not load logos:', err);
  }
}

async function suggestLogoFromText(text) {
  if (!isLogoTemplate()) return;
  try {
    const res = await fetch(`/api/logos?q=${encodeURIComponent(text || '')}`);
    const data = await res.json();
    suggestedLogo = data.matches && data.matches[0] ? data.matches[0] : null;
    if (Array.isArray(data.logos)) logoEntries = data.logos;
    renderLogoControls();
  } catch (err) {
    suggestedLogo = null;
    renderLogoControls();
  }
}

async function applyLogoEntry(entry) {
  if (!entry || !entry.url) return;
  if (logoSelect) logoSelect.value = entry.url;
  await applyImageUrl(entry.url, { autoHeight: false, status: false });
  setPhotoHeight(templateRules.photoHeightDefault);
  setPicScale(100);
  setTextGap(templateRules.headlineGap);
  setStatus(`Logo selected: ${entry.nameAr}`, 'success');
}

if (logoSelect) {
  logoSelect.addEventListener('change', async () => {
    const entry = logoEntries.find(item => item.url === logoSelect.value);
    await applyLogoEntry(entry);
  });
}

if (btnUseSuggestedLogo) {
  btnUseSuggestedLogo.addEventListener('click', async () => applyLogoEntry(suggestedLogo));
}

dropZone.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') return;
  fileInput.click();
});
fileInput.addEventListener('change', (e) => {
  if (e.target.files && e.target.files.length) {
    uploadFiles(Array.from(e.target.files), { source: 'filePicker' });
    fileInput.value = '';
  }
});

['dragenter', 'dragover'].forEach(ev =>
  dropZone.addEventListener(ev, e => {
    e.preventDefault();
    dropZone.classList.add('is-dragover');
  })
);
['dragleave', 'drop'].forEach(ev =>
  dropZone.addEventListener(ev, e => {
    e.preventDefault();
    dropZone.classList.remove('is-dragover');
  })
);
dropZone.addEventListener('drop', e => {
  if (e.dataTransfer.files.length) uploadFiles(Array.from(e.dataTransfer.files), { append: false });
});

window.addEventListener('paste', e => {
  if (!e.clipboardData) return;
  const files = [];
  for (const item of Array.from(e.clipboardData.items || [])) {
    if (item.kind === 'file' && item.type && (item.type.startsWith('image/') || item.type === 'application/pdf')) {
      const file = item.getAsFile();
      if (isImageFile(file)) {
        files.push(file);
        break;
      }
    }
  }
  if (!files.length) files.push(...Array.from(e.clipboardData.files || []).filter(isImageFile));
  const uniqueFiles = uniqueImageFiles(files);
  if (uniqueFiles.length) {
    uploadFiles(uniqueFiles, { append: true });
    e.preventDefault();
  }
});

function isImageFile(file) {
  if (!file) return false;
  if (file.type && file.type.startsWith('image/')) return true;
  if (file.type === 'application/pdf') return true;
  return /\.(png|jpe?g|webp|gif|bmp|tiff?|heic|heif|pdf)$/i.test(file.name || '');
}

function uniqueImageFiles(files) {
  const seen = new Set();
  return files.filter(file => {
    const key = `${file.name || 'clipboard-image'}:${file.size || 0}:${file.lastModified || 0}:${file.type || ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function uploadFiles(files, opts = {}) {
  // v3.14.115 (Hasan): only JPG / PNG / WEBP / PDF — EPS, AI, PSD, HEIC, TIFF, GIF … get an Arabic notice, not an upload
  if (window.QNA && typeof window.QNA.filterAllowedUploadTypes === 'function') files = window.QNA.filterAllowedUploadTypes(files);
  const imageFiles = uniqueImageFiles(files.filter(isImageFile));
  if (!imageFiles.length) return;
  // Single-image templates (logo posts, and the الاتصالات templates with their one
  // portrait window) take the first file and ignore the rest.
  const singleImageOnly = !!(window.QNA && (
    (typeof window.QNA.isSingleImageTemplate === 'function' && window.QNA.isSingleImageTemplate(state.template))
    || (typeof window.QNA.isExcellencySingleImageTemplate === 'function'
      && window.QNA.isExcellencySingleImageTemplate(state.template))));
  // The three تصريح / حوار templates also take one photo (apply-statement-single-image.js).
  const statementSingleImage = typeof window.QNA.isStatementPhotoOnlyTemplate === 'function'
    && window.QNA.isStatementPhotoOnlyTemplate(state.template);
  if (statementSingleImage) {
    // Same steps as a normal single-photo upload on these templates, just never queued.
    const data = await uploadFile(imageFiles[0], { apply: false });
    if (window.QNA && typeof window.QNA.updateUploadProgressOverlay === 'function') {
      window.QNA.updateUploadProgressOverlay({ visible: false });
    }
    if (!data) return;
    multiImages = [];
    renderMultiImageQueue();
    await applyImageUrl(data.url, { status: false });
    if (imageFiles.length > 1) {
      const extra = imageFiles.length - 1;
      setStatus(uiLang === 'ar'
        ? `تم تحميل الصورة · تم تجاهل ${extra} صورة إضافية (هذا القالب يقبل صورة واحدة)`
        : `Photo loaded · ignored ${extra} extra image${extra === 1 ? '' : 's'} — this template takes one image`, 'success');
    } else {
      setStatus('1 image ready', 'success');
    }
    return;
  }
  if (isLogoTemplate() || singleImageOnly) {
    const data = await uploadFile(imageFiles[0], { apply: true });
    if (data && imageFiles.length > 1) {
      const extra = imageFiles.length - 1;
      setStatus(
        singleImageOnly
          ? (uiLang === 'ar'
            ? `تم تحميل صورة الطرف الثاني · تم تجاهل ${extra} صورة إضافية (هذا القالب يقبل صورة واحدة)`
            : `Portrait loaded · ignored ${extra} extra image${extra === 1 ? '' : 's'} — this template takes one image`)
          : `Logo loaded · ignored ${extra} extra file${extra === 1 ? '' : 's'} for this template`,
        'success'
      );
    }
    return;
  }
  const appendSelection = typeof shouldAppendFilePickerImages === 'function'
    ? shouldAppendFilePickerImages({
      appendRequested: !!opts.append,
      source: opts.source || '',
      isLogoTemplate: isLogoTemplate(),
      hasCurrentImage: !!state.imageUrl,
      hasQueue: !!multiImages.length,
      userAgent: navigator.userAgent || ''
    })
    : !!opts.append;
  setStatus(`Uploading ${imageFiles.length} image${imageFiles.length === 1 ? '' : 's'}...`);
  const uploaded = [];
  for (let i = 0; i < imageFiles.length; i++) {
    const data = await uploadFile(imageFiles[i], {
      apply: false,
      progress: { current: i + 1, total: imageFiles.length }
    });
    if (data) uploaded.push(data);
  }
  if (window.QNA && typeof window.QNA.updateUploadProgressOverlay === 'function') {
    window.QNA.updateUploadProgressOverlay({ visible: false });
  }
  if (!uploaded.length) return;
  if (appendSelection && (multiImages.length || state.imageUrl)) {
    const existing = multiImages.length
      ? multiImages
      : [{ url: state.imageUrl, name: 'Image 1', active: true }];
    multiImages = existing.concat(uploaded).map((item, index) => ({ ...item, index, active: false }));
    await applyQueuedImage(multiImages.length - uploaded.length);
  } else if (uploaded.length > 1) {
    multiImages = uploaded.map((item, index) => ({ ...item, index, active: false }));
    await applyQueuedImage(0);
  } else {
    multiImages = [];
    renderMultiImageQueue();
    await applyImageUrl(uploaded[0].url, { status: false });
  }
  renderMultiImageQueue();
  const count = multiImages.length || uploaded.length;
  const extraCount = manualPackageExtraImages().length;
  setStatus(`${count} image${count === 1 ? '' : 's'} ready${multiImages.length > 1 ? ' · choose the main image for text' : ''}${extraCount ? ` · ${extraCount} extra image-only export${extraCount === 1 ? '' : 's'}` : ''}`, 'success');
}

async function uploadFile(file, opts = {}) {
  const photoBefore = state.imageUrl; // v3.14.227
  const fromAiBox = Boolean(file && file.fromAiBox); // v3.14.226: sent up by «تحرير النص والصورة مع AI»
  if (!opts.isLogoFix) {
    state.hasShownLogoModalForCurrent = false; // Reset the modal shown flag only for new manual uploads/pastes
  }
  state.isLogoVariantManuallySet = false; // Reset manual override flag on new file upload
  setStatus(`Uploading ${file.name}…`);
  // Upload processing overlay (same look as the export one), with the file size
  // so editors see when a heavy photo is what slows things down.
  if (window.QNA && typeof window.QNA.updateUploadProgressOverlay === 'function') {
    window.QNA.updateUploadProgressOverlay({
      visible: true,
      name: file.name,
      sizeBytes: file.size,
      current: opts.progress && opts.progress.current,
      total: opts.progress && opts.progress.total
    });
  }
  // A PNG with a transparent background is flattened onto WHITE before it leaves the browser.
  // Uploaded as-is, the template's own artwork shows through the transparent pixels - white in
  // one corner and maroon in another - so a logo lands on a patchy backdrop that changes with
  // the template. An opaque PNG is returned untouched, so nothing else re-encodes.
  if (window.QNA && typeof window.QNA.flattenTransparentPngToWhite === 'function') {
    file = await window.QNA.flattenTransparentPngToWhite(file);
  }

  const fd = new FormData();
  fd.append('photo', file);
  fd.append('editorName', editorProfile.name || '');
  fd.append('editorEmail', editorProfile.email || '');
  fd.append('pageTemplate', (state && state.template) || ''); // v3.14.238: which Telegram bot gets the photo
  try {
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    if (!res.ok) { // v3.14.113: show the server's reason (PSD refused, PDF pages, 30 MB …), not only «upload failed»
      let reason = 'upload failed';
      try { const body = await res.json(); if (body && typeof body.error === 'string' && body.error) reason = body.error.slice(0, 240); } catch (_) { /* not JSON */ }
      throw new Error(reason);
    }
    const data = await res.json();
    data.name = file.name;
    if (!opts.isLogoFix && !opts.noDraft && window.QNA && typeof window.QNA.schedulePostDraftPreview === 'function') window.QNA.schedulePostDraftPreview(photoBefore); // v3.14.227: draft in the bot
    // v3.14.226 (Hasan): photos of the upper box also stand in «تحرير النص والصورة مع AI», ready for an edit
    if (!fromAiBox && !opts.isLogoFix && !opts.forceLogoFormat && window.QNA && typeof window.QNA.addPostUploadToAiBox === 'function') {
      window.QNA.addPostUploadToAiBox(file, data.url, !opts.progress || opts.progress.current === 1);
    }
    if (opts.apply !== false) {
      multiImages = [];
      renderMultiImageQueue();
      renderXImageChoices([], '');
      if (logoSelect) logoSelect.value = '';
      state.logoMode = false;
      state.imageFormatVerified = false;
      state.imageFormatKind = '';
      applyTemplateUi();
      state.imageUrl = data.url;
      state.imageWidth = 0;
      state.imageHeight = 0;
      resetLowHeightImageState();
      thumb.src = data.url;
      thumb.style.display = '';
      if (isLogoTemplate()) {
        setPhotoHeight(templateRules.photoHeightDefault);
        setPicScale(100);
      } else {
        await applyAutoPhotoHeight(data.url);
      }
      setTextGap(templateRules.headlineGap);
      setImageY(0);
      applyTemplateUi();
      setStatus(`✓ Image loaded · frame height ${state.photoHeight} px`, 'success');
      syncPreview();
      if (opts.forceLogoFormat) {
        // Images coming from the Logos Editor are treated as logos: apply logo
        // format (تنسيق الشعارات) automatically and skip the detection modal.
        state.hasShownLogoModalForCurrent = true;
        await fixLogoImage();
      } else {
        checkForLogoWithWhiteBackground(data.url);
      }
    }
    return data;
  } catch (err) {
    setStatus(`${t('uploadFailed')}: ${err.message}`, 'error');
    return null;
  } finally {
    if (!opts.progress && window.QNA && typeof window.QNA.updateUploadProgressOverlay === 'function') {
      window.QNA.updateUploadProgressOverlay({ visible: false });
    }
  }
}

async function applyImageUrl(url, opts = {}) {
  if (!opts.isLogoFix) {
    state.hasShownLogoModalForCurrent = false; // Reset for new image URL imports (e.g., X posts, multi-images)
  }
  state.isLogoVariantManuallySet = false; // Reset manual override flag on new image URL import
  state.imageFormatVerified = false;
  state.imageFormatKind = '';
  if (!opts.isLogoFix && !opts.keepLogoMode) {
    state.logoMode = false;
  }
  state.imageUrl = url;
  state.imageWidth = 0;
  state.imageHeight = 0;
  resetLowHeightImageState();
  thumb.src = url;
  thumb.style.display = '';
  if (isLogoTemplate()) {
    setPhotoHeight(templateRules.photoHeightDefault);
  } else if (opts.autoHeight === false) {
    setPhotoHeight(templateRules.photoHeightDefault);
  } else {
    await applyAutoPhotoHeight(url);
  }
  setTextGap(templateRules.headlineGap);
  setImageY(0);
  applyTemplateUi();
  if (opts.status !== false) {
    setStatus(`Image loaded · frame height ${state.photoHeight} px`, 'success');
  }
  syncPreview();
  if (!opts.skipLogoCheck) {
    checkForLogoWithWhiteBackground(url);
  } else {
    state.imageFormatVerified = true;
    state.imageFormatKind = state.logoMode ? 'white-logo' : 'regular-image';
    showLowHeightWarningModalIfNeeded();
  }
}

async function switchToImageOnlyTemplate() {
  if (state.template === 'post-image') return;
  state.template = 'post-image';
  templateSelect.value = 'post-image';
  await loadTemplateRules(state.template);
  previewFrame.src = `/sos-qna-editor/preview/${encodeURIComponent(state.template)}?v=${Date.now()}`;
  setStatus('Switched to image-only posts.');
  logActivity('template_changed', { template: state.template, label: 'POST — Image Only' });
}

async function applyQueuedImage(index) {
  const item = multiImages[index];
  if (!item) return;
  multiImages = multiImages.map((img, i) => ({ ...img, active: i === index }));
  await applyImageUrl(item.url, { status: false, skipLogoCheck: true });
  renderMultiImageQueue();
  if (!isImageOnlyTemplate()) {
    const extraCount = manualPackageExtraImages().length;
    setStatus(`Main image ${index + 1} selected for text post${extraCount ? ` · export will include ${extraCount} image-only post${extraCount === 1 ? '' : 's'}` : ''}`, 'success');
  }
}

async function deleteQueuedImage(index) {
  if (!multiImages.length || index < 0 || index >= multiImages.length) return;
  const wasActive = !!multiImages[index].active;
  multiImages.splice(index, 1);
  multiImages = multiImages.map((img, i) => ({ ...img, index: i, active: img.active && !wasActive }));

  if (!multiImages.length) {
    state.imageUrl = '';
    state.imageWidth = 0;
    state.imageHeight = 0;
    resetLowHeightImageState();
    thumb.style.display = 'none';
    thumb.src = '';
    renderMultiImageQueue();
    syncPreview();
    setStatus('Image removed.', 'success');
    return;
  }

  const activeIndex = wasActive
    ? Math.min(index, multiImages.length - 1)
    : Math.max(0, multiImages.findIndex(img => img.active));
  await applyQueuedImage(activeIndex);
  setStatus(`Image deleted · ${multiImages.length} image${multiImages.length === 1 ? '' : 's'} remaining`, 'success');
}

function renderMultiImageQueue() {
  if (!multiImageQueue) return;
  if (!multiImages.length) {
    multiImageQueue.classList.remove('has-items');
    multiImageQueue.innerHTML = '';
    return;
  }
  multiImageQueue.classList.add('has-items');
  const label = isImageOnlyTemplate()
    ? 'Image-only export queue'
    : 'Choose main image for text post';
  multiImageQueue.innerHTML = `
    <div class="multi-image-label">${label}</div>
    ${multiImages.map((img, index) => `
      <div class="multi-image-wrapper">
        <button class="multi-image-item${img.active ? ' is-active' : ''}" data-multi-image="${index}" title="${img.name || `Image ${index + 1}`} · Delete/Backspace removes">
          <img src="${img.url}" alt="">
          <span>${index + 1}</span>
        </button>
        <button class="multi-image-delete" data-delete-image="${index}" title="Delete image">×</button>
      </div>
    `).join('')}
  `;
  multiImageQueue.querySelectorAll('[data-multi-image]').forEach(btn => {
    btn.addEventListener('click', () => applyQueuedImage(parseInt(btn.dataset.multiImage, 10)));
    btn.addEventListener('keydown', e => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        deleteQueuedImage(parseInt(btn.dataset.multiImage, 10));
      }
    });
  });
  multiImageQueue.querySelectorAll('[data-delete-image]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      deleteQueuedImage(parseInt(btn.dataset.deleteImage, 10));
    });
  });
}

function readImageSize(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => reject(new Error('could not read image dimensions'));
    img.src = src;
  });
}

function updateLowHeightLayoutOption() {
  const row = $('lowHeightVerticalCenterRow');
  if (!row) return;
  const layout = window.QNA.getLowHeightImageLayout(state.imageWidth, state.imageHeight, templateRules.imageWidth);
  const shouldShow = !!state.imageUrl
    && state.template.startsWith('new-templates-51')
    && !isCurrentSecondaryPostState()
    && !state.logoMode
    && layout.showVerticalCenterOption;
  row.hidden = !shouldShow;
}

function isCurrentSecondaryPostState() {
  return state.secondary === true
    || state.secondary === 'true'
    || state.secondary === '1'
    || state.logoMode === 'secondary'
    || state.template === 'post-image';
}

function isVerifiedDefaultImageFormat() {
  return state.imageFormatVerified === true && state.imageFormatKind === 'regular-image' && !state.logoMode;
}

function showLowHeightWarningModalIfNeeded() {
  if (!state.pendingLowHeightWarning || !state.imageUrl || state.logoMode || isCurrentSecondaryPostState() || !isVerifiedDefaultImageFormat()) return false;
  if (state.lowHeightWarningShownForUrl === state.imageUrl) return false;
  const modal = $('lowHeightImageModal');
  if (!modal) return false;
  state.pendingLowHeightWarning = false;
  state.lowHeightWarningShownForUrl = state.imageUrl;
  modal.style.display = 'flex';
  return true;
}

function resetLowHeightImageState() {
  state.isLowHeightImage = false;
  state.lowHeightRawFrameHeight = 0;
  state.pendingLowHeightWarning = false;
  state.lowHeightWarningShownForUrl = '';
  updateLowHeightLayoutOption();
  const modal = $('lowHeightImageModal');
  if (modal) modal.style.display = 'none';
}

function isBlockingNotificationWindowOpen() {
  return Array.from(document.querySelectorAll('.modal-overlay, #inactivityModal')).some(el => {
    const style = window.getComputedStyle(el);
    return !el.hidden && style.display !== 'none' && style.visibility !== 'hidden';
  });
}

function runAfterBlockingNotificationWindowsClose(callback) {
  if (!isBlockingNotificationWindowOpen()) {
    callback();
    return;
  }
  const waitTimer = window.setInterval(() => {
    if (isBlockingNotificationWindowOpen()) return;
    window.clearInterval(waitTimer);
    callback();
  }, 150);
}

function showLowHeightCenterPreviewAlert() {
  const alert = $('lowHeightCenterPreviewAlert');
  if (!alert) return;
  if (isBlockingNotificationWindowOpen()) {
    runAfterBlockingNotificationWindowsClose(showLowHeightCenterPreviewAlert);
    return;
  }
  window.clearTimeout(lowHeightCenterNoticeTimer);
  const upperSpace = Math.max(0, Number(state.imageY) || 0);
  alert.style.top = `${Math.max(170, Math.min(560, upperSpace + 150))}px`;
  alert.hidden = false;
  lowHeightCenterNoticeTimer = window.setTimeout(() => {
    alert.hidden = true;
  }, 10000);
}

function showAutoImageFormatPreviewAlert(message) {
  const alert = $('autoImageFormatPreviewAlert');
  if (!alert) return;
  if (isBlockingNotificationWindowOpen()) {
    runAfterBlockingNotificationWindowsClose(() => showAutoImageFormatPreviewAlert(message));
    return;
  }
  window.clearTimeout(autoImageFormatNoticeTimer);
  alert.textContent = message;
  alert.style.top = '250px';
  alert.hidden = false;
  autoImageFormatNoticeTimer = window.setTimeout(() => {
    alert.hidden = true;
  }, 3000);
}

function showLogoProcessingPreviewAlert() {
  const alert = $('logoProcessingPreviewAlert');
  if (!alert) return;
  window.clearTimeout(logoProcessingNoticeTimer);
  alert.innerHTML = t('alertLogoProcessing');
  alert.hidden = false;
  logoProcessingNoticeTimer = window.setTimeout(() => {
    alert.hidden = true;
  }, 3000);
}

async function applyAutoPhotoHeight(src) {
  if (state.isLoadingFromArchive) return;
  if (window.QNA && typeof window.QNA.resetAmirFrameDefaultWidth === 'function') window.QNA.resetAmirFrameDefaultWidth(state); // v3.14.56 hook (new picture)
  if (!templateRules.autoHeightFromImage) return;
  if (isCurrentSecondaryPostState()) {
    resetLowHeightImageState();
    return;
  }
  if (isLogoTemplate()) {
    setPhotoHeight(templateRules.photoHeightDefault);
    return;
  }
  const size = await readImageSize(src);
  state.imageWidth = size.width;
  state.imageHeight = size.height;
  state.imageAspectRatio = (size.width && size.height) ? (size.height / size.width) : 0;
  if (!size.width || !size.height) return;
  const lowHeightLayout = window.QNA.getLowHeightImageLayout(size.width, size.height, templateRules.imageWidth);
  const rawHeight = lowHeightLayout.rawFrameHeight;
  const supportsLowHeightLayout = state.template.startsWith('new-templates-51');
  state.photoBaseHeight = rawHeight;
  state.isLowHeightImage = supportsLowHeightLayout && lowHeightLayout.useAutoSideCrop;
  state.lowHeightRawFrameHeight = rawHeight;
  state.pendingLowHeightWarning = state.isLowHeightImage;
  state.lowHeightWarningShownForUrl = '';

  if (state.isLowHeightImage) {
    setPhotoHeight(lowHeightLayout.layoutHeight, { source: 'low-height' });
    setPicScale(100);
    setImageX(50);
    setImageY(0);
  } else if (isUnTemplate() && window.QNA && typeof window.QNA.resolveUnAutoPhotoHeight === 'function') {
    const unHeight = window.QNA.resolveUnAutoPhotoHeight({
      headlineText: headlineInput ? headlineInput.value : state.headline,
      textSize: state.textSize,
      imageWidth: size.width,
      imageHeight: size.height,
      imageAspectRatio: state.imageAspectRatio,
      textGap: state.textGap,
      isManual: Boolean(state.photoHeightManual),
      requestedHeight: state.photoHeight,
      template: state.template
    });
    setPhotoHeight(unHeight, { source: 'auto' });
  } else {
    const maxPhotoH = (templateRules && typeof templateRules.photoHeightMax === 'number') ? templateRules.photoHeightMax : 900;
    setPhotoHeight(Math.min(maxPhotoH, rawHeight), { source: 'auto' });
  }
  updateLowHeightLayoutOption();
}

async function autoHeightForImage(src) {
  const size = await readImageSize(src);
  if (!size.width || !size.height) return state.photoHeight;
  const calculated = Math.round(templateRules.imageWidth * (size.height / size.width));
  return Math.min(900, calculated);
}
async function autoFrameForExportImage(item, src) {
  const rawHeight = await autoHeightForImage(src);
  const baseScale = Math.max(templateRules.picScaleMin, Math.min(templateRules.picScaleMax, parseFloat(item.picScale) || 100));
  if (item.template !== 'post-image') {
    return { photoHeight: rawHeight, picScale: baseScale };
  }

  const safeHeight = imageOnlySafeFrame.bottom - imageOnlySafeFrame.top;
  const scaleLimit = Math.floor((safeHeight / Math.max(rawHeight, 1)) * 100);
  const safeScale = Math.max(imageOnlySafeFrame.minScale, Math.min(baseScale, scaleLimit || baseScale));
  return { photoHeight: rawHeight, picScale: safeScale };
}

$('btnRemoveImage').addEventListener('click', (e) => {
  e.stopPropagation();
  state.imageUrl = '';
  state.imageWidth = 0;
  state.imageHeight = 0;
  state.imageAspectRatio = 0;
  resetLowHeightImageState();
  state.photoBaseHeight = templateRules.photoHeightDefault;
  setPhotoHeight(templateRules.photoHeightDefault);
  setPicScale(100);
  setImageX(50);
  setImageY(0);
  multiImages = [];
  thumb.style.display = 'none';
  thumb.src = '';
  if ($('imageUnavailableMsg')) $('imageUnavailableMsg').hidden = true;
  fileInput.value = '';
  syncPreview();
  const logoModal = $('logoModal');
  if (logoModal) logoModal.style.display = 'none';
  state.logoMode = false;
  state.hasShownLogoModalForCurrent = false;
  state.isLogoVariantManuallySet = false;
  if (typeof updateLogoLayoutToggleUI === 'function') {
    updateLogoLayoutToggleUI();
  }
  renderMultiImageQueue();
  if (logoSelect) logoSelect.value = '';
  suggestedLogo = null;
  renderLogoControls();
  logActivity('image_removed', { template: state.template });
});

// ---- Photo height ----
const photoHeightInput = $('photoHeight');
const photoHeightPx = $('photoHeightPx');
const photoHeightVal = $('photoHeightVal');
function clampPhotoHeight(px) {
  const max = (templateRules && typeof templateRules.photoHeightMax === 'number') ? templateRules.photoHeightMax : 900;
  return Math.max(1, Math.min(max, parseInt(px, 10) || templateRules.photoHeightDefault));
}
function setPhotoHeight(px, opts = {}) {
  const requested = parseInt(px, 10);
  if (opts.user) {
    state.photoHeightManual = true;
  } else if (opts.source === 'auto' || opts.source === 'template_reset') {
    state.photoHeightManual = false;
  }
  const v = clampPhotoHeight(px);
  state.photoHeight = v;
  if (opts.source !== 'scale') state.photoBaseHeight = v;
  
  // Update the height and top offset of the direct vertical overlay slider dynamically
  const sliderYContainer = document.querySelector('.preview-slider-y-container');
  if (sliderYContainer) {
    sliderYContainer.style.top = `${(templateRules && typeof templateRules.imageTop === 'number') ? templateRules.imageTop : 0}px`;
    sliderYContainer.style.height = `${v}px`;
    const sliderYInput = document.getElementById('imageY');
    if (sliderYInput) {
      sliderYInput.style.width = `${v}px`;
    }
  }
  // A template with a design-fixed frame lays the slider along that frame instead (51 statement).
  if (window.QNA && typeof window.QNA.fitImageYSliderToFrame === 'function') {
    window.QNA.fitImageYSliderToFrame(activeTemplateMeta);
  }

  // Frame-height overlay slider (opposite side) — mirror the Y slider's size/position.
  const sliderHeightContainer = document.querySelector('.preview-slider-height-container');
  if (sliderHeightContainer) {
    sliderHeightContainer.style.top = `${(templateRules && typeof templateRules.imageTop === 'number') ? templateRules.imageTop : 0}px`;
    sliderHeightContainer.style.height = `${v}px`;
    const sliderHeightInput = document.getElementById('photoHeight');
    if (sliderHeightInput) {
      sliderHeightInput.style.width = `${v}px`;
    }
  }

  const visibleMax = Math.max(templateRules.photoHeightMax, v);
  photoHeightInput.max = String(visibleMax);
  photoHeightPx.max = String(visibleMax);
  $('photoHeightMax').textContent = String(visibleMax);
  photoHeightInput.value = String(v);
  photoHeightPx.value = String(v);
  const suffix = opts.source === 'auto' && requested !== v ? ' (full image)' : '';
  photoHeightVal.textContent = `${v} px${suffix}`;
  syncPreview();
  logActivity('photo_height_changed', { photoHeight: v, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1200, ...(opts.user ? { user: true } : {}) });
}
photoHeightInput.addEventListener('input', () => setPhotoHeight(photoHeightInput.value, { user: true }));
photoHeightPx.addEventListener('input', () => setPhotoHeight(photoHeightPx.value, { user: true }));
document.querySelectorAll('[data-photo-h]').forEach(btn => {
  btn.addEventListener('click', () => setPhotoHeight(btn.dataset.photoH, { user: true }));
});

// ---- X post import ----
const xPostInput = $('xPostInput');
const btnImportX = $('btnImportX');
const xImageChoices = $('xImageChoices');

function renderXImageChoices(images, activeUrl) {
  xImportedImages = images || [];
  if (!xImportedImages.length) {
    xImageChoices.innerHTML = '';
    return;
  }
  xImageChoices.innerHTML = xImportedImages.map((img, index) => {
    const active = img.url === activeUrl ? ' is-active' : '';
    return `<button class="x-image-choice${active}" data-x-image="${index}" title="Use image ${index + 1}"><img src="${img.url}" alt=""></button>`;
  }).join('');
  xImageChoices.querySelectorAll('[data-x-image]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const image = xImportedImages[parseInt(btn.dataset.xImage, 10)];
      if (!image) return;
      await applyImageUrl(image.url, { status: false });
      renderXImageChoices(xImportedImages, image.url);
      const extraCount = xPackageExtraImages().length;
      const packageText = !isImageOnlyTemplate() && extraCount ? ` · ${extraCount} extra image-only export${extraCount === 1 ? '' : 's'}` : '';
      setStatus(`Using X image ${parseInt(btn.dataset.xImage, 10) + 1} of ${xImportedImages.length}${packageText}`, 'success');
    });
  });
}

async function importXPost() {
  if (window.QNA.isStatementPhotoOnlyTemplate(state.template)) return;
  const link = xPostInput.value.trim();
  if (!link) {
    setStatus('Paste an X post link first.', 'error');
    return;
  }
  btnImportX.disabled = true;
  setStatus('Reading X post...');
  try {
    const res = await fetch('/api/x-post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: link, template: state.template, ...(typeof window.QNA.getActivityIdentity === 'function' ? window.QNA.getActivityIdentity() : {}), ...identityPayload() }) // v3.10.59/60: template + identity for the bot log
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);

    if (window.QNA.isStatementPhotoOnlyTemplate(state.template)) return;
    if (data.caption) {
      headlineInput.value = cleanHeadlineText(data.caption);
      setHeadlineFromInput();

      const hasEnglish = /[a-zA-Z]/.test(data.caption);
      const targetLang = (uiLang === 'en' && hasEnglish) ? 'en' : 'ar';
      if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
        window.QNA.setContentLanguage(targetLang, () => {
          if (typeof render === 'function') render();
          if (typeof updateIframe === 'function') updateIframe();
        });
      }
    }

    if (isImageOnlyTemplate() && data.images && data.images.length > 1) {
      multiImages = data.images.map((item, index) => ({ ...item, name: `X image ${index + 1}`, index }));
      await applyQueuedImage(0);
      renderXImageChoices(data.images || [], data.images[0] && data.images[0].url);
      setStatus(`X post imported · ${multiImages.length} image-only posts ready`, 'success');
      return;
    }

    const firstImage = data.images && data.images[0];
    if (firstImage) {
      await applyImageUrl(firstImage.url, { status: false });
    }
    renderXImageChoices(data.images || [], firstImage && firstImage.url);

    const imageText = data.images && data.images.length
      ? ` · ${data.images.length} image${data.images.length === 1 ? '' : 's'}`
      : ' · no image found';
    const extraCount = extraImageOnlyItems().length;
    const packageText = extraCount ? ` · export will include ${extraCount} image-only post${extraCount === 1 ? '' : 's'}` : '';
    const amirText = data.isAmirPost ? ' · Amir account detected' : '';
    setStatus(`X post imported${imageText}${packageText}${amirText}`, 'success');
  } catch (err) {
    renderXImageChoices([], '');
    setStatus(`X import failed: ${err.message}`, 'error');
  } finally {
    btnImportX.disabled = false;
  }
}

btnImportX.addEventListener('click', importXPost);
xPostInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    importXPost();
  }
});

// ---- PIC scale ----
const picScaleInput = $('picScale');
const picScaleVal = $('picScaleVal');
function clampPicScale(value) {
  return Math.max(
    templateRules.picScaleMin,
    Math.min(templateRules.picScaleMax, parseInt(value, 10) || 100)
  );
}
function setPicScale(value, opts = {}) {
  const v = clampPicScale(value);
  state.picScale = v;
  picScaleInput.value = String(v);
  picScaleVal.textContent = `${v}%`;
  // Zooming past 100% crops BOTH axes, so the call templates re-check which pan
  // sliders should be live.
  if (window.QNA && typeof window.QNA.applyAmirCallPanAvailability === 'function') {
    window.QNA.applyAmirCallPanAvailability(state);
  }
  if (window.QNA && typeof window.QNA.applyExcellencyCallPanAvailability === 'function') {
    window.QNA.applyExcellencyCallPanAvailability(state);
  }
  syncPreview();
  logActivity('pic_scale_changed', { picScale: v, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1200, ...(opts.user ? { user: true } : {}) });
}
picScaleInput.addEventListener('input', () => setPicScale(picScaleInput.value, { user: true }));
document.querySelectorAll('[data-pic-scale]').forEach(btn => {
  btn.addEventListener('click', () => setPicScale(btn.dataset.picScale, { user: true }));
});

// ---- Image position ----
const imageYInput = $('imageY');
const imageYVal = $('imageYVal');
function clampImageY(value) {
  return Math.max(-100, Math.min(100, parseInt(value, 10) || 0));
}
function imageYLabel(value) {
  if (value === 0) return t('top');
  if (value === 50) return t('center');
  if (value === 100) return t('bottom');
  return `${value}%`;
}
function setImageY(value, opts = {}) {
  const v = clampImageY(value);
  state.imageY = v;
  if (imageYInput) {
    if (is51Template()) {
      imageYInput.value = String(-v); // Inverted for 51 templates (CSS translateY)
    } else {
      imageYInput.value = String(v);  // Direct for standard and UN templates
    }
  }
  if (imageYVal) {
    imageYVal.textContent = imageYLabel(v);
  }
  syncPreview();
  logActivity('image_position_changed', { imageY: v, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1200, ...(opts.user ? { user: true } : {}) });
}
imageYInput.addEventListener('input', () => {
  const sliderVal = parseInt(imageYInput.value, 10) || 0;
  if (is51Template()) {
    setImageY(-sliderVal, { user: true }); // Inverted for 51 templates
  } else {
    setImageY(sliderVal, { user: true });  // Direct for standard and UN templates
  }
});
document.querySelectorAll('[data-image-y]').forEach(btn => {
  btn.addEventListener('click', () => setImageY(btn.dataset.imageY, { user: true }));
});
window.setImageY = setImageY;
window.setImageX = setImageX;

// ---- Image horizontal position ----
const imageXInput = $('imageX');
const imageXVal = $('imageXVal');
function clampImageX(value) {
  return Math.max(0, Math.min(100, parseInt(value, 10) || 0));
}
function imageXLabel(value) {
  if (value === 0) return t('left');
  if (value === 50) return t('center');
  if (value === 100) return t('right');
  return `${value}%`;
}
function setImageX(value, opts = {}) {
  const v = clampImageX(value);
  state.imageX = v;
  if (imageXInput) {
    imageXInput.value = String(100 - v);
  }
  if (imageXVal) {
    imageXVal.textContent = imageXLabel(v);
  }
  syncPreview();
  logActivity('image_position_changed', { imageX: v, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1200, ...(opts.user ? { user: true } : {}) });
}
imageXInput.addEventListener('input', () => {
  const sliderVal = parseInt(imageXInput.value, 10) || 0;
  setImageX(100 - sliderVal, { user: true });
});
document.querySelectorAll('[data-image-x]').forEach(btn => {
  btn.addEventListener('click', () => setImageX(btn.dataset.imageX, { user: true }));
});

// ---- 51 template text-group position removed ----

// ---- Text gap ----
const textGapInput = $('textGap');
const textGapVal = $('textGapVal');
function clampTextGap(value) {
  return Math.max(
    templateRules.headlineGapMin,
    Math.min(templateRules.headlineGapMax, parseInt(value, 10) || templateRules.headlineGap)
  );
}
function setTextGap(value, opts = {}) {
  const v = clampTextGap(value);
  state.textGap = v;
  textGapInput.value = String(v);
  textGapVal.textContent = `${v} px`;
  syncPreview();
  logActivity('text_gap_changed', { textGap: v, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1200, ...(opts.user ? { user: true } : {}) });
}
textGapInput.addEventListener('input', () => setTextGap(textGapInput.value, { user: true }));
document.querySelectorAll('[data-text-gap]').forEach(btn => {
  btn.addEventListener('click', () => setTextGap(btn.dataset.textGap, { user: true }));
});

// ---- Text size ----
const textSizeInput = $('textSize');
const textSizeVal = $('textSizeVal');
function clampTextSize(value) {
  if (window.QNA && typeof window.QNA.clampTextSize === 'function') {
    return window.QNA.clampTextSize(value);
  }
  const raw = parseFloat(value);
  const safe = Number.isFinite(raw) ? raw : 13;
  const stepped = Math.round(safe * 4) / 4;
  return Math.max(10, Math.min(15, stepped));
}
function formatPt(value) {
  return Number(value).toFixed(2).replace(/\.00$/, '');
}
function getMainTextPlatformOffset() {
  return window.QNA && typeof window.QNA.getMainTextPlatformOffset === 'function'
    ? window.QNA.getMainTextPlatformOffset()
    : 0;
}
function getEffectiveHeadlineYOffset(item = {}) {
  const manual = window.QNA && typeof window.QNA.clampMainTextYOffset === 'function'
    ? window.QNA.clampMainTextYOffset(item.headlineYOffset ?? state.headlineYOffset)
    : (parseInt(item.headlineYOffset ?? state.headlineYOffset, 10) || 0);
  // v3.14.277: the 51 templates centre their own text on every computer; adding the Windows 7px here moved it twice.
  if (String(item.template || state.template || '').startsWith('new-templates-51')) return manual;
  return manual + getMainTextPlatformOffset();
}
function setTextSize(value, opts = {}) {
  const v = clampTextSize(value);
  state.textSize = v;
  textSizeInput.value = String(v);
  textSizeVal.textContent = `${formatPt(v)} pt`;
  if (isUnTemplate() && !state.photoHeightManual && state.imageAspectRatio > 0.95 && window.QNA && typeof window.QNA.resolveUnAutoPhotoHeight === 'function') {
    const unHeight = window.QNA.resolveUnAutoPhotoHeight({
      headlineText: state.headline,
      textSize: v,
      imageWidth: state.imageWidth,
      imageHeight: state.imageHeight,
      imageAspectRatio: state.imageAspectRatio,
      textGap: state.textGap,
      isManual: false,
      requestedHeight: state.photoHeight,
      template: state.template
    });
    setPhotoHeight(unHeight, { source: 'auto' });
  } else {
    syncPreview();
  }
  logActivity('text_size_changed', { textSize: v, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1200, ...(opts.user ? { user: true } : {}) });
}
textSizeInput.addEventListener('input', () => setTextSize(textSizeInput.value, { user: true }));
document.querySelectorAll('[data-text-size]').forEach(btn => {
  btn.addEventListener('click', () => setTextSize(btn.dataset.textSize, { user: true }));
});

// ---- Main headline vertical alignment ----
const headlineYOffsetInput = $('headlineYOffset');
const headlineYOffsetVal = $('headlineYOffsetVal');
function setHeadlineYOffset(value, opts = {}) {
  const v = window.QNA && typeof window.QNA.clampMainTextYOffset === 'function'
    ? window.QNA.clampMainTextYOffset(value)
    : Math.max(-50, Math.min(200, parseInt(value, 10) || 0));
  state.headlineYOffset = v;

  if (headlineYOffsetInput) headlineYOffsetInput.value = String(v);
  if (headlineYOffsetVal) headlineYOffsetVal.textContent = `${v} pt`;
  syncPreview();
  logActivity('headline_y_offset_changed', {
    headlineYOffset: v,
    effectiveHeadlineYOffset: getEffectiveHeadlineYOffset({ headlineYOffset: v }),
    template: state.template,
    ...(opts.user ? {} : { auto: true })
  }, { debounce: 1200, ...(opts.user ? { user: true } : {}) });
}
if (headlineYOffsetInput) {
  headlineYOffsetInput.addEventListener('input', () => setHeadlineYOffset(headlineYOffsetInput.value, { user: true }));
}

// ---- T2 size ----
const t2SizeInput = $('t2Size');
const t2SizeVal = $('t2SizeVal');
function clampT2Size(value) {
  const mapUiFn = (typeof window !== 'undefined' && window.QNA && window.QNA.mapCanvasToT2UiSize) || (typeof mapCanvasToT2UiSize === 'function' ? mapCanvasToT2UiSize : null);
  if (mapUiFn) return mapUiFn(value);
  const raw = parseFloat(value);
  return Math.max(20, Math.min(48, isNaN(raw) ? 45 : Math.round(raw)));
}
function setT2Size(value, opts = {}) {
  const v = clampT2Size(value);
  state.t2Size = v;
  if (t2SizeInput) t2SizeInput.value = String(v);
  if (t2SizeVal) t2SizeVal.textContent = `${v} px`;
  syncPreview();
  logActivity('text_size_changed', { t2Size: v, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1200, ...(opts.user ? { user: true } : {}) });
}
t2SizeInput.addEventListener('input', () => setT2Size(t2SizeInput.value, { user: true }));

const t2YOffsetInput = $('t2YOffset');
const t2YOffsetVal = $('t2YOffsetVal');
function setT2YOffset(v, opts = {}) {
  state.t2YOffset = parseInt(v) || 0;
  if (t2YOffsetInput) t2YOffsetInput.value = String(state.t2YOffset);
  if (t2YOffsetVal) t2YOffsetVal.textContent = `${state.t2YOffset} pt`;
  syncPreview();
  logActivity('t2_y_offset_changed', { t2YOffset: state.t2YOffset, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1200, ...(opts.user ? { user: true } : {}) });
}
if (t2YOffsetInput) {
  t2YOffsetInput.addEventListener('input', () => setT2YOffset(t2YOffsetInput.value, { user: true }));
}

const t2HideInput = $('t2Hide');
function setT2Hide(v, opts = {}) {
  state.t2Hide = !!v;
  if (t2HideInput) t2HideInput.checked = state.t2Hide;
  // v3.14.104 — keep the T2 text / size / alignment rows in step with the box (also for the Doha Amir default).
  if (window.QNA && typeof window.QNA.applyT2HideToggleAvailability === 'function') window.QNA.applyT2HideToggleAvailability(activeTemplateMeta);
  syncPreview();
  logActivity('t2_visibility_changed', { t2Hide: state.t2Hide, template: state.template, ...(opts.user ? {} : { auto: true }) }, opts.user ? { user: true } : {});
}
if (t2HideInput) {
  t2HideInput.addEventListener('change', () => setT2Hide(t2HideInput.checked, { user: true }));
}

// ---- Reset ----
const btnCloseTemplateDisabled = $('btnCloseTemplateDisabled');
if (btnCloseTemplateDisabled) {
  btnCloseTemplateDisabled.addEventListener('click', () => {
    const modal = $('templateDisabledModal');
    if (modal) modal.style.display = 'none';
  });
}

$('btnReset').addEventListener('click', () => {
  if (!confirm(t('resetConfirm'))) return;
  if (window.QNA && typeof window.QNA.isInfographicTemplate === 'function' && window.QNA.isInfographicTemplate(state.template)) {
    if (typeof window.resetInfographicFields === 'function') {
      window.resetInfographicFields();
    }
    setStatus('Reset.');
    logActivity('reset', { template: state.template });
    return;
  }
  headlineInput.value = '';
  state.imageUrl = '';
  state.imageWidth = 0;
  state.imageHeight = 0;
  state.imageAspectRatio = 0;
  resetLowHeightImageState();
  state.photoBaseHeight = templateRules.photoHeightDefault;
  state.picScale = 100;
  const catSelect = $('govCategorySelect');
  const logoSelect = $('govLogoSelect');
  if (catSelect) catSelect.value = '';
  if (logoSelect) {
    logoSelect.innerHTML = `<option value="">${t('chooseCategory')}</option>`;
    logoSelect.disabled = true;
  }
  const officialPhotoSelect = $('officialPhotoSelect');
  if (officialPhotoSelect) officialPhotoSelect.value = '';
  const officialPhotoPreviewBox = $('officialPhotoPreviewBox');
  if (officialPhotoPreviewBox) officialPhotoPreviewBox.style.display = 'none';
  const officialPhotoBadge = $('officialPhotoActiveBadge');
  if (officialPhotoBadge) officialPhotoBadge.style.display = 'none';
  state.imageY = 0;
  state.mainboxY = 0;
  state.textGap = templateRules.headlineGap;
  state.textSize = (state.template === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(state.template) : state.template === 'un-news-blue')) ? 12 : 13;
  state.headlineYOffset = 0;
  thumb.style.display = 'none';
  thumb.src = '';
  if ($('imageUnavailableMsg')) $('imageUnavailableMsg').hidden = true;
  fileInput.value = '';
  xPostInput.value = '';
  multiImages = [];
  const logoModal = $('logoModal');
  if (logoModal) logoModal.style.display = 'none';
  const lowHeightModal = $('lowHeightImageModal');
  if (lowHeightModal) lowHeightModal.style.display = 'none';
  state.logoMode = false;
  renderMultiImageQueue();
  renderXImageChoices([], '');
  if (logoSelect) logoSelect.value = '';
  suggestedLogo = null;
  renderLogoControls();
  state.dateOffset = 0;
  state.pickedDate = null;
  document.querySelectorAll('.date-quick .chip').forEach(b => b.classList.toggle('is-active', b.dataset.offset === '0'));
  setPhotoHeight(templateRules.photoHeightDefault);
  setPicScale(100);
  setImageY(0);
  setLogoVariantState('anabi');
  state.isLogoVariantManuallySet = false;
  setT2State(window.QNA.getDefaultSubtitleText());
  setT2YOffset(0);
  setT2Hide(Boolean(activeTemplateMeta && activeTemplateMeta.t2Toggle && activeTemplateMeta.t2HideDefault)); // v3.14.104 Doha Amir: T2 off by default
  setTextGap(templateRules.headlineGap);
  setTextSize(state.textSize);
  setHeadlineYOffset(0);
  setT2Size(45);
  setImageX(50);
  setHeadlineFromInput();
  applyDateState();
  // Each call template clears the fields it owns — the shared reset above knows nothing
  // about them, so without these a new post kept the PREVIOUS caller's name.
  if (window.QNA && typeof window.QNA.resetAmirCallFields === 'function') {
    window.QNA.resetAmirCallFields(state);
  }
  if (window.QNA && typeof window.QNA.resetAmirFrameSettings === 'function') {
    window.QNA.resetAmirFrameSettings(state);
  }
  if (window.QNA && typeof window.QNA.resetAmirFrameDefaultWidth === 'function') window.QNA.resetAmirFrameDefaultWidth(state); // v3.14.56 hook
  if (window.QNA && typeof window.QNA.resetExcellencyFields === 'function') {
    window.QNA.resetExcellencyFields(state);
  }
  if (window.QNA && typeof window.QNA.resetLogoRemover === 'function') window.QNA.resetLogoRemover(); // photos + Helium chat
  if (window.QNA && typeof window.QNA.resetAiTextEditor === 'function') window.QNA.resetAiTextEditor(); // text chat
  // A new post always starts with the QNA mark visible.
  if (window.QNA && typeof window.QNA.resetQnaLogoHide === 'function') {
    window.QNA.resetQnaLogoHide(state);
  }
  // A generated template's boxes and sliders live in their own store. The red Reset button
  // («تفريغ الحقول / منشور جديد») is the explicit reset action that clears user text and restores defaults.
  if (activeTemplateMeta && activeTemplateMeta.variant === 'generated') {
    if (window.QNA && typeof window.QNA.resetGeneratedFieldValues === 'function') {
      window.QNA.resetGeneratedFieldValues();
    } else if (window.QNA && window.QNA.pendingGeneratedFields) {
      window.QNA.pendingGeneratedFields.values = null;
    }
    loadTemplateRules(state.template);
  }
  syncPreview();
  setStatus('Reset.');
  if (window.resetInfographicFields) window.resetInfographicFields();
  logActivity('reset', { template: state.template });
});

// ---- Export ----
$('btnCopyImage').addEventListener('click', async () => {
  const btn = $('btnCopyImage');
  btn.disabled = true;
  try {
    const profile = await ensureEditorProfile();
    if (!profile) return;
    if (!ensureExportDateIsCurrent()) return;
    // An empty required box on a generated template stops here and says which one (v3.08.51).
    if (window.QNA && typeof window.QNA.confirmGeneratedFieldsComplete === 'function'
      && !window.QNA.confirmGeneratedFieldsComplete(activeTemplateMeta, uiLang)) return;
    setStatus('Rendering image for clipboard...');
    const blob = await renderPngBlob(buildCurrentPreviewItem());
    if (!canWriteImageToClipboard()) {
      showCopyFallback(blob);
      setStatus(t('copyBlockedHttp'), 'error');
      refreshArchive();
      return;
    }
    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob })
    ]);
    setStatus('✓ Image copied · paste it in WhatsApp', 'success');
    refreshArchive();
  } catch (err) {
    setStatus(`${t('copyFailed')}: ${err.message}`, 'error');
  } finally {
    btn.disabled = false;
  }
});

$('btnExport').addEventListener('click', async () => {
  const btn = $('btnExport');
  btn.disabled = true;
  try {
    const profile = await ensureEditorProfile();
    if (!profile) return;
    if (!ensureExportDateIsCurrent()) return;
    // An empty required box on a generated template stops here and says which one (v3.08.51).
    if (window.QNA && typeof window.QNA.confirmGeneratedFieldsComplete === 'function'
      && !window.QNA.confirmGeneratedFieldsComplete(activeTemplateMeta, uiLang)) return;
    const exportItems = buildExportItems();
    const total = exportItems.length;
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const renderedFiles = [];
    for (let i = 0; i < exportItems.length; i++) {
      const item = exportItems[i];
      setStatus(total > 1 ? `Rendering post ${i + 1} of ${total}...` : 'Rendering…');
      const result = await renderPngResult(item);
      const safeName = String(item.filename || `qna_post_${i + 1}`)
        .replace(/[\\/:*?"<>|]+/g, '')
        .replace(/\s+/g, '_')
        .slice(0, 80);
      const exportName = `${safeName}_${stamp}.png`;
      const localRecord = await saveExportToCloudArchive(result.blob, exportName, item);
      const isInfographicItem = typeof window.QNA?.isInfographicTemplate === 'function'
        ? window.QNA.isInfographicTemplate(item.template)
        : String(item.template || '').startsWith('infographic-');
      renderedFiles.push({
        name: exportName,
        blob: result.blob,
        savedUrl: result.savedUrl || (localRecord && localRecord.savedUrl) || (localRecord && localRecord.url) || '',
        localId: localRecord && localRecord.id,
        isStory: !!item.isStory || item.template?.endsWith('-story'),
        isSecondary: !isInfographicItem && (!!item.secondary || item.logoMode === 'secondary'),
        template: item.template
      });
    }
    if (renderedFiles.length === 1) {
      downloadBlob(renderedFiles[0].blob, renderedFiles[0].name);
      showExportReadyDialog({
        blob: renderedFiles[0].blob,
        filename: renderedFiles[0].name,
        savedUrl: renderedFiles[0].savedUrl
      });
      setStatus(uiLang === 'ar' ? '✓ تم تصدير PNG وحفظه في الأرشيف السحابي' : '✓ Exported PNG · saved to cloud archive', 'success');
    } else {
      const downloadableFiles = renderedFiles.map(file => ({
        ...file,
        url: URL.createObjectURL(file.blob)
      }));
      for (const file of downloadableFiles) {
        triggerDownloadUrl(file.url, file.name);
        await new Promise(resolve => setTimeout(resolve, 350));
      }
      showMultiExportReadyDialog(downloadableFiles);
      setStatus(uiLang === 'ar' ? `✓ تم تصدير ${renderedFiles.length} صور وحفظها في الأرشيف السحابي` : `✓ Exported ${renderedFiles.length} PNG files · saved to cloud archive`, 'success');
    }
    // Fires only once files actually exist, so the export counter badge reflects
    // real exports rather than button clicks. See install-export-count-flying-badge.js.
    document.dispatchEvent(new CustomEvent('qna:export-complete', { detail: { count: renderedFiles.length } }));
    refreshArchive();
  } catch (err) {
    setStatus(`${t('exportFailed')}: ${err.message}`, 'error');
  } finally {
    btn.disabled = false;
  }
});

$('btnExportLocal').addEventListener('click', async () => {
  const btn = $('btnExportLocal');
  btn.disabled = true;
  try {
    const profile = await ensureEditorProfile();
    if (!profile) return;
    if (!ensureExportDateIsCurrent()) return;
    // An empty required box on a generated template stops here and says which one (v3.08.51).
    if (window.QNA && typeof window.QNA.confirmGeneratedFieldsComplete === 'function'
      && !window.QNA.confirmGeneratedFieldsComplete(activeTemplateMeta, uiLang)) return;
    const exportItems = buildExportItems();
    const total = exportItems.length;
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const renderedFiles = [];
    for (let i = 0; i < exportItems.length; i++) {
      const item = exportItems[i];
      setStatus(total > 1 ? `Rendering on this PC ${i + 1} of ${total}...` : 'Rendering on this PC...');
      const blob = await renderClientPngBlob(item);
      const safeName = String(item.filename || `qna_post_${i + 1}`)
        .replace(/[\\/:*?"<>|]+/g, '')
        .replace(/\s+/g, '_')
        .slice(0, 80);
      const exportName = `${safeName}_${stamp}.png`;
      const localRecord = await saveExportToCloudArchive(blob, exportName, item);
      const isInfographicItem = typeof window.QNA?.isInfographicTemplate === 'function'
        ? window.QNA.isInfographicTemplate(item.template)
        : String(item.template || '').startsWith('infographic-');
      renderedFiles.push({
        name: exportName,
        blob,
        savedUrl: localRecord && (localRecord.savedUrl || localRecord.url),
        localId: localRecord && localRecord.id,
        isStory: !!item.isStory || item.template?.endsWith('-story'),
        isSecondary: !isInfographicItem && (!!item.secondary || item.logoMode === 'secondary'),
        template: item.template
      });
    }
    if (renderedFiles.length === 1) {
      downloadBlob(renderedFiles[0].blob, renderedFiles[0].name);
      showExportReadyDialog({
        blob: renderedFiles[0].blob,
        filename: renderedFiles[0].name
      });
      logActivity('png_exported_local', {
        template: exportItems[0] && exportItems[0].template,
        filename: renderedFiles[0].name,
        count: 1
      });
      setStatus('✓ Exported PNG on this PC', 'success');
    } else {
      const downloadableFiles = renderedFiles.map(file => ({
        ...file,
        url: URL.createObjectURL(file.blob)
      }));
      for (const file of downloadableFiles) {
        triggerDownloadUrl(file.url, file.name);
        await new Promise(resolve => setTimeout(resolve, 350));
      }
      showMultiExportReadyDialog(downloadableFiles);
      logActivity('png_exported_local', {
        template: state.template,
        filename: renderedFiles[0] && renderedFiles[0].name,
        count: renderedFiles.length
      });
      setStatus(`✓ Exported ${renderedFiles.length} PNG files on this PC`, 'success');
    }
    document.dispatchEvent(new CustomEvent('qna:export-complete', { detail: { count: renderedFiles.length } }));
    refreshArchive();
  } catch (err) {
    setStatus(`${t('exportFailed')}: ${err.message}`, 'error');
  } finally {
    btn.disabled = false;
  }
});

// ---- Experimental export methods (testing) ----
const experimentalFormatPicker = $('experimentalFormat');
if (experimentalFormatPicker) {
  experimentalFormatPicker.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      experimentalFormatPicker.querySelectorAll('.chip')
        .forEach(c => c.classList.toggle('is-active', c === chip));
    });
  });
}

const runExperimentalExport = async (methodId, buttonId, runner) => {
  const btn = $(buttonId);
  if (btn) btn.disabled = true;
  state.isExporting = true;
  // Declared OUT HERE on purpose. It used to be a `const` inside the try block, which the
  // finally block below cannot see: `loadIframeUrl(originalSrc)` threw a ReferenceError into a
  // `catch (_) {}` and the preview was simply never put back on its own URL after an export.
  // Nothing looked wrong while every value came from the URL either way; it shows the moment the
  // preview renders anything the export must not have - the 51 statement's sample text (v3.08.48).
  let originalSrc = '';
  try {
    const profile = await ensureEditorProfile();
    if (!profile) return;
    if (!ensureExportDateIsCurrent()) return;
    // An empty required box on a generated template stops here and says which one (v3.08.51).
    if (window.QNA && typeof window.QNA.confirmGeneratedFieldsComplete === 'function'
      && !window.QNA.confirmGeneratedFieldsComplete(activeTemplateMeta, uiLang)) return;
    const cfg = experimentalExportConfig();
    const exportItems = buildExportItems();
    const total = exportItems.length;
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const renderedFiles = [];

    originalSrc = $('previewFrame').src;

    for (let i = 0; i < exportItems.length; i++) {
      const item = exportItems[i];
      setStatus(total > 1 ? `Rendering ${i + 1} of ${total} (${methodId})...` : `Rendering (${methodId})...`);
      // Green processing overlay over the post: shows جاري المعالجة والحفظ and which
      // post (main / secondary) is currently rendering — all templates.
      const isInfographicItem = typeof window.QNA?.isInfographicTemplate === 'function'
        ? window.QNA.isInfographicTemplate(item.template)
        : String(item.template || '').startsWith('infographic-');
      if (window.QNA && typeof window.QNA.updateExportProgressOverlay === 'function') {
        let exportImageBytes = 0;
        if (item.imageUrl && typeof window.QNA.getImageByteSize === 'function') {
          try { exportImageBytes = await window.QNA.getImageByteSize(item.imageUrl); } catch (_) {}
        }
        window.QNA.updateExportProgressOverlay({
          visible: true,
          current: i + 1,
          total,
          template: item.template,
          isInfographic: isInfographicItem,
          isSecondary: !isInfographicItem && (!!item.secondary || item.logoMode === 'secondary'),
          sizeBytes: exportImageBytes
        });
      }
      
      const itemExportFrame = item.imageUrl && item.photoHeightMode === 'auto'
        ? await autoFrameForExportImage(item, item.imageUrl)
        : { photoHeight: state.photoHeight, picScale: item.picScale };
      const previewUrl = buildPreviewUrlForItem(item, itemExportFrame, true);
      
      // Synchronously load the page in the iframe before capturing
      await loadIframeUrl(previewUrl);
      if (window.QNA && typeof window.QNA.preparePreviewForExport === 'function') {
        await window.QNA.preparePreviewForExport(previewFrame, null);
      }
      // Blank-export guard: never capture a post whose photo has not loaded.
      if (window.QNA && typeof window.QNA.assertPreviewImageReady === 'function') {
        window.QNA.assertPreviewImageReady(previewFrame, item.imageUrl, uiLang);
      }

      // A generated template's preview is already the finished canvas at export size, so its
      // pixels are taken directly. Returns null for the eight built-in templates, which fall
      // through to the DOM rasteriser exactly as before.
      const direct = (window.QNA && typeof window.QNA.captureGeneratedPreviewBlob === 'function')
        ? await window.QNA.captureGeneratedPreviewBlob(previewFrame, cfg)
        : null;
      const result = direct || await runner(cfg, item);
      let blob = result && result.blob ? result.blob : result;
      let savedUrl = (result && result.savedUrl) || '';
      // v3.14.243 (Hasan): «قوالب الموقع» posts are saved as JPG only, at most 1.49 MB (website upload limit 1.5 MB).
      const isWebsiteItem = !!(window.QNA && typeof window.QNA.isWebsiteArchiveItem === 'function' && window.QNA.isWebsiteArchiveItem({ metadata: { template: item.template } }));
      if (isWebsiteItem) blob = await window.QNA.convertImageBlobToWebsiteJpeg(blob);
      const itemExt = isWebsiteItem ? 'jpg' : cfg.ext;
      
      const safeName = String(item.filename || `qna_post_${i + 1}`)
        .replace(/[\\/:*?"<>|]+/g, '')
        .replace(/\s+/g, '_')
        .slice(0, 80);
        
      const fileName = `${safeName}_${methodId}_${stamp}.${itemExt}`;
      
      const isMainPost = (i === 0);
      // v3.10.58 — one archive upload per post (the second one made the bot send two copies).
      const uploadSeparately = typeof window.QNA.shouldUploadMainExportSeparately !== 'function'
        || window.QNA.shouldUploadMainExportSeparately();
      if (isMainPost && !savedUrl && blob && uploadSeparately && typeof window.QNA.uploadExportToServer === 'function') {
        savedUrl = await window.QNA.uploadExportToServer(blob, fileName, item, methodId, stamp, itemExt, state);
      }
      const cloudRecord = await saveExportToCloudArchive(blob, fileName, item);
      const localRecord = cloudRecord || (savedUrl ? { id: fileName, savedUrl } : null);
      if (!savedUrl && localRecord && (localRecord.savedUrl || localRecord.url)) {
        savedUrl = localRecord.savedUrl || localRecord.url;
      }
        
      renderedFiles.push({
        name: fileName,
        blob,
        savedUrl,
        localId: localRecord && localRecord.id,
        isStory: !!item.isStory || item.template?.endsWith('-story'),
        isSecondary: !isInfographicItem && (!!item.secondary || item.logoMode === 'secondary'),
        template: item.template
      });
    }

    // Rendering finished — drop the processing overlay before showing the ready dialogs.
    if (window.QNA && typeof window.QNA.updateExportProgressOverlay === 'function') {
      window.QNA.updateExportProgressOverlay({ visible: false });
    }

    // Restore the original preview state in the iframe in the finally block below

    if (renderedFiles.length === 1) {
      downloadBlob(renderedFiles[0].blob, renderedFiles[0].name);
      showExportReadyDialog({
        blob: renderedFiles[0].blob,
        filename: renderedFiles[0].name,
        savedUrl: renderedFiles[0].savedUrl
      });
      logActivity('png_exported_experimental', {
        method: methodId,
        format: cfg.format,
        template: exportItems[0].template,
        filename: renderedFiles[0].name
      });
      setStatus(`✓ Exported · ${methodId} · ${cfg.format.toUpperCase()}`, 'success');
    } else {
      const downloadableFiles = renderedFiles.map(file => ({
        ...file,
        url: URL.createObjectURL(file.blob)
      }));
      for (const file of downloadableFiles) {
        triggerDownloadUrl(file.url, file.name);
        await new Promise(resolve => setTimeout(resolve, 350));
      }
      showMultiExportReadyDialog(downloadableFiles);
      logActivity('png_exported_experimental', {
        method: methodId,
        format: cfg.format,
        template: state.template,
        filename: renderedFiles[0].name,
        count: renderedFiles.length
      });
      setStatus(`✓ Exported ${renderedFiles.length} files · ${methodId} · ${cfg.format.toUpperCase()}`, 'success');
    }
    document.dispatchEvent(new CustomEvent('qna:export-complete', { detail: { count: renderedFiles.length } }));
    refreshArchive();
  } catch (err) {
    setStatus(`${t('exportFailed')}: ${err.message}`, 'error');
  } finally {
    state.isExporting = false;
    if (btn) btn.disabled = false;
    if (window.QNA && typeof window.QNA.updateExportProgressOverlay === 'function') {
      window.QNA.updateExportProgressOverlay({ visible: false });
    }
    try {
      if (originalSrc) await loadIframeUrl(originalSrc);
    } catch (_) {}
    syncPreview();
  }
};

$('btnExportMethod1').addEventListener('click', () =>
  runExperimentalExport('method1', 'btnExportMethod1', exportWithModernScreenshot));
$('btnExportMethod2').addEventListener('click', () =>
  runExperimentalExport('method2', 'btnExportMethod2', exportWithForeignObject));
$('btnExportMethod3').addEventListener('click', () =>
  runExperimentalExport('method3', 'btnExportMethod3', exportWithServerV2));
$('btnExportMethod4').addEventListener('click', () =>
  runExperimentalExport('method4', 'btnExportMethod4', exportWithSnapdom));
$('btnExportMethod5').addEventListener('click', () =>
  runExperimentalExport('method5', 'btnExportMethod5', exportWithHtml2canvas));
$('btnExportMethod6').addEventListener('click', () =>
  runExperimentalExport('method6', 'btnExportMethod6', exportWithHtmlToImage));
$('btnExportMethod7').addEventListener('click', () =>
  runExperimentalExport('method7', 'btnExportMethod7', exportWithServerPlaywright));
$('btnExportMethod8').addEventListener('click', () =>
  runExperimentalExport('method8', 'btnExportMethod8', exportWithVerifiedSnapshot));

// ---- Template selector ----
const templateSelect = $('templateSelect');
const FUTURE_TEMPLATES = [
  { id: 'amir-official-photo', en: 'Amir Official Photo', ar: 'الأمير صورة رسمية' }
];
function templateDisplayName(template) {
  if (uiLang === 'ar' && template.displayNameAr) return template.displayNameAr;
  if (uiLang === 'ar' && template.id === 'post') return 'قالب المنشور العادي';
  return template.displayName || template.name || template.id;
}
function futureTemplateDisplayName(template) {
  return uiLang === 'ar'
    ? `${template.ar} (قيد الإنجاز)`
    : `${template.en} (in progress)`;
}
function getTemplatePreviewUrl(templateId) {
  if (templateId.startsWith('new-templates-51')) {
    const section = templateId.replace('new-templates-51-', '');
    const secName = section === 'new-templates-51' ? 'local' : section;
    return `/sos-qna-editor/preview/new-templates-51?section=${encodeURIComponent(secName)}&v=${Date.now()}`;
  }
  return `/sos-qna-editor/preview/${encodeURIComponent(templateId)}?v=${Date.now()}`;
}
function renderTemplateOptions() {
  if (!templateSelect || !availableTemplates.length) return;

  const contentLang = (window.QNA && window.QNA.contentLang) || 'ar';
  const matrix = window.QNA && window.QNA.templateAvailabilityMatrix;
  // The raw answer from /api/templates, kept for the picker. The <select> below filters and
  // groups by id, which a template made this afternoon cannot be part of; the picker builds its
  // Design Studio group from these entries instead.
  window.QNA.generatedTemplates = availableTemplates.filter(tpl => tpl && tpl.source === 'generated');

  const isEnabled = function(tplId) {
    if (!matrix) return true;
    if (typeof window.QNA.filterAvailableTemplatesForLang === 'function') {
      return window.QNA.filterAvailableTemplatesForLang(tplId, contentLang, matrix);
    }
    return true;
  };

  let optionsHtml = '';

  const has51 = availableTemplates.some(tpl => tpl.id === 'new-templates-51');
  const amirGreyTpl = availableTemplates.find(tpl => tpl.id === 'amir-post-grey');

  const grayDiscoveredIds = new Set(['amir-post-grey', 'phone-call-post']);
  const callDiscoveredIds = new Set(['amir-call-post', 'excellency-call-post']);
  const normalTemplates = availableTemplates.filter(tpl => {
    if (tpl.id === 'new-templates-51' || tpl.id === 'post') return false;
    if (grayDiscoveredIds.has(tpl.id)) return false;
    if (callDiscoveredIds.has(tpl.id)) return false;
    if (tpl.id.startsWith('un-')) return false;
    if (((window.QNA && window.QNA.websiteTemplateOptions) || []).some(entry => entry.id === tpl.id)) return false; // «قوالب الموقع» has its own group
    if (tpl.id === 'statements-post') return false;
    if (tpl.id === 'statements-landscape-post') return false;
    if (tpl.id.startsWith('infographic-')) return false;
    return isEnabled(tpl.id);
  });
  if (normalTemplates.length) {
    optionsHtml += `<optgroup label="${uiLang === 'ar' ? 'القوالب العادية' : 'Standard Templates'}">`;
    window.QNA.orderAmirXTemplate(normalTemplates).forEach(tpl => {
      optionsHtml += `<option value="${tpl.id}">${templateDisplayName(tpl)}</option>`;
    });
    optionsHtml += `</optgroup>`;
  }

  // Group 2: New Templates 51 (sub-sections only; gray variants moved below)
  if (has51) {
    const hasStatements = availableTemplates.some(tpl => tpl.id === 'statements-post');
    const hasStatementsLandscape = availableTemplates.some(tpl => tpl.id === 'statements-landscape-post');
    const sections = [
      { id: 'new-templates-51-local', ar: 'محلي', en: 'Local' },
      { id: 'new-templates-51-general-intl', ar: 'عام', en: 'General' },
      { id: 'new-templates-51-economy', ar: 'اقتصاد', en: 'Economy' },
      { id: 'new-templates-51-culture', ar: 'ثقافة', en: 'Culture' },
      { id: 'new-templates-51-sports', ar: 'رياضة', en: 'Sports' },
      { id: 'new-templates-51-tech', ar: 'تكنولوجيا', en: 'Technology' },
      { id: 'new-templates-51-misc', ar: 'منوع', en: 'Miscellaneous' },
      ...(hasStatements ? [{ id: 'statements-post', ar: 'في حوار/تصريح لـ قنا 51', en: 'Statement / Interview 51' }] : []),
      ...(hasStatementsLandscape ? [{ id: 'statements-landscape-post', ar: 'في حوار/تصريح لـ قنا 51 (صورة عرضية)', en: 'Statement / Interview 51 (Landscape)' }] : [])
    ].filter(sec => isEnabled(sec.id));

    if (sections.length) {
      optionsHtml += `<optgroup label="${uiLang === 'ar' ? 'القوالب الجديدة 51' : 'New Templates 51'}">`;
      sections.forEach(sec => {
        const name = uiLang === 'ar' ? sec.ar : sec.en;
        optionsHtml += `<option value="${sec.id}">${name}</option>`;
      });
      optionsHtml += `</optgroup>`;
    }
  }

  // «قوالب الموقع» — website templates 1200x900, right after the 51 group (Hasan, 2026-12-20).
  if (window.QNA && typeof window.QNA.renderWebsiteTemplatesGroup === 'function') {
    optionsHtml += window.QNA.renderWebsiteTemplatesGroup(availableTemplates, uiLang, isEnabled);
  }

  // Group 3: القوالب الرمادية — all gray templates, at the bottom of the sections.
  const grayOptions = [];
  if (amirGreyTpl && isEnabled(amirGreyTpl.id)) {
    grayOptions.push(`<option value="${amirGreyTpl.id}">${templateDisplayName(amirGreyTpl)}</option>`);
  }
  if (has51 && isEnabled('new-templates-51-gray')) {
    grayOptions.push(`<option value="new-templates-51-gray">${uiLang === 'ar' ? 'القالب الرمادي' : 'Gray Template'}</option>`);
  }
  const phoneCallTpl = availableTemplates.find(tpl => tpl.id === 'phone-call-post');
  if (phoneCallTpl && isEnabled('phone-call-post')) {
    grayOptions.push(`<option value="phone-call-post">${uiLang === 'ar' ? 'اتصال / رمادي' : 'Phone Call / Gray'}</option>`);
  }
  if (grayOptions.length) {
    optionsHtml += `<optgroup label="${uiLang === 'ar' ? 'القوالب الرمادية' : 'Gray Templates'}">${grayOptions.join('')}</optgroup>`;
  }

  // الاتصالات — call templates (اتصال الأمير + اتصال معاليه)
  if (window.QNA && typeof window.QNA.renderCallTemplatesGroup === 'function') {
    optionsHtml += window.QNA.renderCallTemplatesGroup(availableTemplates, uiLang);
  }

  // QND — قوالب اليوم الوطني 2026 (Hasan, 2026-12-07), right before Doha Forum.
  if (window.QNA && typeof window.QNA.renderQndTemplatesGroup === 'function') {
    optionsHtml += window.QNA.renderQndTemplatesGroup(availableTemplates, uiLang, isEnabled);
  }
  // v3.14.95 — قوالب منتدى الدوحة 2026 (Doha Forum), right after the call templates (Hasan, 2026-12-04).
  if (window.QNA && typeof window.QNA.renderDohaForumTemplatesGroup === 'function') {
    optionsHtml += window.QNA.renderDohaForumTemplatesGroup(availableTemplates, uiLang, isEnabled);
  }
  // قوالب الأمم المتحدة — UN templates (الأمم المتحدة 2026)
  if (window.QNA && typeof window.QNA.renderUnTemplatesGroup === 'function') {
    optionsHtml += window.QNA.renderUnTemplatesGroup(availableTemplates, uiLang);
  }
  // v3.13.45 — groups made with Admin «🆕 New Post Template» (e.g. «الانتخابات الأمريكية»), right after UN.
  if (window.QNA && typeof window.QNA.renderNewPostTemplateGroups === 'function') {
    optionsHtml += window.QNA.renderNewPostTemplateGroups(availableTemplates, uiLang, isEnabled);
  }

  // Group 3: Future Templates
  const futureOptions = FUTURE_TEMPLATES
    .map(tpl => `<option value="${tpl.id}" disabled>${futureTemplateDisplayName(tpl)}</option>`)
    .join('');
  if (futureOptions) {
    optionsHtml += `<optgroup label="${uiLang === 'ar' ? 'قوالب قيد التطوير' : 'In Progress'}">${futureOptions}</optgroup>`;
  }
  
  const unTemplateIds = [
    'un-ameer-post',
    'un-news-blue',
    'un-statement-portrait',
    'un-statement-landscape',
    ...((window.QNA && window.QNA.dohaForumTemplateOptions) || []).map(entry => entry.id), // v3.14.95
    ...((window.QNA && window.QNA.qndTemplateOptions) || []).map(entry => entry.id), // QND 2026
    ...((window.QNA && window.QNA.websiteTemplateOptions) || []).map(entry => entry.id) // «قوالب الموقع»
  ];

  const allValidIds = [
    ...normalTemplates.map(t => t.id),
    ...(amirGreyTpl && isEnabled(amirGreyTpl.id) ? [amirGreyTpl.id] : []),
    'post',
    'new-templates-51-local',
    'new-templates-51-general-intl',
    'new-templates-51-economy',
    'new-templates-51-culture',
    'new-templates-51-sports',
    'new-templates-51-tech',
    'new-templates-51-misc',
    'statements-post',
    'statements-landscape-post',
    'new-templates-51-gray',
    'phone-call-post',
    'amir-call-post',
    'excellency-call-post',
    ...unTemplateIds,
    ...(window.QNA && typeof window.QNA.listNewPostTemplateIds === 'function' ? window.QNA.listNewPostTemplateIds(availableTemplates) : []), // v3.13.45
    ...availableTemplates.filter(t => t.id.startsWith('infographic-')).map(t => t.id)
  ].filter(id => id === 'post' || isEnabled(id) || id.startsWith('infographic-'));

  if (!allValidIds.includes(state.template)) {
    const defaultTpl = (window.QNA && typeof window.QNA.getDefaultTemplateForEditor === 'function')
      ? window.QNA.getDefaultTemplateForEditor(editorProfile)
      : 'new-templates-51-general-intl';
    state.template = allValidIds.includes(defaultTpl) ? defaultTpl : (allValidIds.includes('new-templates-51-general-intl') ? 'new-templates-51-general-intl' : (allValidIds[0] || 'new-templates-51-general-intl'));
    if (typeof loadTemplateRules === 'function') {
      loadTemplateRules(state.template);
    }
  }

  // Prepend hidden option for deprecated 'post' template if currently active (e.g. loading from archive)
  if (state.template === 'post') {
    const postTpl = availableTemplates.find(t => t.id === 'post');
    const label = postTpl ? templateDisplayName(postTpl) : (uiLang === 'ar' ? 'القالب العادي / القديم' : 'Standard Post');
    optionsHtml = `<option value="post" style="display: none;">${label}</option>` + optionsHtml;
  }
  
  templateSelect.innerHTML = optionsHtml;
  templateSelect.value = state.template;
}
async function loadTemplates() {
  try {
    const [res, resAvail] = await Promise.all([
      fetch('/api/templates'),
      fetch('/api/templates/available').catch(() => null)
    ]);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (resAvail && resAvail.ok) {
      const availData = await resAvail.json();
      if (availData && availData.matrix) {
        window.QNA = window.QNA || {};
        window.QNA.templateAvailabilityMatrix = availData.matrix;
      }
    }
    if (!data.templates || !data.templates.length) return;
    availableTemplates = orderTemplateList(data.templates.filter(t => t.id !== 'post-image'));
    renderTemplateOptions();
  } catch (err) {
    console.warn('could not load templates:', err);
  }
}
let templateRulesFetchCache = { tplId: '', at: 0, promise: null, meta: null };
async function loadTemplateRules(templateId = state.template) {
  try {
    const tplId = templateId.startsWith('new-templates-51') ? 'new-templates-51' : templateId;
    const now = Date.now();
    let meta = null;
    if (templateRulesFetchCache.tplId === tplId && templateRulesFetchCache.meta && now - templateRulesFetchCache.at < 1500) {
      meta = templateRulesFetchCache.meta;
    } else if (templateRulesFetchCache.tplId === tplId && templateRulesFetchCache.promise) {
      meta = await templateRulesFetchCache.promise;
    } else {
      const fetchPromise = fetch(`/api/template/${encodeURIComponent(tplId)}`)
        .then(r => (r.ok ? r.json() : null));
      templateRulesFetchCache = { tplId, at: now, promise: fetchPromise, meta: null };
      meta = await fetchPromise;
      templateRulesFetchCache = { tplId, at: Date.now(), promise: null, meta };
    }
    if (!meta) return;
    activeTemplateMeta = meta;
    window.QNA = window.QNA || {}; window.QNA.activeTemplateMeta = meta; // v3.14.101 read by the Doha T2 limit guard
    applyTemplateUi();
    // A generated template builds its own panel from its fields. Everything below this is the
    // built-in templates' path and is left untouched — the guard is `variant === 'generated'`,
    // which no built-in meta.json carries, so a fault here cannot reach a normal post.
    const generatedSection = document.getElementById('generatedFieldsSection');
    if (generatedSection) {
      if (meta.variant === 'generated') {
        import('/sos-qna-editor/public/js/generated-template/render-generated-fields-panel.js?v=20261206_v314115')
          .then(({ renderGeneratedFieldsPanel }) => {
            renderGeneratedFieldsPanel(generatedSection, meta, () => syncPreview());
            if (window.QNA.installAmirXTextControls) window.QNA.installAmirXTextControls();
            syncPreview();
          })
          .catch(err => console.error('Generated fields panel failed:', err));
      } else {
        generatedSection.hidden = true;
        generatedSection.textContent = '';
        // Values belong to ONE template. Left behind, a generated post's text would be written
        // into the metadata of the next post made on a built-in template, where nothing would
        // ever display or remove it.
        import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js')
          .then(({ getGeneratedFieldValues }) => {
            const values = getGeneratedFieldValues();
            for (const key of Object.keys(values)) delete values[key];
          })
          .catch(() => { /* nothing to clear if the module never loaded */ });
      }
    }
    if (meta.variant === 'generated' && meta.source && Array.isArray(meta.source.layers)) {
      const slot = meta.source.layers.find(l => l.templateRole === 'image-slot');
      if (slot) {
        templateRules.imageLeft = slot.x ?? 35;
        templateRules.imageTop = slot.y ?? 215;
        templateRules.imageWidth = slot.width ?? 1010;
        templateRules.photoHeightDefault = slot.height ?? 650;
        templateRules.photoHeightMin = 300;
        templateRules.photoHeightMax = 760;
        templateRules.picScaleMin = 100;
        templateRules.picScaleMax = 200;
      }
    }
    const image = meta.fields && meta.fields.image;
    const headline = meta.fields && meta.fields.headline;
    if (image) {
      templateRules.imageLeft = image.left ?? templateRules.imageLeft;
      templateRules.imageTop = image.top ?? templateRules.imageTop;
      templateRules.imageWidth = image.width ?? templateRules.imageWidth;
      templateRules.photoHeightDefault = image.height ?? templateRules.photoHeightDefault;
      templateRules.photoHeightMin = image.heightMin ?? templateRules.photoHeightMin;
      templateRules.photoHeightMax = image.heightMax ?? templateRules.photoHeightMax;
      templateRules.picScaleMin = image.scaleMin ?? templateRules.picScaleMin;
      templateRules.picScaleMax = image.scaleMax ?? templateRules.picScaleMax;
      templateRules.autoHeightFromImage = image.autoHeightFromImage !== false;
    }
    if (isUnTemplate(tplId)) {
      const rawFrame = meta && meta.source && Array.isArray(meta.source.layers)
        ? meta.source.layers.find((l) => l && l.id && String(l.id).includes('photo-frame'))
        : null;
      const isShiftedNpt = Boolean(
        (rawFrame && Number(rawFrame.y) === 190) ||
        (meta && meta.newPostTemplate && Number(meta.newPostTemplate.frameTop) === 190)
      );
      templateRules.imageTop = isShiftedNpt ? 190 : 210;
      templateRules.photoHeightMax = isShiftedNpt ? 900 : 880;
      templateRules.photoHeightDefault = isShiftedNpt ? 588 : 568;
      { // v3.14.146 meta.photoTop (QND big logo header). v3.14.150: same rule as resolve-un-photo-top.js, inline —
        // that file is a module and may run after this classic script, which left QND at 190 under the header.
        const metaTop = Number(meta && meta.photoTop);
        const shiftedTop = metaTop > templateRules.imageTop ? metaTop : templateRules.imageTop;
        templateRules.photoHeightMax -= shiftedTop - templateRules.imageTop;
        templateRules.photoHeightDefault -= shiftedTop - templateRules.imageTop;
        templateRules.imageTop = shiftedTop;
      }
      templateRules.autoHeightFromImage = true;
      window.QNA = window.QNA || {};
      window.QNA.activeUnPhotoTop = templateRules.imageTop;
      window.QNA.activeUnPhotoDefaultHeight = templateRules.photoHeightDefault;
    }
    if (headline) {
      templateRules.headlineGap = headline.gapFromImage ?? templateRules.headlineGap;
      templateRules.headlineGapMin = headline.gapMin ?? templateRules.headlineGapMin;
      templateRules.headlineGapMax = headline.gapMax ?? templateRules.headlineGapMax;
    }
    photoHeightInput.min = String(templateRules.photoHeightMin);
    photoHeightInput.max = String(templateRules.photoHeightMax);
    photoHeightPx.min = String(templateRules.photoHeightMin);
    photoHeightPx.max = String(templateRules.photoHeightMax);
    picScaleInput.min = String(templateRules.picScaleMin);
    picScaleInput.max = String(templateRules.picScaleMax);
    textGapInput.min = String(templateRules.headlineGapMin);
    textGapInput.max = String(templateRules.headlineGapMax);
    $('photoHeightMin').textContent = String(templateRules.photoHeightMin);
    $('photoHeightDefault').textContent = t('imageFullSize');
    if (imageYInput) {
      // «في حوار/تصريح لـ قنا 51» reads imageY as -100 … 100 too (uses-full-range-image-y.js).
      const fullRangeImageY = window.QNA && typeof window.QNA.usesFullRangeImageY === 'function'
        && window.QNA.usesFullRangeImageY(meta);
      if (is51Template() || isUnTemplate() || fullRangeImageY) {
        imageYInput.min = "-100";
        imageYInput.max = "100";
      } else {
        imageYInput.min = "0";
        imageYInput.max = "100";
      }
    }
    setPhotoHeight(state.imageUrl ? state.photoHeight : templateRules.photoHeightDefault);
    setPicScale(state.picScale);
    setTextGap(state.textGap || templateRules.headlineGap);
    setTextSize(state.textSize);
    setHeadlineYOffset(state.headlineYOffset);
    if (window.QNA && typeof window.QNA.applyQnaLogoSettingsBoxAvailability === 'function') {
      window.QNA.applyQnaLogoSettingsBoxAvailability(meta, state.template, state.logoMode);
    }
    applyLogoVariantAvailability(meta, state.logoMode);
    applyT2InputAvailability(meta);
  } catch (err) {
    console.warn('could not load template rules:', err);
  }
}
templateSelect.addEventListener('change', async () => {
  const previousTemplate = state.template;
  const nextTemplate = templateSelect.value;
  const isFromInfographic = typeof window.QNA?.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(previousTemplate)
    : (typeof previousTemplate === 'string' && previousTemplate.startsWith('infographic-'));
  const isToInfographic = typeof window.QNA?.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(nextTemplate)
    : (typeof nextTemplate === 'string' && nextTemplate.startsWith('infographic-'));

  const hasActivePostSnapshot = Boolean(window.QNA && window.QNA.postStateSnapshotActive);
  if (!isToInfographic && window.QNA) {
    window.QNA.infographicSelectionSeq = (window.QNA.infographicSelectionSeq || 0) + 1;
  }

  // v3.14.175 — back to the SAME post after an infographic: keep its «إخفاء التمهيدي» choice (read before the snapshot is cleared).
  const postSnapshot = window.QNA && window.QNA.postStateSnapshot;
  const returnsToSnapshotPost = hasActivePostSnapshot && !isToInfographic && Boolean(postSnapshot) && postSnapshot.template === nextTemplate;
  const snapshotT2Hide = returnsToSnapshotPost && Boolean(postSnapshot.t2Hide);
  if ((isFromInfographic || hasActivePostSnapshot) && !isToInfographic) {
    if (isFromInfographic) {
      window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
      window.infographicValuesByTemplate[previousTemplate] = { ...window.infographicValues };
    }
    if (window.QNA && typeof window.QNA.restorePostStateSnapshot === 'function') {
      window.QNA.restorePostStateSnapshot(state);
    }
    if (typeof window.applyInfographicsControlsAvailability === 'function') {
      window.applyInfographicsControlsAvailability(nextTemplate);
    }
  } else if (!isFromInfographic && isToInfographic) {
    if (window.QNA && typeof window.QNA.savePostStateSnapshot === 'function') {
      window.QNA.savePostStateSnapshot(state);
    }
  }
  const previousLayoutSettings = window.QNA.captureTemplateLayoutSettings
    ? window.QNA.captureTemplateLayoutSettings(state)
    : null;
  const layoutTransition = window.QNA.resolveTemplateLayoutTransition
    ? window.QNA.resolveTemplateLayoutTransition({
      fromTemplate: previousTemplate,
      toTemplate: nextTemplate,
      hasLast51Layout: !!last51TemplateLayoutSettings,
      state
    })
    : { action: 'reset_to_target_template', reason: 'unknown', layoutSettingsPreserved: false };

  if (layoutTransition.savePrevious51Layout && previousLayoutSettings) {
    last51TemplateLayoutSettings = previousLayoutSettings;
  }

  state.template = nextTemplate;
  if (window.QNA && typeof window.QNA.syncLogoModeOnTemplateSwitch === 'function') {
    await window.QNA.syncLogoModeOnTemplateSwitch({
      fromTemplate: previousTemplate,
      toTemplate: nextTemplate,
      state,
      thumb: typeof thumb !== 'undefined' ? thumb : null,
      fixLogoImage,
      applyAutoPhotoHeight,
      setLogoVariantState,
      applyTemplateUi,
      syncPreview
    });
  } else {
    if (nextTemplate === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(nextTemplate) : nextTemplate === 'un-news-blue')) { // v3.13.45 + New Post Template
      state.textSize = 12;
      state.photoHeightManual = false;
    }
    if (!state.template.startsWith('new-templates-51')) {
      state.logoMode = false;
    }
  }
  loadTemplateRules(state.template).then(() => {
    if (state.isLoadingFromArchive) return;
    let appliedPreservedLayout = false;
    const layoutSettingsToApply = layoutTransition.action === 'preserve_current'
      ? previousLayoutSettings
      : (layoutTransition.action === 'restore_last_51' ? last51TemplateLayoutSettings : null);

    if (layoutSettingsToApply && window.QNA.applyTemplateLayoutSettings) {
      appliedPreservedLayout = window.QNA.applyTemplateLayoutSettings(layoutSettingsToApply, {
        setPhotoHeight,
        setPicScale,
        setImageY,
        setImageX,
        setTextGap,
        setTextSize,
        setHeadlineYOffset,
        setT2Size,
        setT2YOffset,
        setT2Hide,
        setLogoVariantState,
        applyTemplateUi
      });
    }
    // v3.14.104 (Hasan, 2026-12-05): a template with the «إخفاء التمهيدي» option starts with its own default
    // (Doha Forum Amir: T2 off). Not for posts opened from the archive (returned above), which keep their saved choice.
    if (activeTemplateMeta && activeTemplateMeta.t2Toggle) setT2Hide(returnsToSnapshotPost ? snapshotT2Hide : Boolean(activeTemplateMeta.t2HideDefault));
    // v3.14.174 — a template without the option never keeps a hidden T2 (e.g. QND news with T2 hidden → infographic → local post)
    else if (activeTemplateMeta && state.t2Hide) setT2Hide(false);

    if (isLogoTemplate()) {
      suggestLogoFromText(state.headline);
      if (state.imageUrl) {
        setPhotoHeight(templateRules.photoHeightDefault);
        setPicScale(100);
      }
      return;
    }
    suggestedLogo = null;
    renderLogoControls();
    if (state.imageUrl && !appliedPreservedLayout && !state.logoMode) applyAutoPhotoHeight(state.imageUrl).catch(() => {});
    logActivity('template_layout_transition', {
      fromTemplate: previousTemplate,
      template: state.template,
      layoutSettingsPreserved: appliedPreservedLayout,
      reason: layoutTransition.reason,
      layoutMode: layoutTransition.layoutMode || (state.logoMode ? 'white_logo' : 'normal_image')
    });
  });
  // Switch the preview iframe to the new template
  previewFrame.src = getTemplatePreviewUrl(state.template);
  // The iframe load handler will re-sync state once the new template is ready
  setStatus(`Switched to template: ${templateSelect.options[templateSelect.selectedIndex].text}`);
  logActivity('template_changed', {
    template: state.template,
    label: templateSelect.options[templateSelect.selectedIndex].text
  });
});

// ---- Zoom ----
function fitToHeightScale() {
  // Reserve the container's top margin (60px, added to clear the top image
  // slider) so at 100% the whole 1350px canvas fits in the stage with no
  // overflow / extra scroll area below the footer.
  const TOP_SLIDER_RESERVE = 60;
  const availableHeight = Math.max(320, previewStage.clientHeight - 48 - TOP_SLIDER_RESERVE);
  const websiteScale = window.QNA && typeof window.QNA.getWebsitePreviewFitScale === 'function'
    ? window.QNA.getWebsitePreviewFitScale(previewStage, availableHeight) : null; // «قوالب الموقع» 1200x900
  return websiteScale || availableHeight / 1350;
}
function applyPreviewZoom(percent = previewZoomPercent) {
  previewZoomPercent = percent;
  const z = fitToHeightScale() * (percent / 100);
  const outer = document.getElementById('previewOuterContainer') || previewWrap;
  outer.style.transform = `scale(${z})`;
  const postHeight = document.body && document.body.classList.contains('qnd-website-template') ? 900 : 1350; // «قوالب الموقع» 1200x900
  outer.style.marginBottom = `${postHeight * (z - 1)}px`;
}
document.querySelectorAll('.zoom-controls .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    const percent = parseFloat(btn.dataset.zoom);
    document.querySelectorAll('.zoom-controls .chip').forEach(b => b.classList.toggle('is-active', b === btn));
    applyPreviewZoom(percent);
  });
});
window.addEventListener('resize', () => applyPreviewZoom());

// ---- Archive ----
function escapeArchiveHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function archiveEditorMeta(metadata = {}) {
  const name = metadata.editorName || '';
  const email = metadata.editorEmail || '';
  if (!name && !email) return '';
  return `
    <div class="archive-item-editor" title="${escapeArchiveHtml([name, email].filter(Boolean).join(' · '))}">
      ${name ? `<span class="archive-item-editor-name">${escapeArchiveHtml(name)}</span>` : ''}
      ${email ? `<span class="archive-item-editor-email">${escapeArchiveHtml(email)}</span>` : ''}
    </div>
  `;
}

async function refreshArchive() {
  const list = $('archiveList');
  if (!list) return;
  try {
    if (!window.QNA.cloudArchive) throw new Error('Cloud archive is unavailable');
    const files = await window.QNA.cloudArchive.list();
    if (!files || !files.length) {
      list.innerHTML = `<div class="archive-empty">${t('noExports')}</div>`;
      return;
    }
    
    const prof = (window.QNA && window.QNA.editorProfile) || (typeof editorProfile !== 'undefined' ? editorProfile : {});
    const isAdminUser = Boolean(prof && (prof.role === 'admin' || prof.email === 'h.hussein@qna.org.qa') && prof.name !== 'Admin TEST');

    list.innerHTML = files.map((f, idx) => {
      const safeName = escapeArchiveHtml(f.name || '');
      const safeUrl = f.url || '';
      return `
        <div class="archive-item-wrapper">
          ${safeUrl ? `<img class="archive-item-img" src="${safeUrl}" alt="${safeName}">` : `<div class="archive-item-placeholder" style="padding:10px;font-size:11px;color:#888;text-align:center;">${escapeArchiveHtml(t('imageUnavailable'))}</div>`}
          ${archiveEditorMeta(f.metadata)}
          <div class="archive-item-actions">
            ${f.metadata ? `<button class="btn-archive-edit" data-id="${escapeArchiveHtml(f.id)}" title="${t('archiveEditTitle')}">✏️</button>` : ''}
            ${safeUrl ? `<a class="btn-archive-view" href="${safeUrl}" download="${safeName}" target="_blank" title="${t('archiveViewTitle')}">👁️</a>` : ''}
            ${isAdminUser ? `<button class="btn-archive-delete" data-index="${idx}" title="${t('archiveDeleteTitle')}">🗑️</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    // Bind click events to the edit buttons
    list.querySelectorAll('.btn-archive-edit').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const file = await window.QNA.cloudArchive.getEditable(btn.dataset.id);
        if (file && file.metadata && typeof window.QNA.loadArchivedPostIntoEditor === 'function') {
          window.QNA.loadArchivedPostIntoEditor(
            file.metadata,
            state,
            setPhotoHeight,
            setPicScale,
            setImageY,
            setImageX,
            setTextGap,
            setTextSize,
            setHeadlineYOffset,
            setT2Size,
            setLogoVariantState,
            applyDateState,
            setHeadlineFromInput,
            syncPreview
          );
          setStatus(uiLang === 'ar' ? '✓ تم تحميل المنشور من الأرشيف السحابي' : '✓ Post loaded from cloud archive', 'success');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    list.querySelectorAll('.btn-archive-view').forEach((link, index) => {
      link.addEventListener('click', event => {
        event.preventDefault();
        const file = files[index];
        if (!file) return;
        showExportReadyDialog({ blob: null, filename: file.name, savedUrl: file.url });
      });
    });

    // Bind click events to the delete buttons (only rendered for admin)
    list.querySelectorAll('.btn-archive-delete').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const idx = parseInt(btn.dataset.index, 10);
        const file = files[idx];
        if (!file) return;

        const confirmMsg = uiLang === 'ar' ? 'هل أنت متأكد من حذف هذا المنشور من الأرشيف نهائياً؟' : 'Are you sure you want to delete this post from the archive permanently?';
        if (!confirm(confirmMsg)) return;

        try {
          setStatus(uiLang === 'ar' ? 'جاري حذف المنشور...' : 'Deleting post...');
          await window.QNA.cloudArchive.remove(file.id);
          setStatus(uiLang === 'ar' ? '✓ تم حذف المنشور من الأرشيف السحابي' : '✓ Post deleted from cloud archive', 'success');
          refreshArchive();
        } catch (err) {
          setStatus(`${uiLang === 'ar' ? 'فشل الحذف' : 'Delete failed'}: ${err.message}`, 'error');
        }
      });
    });

  } catch (err) {
    console.error('[Archive] refreshArchive error:', err);
    if (list) list.innerHTML = `<div class="archive-empty">${t('archiveLoadFailed')}</div>`;
  }
}
const btnRefreshArch = $('btnRefreshArchive');
if (btnRefreshArch) btnRefreshArch.addEventListener('click', refreshArchive);

const btnBackupArchive = $('btnBackupArchive');
if (btnBackupArchive) {
  btnBackupArchive.addEventListener('click', async () => {
    try {
      setStatus(uiLang === 'ar' ? 'جاري تجهيز نسخة الأرشيف...' : 'Preparing archive backup...');
      const blob = await window.QNA.deviceArchive.exportBackup();
      const stamp = new Date().toISOString().slice(0, 10);
      downloadBlob(blob, `qna-device-archive-${stamp}.qna-archive.json`);
      setStatus(uiLang === 'ar' ? '✓ تم تنزيل نسخة الأرشيف' : '✓ Archive backup downloaded', 'success');
    } catch (error) {
      setStatus(`${uiLang === 'ar' ? 'فشل النسخ الاحتياطي' : 'Backup failed'}: ${error.message}`, 'error');
    }
  });
}

const btnImportArchive = $('btnImportArchive');
const archiveImportInput = $('archiveImportInput');
if (btnImportArchive && archiveImportInput) {
  btnImportArchive.addEventListener('click', () => archiveImportInput.click());
  archiveImportInput.addEventListener('change', async () => {
    const file = archiveImportInput.files && archiveImportInput.files[0];
    if (!file) return;
    try {
      const count = await window.QNA.deviceArchive.importBackup(file);
      setStatus(uiLang === 'ar' ? `✓ تم استيراد ${count} منشور` : `✓ Imported ${count} posts`, 'success');
      await refreshArchive();
    } catch (error) {
      setStatus(`${uiLang === 'ar' ? 'فشل الاستيراد' : 'Import failed'}: ${error.message}`, 'error');
    } finally {
      archiveImportInput.value = '';
    }
  });
}

// Auto-refresh archive every 5 minutes (300,000 ms)
setInterval(refreshArchive, 300000);

// ---- Status helper ----
let statusTimer = null;
function setStatus(msg, kind) {
  status.textContent = msg;
  status.className = 'status';
  if (kind) status.classList.add(`is-${kind}`);
  if (statusTimer) clearTimeout(statusTimer);
  if (kind === 'success') {
    statusTimer = setTimeout(() => { status.textContent = ''; status.className = 'status'; }, 5000);
  }
}

// ---- Init ----
async function initEditor() {
  setupLanguageSwitcher();
  // Installed after the interface switcher so the content language can seed
  // itself from the interface on first run, then stay wherever the user puts it.
  window.QNA.installContentLanguageToggle(uiLang, onContentLanguageChanged);
  if (window.QNA && typeof window.QNA.installForeignLanguageDropdown === 'function') {
    window.QNA.installForeignLanguageDropdown(onContentLanguageChanged);
  }
  contentToggleInstalled = true;
  window.QNA.applyUiLanguageToContentToggle(uiLang, onContentLanguageChanged);
  loadSystemVersionInfo();
  setupIdentityForm();
  setupDailyConfirmationForm();
  setupSignOutButton();
  applyAdminUi();
  await Promise.allSettled([
    loadEditorProfile(),
    loadTemplates(),
    loadLogoEntries()
  ]);
  if (availableTemplates.length) {
    renderTemplateOptions();
  } else {
    window.QNA?.ensureTemplateSelectFallbackOption?.(templateSelect, state.template);
  }
  if (!editorProfile.known || !editorProfile.name) {
    const gate = $('identityGate');
    if (gate) gate.hidden = false;
  } else {
    showCloudDailyConfirmationIfNeeded();
  }
  await loadTemplateRules();
  applyDateState();
  setHeadlineFromInput();
  if (window.QNA && typeof window.QNA.installQnaLogoXOffsetSlider === 'function') {
    window.QNA.installQnaLogoXOffsetSlider(state, syncPreview);
  }
  if (window.QNA && typeof window.QNA.installQnaLogoHideToggle === 'function') {
    window.QNA.installQnaLogoHideToggle(setQnaLogoHideState);
  }
  document.querySelectorAll('[data-logo-variant]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.isLogoVariantManuallySet = true; // Mark as manually set when user clicks
      setLogoVariantState(btn.dataset.logoVariant, { user: true });
    });
  });
  const t2Input = $('t2Input');
  if (t2Input) {
    t2Input.addEventListener('input', () => {
      setT2State(t2Input.value, { user: true });
    });
    t2Input.addEventListener('paste', () => {
      requestAnimationFrame(() => {
        if (window.QNA && typeof window.QNA.isUnTemplateName === 'function' && window.QNA.isUnTemplateName(state && state.template)) {
          if (typeof window.QNA.filterUnText === 'function') {
            t2Input.value = window.QNA.filterUnText(t2Input.value);
          }
        }
        setT2State(t2Input.value, { user: true });
      });
    });
  }
  // اتصال الأمير installs its own inputs, full-image handler and leading slider
  if (window.QNA && typeof window.QNA.installAmirFrameControls === 'function') {
    window.QNA.installAmirFrameControls(state, syncPreview);
  }
  if (window.QNA && typeof window.QNA.installAmirFrameDefaultWidthToggle === 'function') window.QNA.installAmirFrameDefaultWidthToggle(state, syncPreview); // v3.14.56 hook
  if (window.QNA && typeof window.QNA.installAmirCallFieldInputs === 'function') {
    window.QNA.installAmirCallFieldInputs(state, syncPreview);
  }
  if (window.QNA && typeof window.QNA.installAmirCallFullImageButton === 'function') {
    window.QNA.installAmirCallFullImageButton();
  }
  if (window.QNA && typeof window.QNA.installAmirCallLineHeightSlider === 'function') {
    window.QNA.installAmirCallLineHeightSlider(state, syncPreview);
  }
  if (window.QNA && typeof window.QNA.installAmirCallXOffsetSlider === 'function') {
    window.QNA.installAmirCallXOffsetSlider(state, syncPreview);
  }
  // اتصال معاليه does the same
  if (window.QNA && typeof window.QNA.installExcellencyFieldInputs === 'function') {
    window.QNA.installExcellencyFieldInputs(state, syncPreview);
  }
  if (window.QNA && typeof window.QNA.installExcellencyFullImageButton === 'function') {
    window.QNA.installExcellencyFullImageButton();
  }
  if (window.QNA && typeof window.QNA.installExcellencyLineHeightSlider === 'function') {
    window.QNA.installExcellencyLineHeightSlider(state, syncPreview);
  }
  if (window.QNA && typeof window.QNA.installExcellencyXOffsetSlider === 'function') {
    window.QNA.installExcellencyXOffsetSlider(state, syncPreview);
  }
  applyPreviewZoom(100);
  refreshArchive();
  initGovLogosDropdown();
  lastLogoRefreshAt = Date.now();
  // Bound once, next to the logo picker it mirrors. Availability is applied separately by
  // applyTemplateUi, so binding here does not depend on which template is loaded first.
  if (window.QNA && typeof window.QNA.installPortraitPicker === 'function') {
    window.QNA.installPortraitPicker();
  }

  // Onload check for ?edit=filename
  const urlParams = new URLSearchParams(location.search);
  if (urlParams.get('amirX') === '1') await window.QNA.initializeAmirXWindow();
  const editFilename = urlParams.get('edit');
  const editDeviceId = urlParams.get('editDevice') || urlParams.get('editCloud');
  const editInfographicId = urlParams.get('editInfographic');
  if (editInfographicId && window.QNA && window.QNA.infographicsArchive) {
    try {
      const file = await window.QNA.infographicsArchive.getEditable(editInfographicId);
      if (file && file.metadata && typeof window.QNA.loadArchivedInfographicIntoEditor === 'function') {
        await window.QNA.loadArchivedInfographicIntoEditor(file.metadata, state, syncPreview);
        setStatus(uiLang === 'ar' ? '✓ تم فتح الإنفوجرافيك للتعديل من الأرشيف' : '✓ Infographic opened for editing from archive', 'success');
        history.replaceState({}, '', '/');
      } else {
        throw new Error('Editable infographic archive data is missing');
      }
    } catch (error) {
      setStatus(`${uiLang === 'ar' ? 'تعذر فتح الإنفوجرافيك' : 'Could not open infographic'}: ${error.message}`, 'error');
    }
  }
  if (editDeviceId && window.QNA.cloudArchive) {
    try {
      const file = await window.QNA.cloudArchive.getEditable(editDeviceId);
      if (file && file.metadata && typeof window.QNA.loadArchivedPostIntoEditor === 'function') {
        window.QNA.loadArchivedPostIntoEditor(
          file.metadata,
          state,
          setPhotoHeight,
          setPicScale,
          setImageY,
          setImageX,
          setTextGap,
          setTextSize,
          setHeadlineYOffset,
          setT2Size,
          setLogoVariantState,
          applyDateState,
          setHeadlineFromInput,
          syncPreview
        );
        setStatus(uiLang === 'ar' ? '✓ تم فتح المنشور للتعديل من الأرشيف السحابي' : '✓ Cloud archive post opened for editing', 'success');
        history.replaceState({}, '', '/');
      }
    } catch (error) {
      setStatus(`${uiLang === 'ar' ? 'تعذر فتح المنشور' : 'Could not open post'}: ${error.message}`, 'error');
    }
  }
  if (editFilename) {
    (async () => {
      try {
        const res = await fetch(`/api/archive?t=${Date.now()}`);
        const data = await res.json();
        const file = data.files.find(f => f.name === editFilename);
        if (file && file.metadata && typeof window.QNA.loadArchivedPostIntoEditor === 'function') {
          window.QNA.loadArchivedPostIntoEditor(
            file.metadata,
            state,
            setPhotoHeight,
            setPicScale,
            setImageY,
            setImageX,
            setTextGap,
            setTextSize,
            setHeadlineYOffset,
            setT2Size,
            setLogoVariantState,
            applyDateState,
            setHeadlineFromInput,
            syncPreview
          );
          setStatus(t('archiveLoaded'), 'success');
        }
      } catch (err) {
        console.error('Failed to load archived post on startup:', err);
      }
    })();
  }
  const btnFixLogo = $('btnFixLogo');
  if (btnFixLogo) {
    btnFixLogo.addEventListener('click', fixLogoImage);
  }
  const btnDefaultTemplate = $('btnDefaultTemplate');
  if (btnDefaultTemplate) {
    btnDefaultTemplate.addEventListener('click', () => {
      const modal = $('logoModal');
      if (modal) modal.style.display = 'none';
      state.logoMode = false;
      state.imageFormatVerified = true;
      state.imageFormatKind = 'regular-image';
      applyTemplateUi();
      syncPreview();
      logActivity('logo_mode_changed', { logoMode: false, template: state.template });
      showLowHeightWarningModalIfNeeded();
    });
  }
  const btnToggleLogoMode = $('btnToggleLogoMode');
  if (btnToggleLogoMode) {
    btnToggleLogoMode.addEventListener('click', async () => {
      if (window.QNA.isStatementPhotoOnlyTemplate(state.template)) return;
      const isUn = window.QNA && typeof window.QNA.isUnTemplateName === 'function'
        ? window.QNA.isUnTemplateName(state.template)
        : (state.template && state.template.startsWith('un-'));

      if (isUn) {
        state.logoMode = true;
        state.imageFormatVerified = true;
        state.imageFormatKind = 'white-logo';
        state.pendingLowHeightWarning = false;
        applyTemplateUi();
        updateLowHeightLayoutOption();
        syncPreview();
        logActivity('logo_mode_changed', { logoMode: true, template: state.template, manualLogoMode: true, unLogoMode: true });
        return;
      }

      const hasWhiteCorners = state.imageUrl ? await imageHasWhiteCorners(state.imageUrl) : false;
      if (hasWhiteCorners) {
        state.imageFormatVerified = true;
        state.imageFormatKind = 'white-logo';
        state.pendingLowHeightWarning = false;
        await fixLogoImage();
        return;
      }
      state.logoMode = true;
      state.imageFormatVerified = true;
      state.imageFormatKind = 'white-logo';
      state.pendingLowHeightWarning = false;
      // Amir templates (قالب الأمير / رمادي): center the image when logo format is chosen manually.
      if (window.QNA && typeof window.QNA.isAmirLogoCenteringTemplate === 'function'
        && window.QNA.isAmirLogoCenteringTemplate(state.template)) {
        setPicScale(100);
        setImageX(50);
        setImageY(0);
      }
      applyTemplateUi();
      updateLowHeightLayoutOption();
      syncPreview();
      logActivity('logo_mode_changed', { logoMode: true, template: state.template, manualLogoMode: true, whiteCorners: false });
    });
  }
  const btnToggleDefaultMode = $('btnToggleDefaultMode');
  if (btnToggleDefaultMode) {
    btnToggleDefaultMode.addEventListener('click', () => {
      state.logoMode = false;
      state.imageFormatVerified = true;
      state.imageFormatKind = 'regular-image';
      applyTemplateUi();
      updateLowHeightLayoutOption();
      syncPreview();
      logActivity('logo_mode_changed', { logoMode: false, template: state.template });
      showLowHeightWarningModalIfNeeded();
    });
  }
  const btnCenterLowHeightImage = $('btnCenterLowHeightImage');
  if (btnCenterLowHeightImage) {
    btnCenterLowHeightImage.addEventListener('click', () => {
      const layout = window.QNA.getLowHeightImageLayout(state.imageWidth, state.imageHeight, templateRules.imageWidth);
      if (!state.imageUrl || !layout.showVerticalCenterOption) return;
      const frameHeight = layout.centeredFrameHeight;
      const topOffset = layout.centeredTopOffset;
      setPhotoHeight(frameHeight, { source: 'low-height-centered' });
      setPicScale(100);
      setImageX(50);
      setImageY(topOffset);
      showLowHeightCenterPreviewAlert();
      setStatus(`${t('imageCenteredIn')} ${LOW_HEIGHT_LAYOUT_HEIGHT} px`, 'success');
      logActivity('low_height_image_centered', {
        imageHeight: state.imageHeight,
        frameHeight,
        topOffset,
        template: state.template
      });
    });
  }
  const btnCloseLowHeightWarning = $('btnCloseLowHeightWarning');
  if (btnCloseLowHeightWarning) {
    btnCloseLowHeightWarning.addEventListener('click', () => {
      const modal = $('lowHeightImageModal');
      if (modal) modal.style.display = 'none';
    });
  }
  setStatus(t('ready'));
  activityEnabled = true;
  // Send anything raised while starting up — the archive-open log above all.
  // Flushed here rather than earlier so queued events carry the editor identity,
  // which is only resolved by this point.
  if (window.QNA && typeof window.QNA.flushPendingActivity === 'function') {
    window.QNA.flushPendingActivity(logActivity);
  }
  if (editorProfile && editorProfile.known && editorProfile.name) {
    logActivity('editor_opened', {
      template: state.template,
      ...(window.QNA && typeof window.QNA.getBrowserVersionInfo === 'function' ? window.QNA.getBrowserVersionInfo() : {})
    });
  }
}
initEditor();

// ---- Logo Detection & Fix (Full HD 1920x1080) ----
async function checkForLogoWithWhiteBackground(url) {
  // 51 templates AND the Amir templates (قالب الأمير / رمادي) run white-logo detection;
  // on Amir the fixed logo is rendered centered in the white frame.
  const isAmirLogoCentering = window.QNA && typeof window.QNA.isAmirLogoCenteringTemplate === 'function'
    && window.QNA.isAmirLogoCenteringTemplate(state.template);
  const isUn = window.QNA && typeof window.QNA.isUnTemplateName === 'function'
    ? window.QNA.isUnTemplateName(state.template)
    : (state.template && state.template.startsWith('un-'));
  // «قوالب الموقع»: only the general photo template has logo mode (get-website-logo-support.js).
  const isWebsiteLogo = window.QNA && typeof window.QNA.getWebsiteLogoSupport === 'function'
    && window.QNA.getWebsiteLogoSupport(state.template) === 'logo';
  if (!state.template.startsWith('new-templates-51') && !isAmirLogoCentering && !isUn && !isWebsiteLogo) return;
  const modal = $('logoModal');
  
  if (!url) {
    if (modal) modal.style.display = 'none';
    return;
  }
  
  if (state.hasShownLogoModalForCurrent) {
    // Already prompted the user for this image, do not show again
    return;
  }
  
  try {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    
    const width = img.naturalWidth;
    const height = img.naturalHeight;
    
    // 1. Sample border pixels to check if background is white
    const borderPixels = [];
    const inset = Math.max(1, Math.min(20, Math.floor(Math.min(width, height) / 20)));
    const samples = 20;
    
    for (let i = 1; i <= samples; i++) {
      const x = Math.round(i * (width - 1) / (samples + 1));
      const y = Math.round(i * (height - 1) / (samples + 1));
      borderPixels.push(
        [x, inset],
        [x, height - 1 - inset],
        [inset, y],
        [width - 1 - inset, y]
      );
    }
    
    const borderData = borderPixels.map(([pxX, pxY]) => {
      const pixel = ctx.getImageData(pxX, pxY, 1, 1).data;
      return [pixel[0], pixel[1], pixel[2]];
    });
    
    const whiteBorderCount = borderData.filter(([r, g, b]) => r > 240 && g > 240 && b > 240).length;
    const isWhiteBorder = (whiteBorderCount / borderData.length) > 0.9;
    
    // 2. Check if there is some non-white logo content in the middle
    let hasLogoContent = false;
    const centerSampleWidth = Math.floor(width * 0.8);
    const centerSampleHeight = Math.floor(height * 0.8);
    const startX = Math.floor(width * 0.1);
    const startY = Math.floor(height * 0.1);
    
    const centerImageData = ctx.getImageData(startX, startY, centerSampleWidth, centerSampleHeight).data;
    for (let i = 0; i < centerImageData.length; i += 40) {
      const r = centerImageData[i];
      const g = centerImageData[i + 1];
      const b = centerImageData[i + 2];
      if (r < 220 || g < 220 || b < 220) {
        hasLogoContent = true;
        break;
      }
    }
    
    state.hasShownLogoModalForCurrent = true;
    if (isWhiteBorder && hasLogoContent) {
      state.imageFormatVerified = true;
      state.imageFormatKind = 'white-logo';
      await fixLogoImage();
    } else {
      if (modal) modal.style.display = 'none';
      state.logoMode = false;
      state.imageFormatVerified = true;
      state.imageFormatKind = 'regular-image';
      updateLowHeightLayoutOption();
      syncPreview();
      logActivity('logo_mode_changed', { logoMode: false, template: state.template, autoDetected: 'regular-image', auto: true });
      showLowHeightWarningModalIfNeeded();
      showAutoImageFormatPreviewAlert(t('defaultLayoutEnabled'));
    }
  } catch (err) {
    console.warn('Error checking if image is a logo:', err);
    if (modal) modal.style.display = 'none';
    showLowHeightWarningModalIfNeeded();
  }
}

function updateLogoLayoutToggleUI() {
  const row = $('logoLayoutToggleRow');
  if (!row) return;
  // The تنسيق عرض الصورة toggle shows on 51 templates AND the Amir templates
  // (قالب الأمير / رمادي) so users can switch between تنسيق الشعارات and التنسيق الافتراضي.
  const isAmirToggleTemplate = window.QNA && typeof window.QNA.isAmirLogoCenteringTemplate === 'function'
    && window.QNA.isAmirLogoCenteringTemplate(state.template);
  const isUnLogoTemplate = (window.QNA && typeof window.QNA.isUnLogoSupportingTemplate === 'function')
    ? window.QNA.isUnLogoSupportingTemplate(state.template)
    : (state.template === 'un-news-blue' || state.template === 'un-ameer-post');
  if (!state.imageUrl || (!state.template.startsWith('new-templates-51') && !isAmirToggleTemplate && !isUnLogoTemplate
    && !(window.QNA && typeof window.QNA.getWebsiteLogoSupport === 'function' && window.QNA.getWebsiteLogoSupport(state.template) === 'logo'))) {
    row.style.display = 'none';
    return;
  }
  row.style.display = 'flex';
  
  const btnLogo = $('btnToggleLogoMode');
  const btnDefault = $('btnToggleDefaultMode');
  if (!btnLogo || !btnDefault) return;
  
  if (state.logoMode) {
    btnLogo.style.background = '#84273d';
    btnLogo.style.color = '#ffffff';
    btnLogo.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    
    btnDefault.style.background = 'transparent';
    btnDefault.style.color = '#555555';
    btnDefault.style.boxShadow = 'none';
  } else {
    btnLogo.style.background = 'transparent';
    btnLogo.style.color = '#555555';
    btnLogo.style.boxShadow = 'none';
    
    btnDefault.style.background = '#84273d';
    btnDefault.style.color = '#ffffff';
    btnDefault.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
  }
}

function autoDetectLogoVariant(img) {
  if (!img) return 'anabi';
  if (state.logoMode) return (typeof getCurrent51Section === 'function' && getCurrent51Section() === 'gray') ? 'white' : 'anabi';
  
  try {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = 1080;
    tempCanvas.height = 1350;
    const tempCtx = tempCanvas.getContext('2d');
    
    const meta = activeTemplateMeta || {};
    const imageMeta = meta.fields && meta.fields.image ? meta.fields.image : {};
    const scale = (parseFloat(state.picScale) || 100) / 100;
    const frameW = Math.round((imageMeta.width || templateRules.imageWidth) * scale);
    const frameH = Math.round((parseFloat(state.photoHeight) || imageMeta.height || templateRules.photoHeightDefault) * scale);
    const frameL = Math.round((1080 - frameW) / 2);
    const frameT = parseFloat(imageMeta.top) || 0;
    
    const imgScale = Math.max(frameW / img.naturalWidth, frameH / img.naturalHeight);
    const drawW = img.naturalWidth * imgScale;
    const drawH = img.naturalHeight * imgScale;
    const posX = (state.imageX !== undefined) ? parseFloat(state.imageX) : 50;
    const posY = (state.imageY !== undefined) ? parseFloat(state.imageY) : 0;
    
    const containerAspect = frameW / frameH;
    const imageAspect = img.naturalWidth / img.naturalHeight;
    let transY = 0;
    if (containerAspect <= imageAspect) {
      transY = -posY * 4;
    }
    
    let dx, dy;
    if (state.template === 'new-templates-51') {
      dx = frameL + (frameW - drawW) * (posX / 100);
      dy = frameT + posY;
    } else {
      dx = frameL + (frameW - drawW) * (posX / 100);
      dy = frameT + (frameH - drawH) * (posY / 100) + transY;
    }
    
    tempCtx.drawImage(img, dx, dy, drawW, drawH);
    
    // Sample region under the QNA logo:
    let sampleX = Math.round(749.429);
    let sampleY = Math.round(77);
    let sampleW = Math.round(257.428);
    let sampleH = Math.round(77.26);
    
    if (state.template === 'new-templates-51') {
      sampleX = 1080 - 111 - 258; // 711px
      sampleY = 54;
      sampleW = 258;
      sampleH = 77;
    }
    
    const imgData = tempCtx.getImageData(sampleX, sampleY, sampleW, sampleH);
    const data = imgData.data;
    
    let totalLuminance = 0;
    let count = 0;
    
    for (let i = 0; i < data.length; i += 40) {
      const r = data[i];
      const g = data[i+1];
      const b = data[i+2];
      const a = data[i+3];
      
      if (a > 50) {
        const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
        totalLuminance += luminance;
        count++;
      }
    }
    
    if (count === 0) return 'anabi';
    const avgLuminance = totalLuminance / count;
    return avgLuminance < 135 ? 'white' : 'anabi';
  } catch (err) {
    console.warn('Error auto-detecting logo variant:', err);
    return 'anabi';
  }
}

function runLogoVariantAutoDetection() {
  if (!state.template.startsWith('new-templates-51')) return;
  if (state.isLogoVariantManuallySet) return;
  if (!state.imageUrl) return;
  const thumb = $('thumb');
  if (!thumb || !thumb.complete || !thumb.naturalWidth) return;
  
  const variant = autoDetectLogoVariant(thumb);
  if (variant !== state.logoVariant) {
    setLogoVariantState(variant);
  }
}

async function imageHasWhiteCorners(url) {
  if (!url) return false;
  try {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    const width = img.naturalWidth;
    const height = img.naturalHeight;
    const sampleSize = Math.max(8, Math.min(30, Math.floor(Math.min(width, height) / 24)));
    const cornerBoxes = [
      [0, 0],
      [width - sampleSize, 0],
      [0, height - sampleSize],
      [width - sampleSize, height - sampleSize]
    ];

    return cornerBoxes.every(([startX, startY]) => {
      const data = ctx.getImageData(startX, startY, sampleSize, sampleSize).data;
      let whitePixels = 0;
      const totalPixels = sampleSize * sampleSize;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];
        if (a < 20 || (r > 240 && g > 240 && b > 240)) whitePixels++;
      }
      return (whitePixels / totalPixels) >= 0.95;
    });
  } catch (err) {
    console.warn('Error checking logo white corners:', err);
    return false;
  }
}

async function fixLogoImage() {
  const url = state.imageUrl;
  if (!url) return;
  if (window.QNA && typeof window.QNA.getWebsiteLogoSupport === 'function' && window.QNA.getWebsiteLogoSupport(state.template) === 'never') return; // «قوالب الموقع» Amir photo, calls, flags: the picture stays as uploaded
  
  showLogoProcessingPreviewAlert();
  setStatus(t('logoProcessing'));
  
  try {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = img.naturalWidth;
    sourceCanvas.height = img.naturalHeight;
    const sourceCtx = sourceCanvas.getContext('2d');
    const isWebsiteLogo = !!(window.QNA && typeof window.QNA.getWebsiteLogoSupport === 'function' && window.QNA.getWebsiteLogoSupport(state.template) === 'logo');
    if (isWebsiteLogo) { // a transparent logo would be read as «black background»
      sourceCtx.fillStyle = '#ffffff';
      sourceCtx.fillRect(0, 0, sourceCanvas.width, sourceCanvas.height);
    }
    sourceCtx.drawImage(img, 0, 0);
    
    const width = img.naturalWidth;
    const height = img.naturalHeight;
    
    // Step 1: Detect background color from the top-left corner (5, 5) to get the exact color
    const bgPixel = sourceCtx.getImageData(5, 5, 1, 1).data;
    const background = [bgPixel[0], bgPixel[1], bgPixel[2]];
    
    // Step 2: Find bounds of the logo content (non-background pixels)
    const imgData = sourceCtx.getImageData(0, 0, width, height);
    const data = imgData.data;
    
    let left = width, top = height, right = -1, bottom = -1;
    
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const offset = (y * width + x) * 4;
        const r = data[offset];
        const g = data[offset + 1];
        const b = data[offset + 2];
        
        const difference = Math.max(
          Math.abs(r - background[0]),
          Math.abs(g - background[1]),
          Math.abs(b - background[2])
        );
        
        if (difference > 18) {
          if (x < left) left = x;
          if (x > right) right = x;
          if (y < top) top = y;
          if (y > bottom) bottom = y;
        }
      }
    }
    
    if (right < left || bottom < top) {
      alert(t('logoContentNotFound'));
      setStatus(t('logoProcessFailed'), 'error');
      return;
    }
    
    // Crop logo content
    const croppedWidth = right - left + 1;
    const croppedHeight = bottom - top + 1;
    
    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = croppedWidth;
    cropCanvas.height = croppedHeight;
    const cropCtx = cropCanvas.getContext('2d');
    cropCtx.drawImage(sourceCanvas, left, top, croppedWidth, croppedHeight, 0, 0, croppedWidth, croppedHeight);
    
    // Scale logo to fit inside 1520x720 safe zone (guarantees exactly 200px protection area on left/right sides)
    const maxW = 1520;
    const maxH = 720;
    const scale = Math.min(maxW / croppedWidth, maxH / croppedHeight);
    const newWidth = Math.round(croppedWidth * scale);
    const newHeight = Math.round(croppedHeight * scale);
    
    // Create Full HD 1920x1080 canvas
    const hdCanvas = document.createElement('canvas');
    hdCanvas.width = 1920;
    hdCanvas.height = 1080;
    const hdCtx = hdCanvas.getContext('2d');
    
    const isUn = window.QNA && typeof window.QNA.isUnTemplateName === 'function'
      ? window.QNA.isUnTemplateName(state.template)
      : (state.template && state.template.startsWith('un-'));

    if (isUn) {
      if (window.QNA && typeof window.QNA.removeWhiteFromImageData === 'function') {
        const cropData = cropCtx.getImageData(0, 0, croppedWidth, croppedHeight);
        window.QNA.removeWhiteFromImageData(cropData, 15, 8);
        cropCtx.putImageData(cropData, 0, 0);
      }
    } else {
      // Fill background
      hdCtx.fillStyle = `rgb(${background[0]}, ${background[1]}, ${background[2]})`;
      hdCtx.fillRect(0, 0, 1920, 1080);
    }
    
    // Draw centered logo
    const destX = Math.floor((1920 - newWidth) / 2);
    const destY = Math.floor((1080 - newHeight) / 2);
    
    hdCtx.imageSmoothingEnabled = true;
    hdCtx.imageSmoothingQuality = 'high';
    hdCtx.drawImage(cropCanvas, 0, 0, croppedWidth, croppedHeight, destX, destY, newWidth, newHeight);
    
    // Upload the fixed logo to the server so it's available for all renderers
    hdCanvas.toBlob(async (blob) => {
      const file = new File([blob], `fixed_logo_${Date.now()}.png`, { type: 'image/png' });
      const uploaded = await uploadFile(file, { apply: true, isLogoFix: true });
      if (uploaded) {
        setStatus(t('logoProcessDone'), 'success');
        const modal = $('logoModal');
        if (modal) modal.style.display = 'none';
        state.logoMode = true;
        state.imageFormatVerified = true;
        state.imageFormatKind = 'white-logo';
        state.pendingLowHeightWarning = false;
        // Amir templates (قالب الأمير / رمادي): center the fixed Full HD logo in the white frame.
        if (window.QNA && typeof window.QNA.isAmirLogoCenteringTemplate === 'function'
          && window.QNA.isAmirLogoCenteringTemplate(state.template)) {
          setPicScale(100);
          setImageX(50);
          setImageY(0);
        }
        applyTemplateUi();
        syncPreview();
        // Auto: the triggering user action (toggle click / gov logo pick) logs its own event.
        logActivity('logo_mode_changed', { logoMode: true, template: state.template, logoFixed: true, auto: true });
        showAutoImageFormatPreviewAlert(isWebsiteLogo ? (uiLang === 'ar' ? 'تم تفعيل تنسيق الشعارات بدون أرضية بيضاء' : 'Logo format enabled, white background removed') : uiLang === 'ar'
          ? 'تم تفعيل تنسيق الشعارات مع أرضية بيضاء'
          : 'Logo format enabled with a white background');
      }
    }, 'image/png');
    
  } catch (err) {
    console.error('Error fixing logo:', err);
    alert(t('logoProcessError'));
    setStatus(t('logoProcessFailed'), 'error');
  }
}

// Inactivity Timer Module (20 Minutes Inactivity Detection)
(function initInactivityTimer() {
  let timeoutId;
  const INACTIVITY_TIME = 20 * 60 * 1000; // 20 minutes

  function resetTimer() {
    clearTimeout(timeoutId);
    if (!document.getElementById('inactivityModal')) {
      timeoutId = setTimeout(showInactivityModal, INACTIVITY_TIME);
    }
  }

  function showInactivityModal() {
    let modal = document.getElementById('inactivityModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'inactivityModal';
      modal.className = 'modal-backdrop';
      modal.innerHTML = `
        <div class="inactivity-modal-content" style="max-width: 480px; padding: 30px; text-align: center;">
          <h3 style="color: var(--qna-maroon); font-size: 22px; margin-top: 0; font-family: 'DINNextArabic-Bold', sans-serif;">${t('inactivityTitle')}</h3>
          <p style="color: #6b6b76; font-size: 14.5px; line-height: 1.6; margin-bottom: 20px;">
            ${t('inactivityBody')}
          </p>
          
          <!-- Current User Info -->
          <div class="current-user-info-box" style="border: 1px solid #cfcfd6; background: #f5f5f7; border-radius: 8px; padding: 12px; margin-bottom: 18px; text-align: ${uiLang === 'ar' ? 'right' : 'left'}; font-size: 13.5px;">
            <div style="font-weight: bold; margin-bottom: 4px; color: var(--qna-maroon);">${t('inactivityCurrentUser')}</div>
            <div>${t('fieldName')} <span id="inactiveCurrentName" style="font-weight: 500;"></span></div>
            <div>${t('fieldEmail')} <span id="inactiveCurrentEmail" style="font-weight: 500;"></span></div>
          </div>

          <!-- Update Identity Form (Optional) -->
          <div style="text-align: ${uiLang === 'ar' ? 'right' : 'left'}; margin-bottom: 20px;">
            <div style="font-weight: bold; font-size: 13.5px; margin-bottom: 8px; color: var(--text);">${t('inactivityEnterName')}</div>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <input type="text" id="inactiveNewName" placeholder="${t('namePlaceholder')}" style="width: 100%; border: 1px solid #cfcfd6; border-radius: 8px; padding: 8px; font-size: 13.5px; direction: ${uiLang === 'ar' ? 'rtl' : 'ltr'};">
              <input type="email" id="inactiveNewEmail" placeholder="${t('emailPlaceholder')}" style="width: 100%; border: 1px solid #cfcfd6; border-radius: 8px; padding: 8px; font-size: 13.5px; direction: ltr; text-align: ${uiLang === 'ar' ? 'right' : 'left'};">
            </div>
            <div id="inactiveFormError" style="color: #d32f2f; font-size: 12px; margin-top: 4px; display: none; text-align: ${uiLang === 'ar' ? 'right' : 'left'};"></div>
          </div>

          <div class="inactivity-modal-buttons" style="display: flex; flex-direction: column; gap: 10px;">
            <button id="btnNewDesign" class="btn btn-primary" style="display: block; box-sizing: border-box; background: var(--qna-maroon); border: 1px solid var(--qna-maroon); color: white; padding: 12px; font-size: 15px; font-weight: bold; border-radius: 8px; cursor: pointer; width: 100%;">
              ${t('inactivityNewDesign')}
            </button>
            <a id="btnInactivityArchive" href="/archive?v=cloud_1" target="_blank" rel="noopener" class="btn btn-primary" style="display: block; box-sizing: border-box; text-decoration: none; text-align: center; background: var(--qna-maroon); border: 1px solid var(--qna-maroon); color: white; padding: 12px; font-size: 15px; font-weight: bold; border-radius: 8px; cursor: pointer; width: 100%;">
              ${t('inactivityArchive')}
            </a>
            <a id="btnInactivityNewInfographic" href="/?infographic=infographic-prayer-times" class="btn btn-secondary" style="display: block; box-sizing: border-box; text-decoration: none; text-align: center; background: #4e525a; border: 1px solid #4e525a; color: white; padding: 12px; font-size: 15px; font-weight: bold; border-radius: 8px; cursor: pointer; width: 100%;">
              ${t('inactivityNewInfographic')}
            </a>
            <a id="btnInactivityInfographicsArchive" href="/infographics-archive?v=cloud_1" target="_blank" rel="noopener" class="btn btn-secondary" style="display: block; box-sizing: border-box; text-decoration: none; text-align: center; background: #4e525a; border: 1px solid #4e525a; color: white; padding: 12px; font-size: 15px; font-weight: bold; border-radius: 8px; cursor: pointer; width: 100%;">
              ${t('inactivityInfographicsArchive')}
            </a>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      document.getElementById('btnNewDesign').addEventListener('click', () => {
        window.location.reload();
      });

      const btnNewInfo = document.getElementById('btnInactivityNewInfographic');
      if (btnNewInfo) {
        btnNewInfo.addEventListener('click', (e) => {
          const fn = (window.QNA && typeof window.QNA.openInfographicsFromInactivity === 'function')
            ? window.QNA.openInfographicsFromInactivity
            : window.openInfographicsFromInactivity;
          if (typeof fn === 'function') {
            e.preventDefault();
            // v3.13.52 — same default as choosing «الثوابت» (get-default-fixed-infographic-id.js: «افتتاح البورصة»), not «مواقيت الصلاة».
            fn(modal, window.QNA?.getDefaultFixedInfographicId?.() || 'infographic-prayer-times');
          }
        });
      }
    }

    // Populate current profile values
    const curName = editorProfile && editorProfile.name ? editorProfile.name : '';
    const curEmail = editorProfile && editorProfile.email ? editorProfile.email : '';
    const spanName = document.getElementById('inactiveCurrentName');
    const spanEmail = document.getElementById('inactiveCurrentEmail');
    if (spanName) spanName.textContent = curName || t('notRegistered');
    if (spanEmail) spanEmail.textContent = curEmail || t('notRegistered');

    modal.style.display = 'flex';
  }

  const activityEvents = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
  activityEvents.forEach(eventName => {
    document.addEventListener(eventName, resetTimer, true);
  });

  resetTimer();
})();

// Toggle experimental export submenu in the action rail
document.addEventListener('DOMContentLoaded', () => {
  const btnToggle = document.getElementById('btnToggleExperimental');
  const submenuContent = document.getElementById('experimentalSubmenuContent');
  if (btnToggle && submenuContent) {
    btnToggle.addEventListener('click', () => {
      const isHidden = submenuContent.style.display === 'none';
      submenuContent.style.display = isHidden ? 'flex' : 'none';
      btnToggle.classList.toggle('is-open', isHidden);
      const arrow = btnToggle.querySelector('.submenu-arrow');
      if (arrow) {
        arrow.textContent = isHidden ? '▲' : '▼';
      }
    });
  }
});

// ---- Government Logos Dropdown ----
let govLogosData = null;

// Fill the gov logo sub-list for a category, preserving a selection if given.
function populateGovLogosForCategory(cat, keepUrl) {
  const logoSelect = $('govLogoSelect');
  if (!logoSelect) return;
  logoSelect.innerHTML = `<option value="">${t('chooseGovLogo')}</option>`;
  if (cat && govLogosData && govLogosData[cat]) {
    logoSelect.disabled = false;
    govLogosData[cat].forEach(logo => {
      const opt = document.createElement('option');
      opt.value = logo.url;
      opt.textContent = logo.name;
      logoSelect.appendChild(opt);
    });
    if (keepUrl) logoSelect.value = keepUrl;
  } else {
    logoSelect.disabled = true;
  }
}

// Rebuild the category list from govLogosData, keeping the current selection.
function populateGovCategories() {
  const catSelect = $('govCategorySelect');
  if (!catSelect || !govLogosData) return;
  const prevCat = catSelect.value;
  const prevLogo = ($('govLogoSelect') || {}).value || '';
  catSelect.innerHTML = `<option value="">${t('chooseCategory')}</option>`;
  Object.keys(govLogosData).forEach(cat => {
    if (cat === 'صور رسمية') return; // Strict: Official photos separated into their own panel
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    catSelect.appendChild(opt);
  });
  if (prevCat && prevCat !== 'صور رسمية' && govLogosData[prevCat]) {
    catSelect.value = prevCat;
    populateGovLogosForCategory(prevCat, prevLogo);
  }
}

// (Re)fetch the government logos and repopulate the dropdowns.
async function loadGovLogos(force) {
  try {
    const fetchGovCategories = async () => {
      const res = await fetch('/api/gov-logos');
      if (!res.ok) throw new Error('Failed to load government logos');
      const data = await res.json();
      return data.categories || {};
    };
    govLogosData = window.QNA?.runCoalescedBootFetch
      ? await window.QNA.runCoalescedBootFetch('gov-logos', fetchGovCategories, { force })
      : await fetchGovCategories();
    populateGovCategories();
  } catch (err) {
    console.error('Error loading government logos:', err);
  }
}

function initGovLogosDropdown() {
  const catSelect = $('govCategorySelect');
  const logoSelect = $('govLogoSelect');
  if (!catSelect || !logoSelect) return;

  // Listeners are attached once; loadGovLogos() only rebuilds the option lists.
  catSelect.addEventListener('change', () => populateGovLogosForCategory(catSelect.value));

  const catSelectForLog = () => {
    const c = $('govCategorySelect');
    if (!c) return '';
    const opt = c.options[c.selectedIndex];
    return opt ? opt.textContent : c.value;
  };
  logoSelect.addEventListener('change', async () => {
    const logoUrl = logoSelect.value;
    if (window.QNA.isStatementPhotoOnlyTemplate(state.template)) return;
    if (logoUrl) {
      state.logoMode = true;
      // Which logo, and from which category — 'logo_mode_changed' alone only said
      // that SOME logo was applied, so the admin log could not identify the source.
      const chosen = logoSelect.options[logoSelect.selectedIndex];
      logActivity('gov_logo_selected', {
        template: state.template,
        logoCategory: (catSelectForLog() || ''),
        logoName: chosen ? chosen.textContent : '',
        logoUrl
      });
      logActivity('logo_mode_changed', { logoMode: true, template: state.template });
      await applyImageUrl(logoUrl, { autoHeight: false, keepLogoMode: true });
      setPicScale(100);
      setImageY(0);
      // Amir templates (قالب الأمير / رمادي): center the gov logo in the frame.
      // 51 templates keep the original 0 (their logo layout ignores X anyway).
      const centerAmirGovLogo = window.QNA && typeof window.QNA.isAmirLogoCenteringTemplate === 'function'
        && window.QNA.isAmirLogoCenteringTemplate(state.template);
      setImageX(centerAmirGovLogo ? 50 : 0);
      applyTemplateUi();
    }
  });

  loadGovLogos();
}

// Auto-refresh the logo lists so logos newly added to the logos folder appear
// without a page reload. Both endpoints read the folder live, so a re-fetch is
// all that is needed. Selections are preserved by the render/populate helpers.
let logoRefreshInFlight = false;
let lastLogoRefreshAt = Date.now();
async function refreshAllLogos(force) {
  const now = Date.now();
  if (!force && now - lastLogoRefreshAt < 10000) return; // throttle startup & focus bursts
  if (logoRefreshInFlight) return;
  logoRefreshInFlight = true;
  lastLogoRefreshAt = now;
  try {
    const isForced = Boolean(force);
    const tasks = [loadLogoEntries(isForced), loadGovLogos(isForced)];
    if (window.QNA && typeof window.QNA.fetchOfficialPhotos === 'function') {
      tasks.push((async () => {
        const photos = await window.QNA.fetchOfficialPhotos({ force: isForced });
        if (window.QNA.populateOfficialPhotosDropdown) {
          window.QNA.populateOfficialPhotosDropdown(photos, state.imageUrl);
        }
      })());
    }
    await Promise.all(tasks);
  } catch (_) { /* best-effort */ }
  finally { logoRefreshInFlight = false; }
}

// Refresh when the user returns to the tab (e.g. after adding a logo in Finder),
// and as a periodic backstop while the tab is visible.
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshAllLogos(); });
window.addEventListener('focus', () => refreshAllLogos());
// v3.13.40 — bandwidth saver: every 5 min instead of 20 s (should-skip-background-check.js); unchanged when saver is off.
setInterval(() => { if (!document.hidden && !(window.QNA.shouldSkipBackgroundCheck && window.QNA.shouldSkipBackgroundCheck('logos', 5 * 60 * 1000))) refreshAllLogos(); }, 20000);

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) showCloudDailyConfirmationIfNeeded();
});
window.addEventListener('focus', () => showCloudDailyConfirmationIfNeeded());
setInterval(() => { if (!document.hidden) showCloudDailyConfirmationIfNeeded(); }, 60000);

// Log when user closes the editor page
window.addEventListener('pagehide', () => {
  if (editorProfile && editorProfile.known && editorProfile.name) {
    const payload = JSON.stringify({
      action: 'editor_closed',
      data: {
        editorName: editorProfile.name,
        editorEmail: editorProfile.email,
        template: state.template
      }
    });
    const blob = new Blob([payload], { type: 'application/json' });
    navigator.sendBeacon('/api/activity', blob);
  }
});

// Listen for edited image transfer from /image-editor page tab
async function dataUrlToFile(dataUrl, filename) {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  return new File([blob], filename, { type: 'image/png' });
}

window.addEventListener('message', async (event) => {
  if (event.origin !== window.location.origin) return;
  if (event.data && event.data.type === 'QNA_USE_EDITED_IMAGE') {
    const dataUrl = event.data.dataUrl;
    try {
      setStatus('Processing image from editor...');
      const file = await dataUrlToFile(dataUrl, `edited_logo_${Date.now()}.png`);
      await uploadFile(file, { forceLogoFormat: true });
    } catch (err) {
      console.error(err);
      setStatus('Failed to load image from editor: ' + err.message, 'error');
    }
  }
});
