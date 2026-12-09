// v3.10.80 — Extra lines under «✅ تم الاعتماد على المصادر الرسمية» in the generator window, so the
// editor sees exactly what the image model was told about the real place:
//   «العناصر الحقيقية» (keyFeatures), «غير موجود في المكان — ممنوع رسمه» (notPresent),
//   «صور رسمية أُرسلت للنموذج» (photos, linked to their official pages) or a note when none was usable.
// Returns a DocumentFragment (empty when there is nothing to add).
function renderOfficialCheckDetails(check) {
  const fragment = document.createDocumentFragment();
  if (!check || !check.found) return fragment;
  const line = (label, items) => {
    const values = (Array.isArray(items) ? items : []).map((item) => String(item || '').trim()).filter(Boolean);
    if (!values.length) return;
    const row = document.createElement('div');
    row.className = 'ai-bg-gen__official-extra';
    const strong = document.createElement('strong');
    strong.textContent = `${label}: `;
    row.append(strong, document.createTextNode(values.join(' · ')));
    fragment.appendChild(row);
  };
  // v3.10.89: what the official check recognised in the editor's reference image.
  line('🔎 تم التعرف من الصورة المرجعية', check.identifiedFromReference ? [check.identifiedFromReference] : []);
  line('العناصر الحقيقية', check.keyFeatures);
  line('غير موجود في المكان — ممنوع رسمه', check.notPresent);
  if (Array.isArray(check.photos)) {
    const row = document.createElement('div');
    row.className = 'ai-bg-gen__official-extra';
    if (!check.photos.length) {
      row.textContent = '📷 لم تُتح صورة رسمية صالحة من هذه المصادر — اعتمد النموذج على الوصف فقط، راجع الصورة جيداً.';
      row.dataset.kind = 'warn';
    } else {
      row.appendChild(document.createTextNode(`📷 صور رسمية أُرسلت للنموذج كمرجع (${check.photos.length}): `));
      check.photos.forEach((photo, index) => {
        const link = document.createElement('a');
        link.href = photo.pageUrl || photo.photoUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = `صورة ${index + 1}`;
        if (index) row.appendChild(document.createTextNode(' · '));
        row.appendChild(link);
      });
    }
    fragment.appendChild(row);
  }
  return fragment;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderOfficialCheckDetails = renderOfficialCheckDetails;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderOfficialCheckDetails;
