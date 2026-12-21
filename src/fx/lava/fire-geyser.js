import { UP, sim, wave, P, PF, fit, clamp, smooth, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Fire geyser",
  desc: "A line of three vents goes off in turn, each a tall jet of flame with a hot white base.",
  tags: ["lava","fire","geyser","one-shot"],
  size: [210, 170],
  origin: [105, 146],
  duration: 2.2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

const V = [[-52, 0.1], [0, 0.42], [52, 0.74]];
export const create = sim(meta, (S) => ({
  cues: V.map(([x, at]) => [at, () => { S.boom(x, -20, 62, 0.8, 0.35); S.spray(P.GRIT, 12, x, -2, [UP - 0.9, UP + 0.9], [80, 220], [0.6, 1], fit(PAL.stone, 6)[3], [1, 2]); }]),
  tick() { for (const [x, at] of V) { const u = S.t - at; if (u > 0 && u < 0.6) for (let i = 0; i < 2; i++) S.ps.spawn(P.FIRE, x + S.R.range(-4, 4), -4, S.R.range(-15, 15), -S.R.range(200, 420) * (1 - u), S.R.range(0.3, 0.55), 0, S.R.range(3, 6.5), 0, S.R.chance(0.2) ? PF.SMOKES : 0); if (u > 0 && u < 0.8 && S.R.chance(0.2)) S.ps.spawn(P.EMBER, x, -30, S.R.range(-40, 40), -S.R.range(20, 90), S.R.range(0.5, 1), S.C[6]); } },
  draw(p, t) { for (const [x, at] of V) { const k = clamp((t - at + 0.1) / 0.1) * (1 - smooth(at + 0.5, at + 0.9, t)); if (k <= 0) continue; p.glow(x, -30, 44, S.C[5], 0.4 * k); p.ellipse(x, 0, 10 * k, 2.4 * k, (d) => (d > 0.7 ? S.C[4] : WHITE)); wave(p, x, 0, 30, (t - at) / 0.35, S.C, 0.22, 3); } },
}));
