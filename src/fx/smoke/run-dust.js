import { sim, P, PAL } from "../_kit.js";

export const meta = {
  name: "Run dust",
  desc: "A kick of dust from a running step, thrown back and up.",
  tags: ["smoke","run","dust","one-shot"],
  size: [84, 56],
  origin: [62, 46],
  duration: 0.55,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.dust, seed: 1 },
};

export const create = sim(meta, (S) => ({ cues: [[0, () => { S.spray(P.DUST, 15, 0, -3, [Math.PI - 0.1, Math.PI + 0.7], [40, 300], [0.28, 0.52], [S.C[5], S.C[6], S.C[7]], [2.5, 5.5]); S.spray(P.GRIT, 7, 0, -2, [Math.PI + 0.3, Math.PI + 1.2], [40, 130], [0.3, 0.5], S.C[6], [1, 1]); }]] }));
