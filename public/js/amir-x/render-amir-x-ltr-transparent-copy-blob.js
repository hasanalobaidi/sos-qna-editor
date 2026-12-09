// v3.14.58 — Amir X post «النسخة الشفافة للفيديو» for LTR posts (Hasan, 20 Nov 2026): the same translated post —
// same text, size and position as the exported LTR post — drawn on Hasan's LTR transparent artwork (photo LEFT, name
// right, everything else see-through). It goes through the SAME compositor as the main post, only with this
// background, so the two copies can never disagree on the text layout. The Arabic copy
// (render-amir-x-transparent-copy-blob.js) is a separate file and is not touched. One function per file.
import { composeGeneratedPostCanvas } from '/sos-qna-editor/public/js/generated-template/compose-generated-post-canvas.js';

const LTR_TRANSPARENT_BACKGROUND_URL = '/sos-qna-editor/templates/amir-x-post/background-transparent-ltr.png?v=20261120_amirx_ltr_transparent';

export async function renderAmirXLtrTransparentCopyBlob(meta, values, lang) {
  const contentLang = String(lang || 'en').toLowerCase();
  const canvas = await composeGeneratedPostCanvas(
    meta,
    { ...values, lang: contentLang, contentLang, isLtr: true },
    { lang: contentLang, backgroundUrl: LTR_TRANSPARENT_BACKGROUND_URL }
  );
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('LTR transparent copy PNG could not be encoded.'))), 'image/png');
  });
}
