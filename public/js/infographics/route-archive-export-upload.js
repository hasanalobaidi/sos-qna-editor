window.QNA = window.QNA || {};

window.QNA.routeArchiveExportUpload = async function routeArchiveExportUpload(blob, filename, item, state) {
  const tpl = (item && item.template) || (state && state.template) || '';
  const isInfographic = String(tpl).startsWith('infographic-');

  if (isInfographic && window.QNA.infographicsArchive) {
    return await window.QNA.infographicsArchive.saveExport(blob, filename, item, state);
  }
  if (window.QNA.cloudArchive) {
    return await window.QNA.cloudArchive.saveExport(blob, filename, item, state);
  }
  return null;
};
