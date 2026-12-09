window.QNA = window.QNA || {};

// v3.11.10 — may a new-post alarm switch THIS editor to the Amir X template by itself?
// v3.11.11 — NO, on every page, the admin's included (Hasan 2026-10-17). The first notification
// only ANNOUNCES the new post. The editor makes the post by itself and saves it in أرشيف
// المنشورات; the second notification («🤖 تغريدة الأمير — في أرشيف المنشورات», with ✏️ فتح
// للمراجعة) is where it is reviewed / edited. Kept as a function so the listener's wiring stays
// one place to change if Hasan ever wants it back.
window.QNA.shouldAutoOpenAmirXAlert = function shouldAutoOpenAmirXAlert() {
  return false;
};
