import { setValues } from './set-values.js';
import { setImage } from './set-image.js';
import { setBackground } from './set-background.js';
import { ready } from './ready.js';

async function initTemplate() {
  const meta = await (await fetch('/sos-qna-editor/templates/infographic-economy-statement/meta.json')).json();
  const values = {};
  for (const [key, field] of Object.entries(meta.fields)) {
    values[key] = field.default || '';
  }

  values.backgroundImage = '/sos-qna-editor/images/infographics-backgrounds/infographics%20BG.png';

  const searchParams = new URLSearchParams(location.search);
  if (searchParams.has('infographicFields')) {
    try {
      Object.assign(values, JSON.parse(searchParams.get('infographicFields')));
    } catch (e) {}
  }
  for (const [key, value] of searchParams) {
    if (key !== 'infographicFields') values[key] = value;
  }

  window.QNA = {
    setAll: setValues,
    setImage,
    setBackground,
    ready
  };

  setValues(values);
}

initTemplate();
