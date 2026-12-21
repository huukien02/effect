import { sim, pop, ray, zap, P, smooth, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Thunder beam",
  desc: "A straight channel of lightning: a white bolt wrapped in thinner arcs that never sit still.",
  tags: ["beams","thunder","beam","one-shot"],
  size: [290, 130],
  origin: [42, 96],
  duration: 1.5,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.volt, seed: 1 },
};

export const create = sim(meta, (S) => ({
  tick() { if (S.t < 0.28) S.gather(0, -36, 40, [S.C[5], S.C[4]], 0.7); if (S.t > 0.32 && S.t < 1.1) { S.spray(P.SPARK, S.R.chance(0.5) ? 1 : 0, 204, -36, [1.9, 4.4], [70, 230], [0.2, 0.45], 0); if (S.R.chance(0.25)) S.lights.add(S.R.range(20, 200), -36, 40, S.C[4], 0.5, 0.12); } },
  cues: [[0.32, () => { S.boom(0, -36, 80, 1); S.boom(204, -36, 60, 0.8); }]],
  draw(p, t) { if (t < 0.32) { zap(p, 0, -36, 12 * Math.cos(t * 50), -36 + 14 * Math.sin(t * 50), t, S.C, 2, 0.9, 0.4); p.circle(0, -36, 6 * (t / 0.32), WHITE); p.glow(0, -36, 28, S.C[5], 0.7); return; } const k = 1 - smooth(1.05, 1.3, t); if (k <= 0) return; ray(p, 0, -36, 205, -36, 3.4, t, S.C, k, 1.8); for (let i = 0; i < 3; i++) zap(p, 0, -36, 205, -36, t + i * 0.017, S.C, i + 5, k, 0.1 + i * 0.035); p.circle(205, -36, 6 * k, WHITE); p.glow(205, -36, 36, S.C[5], 0.7 * k); pop(p, 0, -36, 15, (t - 0.32) / 0.2, S.C); },
}));
