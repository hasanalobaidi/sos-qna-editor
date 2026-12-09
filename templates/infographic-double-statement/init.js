import { setValues } from './set-values.js';
import { setImage1 } from './set-image1.js';
import { setImage2 } from './set-image2.js';
import { setImage1Scale } from './set-image1-scale.js';
import { setImage2Scale } from './set-image2-scale.js';
import { setMinistryLogo } from './set-ministry-logo.js';
import { setBackground } from './set-background.js';
import { ready } from './ready.js';

window.QNA = {
  setAll: setValues,
  setImage1: setImage1,
  setImage2: setImage2,
  setImage1Scale: setImage1Scale,
  setImage2Scale: setImage2Scale,
  setMinistryLogo: setMinistryLogo,
  setBackground: setBackground,
  ready: ready
};

let meta = {};
try {
  const metaResponse = await fetch('/sos-qna-editor/templates/infographic-double-statement/meta.json');
  meta = await metaResponse.json();
} catch (e) {
  console.warn('Failed to fetch meta.json', e);
}

const values = {};
for (const [key, field] of Object.entries(meta.fields || {})) {
  values[key] = field.default || '';
}

const urlParams = new URLSearchParams(location.search);
for (const [key, value] of urlParams) {
  values[key] = value;
}

if (urlParams.get('infographicFields')) {
  try {
    const parsed = JSON.parse(urlParams.get('infographicFields'));
    Object.assign(values, parsed);
  } catch (e) {
    console.error('Failed parsing infographicFields', e);
  }
}

setValues(values);
setBackground(values.backgroundImage || null, { id: values.backgroundId || null });
