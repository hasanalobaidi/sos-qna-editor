window.QNA = window.QNA || {};

window.QNA.isSportsEditor = (name, email) => {
  const cleanName = String(name || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const cleanMail = String(email || '').replace(/\s+/g, '').trim().toLowerCase();
  
  const sportsEmails = new Set([
    'a.alhamar@qna.org.qa', 'a.salat@qna.org.qa', 'f.alshammari@qna.org.qa',
    'm.elshikh@qna.org.qa', 'h.alsaei@qna.org.qa', 'kholoud@qna.org.qa',
    'sh.al-mansoori@qna.org.qa', 'm.al-mahmoud@qna.org.qa', 'm.hegazy@qna.org.qa',
    'a.shahin@qna.org.qa', 'a.gobji@qna.org.qa', 'm.fadly@qna.org.qa',
    'n.mohamed@qna.org.qa', 'm.salem@qna.org.qa', 'm.jemai@qna.org.qa',
    'a.alfukaha@qna.org.qa', 'aa.hassan@qna.org.qa', 'i.asaad@qna.org.qa',
    'm.sulaiman@qna.org.qa', 'm.boulaaba@qna.org.qa', 'ad.hassan@qna.org.qa',
    'k.ahmed@qna.org.qa'
  ]);

  if (cleanMail && sportsEmails.has(cleanMail)) return true;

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
