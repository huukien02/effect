import { UP, sim, pop, wave, P, PF, clamp, smooth, PAL } from "../_kit.js";

export const meta = {
  name: "Lava bomb",
  desc: "A molten rock falls trailing fire and black smoke, and bursts on the floor in a splash of lava.",
  tags: ["lava","bomb","one-shot"],
  size: [232, 200],
  origin: [116, 164],
  duration: 2.3,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.lava, seed: 1 },
};

const HIT = 0.5;
export const create = sim(meta, (S) => {
  const { C, R, ps } = S, pos = (t) => [-62 * (1 - t / HIT), -146 * (1 - (t / HIT) ** 1.3) - 5];
  return {
    tick() { if (S.t < HIT) { const [x, y] = pos(S.t); for (let i = 0; i < 2; i++) ps.spawn(P.FIRE, x + R.range(-3, 3), y + R.range(-3, 3), R.range(-30, 0), R.range(-60, -10), R.range(0.25, 0.5), 0, R.range(3, 6), 0, R.chance(0.5) ? PF.SMOKES : 0); } },
    cues: [[HIT, () => { S.boom(0, -10, 96, 1, 0.5); S.rocks(14, 0, -3, [UP - 1.2, UP + 1.2], [90, 280], [2, 5], C.slice(0, 7)); S.spray(P.BRAND, 9, 0, -4, [UP - 1.1, UP + 1.1], [100, 240], [0.7, 1.1], 0); S.spray(P.FIRE, 26, 0, -4, [-Math.PI, 0], [30, 170], [0.35, 0.8], 0, [4, 8], { flag: PF.SMOKES }); S.spray(P.SPARK, 40, 0, -4, [-Math.PI, 0], [110, 320], [0.25, 0.6], 0); }]],
    draw(p, t) {
      if (t < HIT) { const [x, y] = pos(t); p.circle(x, y, 8, C[1]); p.shade(x - 7, y - 7, x + 7, y + 7, (px, py) => { const d = Math.hypot(px - x, py - y); if (d > 7) return; const n = Math.sin(px * 0.8 + t * 30) + Math.sin(py * 0.9 - t * 22); return n > 0.7 ? C[7] : n > 0 ? C[5] : C[2]; }); p.glow(x, y, 34, C[5], 0.6); }
      const u = t - HIT; pop(p, 0, -8, 17, u / 0.25, C); wave(p, 0, 0, 84, u / 0.5, C, 0.2, 5);
      const k = clamp(u / 0.15) * (1 - smooth(0.8, 1.6, u)); if (u > 0 && k > 0) p.ellipse(0, 1, 34 * k, 5 * k, (d) => (d > 0.85 ? C[2] : d > 0.55 ? C[4] : k > 0.6 ? C[6] : C[5])), p.glow(0, 0, 50, C[5], 0.4 * k);
    },
  };
});
