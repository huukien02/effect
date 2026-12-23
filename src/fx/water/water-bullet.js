import { sim, pop, wave, P, B, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Water bullet",
  desc: "A wobbling ball of water shoots to the right trailing spray and bursts into a splash of drops.",
  tags: ["water","bullet","one-shot"],
  size: [256, 100],
  origin: [34, 84],
  duration: 1.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.water, seed: 1 },
};

const HIT = 0.42, TX = 180;
export const create = sim(meta, (S) => {
  const { C, R } = S, X = (t) => TX * (t / HIT);
  return {
    tick() { if (S.t < HIT) { const x = X(S.t); S.ps.spawn(P.MOTE, x - 6, -36 + R.range(-4, 4), -R.range(20, 80), R.range(-20, 20), R.range(0.15, 0.3), R.pick([C[5], C[6], WHITE]), 1); if (R.chance(0.4)) S.bits.add({ kind: B.DRIP, x: x - 4, y: -34, vx: R.range(-20, 40), vy: R.range(-20, 20), c: C[5], life: 0.6 }); } },
    cues: [[HIT, () => { S.boom(TX, -36, 50, 0.7); for (let i = 0; i < 26; i++) { const a = Math.PI + R.range(-2.6, 2.6), v = R.range(60, 200); S.bits.add({ kind: B.DRIP, x: TX, y: -36, vx: Math.cos(a) * v * 0.7 - 20, vy: Math.sin(a) * v - 40, c: R.pick([C[5], C[6], WHITE]), life: 0.9 }); } S.spray(P.VAPOUR, 10, TX, -36, [0, TAU], [20, 80], [0.3, 0.6], C[6], [3, 6]); }]],
    draw(p, t) {
      if (t < HIT) { const x = X(t), w = Math.sin(t * 50); for (let j = 1; j < 6; j++) p.disc(x - j * 5, -36, 7 - j, C[5], 0.25); p.ellipse(x, -36, 8 + w, 7 - w, (d) => (d > 0.85 ? C[3] : d > 0.5 ? C[5] : C[6])); p.arc(x, -36, 5, 1.5, 3.6, 4.6, WHITE); p.glow(x, -36, 18, C[5], 0.4); }
      const u = t - HIT; pop(p, TX, -36, 14, u / 0.2, C); wave(p, TX, -36, 34, u / 0.4, C, 1, 3);
    },
  };
});
