// Removes stored field values that would SHADOW the editor's own inputs.
//
// WHY THIS EXISTS — «Speaking to QNA» frozen in التمهيدي, 2026-09-21.
// collectGeneratedFieldsPayload fills four slots from the editor's normal controls when the
// store has nothing for them: `image` from state.imageUrl, `headline` from state.headline,
// `badge` from state.t2 (the التمهيدي box) and `date` from state.pickedDate. That fallback is
// the ONLY way un-ameer-post and un-news-blue get those values - they declare no such fields,
// so the generated panel renders no row for them and nothing in the interface can edit them.
//
// syncGeneratedFieldsOnLanguageChange used to write `badge = 'Speaking to QNA'` into the store
// on every content-language change, for any generated template. From that moment
// `values.badge == null` was false, state.t2 was never consulted, and the subtitle was stuck on
// the statement templates' badge text - unreachable, because no panel row existed to clear it.
// The value was then archived with the post, so reopening it reproduced the fault in any language.
//
// This strips exactly those shadowing orphans: a back-filled name that the template does not
// declare in ANY language. It never touches a declared field (the statement templates keep
// their real badge), and it never touches the layout keys collect adds afterwards.
import { listDeclaredFieldNames } from './list-declared-field-names.js';

// The names collectGeneratedFieldsPayload back-fills from the editor's own state.
const BACKFILLED_FROM_EDITOR_STATE = ['image', 'headline', 'badge', 'date'];

export function stripShadowingGeneratedValues(meta, values) {
  if (!meta || !values || typeof values !== 'object') return values;

  const declared = listDeclaredFieldNames(meta);
  for (const name of BACKFILLED_FROM_EDITOR_STATE) {
    if (!declared.has(name) && Object.prototype.hasOwnProperty.call(values, name)) {
      delete values[name];
    }
  }

  return values;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.stripShadowingGeneratedValues = stripShadowingGeneratedValues;
}
