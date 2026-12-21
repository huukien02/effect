import { fit, TAU, PAL, band, cycle, rand } from "../_kit.js";

export const meta = {
  name: "Blood rain",
  desc: "A dark red cloud pours down rain that pools and ripples beneath it.",
  tags: ["blood","rain","loop"],
  size: [140, 150],
  origin: [70, 130],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.blood, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2, w = (t / D) * TAU;
  p.ellipse(0, 0.5, 48, 4.5, (d) => (d > 0.92 ? C[1] : d > 0.78 ? C[4] : C[2])); p.glow(0, -104, 60, C[4], 0.3); p.glow(0, -2, 50, C[3], 0.35);
  cycle(t, D, 84, 6, 0.8, (age, L, r) => { const x = r.range(-42, 42), T = 0.42; if (age < T) { const y = -98 + 98 * (age / T); p.line(x, y - 8, x, y, (u) => (u > 0.7 ? C[6] : C[4])); } else { const k = (age - T) / (L - T); band(p, x, 0.5, 1 + 7 * k, 0.22, 1.2, 1 - k, [C[2], C[3], C[5], C[6]]); if (k < 0.4) p.px(x - 3, -5 * Math.sin(k * 7.8), C[5]), p.px(x + 3, -4 * Math.sin(k * 7.8), C[5]); } });
  for (let i = 0; i < 15; i++) { const x = -44 + i * 6.3, r = 9 + 5 * rand(i, 3) + Math.sin(w + i * 2) * 1.2, y = -106 + 7 * rand(i, 5); p.circle(x, y, r, C[1]); }
  for (let i = 0; i < 15; i++) { const x = -44 + i * 6.3, r = 9 + 5 * rand(i, 3) + Math.sin(w + i * 2) * 1.2, y = -106 + 7 * rand(i, 5); p.circle(x - 1, y - 2, r - 3, C[2]); p.circle(x - 2, y - 4, r - 6, C[3]); if (i % 3 === 0) p.arc(x - 2, y - 4, r - 5.5, 1, 3.6, 5, C[5]); }
}
