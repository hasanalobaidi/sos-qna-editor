window.QNA = window.QNA || {};

// Installs the background Phone-Call Browser Bridge worker and Socket.IO notification listener in any open user Chrome browser,
// and wires the `📞 معالجة منشور الاتصال` button below `#headlineInput`.
// Note: Full Auto phone-call arrivals (`workflow === 'auto'`) NEVER lock or touch the user's current post;
// they only show top-of-page notifications when enabled by Admin (`window.QNA._phoneCallShowAutoNotifs !== false`).
window.QNA.installPhoneCallBrowserWorker = function installPhoneCallBrowserWorker() {
  if (window.QNA._phoneCallBrowserWorkerInstalled) return;
  window.QNA._phoneCallBrowserWorkerInstalled = true;

  if (typeof window.QNA._phoneCallShowAutoNotifs !== 'boolean') {
    window.QNA._phoneCallShowAutoNotifs = false;
  }

  const browserId = `chrome-${Math.random().toString(36).slice(2, 8)}`;
  let busy = false;
  let recheckRequested = false;
  let retryTimer = null;

  const syncCompleteButton = (tpl) => {
    const sel = document.getElementById('templateSelect');
    const templateId = tpl || (sel && sel.value) || (window.QNA.state && window.QNA.state.template) || '';
    if (typeof window.QNA.applyPhoneCallCompleteButtonAvailability === 'function') {
      window.QNA.applyPhoneCallCompleteButtonAvailability(templateId);
    }
  };

  // Load initial Admin setting for whether visible auto-call notifications should be shown to users
  const syncNotificationSettings = async () => {
    try {
      const resp = await fetch('/api/phone-calls/settings', { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && typeof data.showAutoNotificationsToUsers === 'boolean') {
        window.QNA._phoneCallShowAutoNotifs = data.showAutoNotificationsToUsers;
      }
    } catch (_) {}
  };

  // Hook into `applyCallFieldsAvailability` so every template switch updates `#phoneCallCompleteWrap` visibility
  if (typeof window.QNA.applyCallFieldsAvailability === 'function' && !window.QNA.applyCallFieldsAvailability._phoneCallWrapped) {
    const origApply = window.QNA.applyCallFieldsAvailability;
    const wrappedApply = function (templateId, lang) {
      const res = origApply.apply(this, arguments);
      syncCompleteButton(templateId);
      return res;
    };
    wrappedApply._phoneCallWrapped = true;
    window.QNA.applyCallFieldsAvailability = wrappedApply;
  }

  const templateSelect = document.getElementById('templateSelect');
  if (templateSelect) {
    templateSelect.addEventListener('change', () => syncCompleteButton(templateSelect.value));
  }

  // Wire the manual Workflow 2 button (`📞 معالجة منشور الاتصال`) if on the main editor page
  const btn = document.getElementById('btnCompletePhoneCallPost');
  if (btn && !btn._qnaPhoneCallBound) {
    btn._qnaPhoneCallBound = true;
    btn.addEventListener('click', () => {
      if (typeof window.QNA.runManualPhoneCallCompletion === 'function') {
        window.QNA.runManualPhoneCallCompletion();
      }
    });
  }

  syncCompleteButton();
  syncNotificationSettings();

  const checkAndExecutePendingJobs = async () => {
    if (busy) {
      recheckRequested = true;
      return;
    }
    busy = true;
    try {
      do {
        recheckRequested = false;
        const stResp = await fetch('/api/phone-calls/browser-bridge/status', { cache: 'no-store' });
        if (!stResp.ok) break;
        const stData = await stResp.json();
        if (stData && Number(stData.retryAfterMs) > 0) {
          if (retryTimer) clearTimeout(retryTimer);
          const delay = Math.min(2000, Math.max(60, Number(stData.retryAfterMs) + 30));
          retryTimer = setTimeout(() => {
            retryTimer = null;
            checkAndExecutePendingJobs();
          }, delay);
        }
        const jobs = (stData && stData.jobs) || [];
        for (const jobInfo of jobs) {
          // Hidden/background tabs must not claim `render-call-post` (Chrome throttles SVG foreignObject in hidden tabs)
          if (jobInfo.type === 'render-call-post' && document.visibilityState === 'hidden') {
            continue;
          }
          const claimResp = await fetch('/api/phone-calls/browser-bridge/claim', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ jobId: jobInfo.jobId, browserId })
          });
          if (!claimResp.ok) continue;
          const claim = await claimResp.json();
          if (!claim || !claim.ok) continue;

          let result = {};
          if (claim.type === 'format-portrait' && typeof window.QNA.fitPortraitOnBrowserCanvas === 'function') {
            const fit = await window.QNA.fitPortraitOnBrowserCanvas(claim.payload || {});
            const rot = Number(claim.payload && claim.payload.cropSpec && claim.payload.cropSpec.rotationDegrees) || 0;
            result = {
              fittedPortraitUrl: (fit && fit.fittedPortraitUrl) || '',
              skippedOversizedDecode: Boolean(fit && (fit.skippedOversizedDecode || fit.rejectedOversized)),
              rejectedOversized: Boolean(fit && (fit.skippedOversizedDecode || fit.rejectedOversized)),
              appliedRotationDegrees: rot,
              version: 'v3.13.80'
            };
          } else if (claim.type === 'render-call-post' && typeof window.QNA.renderPhoneCallPostInHiddenIframe === 'function') {
            const rendered = await window.QNA.renderPhoneCallPostInHiddenIframe(claim.payload || {});
            result = {
              imageBase64: (rendered && rendered.ok && rendered.imageBase64) || ''
            };
          }

          await fetch('/api/phone-calls/browser-bridge/complete', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              jobId: claim.jobId,
              browserId,
              result
            })
          });
        }
      } while (recheckRequested);
    } catch (_) {
      // background worker never disrupts editor UI
    } finally {
      busy = false;
      if (recheckRequested) {
        recheckRequested = false;
        checkAndExecutePendingJobs();
      }
    }
  };

  // Attach to existing or new Socket.IO connection for instant notifications & browser bridge jobs
  const attachSocketListeners = () => {
    if (typeof window.io !== 'function') return;
    try {
      const sock = window.QNA._phoneCallSocket || window.io();
      window.QNA._phoneCallSocket = sock;
      sock.on('phone-call:notification', (payload) => {
        // Only show top-of-page notification if enabled; NEVER disable or alter the user's current post
        if (typeof window.QNA.showPhoneCallStepToast === 'function') {
          window.QNA.showPhoneCallStepToast(payload);
        }
      });
      sock.on('phone-call:settings-updated', (payload) => {
        if (payload && typeof payload.showAutoNotificationsToUsers === 'boolean') {
          window.QNA._phoneCallShowAutoNotifs = payload.showAutoNotificationsToUsers;
          if (!payload.showAutoNotificationsToUsers) {
            const container = document.getElementById('qnaPhoneCallToastContainer');
            if (container) container.innerHTML = '';
          }
        }
      });
      sock.on('phone-call:browser-job-available', () => {
        checkAndExecutePendingJobs();
      });
      sock.on('connect', () => {
        checkAndExecutePendingJobs();
      });
    } catch (_) {}
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      syncCompleteButton();
      attachSocketListeners();
    });
  } else {
    syncCompleteButton();
    attachSocketListeners();
  }
};

window.QNA.installPhoneCallBrowserWorker();
