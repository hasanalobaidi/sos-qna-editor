// Synchronizes generated template fields and editor UI when content language changes.
import { listDeclaredFieldNames } from './list-declared-field-names.js';
import { stripShadowingGeneratedValues } from './strip-shadowing-generated-values.js';
import { getGeneratedFieldValues } from './get-generated-field-values.js';

export function syncGeneratedFieldsOnLanguageChange(activeTemplateMeta, nextLang, syncPreview) {
  if (!activeTemplateMeta || activeTemplateMeta.variant !== 'generated') return;

  const isLtr = nextLang !== 'ar' && nextLang !== 'fa' && nextLang !== 'ur';

  let currentValues = {};
  if (typeof window !== 'undefined' && window.QNA && typeof window.QNA.getGeneratedFieldValuesForArchive === 'function') {
    currentValues = window.QNA.getGeneratedFieldValuesForArchive() || {};
  }
  if (typeof window !== 'undefined' && window.QNA && window.QNA.pendingGeneratedFields && window.QNA.pendingGeneratedFields.values) {
    Object.assign(currentValues, window.QNA.pendingGeneratedFields.values);
  }
  const generatedSection = typeof document !== 'undefined' ? document.getElementById('generatedFieldsSection') : null;
  if (generatedSection && typeof window !== 'undefined' && window.QNA && typeof window.QNA.harvestGeneratedFieldDomValues === 'function') {
    window.QNA.harvestGeneratedFieldDomValues(generatedSection, currentValues);
  }

  // Handle badge transition between Arabic and LTR.
  //
  // ONLY for a template that actually declares a `badge` field - the UN statement templates.
  // un-ameer-post and un-news-blue are `variant: generated` too, but they declare no badge:
  // their التمهيدي is filled from state.t2 by collectGeneratedFieldsPayload, and only while
  // the store has no `badge` of its own. Writing one here froze that subtitle on
  // «Speaking to QNA» with no panel row to clear it, and archived the frozen value with the post.
  const declaresBadge = listDeclaredFieldNames(activeTemplateMeta).has('badge');
  if (!declaresBadge) {
    stripShadowingGeneratedValues(activeTemplateMeta, currentValues);
  } else if (isLtr) {
    const langConfig = activeTemplateMeta.languages && (activeTemplateMeta.languages[nextLang] || activeTemplateMeta.languages.en);
    const langBadgeDefault = langConfig && langConfig.fields && langConfig.fields.badge && langConfig.fields.badge.default;
    const isArabicBadge = currentValues.badge && (
      currentValues.badge.includes('تصريح') || currentValues.badge.includes('حوار')
    );
    if (!currentValues.badge || isArabicBadge) {
      if (currentValues.badge && currentValues.badge.includes('حوار')) {
        const interviewPreset = langConfig && langConfig.fields && langConfig.fields.badge && Array.isArray(langConfig.fields.badge.presets) && langConfig.fields.badge.presets[1];
        currentValues.badge = interviewPreset || 'Exclusive Interview with QNA';
      } else {
        currentValues.badge = langBadgeDefault || 'Speaking to QNA';
      }
    }
  } else if (declaresBadge) {
    const isLtrBadge = currentValues.badge && (
      currentValues.badge.includes('Speaking') ||
      currentValues.badge.includes('Interview') ||
      currentValues.badge.includes('Statement') ||
      currentValues.badge.includes('Déclaration') ||
      currentValues.badge.includes('Entretien') ||
      currentValues.badge.includes('Aussage') ||
      currentValues.badge.includes('Declaración') ||
      currentValues.badge.includes('Заявление') ||
      currentValues.badge.includes('Интервью')
    );
    const arDefault = activeTemplateMeta.fields && activeTemplateMeta.fields.badge && activeTemplateMeta.fields.badge.default
      ? activeTemplateMeta.fields.badge.default
      : 'في تصريح خاص لـ "قنا"';
    if (!currentValues.badge || isLtrBadge) {
      if (currentValues.badge && (currentValues.badge.includes('Interview') || currentValues.badge.includes('Entretien') || currentValues.badge.includes('Интервью'))) {
        currentValues.badge = 'في حوار خاص مع "قنا":';
      } else {
        currentValues.badge = arDefault;
      }
    }
  }

  const sharedValues = getGeneratedFieldValues();
  if (sharedValues && typeof sharedValues === 'object') {
    Object.assign(sharedValues, currentValues);
  }

  if (typeof window !== 'undefined' && window.QNA && window.QNA.pendingGeneratedFields) {
    window.QNA.pendingGeneratedFields.values = currentValues;
  }

  if (generatedSection) {
    if (typeof window !== 'undefined' && window.QNA && typeof window.QNA.renderGeneratedFieldsPanel === 'function') {
      window.QNA.renderGeneratedFieldsPanel(generatedSection, activeTemplateMeta, () => {
        if (typeof syncPreview === 'function') syncPreview();
      });
      if (typeof window !== 'undefined' && window.QNA && typeof window.QNA.installAmirXTextControls === 'function') {
        window.QNA.installAmirXTextControls();
      }
      if (typeof syncPreview === 'function') syncPreview();
    } else {
      import('/sos-qna-editor/public/js/generated-template/render-generated-fields-panel.js')
        .then(({ renderGeneratedFieldsPanel }) => {
          renderGeneratedFieldsPanel(generatedSection, activeTemplateMeta, () => {
            if (typeof syncPreview === 'function') syncPreview();
          });
          if (typeof window !== 'undefined' && window.QNA && typeof window.QNA.installAmirXTextControls === 'function') {
            window.QNA.installAmirXTextControls();
          }
          if (typeof syncPreview === 'function') syncPreview();
        })
        .catch(err => console.error('Failed to re-render generated fields panel on language change:', err));
    }
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncGeneratedFieldsOnLanguageChange = syncGeneratedFieldsOnLanguageChange;
}
