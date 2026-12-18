// v3.14.19 — Amir X post «النسخة الشفافة للفيديو» (Hasan, 12 Nov 2026): the same Arabic post — same text, size and
// position — drawn on the transparent artwork (photo + name only, everything else see-through) for use over video.
// It goes through the SAME compositor as the main post, only with the transparent background, so the two copies
// can never disagree on the text layout. Arabic layout only (LTR waits for its own artwork). One function per file.
import { composeGeneratedPostCanvas } from '/sos-qna-editor/public/js/generated-template/compose-generated-post-canvas.js';

const TRANSPARENT_BACKGROUND_URL = '/sos-qna-editor/templates/amir-x-post/background-transparent.png?v=20261112_amirx_transparent';

export async function renderAmirXTransparentCopyBlob(meta, values) {
  const canvas = await composeGeneratedPostCanvas(
    meta,
    { ...values, lang: 'ar', contentLang: 'ar', isLtr: false },
    { lang: 'ar', backgroundUrl: TRANSPARENT_BACKGROUND_URL }
  );
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('Transparent copy PNG could not be encoded.'))), 'image/png');
  });
}
