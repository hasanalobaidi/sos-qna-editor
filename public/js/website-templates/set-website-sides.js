import { getGeneratedFieldValues } from '../generated-template/get-generated-field-values.js';

// Switches the open website post (phone call / flags) to left to right, or back to the default right to left.
// Kept with the template's field values, so the preview, the export and the archive all carry it.
export function setWebsiteSides(leftToRight) {
  const values = getGeneratedFieldValues();
  const template = window.state && window.state.template;
  if (leftToRight && template) values.websiteSidesLtr = template;
  else delete values.websiteSidesLtr;
}
