window.QNA.applyHeadlineBoxLayout = function applyHeadlineBoxLayout() {
  const headline = document.getElementById('headline');
  const dateBox = document.getElementById('dateBox');
  const height = 369.291;
  const headlineTop = 758.709;
  headline.style.setProperty('--headline-top', headlineTop + 'px');
  headline.style.setProperty('--headline-height', height + 'px');
  document.getElementById('t2Background').style.setProperty('--t2-top', '692px');
  dateBox.style.setProperty('--date-top', '1126.332px');
  window.QNA.center51Texts();
};
