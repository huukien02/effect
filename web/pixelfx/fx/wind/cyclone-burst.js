import { sim, pop, wave, P, clamp, ease, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Cyclone burst",
  desc: "A spinning disc of wind blades winds up, then flies apart in every direction.",
  tags: ["wind","cyclone","burst","one-shot"],
  size: [204, 180],
  origin: [102, 146],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#0e2a24","#1a4a40","#2f7a66","#58b498","#94e0c4","#cdf8e4","#ffffff"], seed: 1 },
};

const GO = 0.75, Y = -58;
export const create = sim(meta, (S) => ({
  tick() { if (S.t < GO - 0.05) S.gather(0, Y, 70, [S.C[6], S.C[5]], 0.45); },
  cues: [[GO, () => { S.boom(0, Y, 96, 0.9, 0.4); S.spray(P.MOTE, 60, 0, Y, [0, TAU], [120, 330], [0.25, 0.55], [WHITE, S.C[6], S.C[5]], [0.8, 1.8]); }]],
  draw(p, t) {
    const n = 6, w = clamp(t / GO), spin = t * t * 16, fly_ = t > GO ? ease.outQuad(clamp((t - GO) / 0.5)) : 0, k = 1 - fly_;
    if (k > 0) for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + (t < GO ? spin : GO * GO * 16 + (t - GO) * 3), r = t < GO ? 10 + 20 * w : 30 + 62 * fly_, len = 1.25 * w;
      for (let s = 0; s < 1; s += 0.02) { const b = a - s * len, q = r - s * (6 + 14 * w) * (t < GO ? 1 : 0.5), th = 9 * w * Math.sin(Math.PI * (1 - s) * 0.95) * k; for (let d = 0; d <= th; d += 0.8) p.dot(Math.cos(b) * (q + d), Y + Math.sin(b) * (q + d) * 0.92, d > th - 1.2 ? WHITE : s < 0.4 ? S.C[6] : S.C[4], (1.25 - s) * k + 0.05); }
      p.glow(Math.cos(a) * r, Y + Math.sin(a) * r, 14, S.C[5], 0.35 * w * k);
    }
    wave(p, 0, Y, 84, (t - GO) / 0.5, S.C, 1, 4); pop(p, 0, Y, 16, (t - GO) / 0.22, S.C); wave(p, 0, 0, 70, (t - GO) / 0.5, S.C, 0.2, 3);
  },
}));
