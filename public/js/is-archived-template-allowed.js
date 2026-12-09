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
