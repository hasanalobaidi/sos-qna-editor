window.QNA = window.QNA || {};

// Renders a 1080x1350 phone-call post PNG inside a hidden offscreen iframe in an open user Chrome browser
// so Cloud Render does not need to launch headless Chromium (keeping server RAM low and never affecting the user's active editing).
window.QNA.renderPhoneCallPostInHiddenIframe = function renderPhoneCallPostInHiddenIframe(jobPayload) {
  const payload = jobPayload || {};
  const template = (payload.template === 'excellency-call-post' || payload.callType === 'excellency')
    ? 'excellency-call-post'
    : 'amir-call-post';

  return new Promise((resolve) => {
    if (!window.modernScreenshot || typeof window.modernScreenshot.domToPng !== 'function') {
      resolve({ ok: false, reason: 'modernScreenshot-unavailable' });
      return;
    }

    const params = new URLSearchParams();
    if (payload.t1) {
      params.set('callT1', String(payload.t1));
      params.set('exT1', String(payload.t1));
    }
    if (payload.t2) {
      params.set('callT2', String(payload.t2));
      params.set('exT2', String(payload.t2));
    }
    if (payload.t3) {
      params.set('callT3', String(payload.t3));
      params.set('exT3', String(payload.t3));
    }
    if (payload.headline) params.set('headline', String(payload.headline));
    if (payload.imageUrl) {
      params.set('image', String(payload.imageUrl));
      params.set('imageUrl', String(payload.imageUrl));
    }
    params.set('picScale', String(payload.picScale || 100));
    params.set('imageX', String(payload.imageX || 50));
    params.set('imageY', String(payload.imageY || 50));
    params.set('renderMode', '1');
    const placeholderDates = ['السبت 11 يوليو 2026', 'الجمعة 10 يوليو 2026'];
    let resolvedDate = String(
      payload.date
      || (window.state && window.state.date)
      || ''
    ).trim();
    if (placeholderDates.includes(resolvedDate)) {
      resolvedDate = '';
    }
    if (!resolvedDate && typeof window.QNA.formatPostDate === 'function') {
      resolvedDate = window.QNA.formatPostDate(new Date(), 'ar');
    }
    if (resolvedDate) {
      params.set('date', resolvedDate);
    }

    const iframe = document.createElement('iframe');
    iframe.style.cssText = [
      'position: fixed',
      'left: -12000px',
      'top: -12000px',
      'width: 1080px',
      'height: 1350px',
      'border: 0',
      'opacity: 0',
      'pointer-events: none',
      'z-index: -1'
    ].join(';');

    let finished = false;
    const cleanup = () => {
      if (iframe.parentNode) {
        try { iframe.parentNode.removeChild(iframe); } catch (_) {}
      }
    };

    const failTimer = setTimeout(() => {
      if (finished) return;
      finished = true;
      cleanup();
      resolve({ ok: false, reason: 'hidden-iframe-timeout' });
    }, 11500);

    iframe.onload = async () => {
      if (finished) return;
      try {
        const doc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
        if (!doc) throw new Error('No iframe document');
        if (doc.fonts && doc.fonts.ready) {
          await doc.fonts.ready;
        }
        const imgs = Array.from(doc.querySelectorAll('img'));
        await Promise.all(imgs.map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((r) => {
            img.addEventListener('load', r, { once: true });
            img.addEventListener('error', r, { once: true });
            setTimeout(r, 3000);
          });
        }));
        await new Promise((r) => setTimeout(r, 320));

        const targetEl = doc.querySelector('.canvas') || doc.body;
        const dataUrl = await window.modernScreenshot.domToPng(targetEl, {
          width: 1080,
          height: 1350,
          scale: 1
        });
        if (!finished) {
          finished = true;
          clearTimeout(failTimer);
          cleanup();
          const isValidPng = Boolean(
            dataUrl &&
            dataUrl.startsWith('data:image/png;base64,') &&
            dataUrl.length > 140000
          );
          resolve({
            ok: isValidPng,
            imageBase64: isValidPng ? dataUrl : ''
          });
        }
      } catch (err) {
        if (!finished) {
          finished = true;
          clearTimeout(failTimer);
          cleanup();
          resolve({ ok: false, reason: err.message });
        }
      }
    };

    document.body.appendChild(iframe);
    iframe.src = `/sos-qna-editor/preview/${encodeURIComponent(template)}?${params.toString()}`;
  });
};
