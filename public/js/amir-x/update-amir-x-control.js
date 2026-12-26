window.QNA.updateAmirXControl = async function updateAmirXControl(event) {
  if(state.template!=='amir-x-post')return;
  const {getGeneratedFieldValues}=await import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js');
  getGeneratedFieldValues()[event.target.dataset.amirField]=Number(event.target.value);
  event.target.parentElement.querySelector('output').textContent=event.target.value;
  syncPreview();
};
