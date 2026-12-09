// v3.13.94 (Hasan, 8 Nov) — Posts Archive: an unapproved phone-call post shows a clear yellow
// «⏳ غير معتمد ، يرجى المراجعة» stamp at the CENTER of its thumbnail, so nobody publishes it by mistake.
// Approved posts (green «معتمد») and every other post get nothing. The stamp never blocks the ✏️ 👁️ 🗑️ buttons
// (pointer-events: none). The yellow badge + admin «✅ اعتماد» button under the title stay as before.
window.QNA = window.QNA || {};
window.QNA.renderPhoneCallArchiveReviewStamp = function renderPhoneCallArchiveReviewStamp(metadata, lang) {
  const m = metadata && typeof metadata === 'object' ? metadata : null;
  const isPhoneCall = Boolean(m && (m.phoneCallAuto || m.approval === 'review' || m.approval === 'approved'));
  if (!isPhoneCall || String(m.approval || '').toLowerCase() === 'approved') return '';
  const text = lang === 'en' ? '⏳ Not approved — needs review' : '⏳ غير معتمد ، يرجى المراجعة';
  const style = [
    'position:absolute', 'top:50%', 'left:50%', 'transform:translate(-50%,-50%)', 'z-index:2',
    'pointer-events:none', 'white-space:nowrap', 'direction:rtl',
    'background:rgba(250,204,21,0.95)', 'color:#3f2d00', 'border:2px solid #a16207', 'border-radius:12px',
    'padding:10px 18px', 'font-size:17px', 'font-weight:800', 'line-height:1.4',
    'box-shadow:0 6px 18px rgba(0,0,0,0.45)'
  ].join(';');
  return `<div class="phone-call-review-stamp" style="${style}">${text}</div>`;
};
