'use strict';

async function probeLocalAeBridge(options) {
  const opts = options || {};
  const bridgeBaseUrl = String(opts.bridgeUrl || 'http://127.0.0.1:5175').replace(/\/+$/, '');
  const statusUrl = bridgeBaseUrl + '/api/status';
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  let timerId = null;
  if (controller) {
    timerId = setTimeout(() => controller.abort(), 1800);
  }
  try {
    const fetchOpts = {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      ...(controller ? { signal: controller.signal } : {})
    };
    const res = await fetch(statusUrl, fetchOpts);
    if (!res || !res.ok) return false;
    const data = await res.json();
    if (!data || data.ok !== true || !data.config) return false;

    const editorNav = document.getElementById('qnaEditorNav');
    let btn = document.getElementById('aeBridgeControlNavBtn');
    if (!btn) {
      btn = document.createElement('a');
      btn.id = 'aeBridgeControlNavBtn';
      btn.className = 'qna-archive-nav__btn qna-archive-nav__btn--video-editor';
      btn.target = '_blank';
      btn.rel = 'noopener';
      btn.title = 'فتح لوحة تحكم مقاطع الطقس (After Effects 2026) على هذا الماك';
      const iconSpan = document.createElement('span');
      iconSpan.className = 'qna-archive-nav__icon';
      iconSpan.textContent = '🎛️';
      const textSpan = document.createElement('span');
      textSpan.className = 'qna-archive-nav__text';
      textSpan.textContent = 'لوحة تحكم مقاطع الطقس (AE)';
      btn.appendChild(iconSpan);
      btn.appendChild(textSpan);
    }
    btn.href = bridgeBaseUrl + '/';
    btn.hidden = false;
    btn.style.display = '';
    if (editorNav) {
      if (btn.parentNode !== editorNav) {
        editorNav.appendChild(btn);
      }
      editorNav.hidden = false;
    }
    return true;
  } catch (_) {
    return false;
  } finally {
    if (timerId) clearTimeout(timerId);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.probeLocalAeBridge = probeLocalAeBridge;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = probeLocalAeBridge;
}
