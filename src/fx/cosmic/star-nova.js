import { sim, pop, wave, P, clamp, smooth, ease, TAU, WHITE, PAL, star } from "../_kit.js";

export const meta = {
  name: "Star nova",
  desc: "A ring of stars gathers, spins into one and bursts into a shower of five-pointed stars.",
  tags: ["cosmic","star","nova","one-shot"],
  size: [180, 180],
  origin: [90, 90],
  duration: 1.9,
  loop: false,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.volt, seed: 1 },
};

const GO = 0.65;
export const create = sim(meta, (S) => {
  const { C, R } = S, st = Array.from({ length: 16 }, (_, i) => ({ a: (i / 16) * TAU + R.range(-0.1, 0.1), v: R.range(52, 82), s: R.range(3.5, 7.5), w: R.range(-6, 6) })); S.ps.ground = () => Infinity;
  const five = (p, x, y, r, rot, c, e) => { p.poly(star(x, y, (r + 1.3) * 0.5, r + 1.3, 5, rot), e); p.poly(star(x, y, r * 0.48, r, 5, rot), c); };
  return {
    cues: [[GO, () => { S.boom(0, 0, 90, 1, 0.5); S.spray(P.MOTE, 50, 0, 0, [0, TAU], [100, 320], [0.25, 0.6], [WHITE, C[5], C[4]], [0.8, 1.5]); S.spray(P.STAR, 16, 0, 0, [0, TAU], [30, 180], [0.5, 1.1], [WHITE, C[5]], [1, 3]); }]],
    draw(p, t) {
      if (t < GO) { const u = t / GO, r = 46 * (1 - ease.inCubic(u)); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + u * u * 9; for (let j = 5; j > 0; j--) p.dot(Math.cos(a - j * 0.09) * r, Math.sin(a - j * 0.09) * r, C[4], 1 - j / 6); five(p, Math.cos(a) * r, Math.sin(a) * r, 4.5, a * 2, C[6], C[3]); p.glow(Math.cos(a) * r, Math.sin(a) * r, 13, C[4], 0.45); } return; }
      const u = clamp((t - GO) / 1.05); pop(p, 0, 0, 24, (t - GO) / 0.25, C); wave(p, 0, 0, 76, (t - GO) / 0.5, C, 1, 4);
      if (u < 1) for (const q of st) { const d = q.v * ease.outCubic(u), k = 1 - smooth(0.6, 1, u); five(p, Math.cos(q.a) * d, Math.sin(q.a) * d, q.s * k, q.a + q.w * u, u < 0.15 ? WHITE : C[5], C[2]); p.glow(Math.cos(q.a) * d, Math.sin(q.a) * d, q.s * 2.4, C[4], 0.45 * k); }
    },
  };
});
