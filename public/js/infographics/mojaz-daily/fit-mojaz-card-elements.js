// Locks every «موجز الأخبار» card element to the exact InDesign reference typography:
//   - City tab: DIN Bold 24px (v3.14.86; was 27.87px — «إ» / «أ» touched the tab border)
//   - Card body: DIN Regular 21.14px, line-height 25.95px
// Zero font-size shrinking or reduction (Hasan, 25 Nov 2026).
// One function per file (Rule A1).

function fitMojazCardElements(root) {
  if (!root) {
    console.warn('[QNA] fitMojazCardElements: root missing');
    return;
  }
  var cityTexts = root.querySelectorAll('.mojaz-city-tab-text');
  for (var i = 0; i < cityTexts.length; i++) {
    cityTexts[i].style.fontSize = '24px'; // v3.14.86 (Hasan, 28 Nov: «reduce the city name a little … إ أ hit the border»): 27.87 → 24, lifted 1.5 px in CSS → ~2.5 px clear above «أ» and below «إ»
  }
  var bodies = root.querySelectorAll('.mojaz-card-body');
  for (var j = 0; j < bodies.length; j++) {
    bodies[j].style.fontSize = '21.14px';
    bodies[j].style.lineHeight = '25.95px';
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fitMojazCardElements = fitMojazCardElements;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fitMojazCardElements;
