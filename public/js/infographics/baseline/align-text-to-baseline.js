// v3.12.14 — Put a text box's baseline (the line the digits sit on) at an exact y on the 1080-wide canvas.
// Why: Mac, Windows and the Linux export server place the same DIN font at different heights inside a box
// (they read different ascent / descent values of the font), so a text CENTRED in a box landed 7–13 px lower
// on Hasan's Mac than in the design, and differently again on Windows PCs. Here the browser itself is asked
// where it drew the baseline (a zero-size marker at the end of the text), and the box is moved so that
// baseline lands on the design's baseline — the same result on every computer.
// The text is wrapped once in a span (so the marker shares its line); if the span is already there nothing
// in the DOM changes, so a watch on the box's content does not loop. Only `top` changes.
// One function per file (Rule A1).

export default function alignTextToBaseline(el, baselineY) {
  if (!el) {
    console.warn('[QNA] alignTextToBaseline: box missing');
    return;
  }
  if (!Number.isFinite(baselineY)) return;
  const text = el.textContent;
  if (!text) return;
  let run = el.firstElementChild;
  const wrapped = run && run.classList.contains('qna-baseline-run') && el.childNodes.length === 1;
  if (!wrapped) {
    run = document.createElement('span');
    run.className = 'qna-baseline-run';
    run.textContent = text;
    const mark = document.createElement('span');
    mark.className = 'qna-baseline-marker';
    mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    run.append(mark);
    el.replaceChildren(run);
  }
  const marker = run.querySelector('.qna-baseline-marker');
  const box = el.getBoundingClientRect();
  if (!marker || !el.offsetHeight || !box.height) return;
  const scale = box.height / el.offsetHeight;
  const offset = (marker.getBoundingClientRect().top - box.top) / scale;
  el.style.top = (baselineY - offset).toFixed(2) + 'px';
}
