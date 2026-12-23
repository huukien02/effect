import { UP, sim, pop, wave, P, PF, fit, TAU, PAL } from "../_kit.js";

export const meta = {
  name: "Chain explosion",
  desc: "Five blasts go off one after another along the floor, each bigger than the last, throwing rocks and smoke.",
  tags: ["explosions","chain","explosion","one-shot"],
  size: [304, 166],
  origin: [152, 150],
  duration: 2.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

const BL = [[-100, 0.05, 0.7], [-54, 0.25, 0.85], [-8, 0.45, 1], [40, 0.65, 1.15], [92, 0.85, 1.3]];
export const create = sim(meta, (S) => ({
  cues: BL.map(([x, at, s]) => [at, () => { S.boom(x, -16 * s, 60 * s, 1, 0.35); S.spray(P.FIRE, Math.round(16 * s), x, -10 * s, [0, TAU], [30, 120 * s], [0.3, 0.65], 0, [4 * s, 8 * s], { flag: PF.SMOKES, flat: 0.8 }); S.spray(P.SPARK, Math.round(20 * s), x, -10, [-Math.PI, 0], [100, 280], [0.25, 0.6], 0); S.rocks(Math.round(5 * s), x, -2, [UP - 1, UP + 1], [80, 220], [1.5, 3.5], fit(PAL.stone, 6)); S.spray(P.SMOKE, 6, x, -14 * s, [UP - 0.6, UP + 0.6], [20, 60], [0.8, 1.3], fit(PAL.smoke, 6)[2], [6, 10]); }]),
  draw(p, t) { for (const [x, at, s] of BL) { pop(p, x, -14 * s, 16 * s, (t - at) / 0.2, S.C); wave(p, x, 0, 40 * s, (t - at) / 0.45, S.C, 0.2, 4); } },
}));
