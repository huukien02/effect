import { UP, sim, P, clamp, smooth, ease, TAU, WHITE, band } from "../_kit.js";

export const meta = {
  name: "Slow down",
  desc: "Time drags: rings sink round the target and a clock's hand crawls to a stop.",
  tags: ["buff","slow","down","one-shot"],
  size: [120, 140],
  origin: [60, 116],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#0e0c2a","#1e1c5c","#3a3a9c","#6464d0","#9898f0","#ccd0ff","#f0f2ff","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.05, () => S.lights.add(0, -50, 60, S.C[5], 0.7, 0.4)]],
  tick() { if (S.t < 1.2 && S.R.chance(0.4)) S.ps.spawn(P.MOTE, S.R.range(-34, 34), -S.R.range(50, 100), 0, S.R.range(20, 60), S.R.range(0.4, 0.8), S.R.pick([S.C[5], S.C[6]]), 0.8); },
  draw(p, t) {
    const a = smooth(0, 0.15, t) * (1 - smooth(1.4, 1.75, t)), C = S.C; if (a <= 0) return;
    for (let i = 0; i < 4; i++) { const u = clamp((t - i * 0.2) / 0.9); if (u > 0 && u < 1) band(p, 0, -100 + 100 * ease.outQuad(u), 36, 0.22, 2, Math.sin(u * Math.PI) * 1.2, [C[3], C[4], C[5], C[6]]); }
    p.ring(0, -58, 21, 2, C[6], a); p.disc(0, -58, 19, C[2], 0.5 * a); for (let i = 0; i < 12; i++) { const g = (i / 12) * TAU; p.line(Math.cos(g) * (i % 3 ? 16 : 14), -58 + Math.sin(g) * (i % 3 ? 16 : 14), Math.cos(g) * 17, -58 + Math.sin(g) * 17, C[7], a); }
    const h = UP + 5 * (1 - Math.exp(-2.6 * t)); p.line(0, -58, Math.cos(h) * 13, -58 + Math.sin(h) * 13, WHITE, a); p.line(0, -58, Math.cos(h * 0.2 - 1) * 8, -58 + Math.sin(h * 0.2 - 1) * 8, C[6], a); p.circle(0, -58, 1.6, WHITE, a); p.glow(0, -58, 40, C[5], 0.45 * a);
  },
}));
