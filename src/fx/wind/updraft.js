import { motes, fit, WHITE, band } from "../_kit.js";

export const meta = {
  name: "Updraft",
  desc: "Air spirals straight up from a ring on the floor, thin white ribbons climbing round each other.",
  tags: ["wind","updraft","loop"],
  size: [110, 160],
  origin: [55, 140],
  duration: 1.6,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#14262a","#274a50","#44777c","#74abab","#a9d6d2","#dcf4f0","#ffffff"], seed: 1 },
};

export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 1.6;
  for (let i = 0; i < 5; i++) {
    const ph = (((t / D + i / 5) % 1) + 1) % 1;
    for (let s = 0; s < 1; s += 0.008) { const v = ph * 1.35 - s * 0.35; if (v < 0 || v > 1) continue; const a = v * 9 + i * 1.257 * 2, r = 30 - 12 * v + 3 * Math.sin(v * 6 + i), z = Math.sin(a); if (z < 0 !== back) continue; const k = (1 - s) * Math.min(1, (1 - v) * 4, v * 8); p.dot(Math.cos(a) * r, -v * 122 + z * 5, back ? C[4] : s < 0.25 ? WHITE : C[6], k * 1.3); if (s < 0.02) p.glow(Math.cos(a) * r, -v * 122, 9, C[5], 0.4); }
  }
  for (let j = 0; j < 2; j++) { const q = (t / D + j / 2) % 1; band(p, 0, 0, 8 + 30 * q, 0.2, 2, Math.sin(q * Math.PI) * 0.9, [C[2], C[4], C[5], C[6]], (g) => (Math.sin(g) < 0) === back); }
  if (!back) motes(p, t, D, 18, 3, 0.9, (r) => ({ x: r.range(-26, 26), y: -r.range(0, 50), vy: -r.range(50, 85), kind: "rise", s: r.range(3, 7), c: C[6] }));
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
