import { unpackBuilderPreviewFields } from './unpack-builder-preview-fields.js';
import { setValues } from './set-values.js';
import { setBackground } from './set-background.js';
import { setBuilderSecondLogo } from './set-builder-second-logo.js';
import { ready } from './ready.js';
import { setBuilderBackgroundAndFooter } from './set-builder-background-and-footer.js';

// Builder template entry. The export never calls setAll(): everything is read from the URL.
window.QNA = {
  setAll: setValues,
  setMinistryLogo: setBuilderSecondLogo,
  setBackground: setBuilderBackgroundAndFooter, // v3.11.24: + QNA footer colour («تلقائي» follows the background)
  ready: ready
};

const urlParams = new URLSearchParams(location.search);
const values = {};
for (const [key, value] of urlParams) values[key] = value;
if (urlParams.get('infographicFields')) {
  try { Object.assign(values, JSON.parse(urlParams.get('infographicFields'))); }
  catch (e) { console.error('Failed parsing infographicFields', e); }
}
Object.assign(values, unpackBuilderPreviewFields(values));
delete values.builderPacked;
setBackground(values.backgroundImage || null, { id: values.backgroundId || null });
setBuilderSecondLogo(values.ministryLogo || '');
setValues(values);
