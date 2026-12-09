// Registers the 4 primary UN 2026 templates in window.QNA.unTemplateOptions.
window.QNA = window.QNA || {};
window.QNA.unTemplateOptions = [];

window.QNA.registerUnTemplates = function() {
  const templates = [
    {
      id: 'un-ameer-post',
      ar: 'UN — منشور الأمير',
      en: 'UN — Amir Post'
    },
    {
      id: 'un-news-blue',
      ar: 'UN — أخبار عامة',
      en: 'UN — General News'
    },
    {
      id: 'un-statement-portrait',
      ar: 'UN — تصريح / حوار / صورة شخصية',
      en: 'UN — Statement / Interview (Portrait)'
    },
    {
      id: 'un-statement-landscape',
      ar: 'UN — تصريح / حوار / صورة عرضية',
      en: 'UN — Statement / Interview (Landscape)'
    }
  ];

  window.QNA.unTemplateOptions = templates;
};

window.QNA.registerUnTemplates();
