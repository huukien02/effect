import { UP, sim, P, B, clamp, smooth, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Venom spit",
  desc: "A glob of venom flies to the right wobbling, trailing drips, and splats into a hissing puddle.",
  tags: ["poison","venom","spit","one-shot"],
  size: [230, 110],
  origin: [30, 86],
  duration: 1.7,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.poison, seed: 1 },
};

const HIT = 0.5, TX = 140, at = (t) => { const u = t / HIT; return [TX * u, -34 - 70 * u * (1 - u) + 32 * u]; };
export const create = sim(meta, (S) => {
  const { C, R } = S;
  return {
    tick() { if (S.t < HIT) { const [x, y] = at(S.t); if (R.chance(0.4)) S.bits.add({ kind: B.DRIP, x: x - 5, y, vx: R.range(0, 50), vy: R.range(-20, 30), c: C[5], life: 0.7, g: 0.6 }); if (R.chance(0.3)) S.ps.spawn(P.VAPOUR, x - 6, y, 10, -8, 0.4, C[4], 3); } else if (S.t < 1.3 && R.chance(0.22)) S.ps.spawn(P.VAPOUR, TX + R.range(-18, 18), -2, 0, -R.range(15, 40), R.range(0.4, 0.8), R.pick([C[4], C[5]]), R.range(3, 6)); },
    cues: [[HIT, () => { S.boom(TX, -5, 46, 0.7); for (let i = 0; i < 22; i++) S.bits.add({ kind: B.DRIP, x: TX, y: -4, vx: R.range(-110, 130), vy: R.range(-230, -50), c: R.pick([C[5], C[6]]), life: 1 }); S.spray(P.SPARK, 12, TX, -4, [UP - 1, UP + 1], [60, 170], [0.2, 0.4], 0); }]],
    draw(p, t) {
      if (t < HIT) { const [x, y] = at(t), w = Math.sin(t * 45) * 1.1; for (let j = 5; j > 0; j--) { const [a, b] = at(Math.max(0, t - j * 0.022)); p.circle(a, b, 5.2 - j * 0.8, C[4]); } p.ellipse(x, y, 7 + w, 6 - w, C[2]); p.ellipse(x, y, 6 + w, 5 - w, C[5]); p.ellipse(x + 1, y - 1, 3.5, 2.6, C[6]); p.px(x + 2, y - 3, WHITE); p.px(x + 3, y - 3, WHITE); p.glow(x, y, 20, C[5], 0.45); }
      const u = t - HIT, k = ease.outBack(clamp(u / 0.14)) * (1 - smooth(0.75, 1.15, u)); if (u > 0 && k > 0) { p.ellipse(TX, 0.5, 24 * k, 4 * k, (d) => (d > 0.88 ? C[2] : d > 0.7 ? C[6] : C[4])); for (let i = 0; i < 5; i++) { const q = (u * 2.2 + i * 0.37) % 1; p.ring(TX - 16 + i * 8, -q * 2, 3 * q * k + 0.5, 1, q > 0.8 ? C[7] : C[6]); } p.glow(TX, -2, 34, C[5], 0.3 * k); }
    },
  };
});
