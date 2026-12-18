// v3.11.20 — Styles of the canvas selection frame, injected once into the builder preview page.
// The frame sits on the page's <body>, OUTSIDE #canvas, so no export (DOM snapshot or server render)
// can ever contain it.
function ensureBuilderCanvasEditStyle(doc) {
  if (!doc || doc.getElementById('qnaCanvasEditStyle')) return;
  const st = doc.createElement('style');
  st.id = 'qnaCanvasEditStyle';
  st.textContent = `
  .canvas { cursor: default; }
  .qna-cs { position: absolute; z-index: 2147483000; pointer-events: none; outline: 2px solid #8A1538; outline-offset: 2px; box-shadow: 0 0 0 1px rgba(255,255,255,.9); }
  .qna-cs.is-hover { outline: 1px dashed rgba(138,21,56,.7); box-shadow: none; }
  .qna-cs__h { position: absolute; width: 14px; height: 14px; background: #fff; border: 2px solid #8A1538; border-radius: 3px; pointer-events: auto; box-sizing: border-box; }
  .qna-cs__h[data-h="nw"] { left: -11px; top: -11px; cursor: nwse-resize; }
  .qna-cs__h[data-h="ne"] { right: -11px; top: -11px; cursor: nesw-resize; }
  .qna-cs__h[data-h="sw"] { left: -11px; bottom: -11px; cursor: nesw-resize; }
  .qna-cs__h[data-h="se"] { right: -11px; bottom: -11px; cursor: nwse-resize; }
  .qna-cs__bar { position: absolute; left: 50%; top: -48px; transform: translateX(-50%); display: flex; gap: 4px; pointer-events: auto; direction: rtl; white-space: nowrap;
    background: #8A1538; color: #fff; border-radius: 8px; padding: 4px 6px; font: 600 15px/1.2 'DINNextArabic-Medium', sans-serif; box-shadow: 0 2px 8px rgba(0,0,0,.25); }
  .qna-cs__bar.is-below { top: auto; bottom: -48px; }
  .qna-cs__bar span { padding: 4px 6px; }
  .qna-cs__bar button { all: unset; cursor: pointer; padding: 4px 8px; border-radius: 6px; background: rgba(255,255,255,.14); }
  .qna-cs__bar button:hover { background: rgba(255,255,255,.3); }`;
  doc.head.append(st);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderCanvasEditStyle = ensureBuilderCanvasEditStyle;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderCanvasEditStyle;
