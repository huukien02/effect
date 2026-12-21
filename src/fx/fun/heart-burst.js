import { sim, pop, wave, P, mix, clamp, ease, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Heart burst",
  desc: "One big heart thumps twice and bursts into a flock of little hearts that float up.",
  tags: ["fun","heart","burst","one-shot"],
  size: [150, 154],
  origin: [75, 126],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#4a0a24","#8c1440","#d82860","#ff5a8a","#ff94b4","#ffc8d8","#fff0f4","#ffffff"], seed: 1 },
};

const GO = 0.6;
export const create = sim(meta, (S) => {
  const { C, R } = S, L = Array.from({ length: 18 }, (_, i) => ({ a: i * 2.4, v: R.range(20, 46), s: R.range(2.5, 5.5), up: R.range(14, 34), ph: R.range(0, 6), life: R.range(0.7, 1.1) }));
  const heart = (p, x, y, s, c, hi, a = 1) => p.shade(x - s * 1.3, y - s * 1.3, x + s * 1.3, y + s * 1.3, (px, py) => { const u = (px - x) / s, v = -(py - y) / s + 0.15, f = (u * u + v * v - 1) ** 3 - 1.6 * u * u * v ** 3; if (f > 0) return; p.dot(px, py, hi && Math.hypot((u + 0.52) * 1.2, v - 0.52) < 0.24 ? hi : u - v > 0.55 ? mix(c, C[1], 0.35) : c, a); });
  return {
    cues: [[GO, () => { S.boom(0, -50, 80, 0.9); S.spray(P.MOTE, 34, 0, -50, [0, TAU], [80, 240], [0.2, 0.5], [WHITE, C[5], C[4]], [0.8, 1.5]); S.spray(P.STAR, 9, 0, -50, [0, TAU], [30, 110], [0.35, 0.7], [WHITE, C[5]], [1, 3]); }]],
    draw(p, t) {
      if (t < GO) { const b = Math.max(0, Math.sin(t * 21)) * 0.16, s = 17 * ease.outBack(clamp(t / 0.16)) * (1 + b); heart(p, 0, -50, s + 1.6, C[1]); heart(p, 0, -50, s, C[3], WHITE); p.glow(0, -50, 44, C[3], 0.4 + b * 2); return; }
      const u = t - GO; pop(p, 0, -50, 16, u / 0.22, C); wave(p, 0, -50, 52, u / 0.45, C, 1, 3);
      for (const h of L) { const k = u / h.life; if (k >= 1) continue; const d = h.v * ease.outCubic(k), x = Math.cos(h.a) * d + Math.sin(u * 5 + h.ph) * 3 * k, y = -50 + Math.sin(h.a) * d - h.up * k; heart(p, x, y, h.s * Math.min(1, (1 - k) * 3), k < 0.12 ? WHITE : C[3], C[6]); p.glow(x, y, h.s * 2.5, C[3], 0.35 * (1 - k)); }
    },
  };
});
