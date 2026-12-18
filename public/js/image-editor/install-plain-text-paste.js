// Makes every paste into a text box arrive as PLAIN TEXT.
//
// THE BUG THIS FIXES: text copied from a web page - x.com especially - arrives as HTML. The
// browser drops it into the contenteditable as <span style="color: rgb(15,20,25); font-family:
// TwitterChirp; font-size: 15px"> and those inline styles sit on a CHILD of the element the
// layer styles. A child's own inline style beats a value inherited from its parent, so the
// font, colour and size panels appear to stop working: they are applied, and then overruled.
//
// Worse, it is invisible in the wrong direction. The canvas renders from the MODEL - layer.text,
// layer.fontFamily, layer.color - so the exported PNG is correct while the preview is wrong.
// The editor cannot trust what they are looking at, which is the real damage.
//
// Delegated from the document rather than bound per layer: text boxes are created, duplicated
// and restored from the archive in several places, and a listener attached at creation would
// have to be remembered at every one of them.
//
// A REAL TEXT NODE IS INSERTED, not execCommand('insertText'). That command looked like the
// tidier choice - it keeps the browser's own undo stack - but it DROPS newlines outright: a
// two-paragraph X post came back as one run-on line. The model stores el.textContent, so a lost
// break is lost in the exported PNG too, not merely on screen. The box is styled white-space:
// pre-wrap, so a text node carrying real newlines renders and exports exactly as pasted.
export function installPlainTextPaste() {
  document.addEventListener('paste', (event) => {
    const box = event.target && event.target.closest && event.target.closest('.text-inner');
    if (!box || !box.isContentEditable) return;

    const clipboard = event.clipboardData || window.clipboardData;
    if (!clipboard) return;

    // text/plain only. Asking for text/html and stripping it would mean writing a sanitiser and
    // deciding which markup to keep - and the answer here is none of it.
    // \r\n is normalised because Windows and some web pages paste it, and it would otherwise
    // show as a blank line between every line.
    const text = String(clipboard.getData('text/plain') || '').replace(/\r\n?/g, '\n');
    event.preventDefault();
    if (!text) return;

    const selection = window.getSelection();
    if (selection && selection.rangeCount && box.contains(selection.anchorNode)) {
      const range = selection.getRangeAt(0);
      // Replaces whatever was selected, as a paste must.
      range.deleteContents();
      const node = document.createTextNode(text);
      range.insertNode(node);
      // The caret lands after the pasted text, where the typist expects it.
      range.setStartAfter(node);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    } else {
      // No caret in the box - append rather than lose the paste.
      box.textContent = (box.textContent || '') + text;
    }

    // Raised by hand because nothing else will: the layer model, the Western-digit conversion
    // and the direction detection all hang off this event. Without it the box shows the pasted
    // words while the model - and therefore the export - still holds the old ones.
    box.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
