import { motes, fit, hex, TAU, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Grass wave",
  desc: "A patch of tall grass sways as gusts of wind roll across it, with specks of pollen drifting over the tips.",
  tags: ["nature","grass","wave","loop"],
  size: [204, 60],
  origin: [102, 52],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.leaf, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 3, w = (t / D) * TAU;
  for (let i = 0; i < 150; i++) { const x0 = -92 + rand(i, 1) * 184, h = 10 + 18 * rand(i, 2) * (1 - (Math.abs(x0) / 100) ** 3), bend = (Math.sin(x0 * 0.05 - w * 2) * 0.5 + 0.5) ** 3 * 9 + Math.sin(w * 3 + i) * 0.8 + 1.5, dk = rand(i, 3);
    for (let s = 0; s <= 1; s += 1 / h) { const x = x0 + bend * s * s, y = -h * s * (1 - 0.15 * (bend / 10) * s); p.px(x, y, s < 0.35 ? C[dk < 0.5 ? 1 : 2] : s < 0.75 ? C[dk < 0.5 ? 3 : 4] : C[dk < 0.3 ? 5 : 6]); } }
  motes(p, t, D, 12, 4, 1.4, (r) => ({ x: r.range(-90, 60), y: -r.range(10, 34), vx: r.range(10, 30), vy: -r.range(0, 6), sway: 3, c: hex("#fff2a0") }));
}
