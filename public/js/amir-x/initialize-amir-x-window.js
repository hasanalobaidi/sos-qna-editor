window.QNA.initializeAmirXWindow = async function initializeAmirXWindow() {
  if(new URLSearchParams(location.search).get('amirX')!=='1')return;
  state.template='amir-x-post';state.imageUrl='';state.logoMode=false;
  document.getElementById('templateSelect').value='amir-x-post';
  const preview = document.getElementById('previewFrame');
  if (preview && typeof getTemplatePreviewUrl === 'function') {
    preview.src = getTemplatePreviewUrl('amir-x-post');
  }
  await loadTemplateRules('amir-x-post');
  const {renderGeneratedFieldsPanel}=await import('/sos-qna-editor/public/js/generated-template/render-generated-fields-panel.js');
  renderGeneratedFieldsPanel(document.getElementById('generatedFieldsSection'),activeTemplateMeta,syncPreview);
  await window.QNA.installAmirXTextControls();
  await window.QNA.importLatestAmirXText();
  syncPreview();
};
