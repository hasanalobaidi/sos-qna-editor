window.QNA = window.QNA || {};

// Locks or unlocks the entire QNA Post Editor UI while AI Argon is processing a phone call post (`إكمال تنفيذ منشور الاتصال`).
// Disables all buttons, inputs, selects, textareas, dropzones, and keyboard edits, sets the button label to `⏳ جاري التنفيذ...`,
// and places a full-page interaction shield while the centered step notifications appear over the middle of the template.
window.QNA.setPhoneCallProcessingLock = function setPhoneCallProcessingLock(locked, stepText) {
  const btn = document.getElementById('btnCompletePhoneCallPost');
  const statusEl = document.getElementById('phoneCallCompleteStatus');
  const overlayId = 'qnaPhoneCallProcessingLockOverlay';
  const styleId = 'qnaPhoneCallProcessingLockStyle';
  let overlay = document.getElementById(overlayId);
  let styleEl = document.getElementById(styleId);

  if (locked) {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      styleEl.textContent = [
        'body[data-qna-argon-locked="1"] button,',
        'body[data-qna-argon-locked="1"] input,',
        'body[data-qna-argon-locked="1"] select,',
        'body[data-qna-argon-locked="1"] textarea,',
        'body[data-qna-argon-locked="1"] [role="button"],',
        'body[data-qna-argon-locked="1"] #uploadArea,',
        'body[data-qna-argon-locked="1"] #portraitThumbnails,',
        'body[data-qna-argon-locked="1"] #previewFrame {',
        '  pointer-events: none !important;',
        '  cursor: not-allowed !important;',
        '}',
        'body[data-qna-argon-locked="1"] button,',
        'body[data-qna-argon-locked="1"] input,',
        'body[data-qna-argon-locked="1"] select,',
        'body[data-qna-argon-locked="1"] textarea {',
        '  opacity: 0.56 !important;',
        '}'
      ].join('\n');
      document.head.appendChild(styleEl);
    }

    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }

    if (btn) {
      if (!btn.dataset.qnaOrigHtml) {
        btn.dataset.qnaOrigHtml = btn.innerHTML;
      }
      btn.innerHTML = '⏳ جاري التنفيذ...';
      btn.disabled = true;
    }

    if (statusEl) {
      statusEl.textContent = stepText || '⏳ جاري التنفيذ...';
      statusEl.style.display = 'block';
    }

    // Disable all buttons, inputs, selects, and textareas across the editor page if not already locked
    if (!document.body.hasAttribute('data-qna-argon-locked')) {
      document.body.setAttribute('data-qna-argon-locked', '1');
      const controls = document.querySelectorAll('button, input, select, textarea, fieldset');
      controls.forEach((el) => {
        el.dataset.qnaPrevDisabled = el.disabled ? '1' : '0';
        el.disabled = true;
        if ('readOnly' in el) {
          el.dataset.qnaPrevReadOnly = el.readOnly ? '1' : '0';
          el.readOnly = true;
        }
      });
    }

    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = overlayId;
      overlay.setAttribute('dir', 'rtl');
      overlay.style.cssText = [
        'position:fixed',
        'inset:0',
        'z-index:99998',
        'background:rgba(15, 15, 22, 0.24)',
        'backdrop-filter:blur(1.5px)',
        'display:flex',
        'align-items:center',
        'justify-content:center',
        'cursor:wait',
        'user-select:none'
      ].join(';');
      overlay.innerHTML = '<span id="qnaPhoneCallLockStepText" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">جاري التنفيذ...</span>';
      document.body.appendChild(overlay);
    } else {
      overlay.style.display = 'flex';
    }

    const stepLabel = document.getElementById('qnaPhoneCallLockStepText');
    if (stepLabel) {
      stepLabel.textContent = `جاري التنفيذ... ${stepText || ''}`.trim();
    }
    return;
  }

  // Unlock all controls and restore their previous disabled/readOnly state
  if (document.body.hasAttribute('data-qna-argon-locked')) {
    document.body.removeAttribute('data-qna-argon-locked');
    const controls = document.querySelectorAll('button, input, select, textarea, fieldset');
    controls.forEach((el) => {
      if (el.dataset.qnaPrevDisabled !== undefined) {
        el.disabled = el.dataset.qnaPrevDisabled === '1';
        delete el.dataset.qnaPrevDisabled;
      }
      if (el.dataset.qnaPrevReadOnly !== undefined && 'readOnly' in el) {
        el.readOnly = el.dataset.qnaPrevReadOnly === '1';
        delete el.dataset.qnaPrevReadOnly;
      }
    });
  }

  if (btn) {
    if (btn.dataset.qnaOrigHtml) {
      btn.innerHTML = btn.dataset.qnaOrigHtml;
    }
    btn.disabled = false;
  }

  if (overlay) {
    overlay.style.display = 'none';
  }
};
