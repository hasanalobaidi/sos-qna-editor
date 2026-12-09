// Resolves preview placeholder text for a template field based on content language.
export function resolveFieldPreviewText(meta, fieldName, field, lang) {
  if (!field || field.type !== 'text') return '';

  const normalizedLang = String(lang || 'ar').toLowerCase();
  const isLtr = normalizedLang !== 'ar' && normalizedLang !== 'fa' && normalizedLang !== 'ur';

  // 1. Check template languages configuration for the specific language
  if (meta && meta.languages && meta.languages[normalizedLang] && meta.languages[normalizedLang].fields) {
    const langField = meta.languages[normalizedLang].fields[fieldName];
    if (langField && typeof langField.previewText === 'string') {
      return langField.previewText;
    }
  }

  // 2. In LTR mode, check previewTextEn or english languages config
  if (isLtr) {
    if (typeof field.previewTextEn === 'string') {
      return field.previewTextEn;
    }
    if (meta && meta.languages && meta.languages.en && meta.languages.en.fields) {
      const enField = meta.languages.en.fields[fieldName];
      if (enField && typeof enField.previewText === 'string') {
        return enField.previewText;
      }
    }
    // Standard English defaults for UN statement fields
    if (fieldName === 'name') return 'The Name';
    if (fieldName === 'title') return 'Title';
    if (fieldName === 'position') return 'Position Position Position Position Position Position Position Position';
    if (fieldName === 'quote') return 'Statement text Interview text Statement text Interview text Statement text Interview text Statement text Interview text Statement text Interview text Statement text Interview text';
    if (fieldName === 'badge') return 'Speaking to QNA';
  }

  // 3. Fallback to standard previewText (Arabic)
  if (typeof field.previewText === 'string') {
    return field.previewText;
  }

  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveFieldPreviewText = resolveFieldPreviewText;
}
