// Prevents typing past the fixed-font box capacity (10 lines max for news body, single-line width for
// headline/date/city) AND enforces the bottom ships protection area via optional layoutCheckFn.
// Also normalizes pasted hard line breaks (\r/\n) in news body text into spaces so every paragraph
// renders 100% full-justified with the last line right-aligned.
// One function per file (Rule A1).

function bindMojazBoxLimitGuard(inputEl, kind, onAcceptedChange, statusEl, layoutCheckFn) {
  if (!inputEl) {
    console.warn('[QNA] bindMojazBoxLimitGuard: inputEl missing');
    return;
  }

  var cleanInput = function (txt) {
    if (kind !== 'body') return String(txt === undefined || txt === null ? '' : txt);
    var norm = window.QNA && window.QNA.normalizeMojazBodyText;
    return typeof norm === 'function'
      ? norm(txt, true)
      : String(txt || '').replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ');
  };

  var lastRejectReason = '';
  var checkFitsAll = function (txt) {
    var singleOk = (window.QNA && typeof window.QNA.measureMojazTextFits === 'function')
      ? window.QNA.measureMojazTextFits(kind, txt)
      : true;
    if (!singleOk) {
      lastRejectReason = kind === 'body'
        ? '⚠️ وصلت للحد الأقصى (10 أسطر) — لا يمكن كتابة المزيد داخل هذا الصندوق'
        : '⚠️ امتلأت مساحة الحقل — لا يمكن كتابة المزيد';
      return false;
    }
    if (typeof layoutCheckFn === 'function' && !layoutCheckFn(txt)) {
      lastRejectReason = '⚠️ وصلت لمنطقة حماية صورة السفن بالأسفل — لا يمكن التمدد لأسفل أكثر';
      return false;
    }
    return true;
  };

  var lastValid = cleanInput(inputEl.value || '');
  if (inputEl.value !== lastValid) inputEl.value = lastValid;
  var lastSelStart = lastValid.length;
  var lastSelEnd = lastValid.length;
  var warnTimer = null;

  var recordSelection = function () {
    if (typeof inputEl.selectionStart === 'number') {
      lastSelStart = inputEl.selectionStart;
      lastSelEnd = inputEl.selectionEnd;
    }
  };

  var showFullWarning = function (msg) {
    inputEl.dataset.boxFull = '1';
    var origBorder = inputEl.dataset.origBorder || '#b8dabc';
    inputEl.style.borderColor = '#8A1538';
    if (statusEl) {
      statusEl.textContent = msg || lastRejectReason || '⚠️ امتلأ الصندوق — لا يمكن كتابة المزيد';
      statusEl.style.display = 'block';
    }
    if (warnTimer) clearTimeout(warnTimer);
    warnTimer = setTimeout(function () {
      inputEl.style.borderColor = origBorder;
      if (statusEl) statusEl.style.display = 'none';
    }, 2600);
  };

  var clearWarning = function () {
    delete inputEl.dataset.boxFull;
    if (statusEl) statusEl.style.display = 'none';
  };

  inputEl.addEventListener('keydown', function (ev) {
    recordSelection();
    if (ev.key === 'Enter') {
      ev.preventDefault();
      if (kind === 'body') {
        // Insert a space instead of a hard newline so paragraph justification stays unbroken
        var withSp = cleanInput(lastValid.slice(0, lastSelStart) + ' ' + lastValid.slice(lastSelEnd));
        if (checkFitsAll(withSp)) {
          inputEl.value = withSp;
          lastValid = withSp;
          var pos = Math.min(lastSelStart + 1, withSp.length);
          try { inputEl.setSelectionRange(pos, pos); } catch (_) {}
          recordSelection();
          if (typeof onAcceptedChange === 'function') onAcceptedChange(lastValid);
        } else {
          showFullWarning(lastRejectReason);
        }
      }
    }
  });

  inputEl.addEventListener('beforeinput', function (ev) {
    recordSelection();
    var it = ev.inputType || '';
    if (it.indexOf('delete') === 0 || it === 'historyUndo') return;
    if (it === 'insertLineBreak' || it === 'insertParagraph') {
      ev.preventDefault();
      return;
    }
    if (lastSelStart === lastSelEnd && it === 'insertText' && ev.data) {
      var withCh = cleanInput(lastValid.slice(0, lastSelStart) + ev.data + lastValid.slice(lastSelEnd));
      if (!checkFitsAll(withCh)) {
        ev.preventDefault();
        showFullWarning(lastRejectReason);
      }
    }
  });

  inputEl.addEventListener('mouseup', recordSelection);
  inputEl.addEventListener('keyup', recordSelection);

  var onBoxInput = function () {
    var candidate = cleanInput(inputEl.value);
    if (candidate !== inputEl.value) {
      inputEl.value = candidate;
    }
    if (candidate.length <= lastValid.length || checkFitsAll(candidate)) {
      if (checkFitsAll(candidate) || candidate.length <= lastValid.length) {
        lastValid = candidate;
        clearWarning();
        recordSelection();
        if (typeof onAcceptedChange === 'function') onAcceptedChange(lastValid);
        return;
      }
    }

    if (candidate.indexOf(lastValid) === 0 && lastValid.length > 0) {
      var extra = candidate.slice(lastValid.length);
      var loEnd = 0;
      var hiEnd = extra.length;
      while (loEnd < hiEnd) {
        var midEnd = Math.ceil((loEnd + hiEnd) / 2);
        if (checkFitsAll(lastValid + extra.slice(0, midEnd))) loEnd = midEnd;
        else hiEnd = midEnd - 1;
      }
      if (loEnd > 0) {
        lastValid = lastValid + extra.slice(0, loEnd);
        inputEl.value = lastValid;
        if (typeof onAcceptedChange === 'function') onAcceptedChange(lastValid);
      } else {
        inputEl.value = lastValid;
      }
      try { inputEl.setSelectionRange(lastValid.length, lastValid.length); } catch (_) {}
      recordSelection();
      showFullWarning(lastRejectReason);
      return;
    }

    var prefixLen = Math.min(lastSelStart, lastValid.length, candidate.length);
    while (prefixLen > 0 && candidate.slice(0, prefixLen) !== lastValid.slice(0, prefixLen)) {
      prefixLen--;
    }
    var suffixOrig = lastValid.slice(lastSelEnd);
    var suffixLen = suffixOrig.length;
    var insertedEnd = candidate.length - suffixLen;
    if (insertedEnd > prefixLen && suffixLen >= 0 && candidate.slice(candidate.length - suffixLen) === suffixOrig) {
      var inserted = candidate.slice(prefixLen, insertedEnd);
      var lo = 0;
      var hi = inserted.length;
      while (lo < hi) {
        var mid = Math.ceil((lo + hi) / 2);
        var attempt = cleanInput(lastValid.slice(0, prefixLen) + inserted.slice(0, mid) + suffixOrig);
        if (checkFitsAll(attempt)) lo = mid;
        else hi = mid - 1;
      }
      if (lo > 0) {
        lastValid = cleanInput(lastValid.slice(0, prefixLen) + inserted.slice(0, lo) + suffixOrig);
        inputEl.value = lastValid;
        var caret = prefixLen + lo;
        try { inputEl.setSelectionRange(caret, caret); } catch (_) {}
        recordSelection();
        showFullWarning(lastRejectReason);
        if (typeof onAcceptedChange === 'function') onAcceptedChange(lastValid);
        return;
      }
    }

    inputEl.value = lastValid;
    var restoreCaret = Math.min(lastSelStart, lastValid.length);
    try { inputEl.setSelectionRange(restoreCaret, restoreCaret); } catch (_) {}
    showFullWarning(lastRejectReason);
  };
  inputEl.addEventListener('input', onBoxInput);
  // v3.14.81 bug fix (Hasan, 27 Nov 2026: «a user pasted text, but it is not updating in view»): some paste tools,
  // browser extensions and autofill change the text without an «input» event, so the box showed the text but it was
  // never saved nor drawn. Run the same check on «change» and right after any paste.
  inputEl.addEventListener('change', function () {
    if (inputEl.value !== lastValid) onBoxInput();
  });
  inputEl.addEventListener('paste', function () {
    setTimeout(function () {
      if (inputEl.value !== lastValid) onBoxInput();
    }, 0);
  });

  inputEl.__setMojazAcceptedValue = function (val) {
    var next = cleanInput(val === undefined || val === null ? '' : val);
    inputEl.value = next;
    lastValid = next;
    clearWarning();
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.bindMojazBoxLimitGuard = bindMojazBoxLimitGuard;
}
if (typeof module !== 'undefined' && module.exports) module.exports = bindMojazBoxLimitGuard;
