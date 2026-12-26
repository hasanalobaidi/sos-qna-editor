// «إزالة شعار قنا» — saves the finished photo on the editor's computer.
async function downloadLogoRemoverItem(item) {
  const file = await window.QNA.exportLogoRemoverFile(item);
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.downloadLogoRemoverItem = downloadLogoRemoverItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = downloadLogoRemoverItem;
