// v3.14.53 — اتصال الأمير: the typed caller lines sit on the SAME BASELINE as the name block that is
// part of the background, on every system.
//
// Why: the DIN fonts report different line metrics per system (32.55px: macOS ascent/descent 39/9,
// Linux 24/8), so the same CSS `top` put the text ~7px higher on Linux (cloud render) than on a Mac,
// and neither was exactly level with the baked block.
//
// How: for each line a hidden probe with the line's own font measures where THIS browser puts the
// baseline inside the line box. `refs` is where the baseline has to be (px below the line's CSS
// `top`) to be level with the baked block — measured against background.png / background-en.png
// with the same words on both sides. The difference goes into margin-top. Nothing else is touched:
// no font size, no `top`, no transform. A shrunk line keeps the same baseline.
// English has no t3 here (it is hidden), so it has no reference.
//
// Called from fitCallerLines (after every t1/t2/t3 change), from ready() (before an export) and
// when web fonts finish loading (the metrics of a fallback font are different).
window.QNA = window.QNA || {};
window.QNA.alignAmirCallerBaselines = function() {
  const isLtr = document.documentElement.dir === 'ltr' ||
                (document.body && document.body.classList.contains('content-ltr'));
  const refs = isLtr ? { t1: 24.9, t2: 24 } : { t1: 27, t2: 26, t3: 23 };
  ['t1', 't2', 't3'].forEach(function(id) {
    const el = document.getElementById(id);
    if (!el) { console.warn('[QNA] alignAmirCallerBaselines: #' + id + ' missing'); return; }
    if (typeof refs[id] !== 'number') { el.style.marginTop = ''; return; }
    const cs = window.getComputedStyle(el);
    if (cs.display === 'none') return;
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;margin:0;padding:0;border:0;';
    probe.style.fontFamily = cs.fontFamily;
    probe.style.fontSize = cs.fontSize;
    probe.style.fontWeight = cs.fontWeight;
    probe.style.lineHeight = cs.lineHeight;
    const mark = document.createElement('span');
    mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline;';
    probe.appendChild(mark);
    probe.appendChild(document.createTextNode('\u0627'));
    document.body.appendChild(probe);
    const baseline = mark.getBoundingClientRect().bottom - probe.getBoundingClientRect().top;
    document.body.removeChild(probe);
    if (!isFinite(baseline) || baseline <= 0) { console.warn('[QNA] alignAmirCallerBaselines: no baseline for #' + id); return; }
    // Seen so far: about -2.5px on macOS, +3 to +9px on Linux, more for a line that was shrunk to
    // fit (smaller type has its baseline higher in the box). The clamp only stops a broken
    // measurement from throwing a line across the post.
    const fix = Math.max(-14, Math.min(28, refs[id] - baseline));
    el.style.marginTop = fix.toFixed(2) + 'px';
  });
};
if (document.fonts && document.fonts.ready) document.fonts.ready.then(window.QNA.alignAmirCallerBaselines);
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', window.QNA.alignAmirCallerBaselines);
