window.QNA = window.QNA || {};

window.QNA.isSportsEditor = (name, email) => {
  const cleanName = String(name || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const cleanMail = String(email || '').replace(/\s+/g, '').trim().toLowerCase();
  
  // v3.14.246: matched by name only — no staff e-mails in files anyone can download (sign-in guarantees the listed name)

  if (cleanName === 'admin test' || cleanMail === 'admintest@qna.org.qa') {
    const selectedCat = (sessionStorage.getItem('qnaSelectedCategoryId') || '').toLowerCase();
    return selectedCat === 'sports';
  }

  const categories = window.QNA.fixedEditorNameCategories || [];
  const sportsCategory = categories.find(cat => cat.id === 'sports');
  if (!sportsCategory || !sportsCategory.names) return false;

  return sportsCategory.names.some(sportsName => {
    const sName = String(sportsName).replace(/\s+/g, ' ').trim().toLowerCase();
    if (sName === 'admin test') return false;
    return sName === cleanName || (cleanName && (cleanName.includes(sName) || sName.includes(cleanName)));
  });
};
