// On-demand deduplicated loader for optional experimental export vendor libraries (snapDOM, html2canvas, html-to-image).
window.QNA = window.QNA || {};

window.QNA.loadExportVendorScript = function loadExportVendorScript(src, isReady) {
  if (typeof isReady === 'function' && isReady()) return Promise.resolve();
  if (!src) return Promise.reject(new Error('Missing export vendor script URL.'));
  window.QNA._exportVendorPromises = window.QNA._exportVendorPromises || {};
  var cleanKey = String(src).split('?')[0];
  if (window.QNA._exportVendorPromises[cleanKey]) {
    return window.QNA._exportVendorPromises[cleanKey];
  }
  var promise = new Promise(function (resolve, reject) {
    var script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = function () {
      resolve();
    };
    script.onerror = function () {
      delete window.QNA._exportVendorPromises[cleanKey];
      reject(new Error('Failed to load ' + cleanKey));
    };
    (document.head || document.documentElement).appendChild(script);
  });
  window.QNA._exportVendorPromises[cleanKey] = promise;
  return promise;
};
