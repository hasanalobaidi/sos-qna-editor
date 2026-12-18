// Reads the currently selected experimental-export format from the UI and
// returns its mime type, file extension, and encode quality. Reading from the
// DOM each call avoids any shared mutable state between the export methods.
function experimentalExportConfig() {
  const active = document.querySelector('#experimentalFormat .chip.is-active');
  const format = (active && active.dataset.expFormat) || 'png';
  const table = {
    png:  { mime: 'image/png',  ext: 'png',  quality: 1 },
    jpg:  { mime: 'image/jpeg', ext: 'jpg',  quality: 0.92 },
    webp: { mime: 'image/webp', ext: 'webp', quality: 0.92 }
  };
  const entry = table[format] || table.png;
  return { format, mime: entry.mime, ext: entry.ext, quality: entry.quality };
}
