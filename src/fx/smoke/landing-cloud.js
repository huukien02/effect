import { UP, sim, wave, P, PAL } from "../_kit.js";

export const meta = {
  name: "Landing cloud",
  desc: "Something heavy comes down: a thick rolling wall of dust runs out both ways and curls up at the ends.",
  tags: ["smoke","landing","cloud","one-shot"],
  size: [230, 90],
  origin: [115, 68],
  duration: 1.5,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.dust, seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0, () => { S.lights.add(0, -4, 50, S.C[7], 0.45, 0.18); for (const a of [0, Math.PI]) { S.spray(P.DUST, 26, 0, -4, [a - 0.14, a + 0.14], [60, 330], [0.6, 1.3], [S.C[4], S.C[5], S.C[6]], [5, 11], { sy: 3 }); S.spray(P.SMOKE, 8, 0, -6, [a - 0.2, a + 0.2], [70, 200], [0.7, 1.3], S.C[5], [6, 10], { up: 10 }); } S.rocks(8, 0, -2, [UP - 1, UP + 1], [70, 200], [1.5, 3.5]); S.spray(P.GRIT, 24, 0, -2, [-Math.PI, 0], [80, 230], [0.5, 1], S.C[6], [1, 2]); }]],
  draw: (p, t) => { wave(p, 0, 0, 104, t / 0.55, S.C, 0.14, 6); wave(p, 0, 0, 70, (t - 0.1) / 0.5, S.C, 0.14, 3); },
}));
