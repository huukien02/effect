import { UP, sim, wave, cracks, drawCracks, P, smooth, PAL } from "../_kit.js";

export const meta = {
  name: "Rock burst",
  desc: "The floor heaves and blows open: rocks tumble out, dust rolls away on both sides and pebbles rain back down.",
  tags: ["earth","rock","burst","one-shot"],
  size: [200, 150],
  origin: [100, 122],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.earth, seed: 1 },
};

export const create = sim(meta, (S) => {
  const K = cracks(S.R, 9, 46);
  return {
    cues: [[0.12, () => { S.boom(0, -8, 60, 0.6, 0.3); S.rocks(16, 0, -2, [UP - 0.75, UP + 0.75], [120, 330], [2.5, 6]); S.spray(P.GRIT, 50, 0, -2, [UP - 1, UP + 1], [90, 330], [0.9, 1.6], [S.C[4], S.C[5], S.C[6]], [1, 2]); S.spray(P.DUST, 20, 0, -3, [-0.25, 0.05], [40, 190], [0.6, 1.2], [S.C[4], S.C[5]], [5, 10]); S.spray(P.DUST, 20, 0, -3, [Math.PI - 0.05, Math.PI + 0.25], [40, 190], [0.6, 1.2], [S.C[4], S.C[5]], [5, 10]); S.spray(P.SMOKE, 9, 0, -6, [UP - 0.5, UP + 0.5], [30, 90], [0.8, 1.5], S.C[4], [6, 11]); }]],
    back: (p, t) => drawCracks(p, K, t / 0.14, S.C, 0, 1 - smooth(1.4, 1.95, t)),
    draw(p, t) { if (t < 0.13) p.ellipse(0, 0, 18, 7 * (t / 0.13), S.C[3]); wave(p, 0, 0, 78, (t - 0.12) / 0.5, S.C, 0.18, 5); },
  };
});
