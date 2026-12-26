// «إزالة شعار قنا» — logs how a job on one photo ended, from the status its card shows (v3.14.219).
// how: 'edit' | 'scene' | 'extend' for a chat edit (the instruction goes in the line); otherwise a logo removal.
function logLogoRemoverResult(item, how, instruction) {
  const values = item.statusValues || {};
  const event = {
    done: 'logo_removed', noLogo: 'no_logo', review: 'needs_review', overFace: 'over_face', unchecked: 'not_checked',
    failed: 'failed', edited: 'photo_edited', scene: 'scene_edited', extended: 'photo_extended', trimmed: 'photo_trimmed',
    centered: 'photo_centered', peopleEdited: 'body_edited'
  }[item.status];
  if (!event) return;
  const isEdit = ['edit', 'scene', 'extend'].includes(how);
  const name = ['centered', 'peopleEdited'].includes(item.status) ? event : isEdit && item.status !== 'failed' ? ({ scene: 'scene_edited', extend: (item.patches[0] || {}).mode === 'trim' ? 'photo_trimmed' : 'photo_extended' }[how] || 'photo_edited') : event;
  const problem = item.status === 'review' ? `needs review: ${values.note || ''}` : (item.status === 'unchecked' ? 'result not checked' : '');
  const detail = isEdit ? [instruction, problem].filter(Boolean).join(' — ') : (values.error || values.note || '');
  window.QNA.logLogoRemoverActivity(name, item, { detail });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.logLogoRemoverResult = logLogoRemoverResult;
}
if (typeof module !== 'undefined' && module.exports) module.exports = logLogoRemoverResult;
