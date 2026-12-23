import { flames, fit, TAU, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Ember swirl",
  desc: "Embers spiral up out of a small fire in a slow column, sweeping round in front and behind.",
  tags: ["fire","ember","swirl","loop"],
  size: [110, 150],
  origin: [55, 140],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 2.4;
  if (back) p.glow(0, -40, 52, C[4], 0.35);
  for (let i = 0; i < 40; i++) {
    const ph = (t / D + i / 40) % 1, sp = 0.7 + 0.3 * rand(i, 1), a = ph * TAU * 2 + i * 2.4, z = Math.sin(a); if ((z < 0) !== back) continue;
    const k = Math.min(1, ph * 8, (1 - ph) * 4);
    for (let j = 0; j < 4; j++) { const q = Math.max(0, ph - j * 0.012), b = q * TAU * 2 + i * 2.4; p.dot(Math.cos(b) * (6 + 26 * q * sp), -6 - q * 124, j ? C[5] : k > 0.6 ? C[7] : C[6], k * (1 - j / 4) * (back ? 0.6 : 1)); }
    if (!back) p.glow(Math.cos(a) * (6 + 26 * ph * sp), -6 - ph * 124, 5, C[5], 0.3 * k);
  }
  if (!back) flames(p, t, D, { w: 26, h: 26, C, seed: 7 });
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
