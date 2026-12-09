import renderQseIndexStory from './render-qse-index-story.js';

export default function setQseIndexStoryValues(original, state, values = {}) {
  if (!values || typeof values !== 'object') {
    console.warn('[QNA] Opening Story values missing');
    return;
  }
  Object.assign(state, values);
  original(values);
  renderQseIndexStory(state);
}
