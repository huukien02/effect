import { sim, pop, wave, P, fit, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Vanish",
  desc: "A ninja's exit: a sharp crack, a burst of round smoke, and a few leaves settling when it clears.",
  tags: ["smoke","vanish","one-shot"],
  size: [150, 130],
  origin: [75, 106],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#2c2838","#4a4458","#6e687c","#98929f","#c2bcc6","#e4dfe6","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.03, () => { S.boom(0, -34, 60, 0.7, 0.2); S.spray(P.DUST, 40, 0, -32, [0, TAU], [30, 170], [0.5, 1.1], [S.C[4], S.C[5], S.C[6], S.C[7]], [6, 12], { sx: 8, sy: 16 }); S.spray(P.MOTE, 18, 0, -34, [0, TAU], [110, 260], [0.15, 0.3], WHITE, [0.7, 1.2]); }], [0.3, () => { const g = fit(PAL.leaf, 6); for (let i = 0; i < 8; i++) S.bits.add({ x: S.R.range(-30, 30), y: -S.R.range(30, 74), vx: S.R.range(-26, 26), vy: -10, a: S.R.range(0, 6), va: S.R.range(-6, 6), s: 4, c: S.R.pick([g[3], g[4]]), g: 0.05, drag: 1.2, life: S.R.range(0.9, 1.35) }); }]],
  draw(p, t) { pop(p, 0, -34, 18, t / 0.16, S.C); wave(p, 0, 0, 62, (t - 0.03) / 0.4, S.C, 0.2, 4); },
}));
