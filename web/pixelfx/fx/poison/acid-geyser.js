import { UP, sim, P, B, clamp, smooth, ease, WHITE, PAL, tileFbm } from "../_kit.js";

export const meta = {
  name: "Acid geyser",
  desc: "A jet of acid shoots up from the floor, folds over at the top and comes down in heavy drops.",
  tags: ["poison","acid","geyser","one-shot"],
  size: [130, 160],
  origin: [65, 138],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.poison, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R } = S, H = (t) => 100 * ease.outCubic(clamp((t - 0.12) / 0.25)) * (1 - ease.inQuad(clamp((t - 0.95) / 0.35)));
  return {
    cues: [[0.12, () => { S.boom(0, -20, 60, 0.7); S.spray(P.GRIT, 14, 0, -2, [UP - 1, UP + 1], [70, 190], [0.6, 1], C[4], [1, 2]); }]],
    tick() { const h = H(S.t); if (h > 20) { for (let i = 0; i < 2; i++) if (R.chance(0.7)) S.bits.add({ kind: B.DRIP, x: R.range(-5, 5), y: -h + R.range(0, 8), vx: R.range(-75, 75), vy: R.range(-90, 10), c: R.pick([C[5], C[6], C[7]]), life: 1.2 }); if (R.chance(0.2)) S.ps.spawn(P.VAPOUR, R.range(-14, 14), -h * R.next(), R.range(-12, 12), -12, 0.6, C[4], R.range(4, 7)); } },
    draw(p, t) {
      const h = H(t), w0 = smooth(0, 0.12, t) * (1 - smooth(1.4, 1.9, t)); p.ellipse(0, 0.5, 27 * w0, 4 * w0, (d) => (d > 0.88 ? C[2] : d > 0.7 ? C[6] : C[4])); p.glow(0, -h * 0.5, 40, C[5], 0.4 * w0);
      if (h > 2) p.shade(-18, -h - 6, 18, 0, (x, y) => { const v = -y / h, w = 6 + 2 * Math.sin(y * 0.16 + t * 30) + 7 * Math.max(0, v - 0.8) * 4 + 5 * Math.max(0, 0.15 - v) * 6; if (Math.abs(x) > w || v > 1 + 0.04 * Math.sin(x)) return; const e = Math.abs(x) / w, s = Math.sin(x * 1.4 + 3) * 0.5 + tileFbm(x / 3, y / 13 + t * 9, 0, 0, 2, 1); return e > 0.86 ? C[3] : v > 0.95 ? C[7] : s > 0.45 ? WHITE : s > 0.1 ? C[6] : s > -0.4 ? C[5] : C[4]; });
    },
  };
});
