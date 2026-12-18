// v3.11.00 — grey «⬆️ رفع خلفية الإنفوجرافيك» under «✨ توليد الصورة» in the generator preview
// (Hasan 2026-10-17: two options — generate a background, or upload a ready 4:5 background).
// The picture is checked / sized by prepare-infographic-background-upload.js, then stored and applied
// exactly like a generated plate (/api/infographics/ai-background/save → applyGeneratedBackgroundChoice),
// so it appears in the backgrounds list, the export and the archive the same way.
// options: { setStatus(text, kind), onApplied(item) } — returns the button element.
function createAiBackgroundUploadButton(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const status = (text, kind) => { if (typeof opts.setStatus === 'function') opts.setStatus(text, kind); };
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'aiBgUploadBackground';
  button.className = 'ai-bg-gen__upload';
  button.textContent = '⬆️ رفع خلفية الإنفوجرافيك';
  button.title = 'صورة جاهزة بنسبة 4:5 (1080×1350) — تُستخدم كخلفية كاملة للإنفوجرافيك';
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/jpeg,image/png,image/webp';
  input.hidden = true;
  button.append(input);
  button.addEventListener('click', (event) => { if (event.target !== input && !button.disabled) input.click(); });
  input.addEventListener('change', async () => {
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    button.disabled = true;
    status('⏳ جارٍ فحص الصورة…', 'busy');
    const prepared = await QNA.prepareInfographicBackgroundUpload(file);
    if (prepared.error) {
      button.disabled = false;
      status(`❌ ${prepared.error}`, 'error');
      return;
    }
    status('⏳ جارٍ حفظ الخلفية…', 'busy');
    const name = String(file.name || '').replace(/\.[^.]+$/, '').slice(0, 50);
    const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/save', {
      imageData: prepared.dataUrl,
      nameAr: `خلفية مرفوعة${name ? ' — ' + name : ''}`,
      prompt: '',
      provider: 'upload',
      model: 'upload',
      officialSources: []
    });
    button.disabled = false;
    if (!result.ok || !result.data || !result.data.success) {
      status(`❌ ${(result.data && result.data.error) || 'تعذر حفظ الخلفية.'}`, 'error');
      return;
    }
    const item = QNA.applyGeneratedBackgroundChoice(result.data.background);
    status('✅ تم استخدام الخلفية المرفوعة.', 'ok');
    if (typeof opts.onApplied === 'function') opts.onApplied(item);
  });
  return button;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createAiBackgroundUploadButton = createAiBackgroundUploadButton;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createAiBackgroundUploadButton;
