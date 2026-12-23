import { sim, wave, zap, P, fit, smooth, PAL } from "../_kit.js";

export const meta = {
  name: "Lightning rain",
  desc: "A storm overhead sends bolt after bolt into the floor, each leaving a flash, sparks and a scorch mark.",
  tags: ["lightning","rain","one-shot"],
  size: [240, 200],
  origin: [120, 190],
  duration: 2.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.electric, seed: 1 },
};

const BL = [[-60, 0.15], [30, 0.4], [-20, 0.62], [70, 0.8], [-85, 1.0], [5, 1.2]];
export const create = sim(meta, (S) => ({
  cues: BL.map(([x, at]) => [at, () => { S.boom(x, -10, 60, 1, 0.3); S.spray(P.SPARK, 20, x, -2, [-Math.PI, 0], [80, 260], [0.2, 0.5], 0); S.spray(P.DUST, 5, x, -3, [-Math.PI, 0], [20, 70], [0.4, 0.8], fit(PAL.stone, 6)[3], [4, 7], { flat: 0.4 }); }]),
  back(p, t) { p.glow(0, -185, 120, S.C[3], 0.35 * (1 - smooth(1.5, 2.2, t))); for (const [x, at] of BL) { const u = t - at; if (u > 0) p.ellipse(x, 0, 9, 2, S.C[1], 0.8 * (1 - smooth(0.6, 1.1, u))), p.ellipse(x, 0, 5 * Math.exp(-u * 3), 1.2, S.C[6]); } },
  draw(p, t) { for (const [x, at] of BL) { const u = t - at; wave(p, x, 0, 26, u / 0.35, S.C, 0.22, 3); if (u < -0.08 || u > 0.22) continue; if (u < 0) { zap(p, x + 10, -188, x + 4, -188 + 120 * (u + 0.08) / 0.08, t, S.C, at * 10, 0.6, 0.25); continue; } const k = 1 - u / 0.22; zap(p, x + 10, -188, x, 0, Math.floor(u * 30) / 30, S.C, at * 10 + 1, k, 0.22); p.glow(x, -2, 30, S.C[5], 0.7 * k); } },
}));
