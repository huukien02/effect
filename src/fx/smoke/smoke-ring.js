import { UP, sim, P, clamp, smooth, ease, TAU, PAL } from "../_kit.js";

export const meta = {
  name: "Smoke ring",
  desc: "One fat ring of smoke puffs out and drifts up, rolling over itself until it frays.",
  tags: ["smoke","ring","one-shot"],
  size: [130, 150],
  origin: [65, 126],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.smoke, seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0, () => S.spray(P.SMOKE, 6, 0, -6, [UP - 0.3, UP + 0.3], [20, 60], [0.5, 0.9], S.C[5], [3, 6])]],
  draw(p, t) { const e = ease.outCubic(clamp(t / 1.6)), r = 6 + 34 * e, y = -10 - 82 * e, k = Math.min(1, t * 8) * (1 - smooth(0.9, 1.75, t)); for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, z = Math.sin(a), s = (6.5 + 2.4 * Math.sin(i * 2.4)) * (0.7 + 0.6 * e), roll = t * 6 + i; p.disc(Math.cos(a) * r + Math.cos(roll) * 1.4, y + z * r * 0.3 + Math.sin(roll) * 1.4, s, z < 0 ? S.C[4] : S.C[6], 0.34 * k); if (z > -0.2) p.disc(Math.cos(a) * r - s * 0.25, y + z * r * 0.3 - s * 0.35, s * 0.5, S.C[7], 0.35 * k); } },
}));
