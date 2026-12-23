import { UP, sim, P, PF, clamp, smooth, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Fire wall",
  desc: "A line of fire races along the floor and stands up into a roaring wall, then sinks back to embers.",
  tags: ["fire","wall","one-shot"],
  size: [250, 130],
  origin: [125, 118],
  duration: 2.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

export const create = sim(meta, (S) => {
  const F = (t) => -1.1 + 2.3 * ease.outQuad(clamp(t / 0.45)), H = (t) => smooth(0.05, 0.6, t) * (1 - smooth(1.6, 2.3, t));
  return {
    tick() { const t = S.t, h = H(t); { const fx = Math.min(100, F(t) * 100); if (fx > -100 && h > 0.02) for (let i = 0; i < 9; i++) { const x = S.R.range(-100, fx), edge = 1 - (Math.abs(x) / 104) ** 6; S.ps.spawn(P.FIRE, x, -2, S.R.range(-8, 8), -S.R.range(110, 210) * h * edge, S.R.range(0.35, 0.6), 0, S.R.range(4, 8) * (0.5 + 0.5 * h), 0, S.R.chance(0.04) ? PF.SMOKES : 0); } } if (t < 0.45) S.spray(P.SPARK, 2, F(t) * 100, -2, [UP - 0.6, UP + 0.6], [60, 200], [0.2, 0.4], 0); if (h > 0.2) { if (S.R.chance(0.6)) S.ps.spawn(P.EMBER, S.R.range(-100, 100), -S.R.range(20, 70) * h, S.R.range(-10, 10), -S.R.range(30, 70), S.R.range(0.5, 1), S.C[6]); if (S.R.chance(0.25)) S.ps.spawn(P.SMOKE, S.R.range(-90, 90), -70 * h, 0, -20, 1, S.C[2], S.R.range(5, 9)); } },
    back(p, t) { p.glow(0, -30, 120, S.C[4], 0.35 * Math.min(1, H(t) + (t < 0.45 ? 0.3 : 0))); },
    draw(p, t) {
      const f = F(t), h = H(t), C = S.C, k = 1 - smooth(1.9, 2.5, t);
      for (let x = -104; x < Math.min(104, f * 100); x++) { p.dot(x, 0, x > f * 100 - 8 ? WHITE : C[6], k); p.dot(x, -1, C[5], k * 0.8); }
    },
  };
});
