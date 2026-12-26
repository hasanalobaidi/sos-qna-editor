// Single-function file: Returns the categorized catalog of post templates with metadata
window.QNA = window.QNA || {};

window.QNA.getPostTemplateCatalog = function getPostTemplateCatalog(uiLang) {
  const isAr = uiLang === 'ar';

  return [
    {
      key: '51',
      titleAr: 'قوالب 51 الجديدة',
      titleEn: 'New Templates 51',
      icon: '🌟',
      badgeAr: 'الأكثر استخداماً',
      badgeEn: 'Popular',
      color: '#8A1538',
      templates: [
        {
          id: 'new-templates-51-general-intl',
          nameAr: 'عام (دولي)',
          nameEn: 'General (International)',
          categoryAr: 'عام',
          categoryEn: 'General',
          color: '#17235f',
          icon: '🔵',
          bg: '/sos-qna-editor/images/template-previews/new-templates-51-general-intl.png',
          previewImg: '/sos-qna-editor/images/template-previews/new-templates-51-general-intl.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/new-templates-51?section=general-intl'
        },
        {
          id: 'new-templates-51-local',
          nameAr: 'محلي',
          nameEn: 'Local',
          categoryAr: 'محلي',
          categoryEn: 'Local',
          color: '#8A1538',
          icon: '🔴',
          bg: '/sos-qna-editor/images/template-previews/new-templates-51-local.png',
          previewImg: '/sos-qna-editor/images/template-previews/new-templates-51-local.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/new-templates-51?section=local'
        },
        {
          id: 'new-templates-51-economy',
          nameAr: 'اقتصاد',
          nameEn: 'Economy',
          categoryAr: 'اقتصاد',
          categoryEn: 'Economy',
          color: '#21616b',
          icon: '📊',
          bg: '/sos-qna-editor/images/template-previews/new-templates-51-economy.png',
          previewImg: '/sos-qna-editor/images/template-previews/new-templates-51-economy.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/new-templates-51?section=economy'
        },
        {
          id: 'new-templates-51-culture',
          nameAr: 'ثقافة',
          nameEn: 'Culture',
          categoryAr: 'ثقافة',
          categoryEn: 'Culture',
          color: '#817851',
          icon: '🌾',
          bg: '/sos-qna-editor/images/template-previews/new-templates-51-culture.png',
          previewImg: '/sos-qna-editor/images/template-previews/new-templates-51-culture.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/new-templates-51?section=culture'
        },
        {
          id: 'new-templates-51-sports',
          nameAr: 'رياضة',
          nameEn: 'Sports',
          categoryAr: 'رياضة',
          categoryEn: 'Sports',
          color: '#487942',
          icon: '🟢',
          bg: '/sos-qna-editor/images/template-previews/new-templates-51-sports.png',
          previewImg: '/sos-qna-editor/images/template-previews/new-templates-51-sports.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/new-templates-51?section=sports'
        },
        {
          id: 'new-templates-51-tech',
          nameAr: 'تكنولوجيا',
          nameEn: 'Technology',
          categoryAr: 'تكنولوجيا',
          categoryEn: 'Technology',
          color: '#6c2f7c',
          icon: '🟣',
          bg: '/sos-qna-editor/images/template-previews/new-templates-51-tech.png',
          previewImg: '/sos-qna-editor/images/template-previews/new-templates-51-tech.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/new-templates-51?section=tech'
        },
        {
          id: 'new-templates-51-misc',
          nameAr: 'منوعات',
          nameEn: 'Miscellaneous',
          categoryAr: 'منوع',
          categoryEn: 'Misc',
          color: '#a55726',
          icon: '🟠',
          bg: '/sos-qna-editor/images/template-previews/new-templates-51-misc.png',
          previewImg: '/sos-qna-editor/images/template-previews/new-templates-51-misc.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/new-templates-51?section=misc'
        },
        {
          id: 'new-templates-51-gray',
          nameAr: 'القالب الرمادي (51)',
          nameEn: 'Gray Template (51)',
          categoryAr: 'رمادي',
          categoryEn: 'Gray',
          color: '#5c5c5c',
          icon: '⚪️',
          bg: '/sos-qna-editor/images/template-previews/new-templates-51-gray.png',
          previewImg: '/sos-qna-editor/images/template-previews/new-templates-51-gray.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/new-templates-51?section=gray'
        },
        {
          id: 'statements-post',
          nameAr: 'في حوار / تصريح لـ قنا 51',
          nameEn: 'Interview / Statement to QNA 51',
          categoryAr: 'تصريح وحوار',
          categoryEn: 'Statement',
          color: '#8A1538',
          icon: '🎙️',
          bg: '/sos-qna-editor/images/template-previews/statements-post.png',
          previewImg: '/sos-qna-editor/images/template-previews/statements-post.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/statements-post'
        },
        {
          id: 'statements-landscape-post',
          nameAr: 'في حوار / تصريح لـ قنا 51 (صورة عرضية)',
          nameEn: 'Interview / Statement to QNA 51 (Landscape)',
          categoryAr: 'تصريح وحوار',
          categoryEn: 'Statement',
          color: '#8A1538',
          icon: '🖼️',
          bg: '/sos-qna-editor/images/template-previews/statements-landscape-post.png',
          previewImg: '/sos-qna-editor/images/template-previews/statements-landscape-post.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/statements-landscape-post'
        }
      ]
    },
    // «قوالب الموقع» (Hasan, 2026-12-20): 1200x900 website images, photo only, right after the 51 group.
    {
      key: 'website',
      titleAr: 'قوالب الموقع',
      titleEn: 'Website Templates',
      icon: '🌐',
      badgeAr: 'الموقع',
      badgeEn: 'Website',
      color: '#8A1538',
      templates: [
        {
          id: 'website-general',
          nameAr: 'صورة عامة',
          nameEn: 'General Photo',
          categoryAr: 'قوالب الموقع',
          categoryEn: 'Website Templates',
          color: '#8A1538',
          icon: '🌐',
          bg: '/sos-qna-editor/images/template-previews/website-general.png?v=20261220_v314202',
          previewImg: '/sos-qna-editor/images/template-previews/website-general.png?v=20261220_v314202',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/website-general'
        },
        {
          id: 'website-amir',
          nameAr: 'صورة سمو الأمير',
          nameEn: 'Amir Photo',
          categoryAr: 'قوالب الموقع',
          categoryEn: 'Website Templates',
          color: '#8A1538',
          icon: '🌐',
          bg: '/sos-qna-editor/images/template-previews/website-amir.png?v=20261220_v314202',
          previewImg: '/sos-qna-editor/images/template-previews/website-amir.png?v=20261220_v314202',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/website-amir'
        },
        {
          id: 'website-amir-call',
          nameAr: 'اتصال سمو الأمير',
          nameEn: 'Amir Phone Call',
          categoryAr: 'قوالب الموقع',
          categoryEn: 'Website Templates',
          color: '#8A1538',
          icon: '🌐',
          bg: '/sos-qna-editor/images/template-previews/website-amir-call.png?v=20261220_v314202',
          previewImg: '/sos-qna-editor/images/template-previews/website-amir-call.png?v=20261220_v314202',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/website-amir-call'
        },
        {
          id: 'website-pm-call',
          nameAr: 'اتصال معالي رئيس الوزراء',
          nameEn: 'Prime Minister Phone Call',
          categoryAr: 'قوالب الموقع',
          categoryEn: 'Website Templates',
          color: '#8A1538',
          icon: '🌐',
          bg: '/sos-qna-editor/images/template-previews/website-pm-call.png?v=20261220_v314202',
          previewImg: '/sos-qna-editor/images/template-previews/website-pm-call.png?v=20261220_v314202',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/website-pm-call'
        },
        {
          id: 'website-flags',
          nameAr: 'أعلام الدول',
          nameEn: 'Country Flags',
          categoryAr: 'قوالب الموقع',
          categoryEn: 'Website Templates',
          color: '#8A1538',
          icon: '🌐',
          bg: '/sos-qna-editor/images/template-previews/website-flags.png?v=20261220_v314202',
          previewImg: '/sos-qna-editor/images/template-previews/website-flags.png?v=20261220_v314202',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/website-flags'
        }
      ]
    },
    {
      key: 'official',
      titleAr: 'قوالب الأمير / معاليه والعائلة الحاكمة',
      titleEn: 'Amir / Excellency & Royal Family',
      icon: '🏛️',
      badgeAr: 'رسمي',
      badgeEn: 'Official',
      color: '#8A1538',
      // v3.10.46 (Hasan): moved up under the 51 group; «منشور — صورة فقط» (post-image) removed from
      // the menu only — the template itself stays, the editor still switches to it for multi-image exports.
      templates: [
        {
          id: 'amir-post',
          nameAr: 'الأمير ومعاليه والعائلة الحاكمة',
          nameEn: 'Amir, Excellency & Royal Family',
          categoryAr: 'رسمي',
          categoryEn: 'Official',
          color: '#8A1538',
          icon: '🇶🇦',
          bg: '/sos-qna-editor/images/template-previews/amir-post.png',
          previewImg: '/sos-qna-editor/images/template-previews/amir-post.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/amir-post'
        },
        {
          id: 'amir-x-post',
          nameAr: 'منشور الأمير على X',
          nameEn: 'Amir X Post',
          categoryAr: 'منشور إكس',
          categoryEn: 'X Post',
          color: '#8A1538',
          icon: '🕈',
          bg: '/sos-qna-editor/images/template-previews/amir-x-post.png',
          previewImg: '/sos-qna-editor/images/template-previews/amir-x-post.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/amir-x-post'
        },
        {
          id: 'amir-post-grey',
          nameAr: 'قالب الأمير / رمادي',
          nameEn: 'Amir Post (Grey)',
          categoryAr: 'رمادي',
          categoryEn: 'Gray',
          color: '#636363',
          icon: '⚪️',
          bg: '/sos-qna-editor/images/template-previews/amir-post-grey.png',
          previewImg: '/sos-qna-editor/images/template-previews/amir-post-grey.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/amir-post-grey'
        }
      ]
    },
    {
      key: 'calls',
      titleAr: 'قوالب الاتصالات',
      titleEn: 'Official Calls',
      icon: '☎️',
      badgeAr: 'اتصالات رسمية',
      badgeEn: 'Official Calls',
      color: '#636363',
      templates: [
        {
          id: 'amir-call-post',
          nameAr: 'اتصال سمو الأمير',
          nameEn: 'Amir Phone Call',
          categoryAr: 'اتصال رسمي',
          categoryEn: 'Official Call',
          color: '#8A1538',
          icon: '☎️',
          bg: '/sos-qna-editor/images/template-previews/amir-call-post.png',
          previewImg: '/sos-qna-editor/images/template-previews/amir-call-post.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/amir-call-post'
        },
        {
          id: 'excellency-call-post',
          nameAr: 'اتصال معالي رئيس مجلس الوزراء',
          nameEn: 'Excellency Phone Call',
          categoryAr: 'اتصال معاليه',
          categoryEn: 'Excellency Call',
          color: '#5c5c5c',
          icon: '☎️',
          bg: '/sos-qna-editor/images/template-previews/excellency-call-post.png',
          previewImg: '/sos-qna-editor/images/template-previews/excellency-call-post.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/excellency-call-post'
        },
        {
          id: 'phone-call-post',
          nameAr: 'اتصال / رمادي',
          nameEn: 'Phone Call (Gray)',
          categoryAr: 'اتصال رمادي',
          categoryEn: 'Gray Call',
          color: '#4a4a4a',
          icon: '☎️',
          bg: '/sos-qna-editor/images/template-previews/phone-call-post.png',
          previewImg: '/sos-qna-editor/images/template-previews/phone-call-post.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/phone-call-post'
        }
      ]
    },
    // QND — اليوم الوطني 2026 (Hasan, 2026-12-07): copies of the Doha Forum 2026 templates, right before Doha Forum.
    {
      key: 'qnd-2026',
      titleAr: 'قوالب اليوم الوطني 2026',
      titleEn: 'Qatar National Day 2026',
      icon: '🇶🇦',
      badgeAr: 'اليوم الوطني',
      badgeEn: 'National Day',
      color: '#8A1538',
      templates: [
        {
          id: 'un-npt-qnd2026-amir',
          nameAr: 'اليوم الوطني — منشور الأمير',
          nameEn: 'National Day — Amir Post',
          categoryAr: 'اليوم الوطني',
          categoryEn: 'National Day',
          color: '#8A1538',
          icon: '👑',
          bg: '/sos-qna-editor/images/template-previews/un-npt-qnd2026-amir.png?v=20261213_v314179',
          previewImg: '/sos-qna-editor/images/template-previews/un-npt-qnd2026-amir.png?v=20261213_v314179',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-npt-qnd2026-amir'
        },
        {
          id: 'un-npt-qnd2026-news',
          nameAr: 'اليوم الوطني — أخبار عامة',
          nameEn: 'National Day — General News',
          categoryAr: 'اليوم الوطني',
          categoryEn: 'National Day',
          color: '#8A1538',
          icon: '📰',
          bg: '/sos-qna-editor/images/template-previews/un-npt-qnd2026-news.png?v=20261213_v314179',
          previewImg: '/sos-qna-editor/images/template-previews/un-npt-qnd2026-news.png?v=20261213_v314179',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-npt-qnd2026-news'
        },
        {
          id: 'un-npt-qnd2026-slogan',
          nameAr: 'اليوم الوطني — شعار QND (نص فقط)',
          nameEn: 'National Day — QND Slogan (Text Only)',
          categoryAr: 'اليوم الوطني',
          categoryEn: 'National Day',
          color: '#8A1538',
          icon: '🇶🇦',
          bg: '/sos-qna-editor/images/template-previews/un-npt-qnd2026-slogan.png?v=20261213_v314179',
          previewImg: '/sos-qna-editor/images/template-previews/un-npt-qnd2026-slogan.png?v=20261213_v314179',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-npt-qnd2026-slogan'
        },
        {
          id: 'un-qnd-statement-portrait',
          nameAr: 'اليوم الوطني — تصريح وحوار (طولي)',
          nameEn: 'National Day — Statement (Portrait)',
          categoryAr: 'اليوم الوطني',
          categoryEn: 'National Day',
          color: '#8A1538',
          icon: '🎙️',
          bg: '/sos-qna-editor/images/template-previews/un-qnd-statement-portrait.png?v=20261213_v314179',
          previewImg: '/sos-qna-editor/images/template-previews/un-qnd-statement-portrait.png?v=20261213_v314179',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-qnd-statement-portrait'
        },
        {
          id: 'un-qnd-statement-landscape',
          nameAr: 'اليوم الوطني — تصريح وحوار (عرضي)',
          nameEn: 'National Day — Statement (Landscape)',
          categoryAr: 'اليوم الوطني',
          categoryEn: 'National Day',
          color: '#8A1538',
          icon: '🖼️',
          bg: '/sos-qna-editor/images/template-previews/un-qnd-statement-landscape.png?v=20261213_v314179',
          previewImg: '/sos-qna-editor/images/template-previews/un-qnd-statement-landscape.png?v=20261213_v314179',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-qnd-statement-landscape'
        },
        // v3.14.160 «قوالب الموقع» (Hasan, 2026-12-11): 1200x900 website images — photo only, the frame takes the photo's shape.
        {
          id: 'qnd2026-website-news',
          nameAr: 'قوالب الموقع — اليوم الوطني (عام)',
          nameEn: 'Website Templates — National Day (General)',
          categoryAr: 'قوالب الموقع',
          categoryEn: 'Website Templates',
          color: '#8A1538',
          icon: '🌐',
          bg: '/sos-qna-editor/images/template-previews/qnd2026-website-news.png?v=20261211_v314160',
          previewImg: '/sos-qna-editor/images/template-previews/qnd2026-website-news.png?v=20261211_v314160',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/qnd2026-website-news'
        },
        {
          id: 'qnd2026-website-amir',
          nameAr: 'قوالب الموقع — اليوم الوطني (الأمير)',
          nameEn: 'Website Templates — National Day (Amir)',
          categoryAr: 'قوالب الموقع',
          categoryEn: 'Website Templates',
          color: '#8A1538',
          icon: '🌐',
          bg: '/sos-qna-editor/images/template-previews/qnd2026-website-amir.png?v=20261211_v314160',
          previewImg: '/sos-qna-editor/images/template-previews/qnd2026-website-amir.png?v=20261211_v314160',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/qnd2026-website-amir'
        }
      ]
    },
    // v3.14.95 — Doha Forum 2026 (منتدى الدوحة ٢٠٢٦)
    {
      key: 'doha-forum-2026',
      titleAr: 'قوالب منتدى الدوحة 2026',
      titleEn: 'Doha Forum 2026',
      icon: '🌐',
      badgeAr: 'منتدى الدوحة',
      badgeEn: 'Doha Forum',
      color: '#004584',
      templates: [
        {
          id: 'un-npt-df2026-amir',
          nameAr: 'منتدى الدوحة — منشور الأمير',
          nameEn: 'Doha Forum — Amir Post',
          categoryAr: 'منتدى الدوحة',
          categoryEn: 'Doha Forum',
          color: '#8A1538',
          icon: '👑',
          bg: '/sos-qna-editor/images/template-previews/un-npt-df2026-amir.png?v=20261204e',
          previewImg: '/sos-qna-editor/images/template-previews/un-npt-df2026-amir.png?v=20261204e',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-npt-df2026-amir'
        },
        {
          id: 'un-npt-df2026-news',
          nameAr: 'منتدى الدوحة — أخبار عامة',
          nameEn: 'Doha Forum — General News',
          categoryAr: 'منتدى الدوحة',
          categoryEn: 'Doha Forum',
          color: '#004584',
          icon: '📰',
          bg: '/sos-qna-editor/images/template-previews/un-npt-df2026-news.png?v=20261204e',
          previewImg: '/sos-qna-editor/images/template-previews/un-npt-df2026-news.png?v=20261204e',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-npt-df2026-news'
        },
        {
          id: 'un-df-statement-portrait',
          nameAr: 'منتدى الدوحة — تصريح وحوار (طولي)',
          nameEn: 'Doha Forum — Statement (Portrait)',
          categoryAr: 'منتدى الدوحة',
          categoryEn: 'Doha Forum',
          color: '#004584',
          icon: '🎙️',
          bg: '/sos-qna-editor/images/template-previews/un-df-statement-portrait.png?v=20261204e',
          previewImg: '/sos-qna-editor/images/template-previews/un-df-statement-portrait.png?v=20261204e',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-df-statement-portrait'
        },
        {
          id: 'un-df-statement-landscape',
          nameAr: 'منتدى الدوحة — تصريح وحوار (عرضي)',
          nameEn: 'Doha Forum — Statement (Landscape)',
          categoryAr: 'منتدى الدوحة',
          categoryEn: 'Doha Forum',
          color: '#004584',
          icon: '🖼️',
          bg: '/sos-qna-editor/images/template-previews/un-df-statement-landscape.png?v=20261204e',
          previewImg: '/sos-qna-editor/images/template-previews/un-df-statement-landscape.png?v=20261204e',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-df-statement-landscape'
        }
      ]
    },
    {
      key: 'un',
      titleAr: 'قوالب الأمم المتحدة 2026',
      titleEn: 'United Nations 2026',
      icon: '🌐',
      badgeAr: 'الأمم المتحدة',
      badgeEn: 'UN',
      color: '#0f59a4',
      templates: [
        {
          id: 'un-ameer-post',
          nameAr: 'UN — منشور الأمير',
          nameEn: 'UN — Amir Post',
          categoryAr: 'الأمم المتحدة',
          categoryEn: 'UN',
          color: '#8A1538',
          icon: '🇶🇦',
          bg: '/sos-qna-editor/images/template-previews/un-ameer-post.png',
          previewImg: '/sos-qna-editor/images/template-previews/un-ameer-post.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-ameer-post'
        },
        {
          id: 'un-news-blue',
          nameAr: 'UN — إخباري أزرق (شارة زرقاء)',
          nameEn: 'UN — News Blue Badge',
          categoryAr: 'الأمم المتحدة',
          categoryEn: 'UN',
          color: '#0f59a4',
          icon: '🔹',
          bg: '/sos-qna-editor/images/template-previews/un-news-blue.png',
          previewImg: '/sos-qna-editor/images/template-previews/un-news-blue.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-news-blue'
        },
        {
          id: 'un-statement-portrait',
          nameAr: 'UN — تصريح وحوار (طولي)',
          nameEn: 'UN — Statement (Portrait)',
          categoryAr: 'الأمم المتحدة',
          categoryEn: 'UN',
          color: '#0f59a4',
          icon: '📜',
          bg: '/sos-qna-editor/images/template-previews/un-statement-portrait.png',
          previewImg: '/sos-qna-editor/images/template-previews/un-statement-portrait.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-statement-portrait'
        },
        {
          id: 'un-statement-landscape',
          nameAr: 'UN — تصريح وحوار (عرضي)',
          nameEn: 'UN — Statement (Landscape)',
          categoryAr: 'الأمم المتحدة',
          categoryEn: 'UN',
          color: '#0f59a4',
          icon: '🖼️',
          bg: '/sos-qna-editor/images/template-previews/un-statement-landscape.png',
          previewImg: '/sos-qna-editor/images/template-previews/un-statement-landscape.png',
          tag: null,
          previewUrl: '/sos-qna-editor/preview/un-statement-landscape'
        }
      ]
    }

  ];
};
