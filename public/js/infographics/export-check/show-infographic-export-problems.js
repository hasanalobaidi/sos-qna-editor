// v3.10.97 — Tells the editor why the export did not run: names the missing portraits and the
// boxes still showing their sample text, outlines them in red and brings the first one into view.
function showInfographicExportProblems(problems) {
  const old = document.getElementById('qnaInfographicExportProblems');
  if (old) old.remove();
  const photos = (problems && problems.photos) || [];
  const texts = (problems && problems.texts) || [];
  if (!photos.length && !texts.length && !(problems && problems.noParts) && !(problems && problems.blankAreas && problems.blankAreas.length)) return null; // v3.11.18
  const box = document.createElement('div');
  box.id = 'qnaInfographicExportProblems';
  box.className = 'qna-infographic-export-problems';
  box.setAttribute('role', 'alert');
  box.dir = 'rtl';
  const head = document.createElement('strong');
  head.textContent = '⚠️ لم يُصدَّر الإنفوجرافيك — أكمل ما يلي أولاً:';
  box.append(head);
  if (problems && problems.noParts) {
    const n = document.createElement('div');
    n.textContent = '🧩 الإنفوجرافيك فارغ — اختر الجزء العلوي / الأوسط / السفلي من «بناء الإنفوجرافيك».';
    box.append(n);
  }
  window.QNA?.appendInfographicBlankAreasProblem?.(box, problems); // v3.11.18: «⬜ فارغ» areas
  if (photos.length) {
    const p = document.createElement('div');
    p.textContent = '📷 الصور الناقصة: ' + photos.map((x) => x.label).join('، ');
    box.append(p);
  }
  if (texts.length) {
    const t = document.createElement('div');
    t.textContent = '✏️ نصوص لم تُعدَّل (ما زالت نصاً تجريبياً أو فارغة): ' + texts.map((x) => x.label).join('، ');
    box.append(t);
  }
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'qna-infographic-export-problems__close';
  close.setAttribute('aria-label', 'إغلاق');
  close.textContent = '✕';
  close.addEventListener('click', () => box.remove());
  box.append(close);
  document.body.append(box);
  let first = null;
  for (const item of texts) {
    const input = document.getElementById('info_field_' + item.key);
    if (!input) continue;
    input.classList.add('qna-export-missing');
    input.setAttribute('aria-invalid', 'true');
    input.addEventListener('input', () => { input.classList.remove('qna-export-missing'); input.removeAttribute('aria-invalid'); }, { once: true });
    first ||= input;
  }
  for (const item of photos) {
    const zone = document.querySelector(`label.dropzone[for="info_image_${item.key}"]`);
    if (zone) { zone.classList.add('qna-export-missing'); first ||= zone; }
  }
  if (first && typeof first.scrollIntoView === 'function') first.scrollIntoView({ block: 'center', behavior: 'smooth' });
  setTimeout(() => { if (box.isConnected) box.remove(); }, 12000);
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showInfographicExportProblems = showInfographicExportProblems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showInfographicExportProblems;
