import { UP, sim, pop, wave, P, PF, fit, ease, TAU, WHITE, PAL, band } from "../_kit.js";

export const meta = {
  name: "Ring blast",
  desc: "A blast throws a ring of fire out over the floor, flames running along its edge as it widens.",
  tags: ["explosions","ring","blast","one-shot"],
  size: [240, 158],
  origin: [120, 128],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.02, () => { S.boom(0, -12, 90, 1, 0.4); S.spray(P.SPARK, 40, 0, -8, [-Math.PI, 0], [100, 300], [0.25, 0.55], 0); S.spray(P.SMOKE, 10, 0, -10, [UP - 0.5, UP + 0.5], [30, 80], [0.8, 1.3], fit(PAL.smoke, 6)[2], [7, 12]); }]],
  tick() { const u = S.t / 0.7; if (u < 1) { const r = 10 + 90 * ease.outCubic(u); for (let i = 0; i < 4; i++) { const a = S.R.range(0, TAU); S.ps.spawn(P.FIRE, Math.cos(a) * r, Math.sin(a) * r * 0.22 - 2, Math.cos(a) * 30, -S.R.range(20, 60), S.R.range(0.2, 0.4), 0, S.R.range(3, 6) * (1 - u * 0.6), 0, S.R.chance(0.15) ? PF.SMOKES : 0); } } },
  draw(p, t) { pop(p, 0, -12, 20, t / 0.25, S.C); const u = t / 0.7; if (u < 1) band(p, 0, 0, 10 + 90 * ease.outCubic(u), 0.22, 4 * (1 - u) + 1, 1.2 - u, [S.C[3], S.C[5], S.C[6], WHITE]); wave(p, 0, 0, 104, (t - 0.1) / 0.6, S.C, 0.22, 3); },
}));
