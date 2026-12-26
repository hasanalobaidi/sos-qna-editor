function syncVideoExportApprovalUi(options) {
  const opts = options && typeof options === 'object' ? options : {};
  const $ = typeof opts.$ === 'function' ? opts.$ : (id => (typeof document !== 'undefined' ? document.getElementById(id) : null));
  const radioTraining = $('exportApprovalTraining');
  const radioApproved = $('exportApprovalApproved');
  const runBtn = $('run');
  const pillEl = $('exportApprovalCurrentPill');

  const applyVisual = mode => {
    const isApproved = mode === 'approved';
    if (radioTraining) radioTraining.checked = !isApproved;
    if (radioApproved) radioApproved.checked = isApproved;
    if (pillEl) {
      pillEl.className = 'video-export-mode-pill ' + (isApproved ? 'is-approved' : 'is-training');
      pillEl.textContent = isApproved
        ? '✅ معتمد — شارة خضراء (مع تنبيه)'
        : '⚠️ غير معتمد — شارة صفراء (بدون تنبيه للمحررين)';
    }
    if (runBtn) {
      runBtn.textContent = isApproved
        ? '⚡ تنفيذ وحفظ MP4 (✅ معتمد — شارة خضراء)'
        : '⚡ تنفيذ وحفظ MP4 (⚠️ غير معتمد — شارة صفراء)';
    }
    return isApproved ? 'approved' : 'training';
  };

  if (opts.action === 'read') {
    const val = radioApproved && radioApproved.checked ? 'approved' : 'training';
    if (opts.config && typeof opts.config === 'object') {
      opts.config.exportApproval = val;
    }
    return val;
  }

  if (opts.action === 'bind') {
    const onChange = () => {
      const val = radioApproved && radioApproved.checked ? 'approved' : 'training';
      const cfg = typeof opts.getConfig === 'function' ? opts.getConfig() : null;
      if (cfg && typeof cfg === 'object') cfg.exportApproval = val;
      applyVisual(val);
    };
    if (radioTraining) radioTraining.addEventListener('change', onChange);
    if (radioApproved) radioApproved.addEventListener('change', onChange);
    return;
  }

  const cfg = opts.config && typeof opts.config === 'object' ? opts.config : {};
  let resolved = 'approved';
  if (cfg.exportApproval === 'approved' || cfg.exportApproval === 'training') {
    resolved = cfg.exportApproval;
  } else if (opts.templateMode === 'training') {
    resolved = 'training';
  }
  cfg.exportApproval = resolved;
  return applyVisual(resolved);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncVideoExportApprovalUi = syncVideoExportApprovalUi;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = syncVideoExportApprovalUi;
}
