window.QNA = window.QNA || {};

// The three «تصريح / حوار» templates take ONE photo and make ONE post:
//   «في حوار/تصريح لـ قنا 51» (statements-post), «UN — تصريح / حوار / صورة شخصية»
//   (un-statement-portrait) and «UN — تصريح / حوار / صورة عرضية» (un-statement-landscape).
//
// Everywhere else a multi-select, a drop of several files or a paste onto an existing photo
// builds a queue, and every queued photo beyond the main one is exported as an extra image-only
// post. On a statement that is never wanted - the photo is the speaker's portrait - so on these
// three templates:
//   - the OS file picker offers single selection (the `multiple` attribute is removed);
//   - a queue left over from another template is dropped, keeping the photo already on the post;
//   - a short note under the drop zone says the template takes one photo.
// uploadFiles and manualPackageExtraImages in editor.js ask isStatementPhotoOnlyTemplate too,
// so extra files are ignored on upload and nothing extra can reach the export.
//
// Runs at the end of applyTemplateUi, after the call templates' own availability functions,
// because those re-add `multiple` for every template that is not theirs. For any other template
// it only hides the note and touches nothing else.
window.QNA.applyStatementSingleImage = function applyStatementSingleImage(templateId, lang) {
  const single = typeof window.QNA.isStatementPhotoOnlyTemplate === 'function'
    && window.QNA.isStatementPhotoOnlyTemplate(templateId);

  const fileInput = document.getElementById('fileInput');
  if (fileInput && single) fileInput.removeAttribute('multiple');

  let note = document.getElementById('statementSingleImageNote');
  if (!note && single) {
    const dropZone = document.getElementById('dropZone');
    if (dropZone && dropZone.parentNode) {
      note = document.createElement('div');
      note.id = 'statementSingleImageNote';
      note.className = 'field-hint';
      note.style.cssText = 'margin-top:6px;font-weight:600;color:var(--qna-maroon, #801830);';
      dropZone.parentNode.insertBefore(note, dropZone.nextSibling);
    }
  }
  if (note) {
    note.hidden = !single;
    note.textContent = lang === 'en'
      ? 'This template takes one photo only.'
      : 'هذا القالب يقبل صورة واحدة فقط.';
  }

  // editor.js keeps the queue in a top-level `let`, shared by every classic script on the page.
  if (single && typeof multiImages !== 'undefined' && Array.isArray(multiImages) && multiImages.length) {
    multiImages = [];
    if (typeof renderMultiImageQueue === 'function') renderMultiImageQueue();
  }
  return single;
};
