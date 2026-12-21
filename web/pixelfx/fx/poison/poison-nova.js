import { sim, pop, wave, P, B, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Poison nova",
  desc: "A bubbling green blast: a toxic ring rolls out over the floor, thick gas follows, droplets sizzle where they fall.",
  tags: ["poison","nova","one-shot"],
  size: [200, 140],
  origin: [100, 112],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.poison, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C } = S;
  return {
    tick() { if (S.t < 0.22) S.gather(0, -26, 56, [C[6], C[5]], 0.6); },
    cues: [[0.25, () => { S.boom(0, -24, 84, 0.9); S.spray(P.VAPOUR, 34, 0, -16, [-Math.PI, 0], [40, 230], [0.7, 1.5], [C[3], C[4], C[5]], [7, 14], { flat: 0.4 }); S.spray(P.SPARK, 34, 0, -24, [0, TAU], [90, 270], [0.25, 0.6], 0); S.spray(P.EMBER, 18, 0, -20, [-Math.PI, 0], [20, 120], [0.7, 1.4], C[6]); for (let i = 0; i < 16; i++) S.bits.add({ kind: B.DRIP, x: 0, y: -24, vx: S.R.range(-150, 150), vy: S.R.range(-260, -80), c: C[6], life: 1.2 }); }]],
    draw(p, t) { if (t < 0.25) { const r = 9 * (t / 0.25); p.circle(0, -26, r + 1, C[3]); p.circle(0, -26, r, C[5]); p.circle(-r * 0.3, -26 - r * 0.3, r * 0.35, WHITE); p.glow(0, -26, 30, C[5], 0.5); } pop(p, 0, -24, 15, (t - 0.25) / 0.22, C); wave(p, 0, 0, 88, (t - 0.25) / 0.6, C, 0.22, 7); wave(p, 0, -24, 50, (t - 0.25) / 0.4, C, 1, 3); },
  };
});
