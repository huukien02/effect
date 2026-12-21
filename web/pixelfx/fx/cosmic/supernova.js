import { sim, pop, wave, P, hex, smooth, ease, TAU, WHITE, tileFbm } from "../_kit.js";

export const meta = {
  name: "Supernova",
  desc: "A star shrinks, goes silent, and blows: a white flash, a ragged shell of gas, and dust that keeps glowing.",
  tags: ["cosmic","supernova","one-shot"],
  size: [210, 210],
  origin: [105, 105],
  duration: 2.8,
  loop: false,
  fps: 30,
  bg: "dark",
  options: { palette: ["#1a0a2e","#4a1660","#a02878","#f05070","#ff9a5a","#ffd890","#fff6e0","#ffffff"], seed: 1 },
};

const GO = 0.6;
export const create = sim(meta, (S) => {
  const { C } = S;
  S.ps.ground = S.bits.ground = () => Infinity;
  return {
    tick() { if (S.t < GO - 0.1) { const a = S.R.range(0, TAU), q = S.R.range(30, 62), T = 0.2, v = (q * 3) / (Math.exp(3 * T) - 1); S.ps.spawn(P.STREAK, Math.cos(a) * q, Math.sin(a) * q, -Math.cos(a) * v, -Math.sin(a) * v, T, C[6]); } },
    cues: [[GO, () => { S.boom(0, 0, 104, 1, 0.9); S.spray(P.MOTE, 90, 0, 0, [0, TAU], [70, 340], [0.4, 1], [WHITE, C[6], C[5], C[4]], [0.8, 1.8]); S.spray(P.VAPOUR, 44, 0, 0, [0, TAU], [60, 250], [0.9, 1.9], [C[2], C[3], C[4]], [8, 15]); S.spray(P.STAR, 26, 0, 0, [0, TAU], [40, 240], [0.8, 1.8], [WHITE, C[6], hex("#8ad8ff")], [1, 3]); }]],
    draw(p, t) {
      if (t < GO) { const u = t / GO, r = (15 - 12 * ease.inCubic(u)) * (1 + 0.06 * Math.sin(t * 50)); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + t; p.line(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a) * r * (1.5 + 0.2 * Math.sin(t * 30 + i)), Math.sin(a) * r * 1.5, C[5]); } p.circle(0, 0, r + 1.5, C[4]); p.circle(0, 0, r, C[6]); p.circle(0, 0, r * 0.65, WHITE); p.glow(0, 0, r * 3.4, C[5], 0.8); return; }
      const u = (t - GO) / 1.5; if (u < 1) { const r = 12 + 80 * ease.outCubic(u); for (let a = 0; a < TAU; a += 0.6 / r) { const n = tileFbm((a / TAU) * 14, t * 1.4, 14, 0, 4, 2), rr = r * (1 + n * 0.16), w = 7 * (1 - u) * (0.6 + n) + 1; for (let d = 0; d < w; d++) p.dot(Math.cos(a) * (rr - d), Math.sin(a) * (rr - d), d < 1 ? (u < 0.4 ? WHITE : C[6]) : d < w * 0.5 ? C[5] : C[3], (1 - u) * 1.5 * (1 - (d / w) * 0.5)); } p.glowRing(0, 0, r, 14, C[4], 0.6 * (1 - u)); }
      pop(p, 0, 0, 34, (t - GO) / 0.35, C); wave(p, 0, 0, 98, (t - GO) / 0.55, C, 1, 3); const k = 1 - smooth(0.6, 2, t - GO); if (k > 0) p.circle(0, 0, 3 * k, WHITE), p.glow(0, 0, 40, C[4], 0.5 * k);
    },
  };
});
