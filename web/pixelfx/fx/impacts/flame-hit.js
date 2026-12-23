import { sim, pop, wave, crescent, P, PF, TAU, PAL } from "../_kit.js";

export const meta = {
  name: "Flame hit",
  desc: "A burning blow: a white pop, a hot arc and a spray of flame and embers thrown forward.",
  tags: ["impacts","flame","hit","one-shot"],
  size: [150, 110],
  origin: [55, 90],
  duration: 0.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.01, () => { S.boom(0, -34, 70, 1, 0.3); S.spray(P.FIRE, 22, 0, -34, [-0.9, 0.9], [60, 200], [0.18, 0.4], 0, [3, 6]); S.spray(P.FIRE, 8, 0, -34, [0, TAU], [20, 70], [0.2, 0.4], 0, [4, 7], { flag: PF.SMOKES }); S.spray(P.SPARK, 24, 0, -34, [-1.2, 1.2], [120, 300], [0.15, 0.4], 0); S.spray(P.EMBER, 12, 0, -34, [-1.5, 1.5], [40, 140], [0.4, 0.7], S.C[6]); }]],
  draw(p, t) { pop(p, 0, -34, 18, t / 0.2, S.C); wave(p, 0, -34, 36, t / 0.35, S.C, 1, 3); crescent(p, -14, -34, { r: 30, w: 9, a0: -1.1, a1: 1.1, q: t / 0.35 }, S.C); },
}));
