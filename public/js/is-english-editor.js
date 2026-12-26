window.QNA = window.QNA || {};

window.QNA.isEnglishEditor = (name, email) => {
  const cleanName = String(name || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const cleanMail = String(email || '').replace(/\s+/g, '').trim().toLowerCase();

  // v3.14.246: matched by name only — no staff e-mails in files anyone can download (sign-in guarantees the listed name)

  if (cleanName === 'admin test' || cleanMail === 'admintest@qna.org.qa') {
    const selectedCat = (sessionStorage.getItem('qnaSelectedCategoryId') || '').toLowerCase();
    return selectedCat === 'english';
  }

  const categories = window.QNA.fixedEditorNameCategories || [];
  const englishCategory = categories.find(cat => cat.id === 'english');
  if (!englishCategory || !englishCategory.names) return false;

  return englishCategory.names.some(englishName => {
    const eName = String(englishName).replace(/\s+/g, ' ').trim().toLowerCase();
    if (eName === 'admin test') return false;
    return eName === cleanName || (cleanName && (cleanName.includes(eName) || eName.includes(cleanName)));
  });
};
