import { fit, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Target mark",
  desc: "A red reticle locks over the target, its brackets turning and pinching in and out round a pulsing dot.",
  tags: ["status","target","mark","loop"],
  size: [70, 70],
  origin: [35, 62],
  duration: 1.6,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#2a0408","#5a0a14","#a01424","#e02838","#ff5a5a","#ff9a90","#ffd8d0","#ffffff"], seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.6, w = (t / D) * TAU, Y = -32, r = 18 + 2.5 * Math.sin(w * 2), rot = w / 4;
  p.glow(0, Y, 30, C[3], 0.25);
  for (let i = 0; i < 4; i++) { const a = rot + (i / 4) * TAU + Math.PI / 4; p.arc(0, Y, r, 2, a - 0.42, a + 0.42, C[4]); p.arc(0, Y, r - 1, 1, a - 0.4, a + 0.4, C[6]); }
  for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU, c = Math.cos(a), s = Math.sin(a); p.line(c * (r - 7), Y + s * (r - 7), c * (r + 3), Y + s * (r + 3), C[5]); }
  p.ring(0, Y, 7, 1, C[4], 0.7); const k = 0.5 + 0.5 * Math.sin(w * 4); p.circle(0, Y, 1.2 + k, WHITE); p.glow(0, Y, 8, C[4], 0.5 * k);
}
