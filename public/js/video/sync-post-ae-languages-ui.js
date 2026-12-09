'use strict';

window.QNA = window.QNA || {};

window.QNA.syncPostAeLanguagesUi = function syncPostAeLanguagesUi(options) {
  const opts = options && typeof options === 'object' ? options : {};
  const $ = typeof opts.$ === 'function' ? opts.$ : (id => (typeof document !== 'undefined' ? document.getElementById(id) : null));

  if (opts.action === 'read') {
    const enabledEl = $('languagesAfterAeEnabled');
    const delayEl = $('languagesAfterAeDelaySec');
    const rawSec = Number(delayEl ? delayEl.value : 180);
    return {
      languagesAfterAeEnabled: enabledEl ? Boolean(enabledEl.checked) : false,
      languagesAfterAeDelaySec: Number.isFinite(rawSec) ? Math.max(60, Math.min(900, Math.round(rawSec))) : 180
    };
  }

  if (opts.action === 'formatClipBadge') {
    const spec = opts.spec || {};
    const isEnabled = Boolean(opts.isEnabled);
    const sourcesCfg = opts.sourcesCfg || {};
    const qnaMasterOn = sourcesCfg.qnaEditorEnabled !== false;
    const aeMasterOn = sourcesCfg.afterEffectsEnabled === true;
    const postAeOn = sourcesCfg.languagesAfterAeEnabled === true;
    const delayMin = Math.max(1, Math.round((Number(sourcesCfg.languagesAfterAeDelaySec) || 180) / 60));
    const isForeign = spec.lang === 'fr' || spec.lang === 'de' || spec.lang === 'es';
    if (isForeign && isEnabled && !qnaMasterOn && aeMasterOn && postAeOn) {
      return `${spec.width}×${spec.height} · تلقائي بالتتابع بعد AE بـ ${delayMin} د`;
    }
    const qnaStateLabel = qnaMasterOn
      ? (isEnabled ? 'مفعّل تلقائياً' : 'متوقف حالياً')
      : (isEnabled ? 'متوقف تلقائياً (جاهز يدوياً)' : 'متوقف حالياً');
    return `${spec.width}×${spec.height} · ${qnaStateLabel}`;
  }

  const cfg = opts.sourcesConfig || {};
  const enabledEl = $('languagesAfterAeEnabled');
  const delayEl = $('languagesAfterAeDelaySec');
  if (enabledEl) enabledEl.checked = cfg.languagesAfterAeEnabled === true;
  if (delayEl) {
    const sec = Math.max(60, Math.min(900, Math.round(Number(cfg.languagesAfterAeDelaySec) || 180)));
    const str = String(sec);
    if ([...delayEl.options].some(o => o.value === str)) {
      delayEl.value = str;
    } else {
      delayEl.value = '180';
    }
  }
  return null;
};
