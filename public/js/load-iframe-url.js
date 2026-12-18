async function loadIframeUrl(url) {
  return new Promise((resolve) => {
    const iframe = document.getElementById('previewFrame');
    if (!iframe) {
      resolve();
      return;
    }
    
    const loadId = Math.random().toString(36).substring(2, 15);
    const separator = url.includes('?') ? '&' : '?';
    const targetUrl = url + separator + 'loadId=' + loadId;
    
    iframe.src = targetUrl;
    
    const startCheckTime = Date.now();
    let settled = false;
    let finishing = false;
    let checkInterval = null;
    let safetyTimer = null;

    const cleanupAndResolve = () => {
      if (settled) return;
      settled = true;
      if (checkInterval !== null) {
        clearInterval(checkInterval);
        checkInterval = null;
      }
      if (safetyTimer !== null) {
        clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      iframe.removeEventListener('load', checkReady);
      resolve();
    };

    const checkReady = async () => {
      if (settled || finishing) return;
      try {
        if (iframe.contentWindow && iframe.contentWindow.location.href.includes(loadId)) {
          if (iframe.contentWindow.document.readyState === 'complete') {
            const win = iframe.contentWindow;
            const doc = win.document;
            const isGeneratedStage = doc && doc.getElementById('generatedStage');
            
            if (isGeneratedStage) {
              const canvas = doc.getElementById('generatedCanvas');
              if (!canvas) {
                // If generatedStage exists but generatedCanvas has not been inserted yet, keep waiting
                return;
              }
            }

            if (!win.QNA || typeof win.QNA.ready !== 'function') {
              // Wait for ES modules and template init to attach win.QNA.ready
              if (Date.now() - startCheckTime < 4500) {
                return;
              }
            }

            finishing = true;
            if (checkInterval !== null) {
              clearInterval(checkInterval);
              checkInterval = null;
            }
            iframe.removeEventListener('load', checkReady);

            if (win.QNA && typeof win.QNA.ready === 'function') {
              try {
                await win.QNA.ready();
              } catch (_) {}
            }

            // Ensure fonts are active and give a short delay for final paint
            if (doc.fonts && typeof doc.fonts.ready === 'object') {
              try { await doc.fonts.ready; } catch (_) {}
            }
            const isHiddenTab = Boolean(
              (typeof document !== 'undefined' && document && (document.hidden || document.visibilityState === 'hidden'))
              || (doc && (doc.hidden || doc.visibilityState === 'hidden'))
            );
            if (isHiddenTab && window.QNA && typeof window.QNA.waitExportAnimationFrames === 'function') {
              await window.QNA.waitExportAnimationFrames(win, 2);
            } else {
              await new Promise((r) => {
                let done = false;
                const finishDelay = () => {
                  if (done) return;
                  done = true;
                  clearTimeout(timer);
                  if (typeof document !== 'undefined' && document && typeof document.removeEventListener === 'function') {
                    document.removeEventListener('visibilitychange', onVis);
                  }
                  r();
                };
                const onVis = () => {
                  if (typeof document !== 'undefined' && document && (document.hidden || document.visibilityState === 'hidden')) {
                    if (window.QNA && typeof window.QNA.waitExportAnimationFrames === 'function') {
                      window.QNA.waitExportAnimationFrames(win, 2).then(finishDelay, finishDelay);
                    } else {
                      finishDelay();
                    }
                  }
                };
                if (typeof document !== 'undefined' && document && typeof document.addEventListener === 'function') {
                  document.addEventListener('visibilitychange', onVis);
                }
                const timer = setTimeout(finishDelay, 200);
              });
            }
            cleanupAndResolve();
          }
        }
      } catch (e) {
        // If there's a temporary security/access error during transition, ignore and retry
        finishing = false;
      }
    };

    // Listen to native 'load' so background Chrome tabs wake immediately without 1,000ms timer throttling
    iframe.addEventListener('load', checkReady);
    checkInterval = setInterval(checkReady, 50);

    // Safety fallback timeout (7 seconds)
    safetyTimer = setTimeout(() => {
      cleanupAndResolve();
    }, 7000);
  });
}
