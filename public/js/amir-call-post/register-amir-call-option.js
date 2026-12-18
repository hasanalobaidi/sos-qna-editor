// اتصال الأمير registers its own entry in the الاتصالات dropdown group.
// Owning this here means the group renderer never has to know about this template.
window.QNA = window.QNA || {};
window.QNA.callTemplateOptions = window.QNA.callTemplateOptions || [];
window.QNA.callTemplateOptions.push({
  id: 'amir-call-post',
  ar: 'اتصال الأمير',
  en: 'Amir Phone Call'
});
