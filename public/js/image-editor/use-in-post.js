import { state } from './state.js';
import { renderLayersToCanvas } from './render-layers-to-canvas.js';
import { saveDesignToArchive } from './save-design-to-archive.js';

// Sends the composed design to the main Post Editor window.
//
// The compositing is shared with the PNG download (render-layers-to-canvas.js).
// This function used to carry its own copy of that loop, which is why text
// layers reached the exported PNG but arrived here blank.
export function useInPost() {
  if (state.layers.length === 0) {
    alert(state.lang === 'ar'
      ? 'يرجى إضافة عنصر واحد على الأقل أولاً (صورة أو شكل أو نص).'
      : 'Please add at least one element first (image, shape or text).');
    return;
  }

  return renderLayersToCanvas().then(canvas => {
    const dataUrl = canvas.toDataURL('image/png');
    // A design sent to a post is finished work too, so it is archived editable.
    saveDesignToArchive(dataUrl, `design_${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}.png`);
    if (window.opener) {
      window.opener.postMessage({ type: 'QNA_USE_EDITED_IMAGE', dataUrl }, window.location.origin);
      alert(state.lang === 'ar'
        ? 'تم إرسال الصورة بنجاح إلى محرر البوست الرئيسي!'
        : 'Image successfully sent to the main Post Editor!');
    } else {
      alert(state.lang === 'ar'
        ? 'خطأ: تعذر العثور على الصفحة الرئيسية لمحرر البوست (ربما تم إغلاقها).'
        : 'Error: Could not find the main Post Editor window (it might have been closed).');
    }
  });
}
