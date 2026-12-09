window.QNA = window.QNA || {};

// Opens the device's file chooser for «فتح نسخة من جهازك» and resolves with the chosen File,
// or null when the user closes the chooser. Accepts .qnap (post), .qnai (infographic) and .json.
// One function per file (QNA rule).
window.QNA.pickEditableCopyFile = function pickEditableCopyFile() {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.qnap,.qnai,.json,application/json';
    input.style.display = 'none';
    let settled = false;
    const finish = (file) => {
      if (settled) return;
      settled = true;
      input.remove();
      resolve(file || null);
    };
    input.addEventListener('change', () => finish(input.files && input.files[0]));
    input.addEventListener('cancel', () => finish(null));
    document.body.appendChild(input);
    input.click();
  });
};
