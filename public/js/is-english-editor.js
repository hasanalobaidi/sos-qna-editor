window.QNA = window.QNA || {};

window.QNA.isEnglishEditor = (name, email) => {
  const cleanName = String(name || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const cleanMail = String(email || '').replace(/\s+/g, '').trim().toLowerCase();

  const englishEmails = new Set([
    'ah.zakaria@qna.org.qa',
    'b.felhi@qna.org.qa',
    'a.idris@qna.org.qa',
    'abd.al-shafai@qna.org.qa',
    'a.aldarhim@qna.org.qa',
    'm.samani@qna.org.qa',
    'h.rihan@qna.org.qa',
    'h.al-nuaimi@qna.org.qa',
    'k.altawallbeh@qna.org.qa',
    'h.mahjub@qna.org.qa'
  ]);

  if (cleanMail && englishEmails.has(cleanMail)) return true;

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
