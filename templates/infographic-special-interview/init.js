import { setInterviewValues } from './set-interview-values.js';
import { setInterviewImage } from './set-interview-image.js';
import { setInterviewFlags } from './set-interview-flags.js';
import { setInterviewImageScale } from './set-interview-image-scale.js';
import { setInterviewFlagsScale } from './set-interview-flags-scale.js';
import { readyInterview } from './ready-interview.js';

const meta = await (await fetch('/sos-qna-editor/templates/infographic-special-interview/meta.json')).json();
const values = {};
for (const [key, field] of Object.entries(meta.fields)) values[key] = field.default || '';
for (const [key, value] of new URLSearchParams(location.search)) values[key] = value;

window.QNA = {
  setAll: setInterviewValues,
  setImage: setInterviewImage,
  setFlags: setInterviewFlags,
  setImageScale: setInterviewImageScale,
  setFlagsImageScale: setInterviewFlagsScale,
  ready: readyInterview
};

setInterviewValues(values);
