import { UP, sim, P, PF, clamp, smooth, PAL, tileFbm } from "../_kit.js";

export const meta = {
  name: "Lava wave",
  desc: "A wave of molten rock rolls to the right along the floor, crest curling, throwing sparks and leaving a glowing track.",
  tags: ["lava","wave","one-shot"],
  size: [260, 120],
  origin: [50, 92],
  duration: 1.9,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.lava, seed: 1 },
};

export const create = sim(meta, (S) => {
  const X = (t) => -10 + 170 * clamp(t / 1.25), H = (t) => 40 * smooth(0, 0.25, t) * (1 - smooth(1.05, 1.45, t));
  return {
    tick() { const t = S.t; if (t > 0.08 && t < 1.25) { const x = X(t); S.spray(P.SPARK, S.R.chance(0.5) ? 1 : 0, x + 12, -H(t), [UP - 0.4, 0], [60, 190], [0.2, 0.5], 0); if (S.R.chance(0.6)) S.ps.spawn(P.FIRE, x - S.R.range(0, 34), -H(t) * S.R.range(0.2, 0.8), S.R.range(-20, 20), -S.R.range(10, 50), S.R.range(0.25, 0.55), 0, S.R.range(2, 4.5), 0, S.R.chance(0.3) ? PF.SMOKES : 0); if (S.R.chance(0.3)) S.lights.add(x, -14, 40, S.C[5], 0.35, 0.25); } },
    draw(p, t) {
      const x0 = X(t), h = H(t), C = S.C, out = 1 - smooth(1.2, 1.85, t);
      for (let x = -14; x < x0; x++) { const k = clamp(1 - (x0 - x) / 150) * out; p.dot(x, 0, k > 0.7 ? C[6] : k > 0.4 ? C[5] : C[3], k * 1.4); p.dot(x, 1, C[3], k); }
      if (h > 2) p.shade(x0 - 52, -h - 8, x0 + 22, 1, (x, y) => {
        const u = (x - x0) / 48, v = -y / h, lip = 14 * Math.max(0, v - 0.35) ** 1.3, prof = x < x0 + 4 + lip ? 1 - ((x0 + 4 + lip - x) / 52) ** 1.4 : 0;
        const top = prof + 0.05 * Math.sin(x * 0.3 + t * 14); if (v > top || v < 0) return; if (x > x0 - 3 + 6 * (1 - v) && v < 0.62 && v > 0.12 && x < x0 + 9) return C[2];
        const n = tileFbm(x / 9 - t * 4, y / 6 + v * 2, 0, 0, 3, 2); return v > top - 0.09 ? C[7] : v > top - 0.2 ? C[6] : n > 0.3 ? C[2] : n > 0.1 ? C[3] : n > -0.15 ? C[4] : C[5];
      });
    },
  };
});
