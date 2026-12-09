// v3.12.04 — Hasan (2026-10-24): a drawn bracket / frame line beside a text box (e.g. the dotted «[ ]» sides of
// «إضافة عنصر» (21)) grows down with its background instead of staying at the design height.
// Pure calculation: d = an SVG path of absolute M / L / C / Z commands (finish-object-vectors.js writes only these),
// every point below cutY moves down by dy (same units as d). Points above cutY stay, so corners keep their shape.
// Anything else (relative commands, H / V / A …) is returned unchanged.
export function stretchBuilderVectorPath(d, cutY, dy) {
  if (typeof d !== 'string' || !Number.isFinite(cutY) || !Number.isFinite(dy) || !dy) return d;
  if (/[^MLCZ0-9eE.,\s+-]/.test(d)) return d;
  const parts = d.trim().split(/(?=[MLCZ])/);
  return parts.map((part) => {
    const cmd = part[0];
    const nums = part.slice(1).trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (cmd === 'Z' || !nums.length || nums.length % 2 || nums.some((n) => !Number.isFinite(n))) return part.trim();
    for (let i = 1; i < nums.length; i += 2) if (nums[i] > cutY) nums[i] = Math.round((nums[i] + dy) * 100) / 100;
    return cmd + ' ' + nums.map((n) => n.toFixed(2)).join(' ');
  }).join(' ');
}
