import { fit, clamp, PAL, cycle, tileFbm } from "../_kit.js";

export const meta = {
  name: "Sandstorm",
  desc: "Banks of dust roll across from the left with streaks of sand whipping through them.",
  tags: ["weather","sandstorm","loop"],
  size: [240, 120],
  origin: [120, 110],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.dust, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 3, u = t / D;
  for (let y = -110; y < 0; y += 2) for (let x = -120; x < 120; x += 2) { const n = tileFbm(x / 40 - u * 6, y / 16, 6, 0, 5, 3), k = clamp((n + 0.1) * 1.6); if (k < 0.06) continue; p.rect(x, y, 2, 2, n > 0.4 ? C[6] : n > 0.2 ? C[5] : C[4], k * 0.45); }
  cycle(t, D, 70, 3, 0.5, (age, L, r) => { const y = -r.range(2, 105) + age * 6, x = -150 + r.range(0, 200) + age * 380, l = r.range(4, 12), a = 0.7 * Math.min(1, (L - age) * 6, age * 8); if (x > -120 && x - l < 119) p.line(Math.max(-120, x - l), y, Math.min(119, x), y, r.chance(0.3) ? C[7] : C[6], a); });
}
