window.QNA.setSection = function setSection(section) {
  const sec = section || 'local';
  document.body.dataset.section = sec;
  
  // Exact section colors: Dark Nile Blue (#101c42) for General/Politics (عام)
  const colors = {
    'local': { filename: '#8A1538', date: '#621527' },
    'general-intl': { filename: '#1a2b66', date: '#1c2e66' },
    'economy': { filename: '#246570', date: '#0a2a30' },
    'culture': { filename: '#817851', date: '#544c28' },
    'sports': { filename: '#43703d', date: '#3b852c' },
    'tech': { filename: '#6c2f7c', date: '#4b1758' },
    'misc': { filename: '#a55726', date: '#b56330' },
    'gray': { filename: '#636363', date: '#3f3f3f', t2Background: '#ffffff', t2Text: '#111111' }
  };
  
  const theme = colors[sec] || colors['local'];
  
  // Update headline box color variable
  const headline = document.getElementById('headline');
  if (headline) {
    if (sec === 'economy') {
      headline.style.background = 'radial-gradient(ellipse at center, #21616b 0%, #21616b 35%, #1b4f5c 100%)';
    } else if (sec === 'general-intl') {
      headline.style.background = 'radial-gradient(ellipse at center, #17235f 0%, #17235f 35%, #19224d 100%)';
    } else if (sec === 'sports') {
      headline.style.background = 'radial-gradient(ellipse at center, #487942 0%, #487942 35%, #43703d 100%)';
    } else {
      headline.style.background = '';
      headline.style.setProperty('--filenamebox-color', theme.filename);
    }
  }
  
  // Update t2 text color variable
  const t2Bg = document.getElementById('t2Background');
  if (t2Bg) {
    t2Bg.style.setProperty('--t2-background-color', theme.t2Background || '#f4eeee');
    t2Bg.style.setProperty('--t2-text-color', theme.t2Text || theme.filename);
  }
  
  // Update date box color variable
  const dateBox = document.getElementById('dateBox');
  if (dateBox) {
    dateBox.style.setProperty('--datebox-color', theme.date);
  }

  if (window.QNA.applyGraySectionState) {
    window.QNA.applyGraySectionState(sec);
  }
  const logoCanvas = document.getElementById('canvas');
  if (logoCanvas && logoCanvas.dataset.qnaLogoHide !== undefined && typeof window.QNA.setQnaLogoHide === 'function') {
    window.QNA.setQnaLogoHide(logoCanvas.dataset.qnaLogoHide === '1');
  }
};
