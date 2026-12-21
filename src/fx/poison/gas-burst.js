import { sim, wave, P, bump, PAL } from "../_kit.js";

export const meta = {
  name: "Gas burst",
  desc: "A canister's worth of gas: it hisses out low, billows into a thick green cloud and slowly thins away.",
  tags: ["poison","gas","burst","one-shot"],
  size: [190, 140],
  origin: [95, 114],
  duration: 3,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.poison, seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.01, () => { S.boom(0, -8, 46, 0.7, 0.25); S.spray(P.SPARK, 16, 0, -6, [-Math.PI, 0], [80, 230], [0.2, 0.4], 0); }]],
  tick() { if (S.t < 0.9) { const k = 1 - S.t / 1.1; for (let i = 0; i < (S.t < 0.2 ? 2 : 1); i++) S.ps.spawn(P.VAPOUR, 0, -6, S.R.range(-170, 170) * k, -S.R.range(10, 130) * k, S.R.range(1.1, 1.9), S.R.pick([S.C[3], S.C[4], S.C[4], S.C[5]]), S.R.range(8, 16)); } if (S.t < 1.8 && S.R.chance(0.12)) S.ps.spawn(P.EMBER, S.R.range(-46, 46), -S.R.range(8, 46), 0, -8, S.R.range(0.5, 0.9), S.C[6]); },
  back(p, t) { p.glow(0, -26, 78, S.C[4], 0.35 * bump(t, 0, 2.6)); },
  draw(p, t) { wave(p, 0, 0, 74, t / 0.6, S.C, 0.2, 4); },
}));
