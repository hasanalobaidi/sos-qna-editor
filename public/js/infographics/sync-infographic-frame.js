async function syncInfographicFrame() {
  if (!window.state?.template?.startsWith('infographic-')) return;
  if (typeof window.applyMainDateToInfographics === 'function') {
    window.applyMainDateToInfographics();
  }
  const frame = document.getElementById('previewFrame');
  for (let attempt = 0; attempt < 40; attempt++) {
    const api = frame?.contentWindow?.QNA;
    // v3.10.54 bug fix — never write the current values into an export file / another template's frame.
    if (api?.setAll && window.QNA && typeof window.QNA.canPushValuesToPreviewFrame === 'function' && !window.QNA.canPushValuesToPreviewFrame(frame)) return;
    if (api?.setAll) {
      const values = window.infographicValues || {};
      api.setAll(values);
      if (typeof api.setImage === 'function') api.setImage(values.image || '');
      return;
    }
    await new Promise(resolve => setTimeout(resolve, 50));
  }
}
window.syncInfographicFrame = syncInfographicFrame;
