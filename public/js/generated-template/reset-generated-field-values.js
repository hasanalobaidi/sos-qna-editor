import { getGeneratedFieldValues } from './get-generated-field-values.js';
import { getPendingGeneratedFields } from './get-pending-generated-fields.js';

// Explicitly resets all generated field values and pending values to an empty state.
//
// Triggered exclusively when the user clicks the red Reset button («تفريغ الحقول / منشور جديد»)
// or starts a brand new post from scratch. This guarantees that ordinary re-renders,
// language switches, and template toggles never wipe the user's typed or pasted text.
export function resetGeneratedFieldValues() {
  const values = getGeneratedFieldValues();
  for (const key of Object.keys(values)) {
    delete values[key];
  }
  const pending = getPendingGeneratedFields();
  if (pending) {
    pending.values = null;
  }
  if (typeof document !== 'undefined') {
    const section = document.getElementById('generatedFieldsSection');
    if (section) {
      const inputs = section.querySelectorAll('textarea[data-field-name], input[data-field-name]');
      for (const input of inputs) {
        input.value = '';
      }
    }
  }
  return values;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resetGeneratedFieldValues = resetGeneratedFieldValues;
}
