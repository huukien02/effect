import { UP, sim, wave, P, PF, fit, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Meteor shower",
  desc: "Small meteors rain down at a slant, one after another, each ending in a flash and a puff on the floor.",
  tags: ["cosmic","meteor","shower","one-shot"],
  size: [268, 190],
  origin: [136, 164],
  duration: 2.6,
  loop: false,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.fire, seed: 1 },
};

export const create = sim(meta, (S) => {
  const M = Array.from({ length: 10 }, (_, i) => ({ x: -96 + S.R.range(0, 148), at: i * 0.16 + S.R.range(0, 0.08), s: S.R.range(2.4, 5) })), T = 0.42, pos = (m, t) => { const u = (t - m.at) / T; return [m.x + 66 * (1 - u), -138 * (1 - u) - 2]; };
  return {
    tick() { for (const m of M) if (S.t > m.at && S.t < m.at + T) { const [x, y] = pos(m, S.t); if (S.R.chance(0.7)) S.ps.spawn(P.FIRE, x, y, S.R.range(-8, 8), -S.R.range(20, 60), S.R.range(0.18, 0.4), 0, m.s * S.R.range(0.5, 0.95)); if (S.R.chance(0.25)) S.ps.spawn(P.EMBER, x, y, S.R.range(-20, 20), -20, 0.5, S.C[6]); } },
    cues: M.map((m) => [m.at + T, () => { S.boom(m.x, -4, 22 + m.s * 5, 0.8, 0.3); S.spray(P.SPARK, 9, m.x, -2, [-Math.PI, 0], [60, 220], [0.2, 0.45], 0); S.spray(P.FIRE, 5, m.x, -3, [-Math.PI, 0], [20, 80], [0.25, 0.5], 0, [2, m.s], { flag: PF.SMOKES }); S.rocks(2, m.x, -2, [UP - 1, UP + 1], [70, 180], [1.4, 3], fit(PAL.stone, 6)); }]),
    draw(p, t) { for (const m of M) { if (t > m.at && t < m.at + T) { const [x, y] = pos(m, t), [a, b] = pos(m, t - 0.05); p.beam(a, b, x, y, m.s * 0.8, S.C[5]); p.circle(x, y, m.s, S.C[6]); p.circle(x, y, m.s * 0.6, WHITE); p.glow(x, y, m.s * 5, S.C[5], 0.6); } wave(p, m.x, 0, 14 + m.s * 5, (t - m.at - T) / 0.35, S.C, 0.22, 3); } },
  };
});
