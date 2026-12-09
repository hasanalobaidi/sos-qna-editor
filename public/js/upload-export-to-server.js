window.QNA = window.QNA || {};

window.QNA.uploadExportToServer = async function uploadExportToServer(blob, fileName, item, methodId, stamp, ext, state) {
  if (!blob) return '';
  // Infographics are saved by the infographics archive (routeArchiveExportUpload), never in the posts archive.
  if (String((item && item.template) || (state && state.template) || '').startsWith('infographic-')) return '';
  try {
    const formData = new FormData();
    formData.append('image', blob, fileName);
    formData.append('filename', fileName);
    
    // Package all metadata into a JSON object
    const metadata = {
      template: item.template || state.template,
      section: item.section || '',
      headline: item.headline || state.headline,
      date: item.date || state.date,
      photoHeight: item.photoHeight || state.photoHeight,
      picScale: item.picScale || state.picScale,
      imageY: item.imageY !== undefined ? item.imageY : state.imageY,
      imageX: item.imageX !== undefined ? item.imageX : state.imageX,
      textGap: item.textGap !== undefined ? item.textGap : state.textGap,
      textSize: item.textSize || state.textSize,
      headlineYOffset: item.headlineYOffset !== undefined ? item.headlineYOffset : state.headlineYOffset,
      t2Size: item.t2Size || state.t2Size,
      t2Text: document.getElementById('t2Input') ? document.getElementById('t2Input').value : '',
      t2YOffset: item.t2YOffset !== undefined ? item.t2YOffset : state.t2YOffset,
      t2Hide: item.t2Hide !== undefined ? item.t2Hide : state.t2Hide,
      qnaLogoXOffset: item.qnaLogoXOffset !== undefined ? item.qnaLogoXOffset : state.qnaLogoXOffset,
      qnaLogoHide: item.qnaLogoHide !== undefined ? item.qnaLogoHide : state.qnaLogoHide,
      logoVariant: state.logoVariant,
      logoMode: item.logoMode !== undefined ? item.logoMode : state.logoMode,
      secondary: Boolean(item && item.secondary),
      imageUrl: item.imageUrl || state.imageUrl,
      editorName: state.editorName || (window.QNA.editorProfile && window.QNA.editorProfile.name) || '',
      editorEmail: state.editorEmail || (window.QNA.editorProfile && window.QNA.editorProfile.email) || ''
    };
    
    formData.append('metadata', JSON.stringify(metadata));
    
    const uploadRes = await fetch('/api/archive/upload', {
      method: 'POST',
      body: formData
    });
    if (uploadRes.ok) {
      const uploadData = await uploadRes.json();
      return uploadData.savedUrl;
    }
  } catch (uploadErr) {
    console.error('Failed to upload export to server archive:', uploadErr);
  }
  return '';
};
