import { fit, TAU, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Nature aura",
  desc: "Leaves ride two green ribbons that wind up from a patch of sprouting grass.",
  tags: ["aura","nature","loop"],
  size: [130, 140],
  origin: [65, 118],
  duration: 2.6,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.leaf, seed: 1 },
};

export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 2.6;
  if (back) { p.glow(0, -30, 60, C[5], 0.3); for (let i = 0; i < 40; i++) { const x = -44 + i * 2.25, h = (4 + 7 * rand(i, 2)) * (1 - Math.abs(x) / 60), s = Math.sin((t / D) * TAU + i * 0.6) * 1.6; p.line(x, 0, x + s, -h, i % 3 ? C[3] : C[5]); } }
  for (let i = 0; i < 2; i++) for (let v = 0; v < 1; v += 0.005) { const a = v * 8 + i * Math.PI - (t / D) * TAU, z = Math.sin(a); if (z < 0 !== back) continue; const r = 34 - 10 * v, k = Math.min(1, v * 8, (1 - v) * 4) * (0.65 + 0.35 * Math.sin(v * 20 - (t / D) * TAU * 2)); p.dot(Math.cos(a) * r, -v * 96 + z * 6, back ? C[3] : C[7], k); p.dot(Math.cos(a) * r, -v * 96 + z * 6 + 1, back ? C[2] : C[5], k); }
  for (let i = 0; i < 14; i++) { const v = (((i / 14 + t / D) % 1) + 1) % 1, a = v * 8 + (i % 2) * Math.PI - (t / D) * TAU, z = Math.sin(a); if (z < 0 !== back) continue; const r = 37 - 10 * v, x = Math.cos(a) * r, y = -v * 96 + z * 6, k = Math.min(1, v * 9, (1 - v) * 6), g = a * 2 + i; if (k < 0.3) continue; for (let d = -3; d <= 3; d += 0.7) { const w = 1.5 * (1 - (d / 3) ** 2); p.px(x + Math.cos(g) * d - Math.sin(g) * w, y + Math.sin(g) * d + Math.cos(g) * w, C[6]); p.px(x + Math.cos(g) * d, y + Math.sin(g) * d, C[4]); p.px(x + Math.cos(g) * d + Math.sin(g) * w, y + Math.sin(g) * d - Math.cos(g) * w, C[5]); } }
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
