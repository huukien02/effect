import { sim, wave, P, clamp, ease, TAU, WHITE, PAL, rand, star } from "../_kit.js";

export const meta = {
  name: "Punch impact",
  desc: "A heavy punch lands: speed lines burst outward round a white star, with a ring snapping out behind them.",
  tags: ["impacts","punch","impact","one-shot"],
  size: [130, 120],
  origin: [65, 90],
  duration: 0.7,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.volt, seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.01, () => { S.boom(0, -34, 60, 1, 0.2); S.spray(P.SPARK, 18, 0, -34, [0, TAU], [120, 260], [0.15, 0.3], 0); }]],
  draw(p, t) {
    const C = S.C, u = t / 0.35;
    if (u < 1) for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU + rand(i, 1) * 0.3, r0 = 10 + 36 * ease.outCubic(u), r1 = r0 + (14 + 12 * rand(i, 2)) * (1 - u); p.beam(Math.cos(a) * r0, -34 + Math.sin(a) * r0, Math.cos(a) * r1, -34 + Math.sin(a) * r1, 1.6 * (1 - u) + 0.5, i % 3 ? C[6] : WHITE); }
    const k = ease.outBack(clamp(t / 0.06), 3) * (1 - clamp((t - 0.1) / 0.15)); if (k > 0) { p.poly(star(0, -34, 9 * k, 22 * k, 8, 0.2), C[4]); p.poly(star(0, -34, 6 * k, 15 * k, 8, 0.2), WHITE); }
    wave(p, 0, -34, 40, t / 0.35, C, 1, 3); wave(p, 0, -34, 30, (t - 0.06) / 0.35, C, 0.4, 2);
  },
}));
