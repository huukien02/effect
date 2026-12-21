import { motes, fit, TAU, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Rock shield",
  desc: "Chunks of stone circle at waist height, passing in front and behind, dust trailing off them.",
  tags: ["earth","rock","shield","loop"],
  size: [130, 120],
  origin: [65, 100],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.earth, seed: 1 },
};

const N = 7;
export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 2.4;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU + (t / D) * TAU, s = Math.sin(a); if (s < 0 !== back) continue;
    const x = Math.cos(a) * 44, y = -34 + s * 12 + Math.sin(a * 2 + i * 0) * 3, r = (5 + 3 * rand(i, 2)) * (0.85 + 0.15 * s), rot = a * 2;
    for (let j = 1; j < 7; j++) { const b = a - j * 0.07; p.disc(Math.cos(b) * 44, -34 + Math.sin(b) * 12 + Math.sin(b * 2) * 3 + 2, r * (1 - j / 9), C[4], 0.13); }
    p.shade(x - r - 2, y - r - 2, x + r + 2, y + r + 2, (px, py) => {
      const dx = px - x, dy = py - y, g = Math.atan2(dy, dx), d = Math.hypot(dx, dy), q = r * (0.88 + 0.14 * Math.cos(3 * (g - rot)) + 0.06 * Math.cos(5 * (g + i))); if (d > q + 1) return;
      const l = (-dx * 0.5 - dy * 0.85) / r; return d > q ? C[0] : l > 0.5 ? C[7] : l > 0.1 ? C[5] : l > -0.4 ? C[4] : C[2];
    });
  }
  if (!back) motes(p, t, D, 16, 5, 0.9, (r) => ({ x: r.range(-46, 46), y: r.range(-34, -20), vy: r.range(10, 26), c: C[5] }));
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
