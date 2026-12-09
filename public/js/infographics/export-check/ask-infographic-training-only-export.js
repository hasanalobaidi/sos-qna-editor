// v3.11.34 — Hasan (2026-10-19): a «عام» infographic with a text box not edited or a picture not set is
// NOT for publishing. It may still be exported for testing and learning only: archive badge «غير معتمد /
// للتدريب», and never a new-infographic notification. This window lists what is missing and asks.
// Resolves 'training' (export for training only) or null (go back and complete it). Esc / outside = null.
function askInfographicTrainingOnlyExport(problems) {
  return new Promise((resolve) => {
    const old = document.getElementById('qnaInfoTrainingOnlyModal');
    if (old) old.remove();
    const overlay = document.createElement('div');
    overlay.id = 'qnaInfoTrainingOnlyModal';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.dir = 'rtl';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:100003;background:rgba(10,12,20,.55);display:flex;align-items:center;justify-content:center;padding:16px';
    const box = document.createElement('div');
    box.style.cssText = 'background:#fff;color:#1b1b1f;border-radius:14px;max-width:580px;width:100%;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.3);font-family:inherit;line-height:1.6';
    const title = document.createElement('div');
    title.textContent = '⚠️ الإنفوجرافيك غير مكتمل — لا يصلح للنشر';
    title.style.cssText = 'font-size:18px;font-weight:800;color:#8A1538;margin-bottom:8px';
    box.append(title);
    const addLine = (text) => {
      const line = document.createElement('div');
      line.textContent = text;
      line.style.cssText = 'font-size:14px;font-weight:600;margin:4px 0';
      box.append(line);
    };
    const photos = (problems && problems.photos) || [];
    const texts = (problems && problems.texts) || [];
    if (photos.length) addLine('📷 صور غير موضوعة: ' + photos.map((x) => x.label).join('، '));
    if (texts.length) addLine('✏️ نصوص لم تُعدَّل: ' + texts.map((x) => x.label).join('، '));
    const blank = (problems && problems.blankAreas) || [];
    if (blank.length) addLine('⬜ أجزاء فارغة: ' + blank.join('، ')); // v3.11.36
    const note = document.createElement('div');
    note.textContent = 'يمكن تصديره لأغراض الاختبار والتعلّم فقط: يُحفظ في الأرشيف بشارة «غير معتمد / للتدريب»، ولا يُرسل أي تنبيه بإنفوجرافيك جديد.';
    note.style.cssText = 'font-size:13.5px;font-weight:500;background:#fff8e1;border:1px solid #f1d27a;border-radius:10px;padding:10px 12px;margin:12px 0 6px';
    box.append(note);
    const done = (value) => {
      document.removeEventListener('keydown', onKey, true);
      overlay.remove();
      resolve(value);
    };
    const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); done(null); } };
    const addButton = (text, bg, fg, border, value) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.dataset.choice = value || 'cancel';
      b.style.cssText = `display:block;width:100%;text-align:right;margin:8px 0;padding:12px 14px;border-radius:10px;cursor:pointer;font-family:inherit;font-weight:800;font-size:16px;background:${bg};color:${fg};border:${border}`;
      b.addEventListener('click', () => done(value));
      box.append(b);
      return b;
    };
    const back = addButton('✏️ أكمل النصوص والصور أولاً', '#8A1538', '#fff', '0', null);
    addButton('🧪 تصدير لأغراض الاختبار والتعلّم فقط — ليس للنشر', '#eef0f4', '#1b1b1f', '1px solid #cfd3dc', 'training');
    overlay.append(box);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) done(null); });
    document.addEventListener('keydown', onKey, true);
    document.body.append(overlay);
    try { back.focus(); } catch (_) { /* ignore */ }
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.askInfographicTrainingOnlyExport = askInfographicTrainingOnlyExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = askInfographicTrainingOnlyExport;
