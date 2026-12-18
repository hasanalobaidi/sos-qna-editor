// v3.13.88 — Phone-call posts in Posts Archive (`/archive`): the approval badge under the card title
// (moved out of the Amir X note function, where v3.13.76 had added it — new features live in new files).
// - Unapproved (`approval: 'review'`): yellow `⏳ غير معتمد ، يرجى المراجعة`; approved: green `✅ معتمد`.
// - Admin only (`options.isAdmin === true` + `options.filename`): inline toggle button between the two.
//   Regular users never see the button.
// Returns '' for every post that is not a phone-call post, so the page can fall back to the Amir X note.
window.QNA = window.QNA || {};
window.QNA.renderPhoneCallArchiveApprovalBadge = function renderPhoneCallArchiveApprovalBadge(metadata, lang, options) {
  const isPhoneCall = Boolean(
    metadata && (metadata.phoneCallAuto || metadata.approval === 'review' || metadata.approval === 'approved')
  );
  if (!isPhoneCall) return '';

  const opts = options || {};
  const isEn = lang === 'en';

  const isApproved = String(metadata.approval || '').toLowerCase() === 'approved';
  const badgeText = isApproved
    ? (isEn ? 'Approved' : 'معتمد')
    : (isEn ? 'Not Approved, Needs Revision' : 'غير معتمد ، يرجى المراجعة');
  const icon = isApproved ? '✅' : '⏳';
  const badgeClass = isApproved
    ? 'card-auto-note phone-call-approval-badge is-approved'
    : 'card-auto-note phone-call-approval-badge is-review';
  const badgeStyle = isApproved
    ? [
        'display:flex', 'align-items:center', 'justify-content:space-between', 'flex-wrap:wrap', 'gap:8px',
        'margin:4px 0 6px', 'padding:6px 10px', 'border-radius:8px',
        'background:rgba(22,163,74,0.22)', 'border:1.5px solid #22c55e',
        'color:#86efac', 'font-size:12px', 'font-weight:700', 'line-height:1.5'
      ].join(';')
    : [
        'display:flex', 'align-items:center', 'justify-content:space-between', 'flex-wrap:wrap', 'gap:8px',
        'margin:4px 0 6px', 'padding:6px 10px', 'border-radius:8px',
        'background:rgba(234,179,8,0.22)', 'border:1.5px solid #eab308',
        'color:#fde047', 'font-size:12px', 'font-weight:700', 'line-height:1.5'
      ].join(';');

  let adminToggleBtnHtml = '';
  if (opts.isAdmin === true && opts.filename) {
    const safeFileAttr = String(opts.filename).replace(/[&<>"']/g, '');
    const targetApproval = isApproved ? 'review' : 'approved';
    const btnLabel = isApproved
      ? (isEn ? '⏳ Mark Unapproved' : '⏳ تحويل لغير معتمد')
      : (isEn ? '✅ Approve' : '✅ اعتماد');
    const btnStyle = isApproved
      ? 'background:rgba(234,179,8,0.25);border:1px solid #eab308;color:#fde047;padding:3px 9px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;font-family:inherit;'
      : 'background:#16a34a;border:1px solid #22c55e;color:#ffffff;padding:3px 9px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;font-family:inherit;';
    adminToggleBtnHtml = `<button type="button" class="phone-call-approval-toggle-btn" data-phone-call-approval-id="${safeFileAttr}" data-target-approval="${targetApproval}" style="${btnStyle}">${btnLabel}</button>`;
  }

  return `<div class="${badgeClass}" data-approval-state="${isApproved ? 'approved' : 'review'}" style="${badgeStyle}"><span style="display:inline-flex;align-items:center;gap:6px;">${icon} <span>${badgeText}</span></span>${adminToggleBtnHtml}</div>`;
};
