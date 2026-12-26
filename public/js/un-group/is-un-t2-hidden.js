// v3.14.103 — Doha Forum Amir «إخفاء التمهيدي» (Hasan, 2026-12-05): true when this post is drawn WITHOUT the T2.
// Only templates whose meta opts in with `t2Toggle: true` follow the editor's t2Hide setting (other templates keep
// their T2 whatever that setting says). `meta.noT2` = a template that never has a T2.
export function isUnT2Hidden(meta, values = {}) {
  if (!meta) return false;
  if (meta.noT2) return true;
  const v = values && values.t2Hide;
  return Boolean(meta.t2Toggle) && (v === true || v === 1 || v === '1' || v === 'true');
}
