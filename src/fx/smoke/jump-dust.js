import { UP, sim, wave, P, PAL } from "../_kit.js";

export const meta = {
  name: "Jump dust",
  desc: "Dust pushed out flat to both sides, with a short column where the feet left the floor.",
  tags: ["smoke","jump","dust","one-shot"],
  size: [120, 60],
  origin: [60, 46],
  duration: 0.7,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.dust, seed: 1 },
};

export const create = sim(meta, (S) => ({ cues: [[0, () => { for (const a of [0, Math.PI]) S.spray(P.DUST, 11, 0, -3, [a - 0.16, a + 0.16], [40, 170], [0.3, 0.6], [S.C[5], S.C[6], S.C[7]], [3, 5.5]); S.spray(P.DUST, 6, 0, -4, [UP - 0.3, UP + 0.3], [30, 100], [0.3, 0.5], S.C[7], [2, 4]); S.spray(P.GRIT, 10, 0, -2, [-Math.PI, 0], [50, 140], [0.35, 0.6], S.C[6], [1, 1]); }]], draw: (p, t) => wave(p, 0, 0, 44, t / 0.35, S.C, 0.18, 2) }));
