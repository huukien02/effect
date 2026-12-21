import { sim, pop, crescent, P, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Triple slash",
  desc: "Three quick crescents at different tilts, each a beat after the last, the third the biggest.",
  tags: ["slashes","triple","slash","one-shot"],
  size: [190, 160],
  origin: [88, 126],
  duration: 1.2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.neon, seed: 1 },
};

const A = [{ r: 42, w: 11, a0: -2.4, a1: 0.7, sy: 0.6, rot: -0.35, at: 0 }, { r: 44, w: 11, a0: 0.8, a1: -2.3, sy: 0.62, rot: 0.3, at: 0.18 }, { r: 60, w: 17, a0: -2.8, a1: 0.9, sy: 0.7, rot: -0.1, at: 0.42 }];
export const create = sim(meta, (S) => ({
  cues: A.map((a, i) => [a.at + 0.06, () => { S.boom(32, -44, 46 + i * 18, 0.7 + i * 0.12, 0.3); S.spray(P.MOTE, 9 + i * 9, 36, -44, [-1.6, 1.2], [60, 190 + i * 40], [0.2, 0.5], [WHITE, S.C[6], S.C[5]], [0.8, 1.6], { sx: 8, sy: 18 }); }]),
  draw(p, t) { for (const a of A) crescent(p, 0, -42, { ...a, q: (t - a.at) / 0.5 }, S.C); pop(p, 46, -44, 13, (t - 0.47) / 0.2, S.C); },
}));
