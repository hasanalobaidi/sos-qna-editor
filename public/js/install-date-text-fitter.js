// Keeps the printed date inside its box on every template.
//
// The date boxes were sized for Arabic: 114px on the Amir templates, 166px on
// post, 186px on the 51 pill. English dates are considerably longer -
// "Wednesday 19 September 2026" against "الأربعاء 19 سبتمبر 2026" - so at the
// authored font size they either spill outside the box (the templates using
// white-space: nowrap without overflow: hidden) or are silently clipped (the 51
// pill, which does hide overflow). Both are wrong; the font is stepped down
// until the text fits instead.
//
// Width is measured with a Range over the element's own text rather than
// scrollWidth, because scrollWidth only reports overflow on elements that clip
// it - which most of these boxes do not.
//
// This installs an observer instead of calling into each template's setDate.
// Every template gets the behaviour without a single existing setter being
// edited, and the fit re-runs whenever the date changes for any reason: the
// user picking a date, the language flipping, or the daily auto-refresh.
window.QNA.installDateTextFitter = function installDateTextFitter() {
  const box = document.getElementById('dateBox') || document.getElementById('date');
  if (!box) return;

  const baseFontSize = parseFloat(getComputedStyle(box).fontSize) || 20;
  const MIN_FONT_SIZE = 11;

  function textWidth() {
    const range = document.createRange();
    range.selectNodeContents(box);
    return range.getBoundingClientRect().width;
  }

  function fit() {
    if (!box.textContent.trim()) return;
    // v3.14.276: the 51 templates keep one size and widen the background instead (their own file)
    if (typeof window.QNA.size51DatePill === 'function') { window.QNA.size51DatePill(box); return; }

    const styles = getComputedStyle(box);
    // v3.14.270: the German date («Donnerstag, der 26. November 2026») is longer than the others: always one line, and
    // a template whose free room is smaller than its box says so with data-german-date-width (phone-call-post: footer).
    const german = /, der \d/.test(box.textContent);
    box.style.whiteSpace = german ? 'nowrap' : '';
    const room = (german && parseFloat(box.dataset.germanDateWidth)) || box.clientWidth;
    const inner = room
      - parseFloat(styles.paddingLeft || 0)
      - parseFloat(styles.paddingRight || 0);
    if (!inner || inner <= 0) return;

    let fontSize = baseFontSize;
    box.style.fontSize = fontSize + 'px';

    // Arabic dates already fit at the authored size, so this loop does not run
    // for them and Arabic rendering is untouched.
    while (textWidth() > inner && fontSize > MIN_FONT_SIZE) {
      fontSize -= 0.5;
      box.style.fontSize = fontSize + 'px';
    }
  }

  window.QNA.fitDateText = fit;
  fit();
  // measured again with the real font (the first measure may still use the fallback one)
  if (typeof window.QNA.size51DatePill === 'function' && document.fonts) document.fonts.load("16.5px 'DINNextArabic-Regular'").then(fit, () => {});

  if (typeof MutationObserver === 'function') {
    new MutationObserver(fit).observe(box, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }
};
