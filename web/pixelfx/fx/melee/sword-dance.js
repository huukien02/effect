import { sim, pop, wave, crescent, P, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Sword dance",
  desc: "Six golden cuts spin round in a blur, one after another, and finish in a ring of light.",
  tags: ["melee","sword","dance","one-shot"],
  size: [170, 160],
  origin: [85, 144],
  duration: 1.5,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.gold, seed: 1 },
};

const N = 6;
export const create = sim(meta, (S) => ({
  cues: [...Array.from({ length: N }, (_, i) => [0.04 + i * 0.1, () => S.boom(Math.cos(i * 1.05) * 20, -60 + Math.sin(i * 1.05) * 20, 40, 0.6, 0.18)]), [0.7, () => { S.boom(0, -60, 90, 0.9); S.spray(P.MOTE, 40, 0, -60, [0, TAU], [80, 240], [0.25, 0.5], [WHITE, S.C[6], S.C[5]], [0.8, 1.5]); }]],
  draw(p, t) { for (let i = 0; i < N; i++) crescent(p, 0, -60, { r: 46 - (i % 2) * 6, w: 12, a0: i * 1.05 - 1.2, a1: i * 1.05 + 1.4, sy: 0.9, q: (t - i * 0.1) / 0.4, seed: i }, S.C); pop(p, 0, -60, 16, (t - 0.7) / 0.22, S.C); wave(p, 0, -60, 64, (t - 0.7) / 0.5, S.C, 1, 3); wave(p, 0, 0, 60, (t - 0.7) / 0.5, S.C, 0.22, 3); },
}));
