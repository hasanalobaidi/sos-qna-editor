window.QNA.setT2Size = function setT2Size(pt) {
  const el = document.getElementById('t2Background');
  if (!el) return;
  const value = parseFloat(pt);
  const safe = Math.max(20, Math.min(48, isNaN(value) ? 45 : value));
  
  // Store the user-selected base font size
  window.QNA.t2BaseFontSize = safe;
  
  // Adjust and apply the size
  window.QNA.adjustT2FontSize();
};
