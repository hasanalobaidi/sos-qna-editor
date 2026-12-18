window.QNA = window.QNA || {};

// «حفظ نسخة على جهازك»: builds the editable copy and writes it to the user's device.
// Chrome/Edge get a real "Save as" dialog (showSaveFilePicker, opened FIRST while the click
// still counts as a user gesture); Safari/Firefox/phones fall back to a normal download.
// One function per file (QNA rule).
window.QNA.saveEditableCopyToDevice = async function saveEditableCopyToDevice() {
  const L = window.QNA.getEditableCopyLabels();
  const say = (msg, kind) => (typeof window.setStatus === 'function' ? window.setStatus(msg, kind) : console.log(msg));
  const s = window.state || {};
  const isInfographic = String(s.template || '').startsWith('infographic-');
  const kind = isInfographic ? 'infographic' : 'post';
  const draftMeta = isInfographic
    ? { headline: (window.infographicValues || {}).headline || '', template: s.template }
    : { headline: s.headline, template: s.template };
  const draftName = window.QNA.getEditableCopyFilename(kind, draftMeta);
  let handle = null;
  if (typeof window.showSaveFilePicker === 'function' && window.self === window.top) {
    try {
      handle = await window.showSaveFilePicker({
        suggestedName: draftName,
        types: [{
          description: isInfographic ? 'QNA infographic copy' : 'QNA post copy',
          accept: { 'application/json': [isInfographic ? '.qnai' : '.qnap'] }
        }]
      });
    } catch (error) {
      if (error && error.name === 'AbortError') { say(L.saveCancelled); return null; }
      handle = null; // picker blocked (e.g. iframe/policy) → plain download below
    }
  }
  try {
    say(L.saving);
    const copy = await window.QNA.buildEditableCopyFile(s);
    const filename = handle ? handle.name : window.QNA.getEditableCopyFilename(copy.kind, copy.metadata);
    const blob = new Blob([JSON.stringify(copy)], { type: 'application/json' });
    if (handle) {
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
    const missingNote = copy.missingAssets && copy.missingAssets.length
      ? ' — ' + L.imagesMissing.replace('{n}', String(copy.missingAssets.length))
      : '';
    say(L.saved + missingNote, missingNote ? 'error' : 'success');
    return { copy, filename };
  } catch (error) {
    console.error('[QNA] Editable copy save failed', error);
    say(`${L.saveFailed}: ${error.message}`, 'error');
    return null;
  }
};
