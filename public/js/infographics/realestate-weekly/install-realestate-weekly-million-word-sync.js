// v3.14.191 — «التداولات العقارية الأسبوعية» (editor side): keep the two «كلمة مليون» inputs filled with the automatic
// word (QNA.pickRealestateWeeklyMillionWord) whenever their value changes, so the editor SEES «مليون» / «ملايين» and
// can change it. A word typed by the editor stays until new data arrives (a «جلب» / programmatic value change) or the
// editor empties the word field (→ automatic again). Installed once on document (inputs are rebuilt per template).
// One function per file (Rule A1).

function installRealestateWeeklyMillionWordSync() {
  if (typeof document === 'undefined' || window.__qnaRealestateMillionWordSync) return;
  window.__qnaRealestateMillionWordSync = true;
  const pairs = { total_value: 'total_value_million_word', top_value_amount: 'top_value_million_word' };
  const fillWord = (amountKey, force) => {
    const wordInput = document.getElementById('info_field_' + pairs[amountKey]);
    const amountInput = document.getElementById('info_field_' + amountKey);
    const pick = window.QNA && window.QNA.pickRealestateWeeklyMillionWord;
    if (!wordInput || !amountInput || typeof pick !== 'function') return;
    if (force) delete wordInput.dataset.qnaManualWord;
    if (wordInput.dataset.qnaManualWord === '1') return;
    const word = pick(amountInput.value);
    if (wordInput.value === word) return;
    wordInput.value = word;
    wordInput.dispatchEvent(new Event('input', { bubbles: true }));
    wordInput.dispatchEvent(new Event('change', { bubbles: true }));
  };
  document.addEventListener('input', event => {
    const target = event.target;
    if (!target || !target.id || target.id.indexOf('info_field_') !== 0) return;
    const key = target.id.slice('info_field_'.length);
    if (pairs[key]) {
      // v3.14.193: a programmatic event with the same amount (archive restore, re-sync) is not new data.
      const changed = target.dataset.qnaLastAmount !== target.value;
      target.dataset.qnaLastAmount = target.value;
      fillWord(key, !event.isTrusted && changed);
      return;
    }
    const amountKey = Object.keys(pairs).find(k => pairs[k] === key);
    if (!amountKey || !event.isTrusted) return;
    if (target.value.trim()) target.dataset.qnaManualWord = '1';
    else fillWord(amountKey, true);
  }, true);
  // A template load builds the word inputs: fill empty ones once; a restored non-automatic word stays (v3.14.193).
  const observer = new MutationObserver(() => {
    for (const amountKey of Object.keys(pairs)) {
      const wordInput = document.getElementById('info_field_' + pairs[amountKey]);
      if (!wordInput || wordInput.dataset.qnaWordSeen === '1') continue;
      wordInput.dataset.qnaWordSeen = '1';
      // v3.14.193 (Carbon review): a word restored from the archive that is not the automatic one counts as typed,
      // so a later «جلب» does not replace it.
      const amountInput = document.getElementById('info_field_' + amountKey);
      const pick = window.QNA && window.QNA.pickRealestateWeeklyMillionWord;
      const saved = wordInput.value.trim();
      if (amountInput) amountInput.dataset.qnaLastAmount = amountInput.value;
      if (saved && amountInput && typeof pick === 'function' && saved !== pick(amountInput.value)) wordInput.dataset.qnaManualWord = '1';
      else if (!saved) fillWord(amountKey, false);
    }
  });
  if (document.body) observer.observe(document.body, { childList: true, subtree: true });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installRealestateWeeklyMillionWordSync = installRealestateWeeklyMillionWordSync;
  installRealestateWeeklyMillionWordSync();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installRealestateWeeklyMillionWordSync;
