import { motes, fit, TAU, rand } from "../_kit.js";

export const meta = {
  name: "Petal dance",
  desc: "Petals swirl round in a wide ring, thick and thin, near and far, with a breath of light in the middle.",
  tags: ["wind","petal","dance","loop"],
  size: [160, 130],
  origin: [80, 110],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#3a0f24","#78244a","#c04878","#f07aa4","#ffa8c6","#ffd4e4","#ffffff"], seed: 1 },
};

export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 3;
  if (back) p.glow(0, -44, 60, C[4], 0.28);
  for (let i = 0; i < 46; i++) {
    const turn = rand(i, 1) < 0.5 ? 1 : 2, a = rand(i, 2) * TAU + (t / D) * TAU * turn, r = 30 + 40 * rand(i, 3), z = Math.sin(a); if (z < 0 !== back) continue;
    const x = Math.cos(a) * r, y = -44 + (rand(i, 4) - 0.5) * 56 + z * r * 0.25 + Math.sin(a * 2 + i) * 5, f = Math.sin(((t / D) * TAU * 3 + i) * 1), s = (1.6 + 1.8 * rand(i, 5)) * (0.75 + 0.35 * z), g = a + f * 0.8;
    for (let d = -s; d <= s; d += 0.6) { const w = (1 - (d / s) ** 2) * s * 0.55 * Math.abs(f) + 0.5; for (let e = -w; e <= w; e += 0.6) p.px(x + Math.cos(g) * d - Math.sin(g) * e, y + Math.sin(g) * d + Math.cos(g) * e, back ? C[3] : e < -w * 0.3 ? C[7] : d > 0 ? C[5] : C[4]); }
  }
  if (!back) motes(p, t, D, 14, 5, 1, (r) => ({ x: r.range(-60, 60), y: -r.range(8, 84), vx: 12, vy: -6, kind: "star", s: 2, c: C[6] }));
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
