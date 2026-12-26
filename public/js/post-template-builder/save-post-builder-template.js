import { composeGeneratedPostCanvas } from '../generated-template/compose-generated-post-canvas.js';
import { buildPostBuilderMetaPayload } from './build-post-builder-meta-payload.js';
import { renderPostBuilderBackgroundCanvas } from './render-post-builder-background-canvas.js';

// Saves or publishes the current Post Template Builder design to /api/post-template-builder/save.
export async function savePostBuilderTemplate(state, dom, targetStatus = 'draft') {
  if (!state) return null;

  const nameAr = String((dom && dom.nameArInput && dom.nameArInput.value) || state.nameAr || '').trim() || 'قالب منشور جديد';
  const nameEn = String((dom && dom.nameEnInput && dom.nameEnInput.value) || state.nameEn || '').trim() || 'New Post Template';
  const templateId = String((dom && dom.templateIdInput && dom.templateIdInput.value) || state.templateId || '').trim();
  const categoryGroup = String((dom && dom.categorySelect && dom.categorySelect.value) || state.categoryGroup || '51').trim();

  state.nameAr = nameAr;
  state.nameEn = nameEn;
  state.templateId = templateId;
  state.categoryGroup = categoryGroup;

  if (dom && dom.statusBanner) {
    dom.statusBanner.hidden = false;
    dom.statusBanner.textContent = targetStatus === 'published'
      ? 'جاري حفظ القالب ونشره في محرر المنشورات...'
      : 'جاري حفظ مسودة القالب...';
    dom.statusBanner.className = 'ptb-status-banner is-info';
  }

  const bgCanvas = renderPostBuilderBackgroundCanvas(state);
  const { meta, previewValues } = buildPostBuilderMetaPayload(state, {
    usePreviewVisibility: false,
    defaultSamplePhotoUrl: state.defaultSamplePhotoUrl || '',
  });

  const composed = await composeGeneratedPostCanvas(meta, previewValues, {
    backgroundImage: bgCanvas,
  });

  const backgroundDataUrl = bgCanvas.toDataURL('image/png');
  const previewDataUrl = composed.toDataURL('image/png');

  const res = await fetch('/api/post-template-builder/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: templateId,
      nameAr,
      nameEn,
      categoryGroup,
      categoryAr: state.categoryAr || 'العام والأقسام',
      categoryEn: state.categoryEn || 'General & Sections',
      status: targetStatus === 'published' ? 'published' : 'draft',
      backgroundDataUrl,
      previewDataUrl,
      meta,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    const errMsg = (data && data.error) || `فشل حفظ القالب (${res.status})`;
    if (dom && dom.statusBanner) {
      dom.statusBanner.hidden = false;
      dom.statusBanner.textContent = `⚠️ ${errMsg}`;
      dom.statusBanner.className = 'ptb-status-banner is-error';
    }
    throw new Error(errMsg);
  }

  const saved = data.template || data || {};
  state.templateId = saved.id || state.templateId;
  state.status = saved.status || targetStatus;
  if (dom && dom.templateIdInput && state.templateId) {
    dom.templateIdInput.value = state.templateId;
  }

  if (dom && dom.statusBanner) {
    dom.statusBanner.hidden = false;
    dom.statusBanner.textContent = targetStatus === 'published'
      ? `✅ تم حفظ ونشر القالب «${nameAr}» (${state.templateId}) في محرر المنشورات!`
      : `✅ تم حفظ المسودة «${nameAr}» (${state.templateId}) بنجاح.`;
    dom.statusBanner.className = 'ptb-status-banner is-ok is-success';
  }

  return saved;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.savePostBuilderTemplate = savePostBuilderTemplate;
}
