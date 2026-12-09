// v3.13.79 feature, own file since v3.13.89 — Video Editor: changing one of the 4 shared source switches (After Effects,
// QNA Video Editor, fallback, Mac-offline warning) saves them AT ONCE and syncs the Mac bridge, instead of waiting for
// «حفظ». Moved out of initVideoEditor; ctx = { $, api, report, renderClipsGrid, onSaved(sourcesConfig) }.
window.QNA = window.QNA || {};
window.QNA.saveVideoSharedSourceToggles = async function saveVideoSharedSourceToggles(ctx) {
  const { $, api, report, renderClipsGrid, onSaved, changedId } = ctx || {};
  if (typeof $ !== 'function' || typeof api !== 'function') { console.warn('[QNA] saveVideoSharedSourceToggles: missing $/api'); return; }
  try {
    const aeOn = $('afterEffectsEnabled') ? $('afterEffectsEnabled').checked : false;
    const qnaOn = $('qnaEditorEnabled') ? $('qnaEditorEnabled').checked : true;
    const fbOn = $('fallbackToQnaEditorIfMacOffline') ? $('fallbackToQnaEditorIfMacOffline').checked : false;
    const warnOn = $('warnInfoBotIfMacOffline') ? $('warnInfoBotIfMacOffline').checked : true;
    const apSelectVal = changedId === 'approval' && $('approval') ? $('approval').value : null;
    const approvalPatch = apSelectVal
      ? {
          approvalMode: apSelectVal === 'training' ? 'training' : 'approved',
          autoApprovalNotifyMode: apSelectVal === 'training' ? 'training-silent' : 'approved-notify'
        }
      : {};
    const postAePatch = window.QNA.syncPostAeLanguagesUi ? window.QNA.syncPostAeLanguagesUi({ action: 'read', $ }) : {};
    if (window.QNA.syncVideoWorkflowPills) window.QNA.syncVideoWorkflowPills(aeOn, qnaOn);
    if (apSelectVal) {
      await api('/api/admin/auto-infographics/templates', { template: 'video-weather-morning', mode: apSelectVal }).catch(() => {});
      await api('/api/admin/auto-infographics/templates', { template: 'video-weather-evening', mode: apSelectVal }).catch(() => {});
    }
    const res = await api('/api/admin/video/sources-config', { afterEffectsEnabled: aeOn, qnaEditorEnabled: qnaOn, fallbackToQnaEditorIfMacOffline: fbOn, warnInfoBotIfMacOffline: warnOn, ...approvalPatch, ...postAePatch });
    if (res?.sourcesConfig && typeof onSaved === 'function') onSaved(res.sourcesConfig);
    if (typeof renderClipsGrid === 'function') renderClipsGrid();
    fetch('http://127.0.0.1:5175/api/status?sync=1&from=' + encodeURIComponent(window.location.origin), { cache: 'no-store' }).catch(() => {});
    if (!aeOn && !qnaOn) report('🚫⚠️ تم حفظ ومزامنة الإعدادات المشتركة — تنبيه: كلٌّ من جسر After Effects ومحرر فيديو قنا متوقفان ولن يتم إنتاج مقاطع الطقس القادمة (تم إرسال تنبيه إلى @QNAeSYSbot)');
    else report('🔄 تم حفظ ومزامنة إعدادات سير العمل المشتركة فوراً مع جسر After Effects (' + (aeOn ? 'After Effects نشط' : 'After Effects متوقف') + ' • ' + (qnaOn ? 'محرر الفيديو نشط' : 'محرر الفيديو متوقف') + ')');
  } catch (e) { report(e.message); }
};
