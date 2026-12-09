window.QNA = window.QNA || {};
window.QNA.findTextTemplateReference = function findTextTemplateReference(text) {
  const normalized = ' ' + window.QNA.normalizeAdviceText(text) + ' ';
  const shortExceptions = ['نائب الامير', 'الشيخة موزا', 'الشيخة المياسة'];
  let best = '', bestLength = 0;
  for (const entry of window.QNA.postTextReferencePhrases || []) {
    for (const phrase of entry.phrases) {
      const candidate = window.QNA.normalizeAdviceText(phrase);
      if ((candidate.split(' ').length >= 4 || shortExceptions.includes(candidate)) && candidate.length > bestLength && normalized.includes(' ' + candidate + ' ')) {
        best = phrase; bestLength = candidate.length;
      }
    }
  }
  return best;
};
