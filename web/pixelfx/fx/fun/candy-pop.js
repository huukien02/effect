import { sim, P, fit, scale, ease, TAU, WHITE, PAL, ngon } from "../_kit.js";

export const meta = {
  name: "Candy pop",
  desc: "A match goes off: candies burst out in all colors with a chunky ring and sugar stars.",
  tags: ["fun","candy","pop","one-shot"],
  size: [130, 130],
  origin: [65, 65],
  duration: 1.1,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.candy, seed: 1 },
};

export const create = sim(meta, (S) => {
  const K = fit(meta.options.palette, 7), C = S.C, R = S.R; S.ps.ground = S.bits.ground = () => Infinity;
  const q = Array.from({ length: 16 }, (_, i) => ({ a: (i / 16) * TAU + R.range(-0.15, 0.15), v: R.range(26, 56), c: C[i % 7], s: R.range(3, 5.5), k: i % 3, w: R.range(-7, 7) }));
  return {
    cues: [[0.02, () => { S.lights.add(0, 0, 62, WHITE, 0.8, 0.25); S.spray(P.MOTE, 30, 0, 0, [0, TAU], [70, 230], [0.2, 0.5], [...K, WHITE], [0.8, 1.6]); S.spray(P.STAR, 12, 0, 0, [0, TAU], [30, 130], [0.3, 0.7], [...K, WHITE], [1, 3]); }]],
    draw(p, t) { const u = t / 0.32; if (u < 1) for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU, r = 8 + 40 * ease.outCubic(u); p.circle(Math.cos(a) * r, Math.sin(a) * r, 2.6 * (1 - u), C[i % 7]); } if (t < 0.07) p.circle(0, 0, 14, WHITE); for (const b of q) { const k = t / 0.95; if (k >= 1) continue; const d = b.v * ease.outCubic(k), x = Math.cos(b.a) * d, y = Math.sin(b.a) * d + 14 * k * k, s = b.s * Math.min(1, (1 - k) * 3), g = b.w * k; if (b.k === 0) p.circle(x, y, s + 1, scale(b.c, 0.45)), p.circle(x, y, s, b.c); else p.poly(ngon(x, y, s + 1.6, b.k === 1 ? 4 : 6, g), scale(b.c, 0.45)), p.poly(ngon(x, y, s + 0.4, b.k === 1 ? 4 : 6, g), b.c); if (s > 2) p.px(x - s * 0.4, y - s * 0.4, WHITE), p.px(x - s * 0.4 + 1, y - s * 0.4, WHITE); } },
  };
});
