import { UP, sim, P, bump, WHITE } from "../_kit.js";

export const meta = {
  name: "Scatter laser",
  desc: "Five thin lasers fan out one by one, each leaving a burning spot and a wisp where it lands.",
  tags: ["beams","scatter","laser","one-shot"],
  size: [250, 222],
  origin: [48, 190],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#1f0416","#56082c","#a80f3c","#f0284c","#ff6a70","#ffb0a8","#fff0ea","#ffffff"], seed: 1 },
};

const A = [-0.62, -0.36, -0.1, 0.16, 0.42];
export const create = sim(meta, (S) => ({
  cues: A.map((a, i) => [0.1 + i * 0.12, () => { const x = Math.cos(a) * 160, y = Math.min(-2, -62 + Math.sin(a) * 160); S.boom(0, -62, 40, 0.7, 0.18); S.boom(x, y, 34, 0.8, 0.3); S.spray(P.SPARK, 14, x, y, [2, 4.3], [60, 210], [0.2, 0.45], 0); S.spray(P.SMOKE, 3, x, y, [UP - 0.4, UP + 0.4], [10, 30], [0.5, 0.8], S.C[2], [3, 5]); }]),
  draw(p, t) { A.forEach((a, i) => { const u = (t - 0.1 - i * 0.12) / 0.32; if (u <= 0 || u >= 1) return; const f = Math.sin(a) * 160 > 60 ? 60 / Math.sin(a) : 160, x = Math.cos(a) * f, y = -62 + Math.sin(a) * f, w = 3.2 * (1 - u); p.beam(0, -62, x, y, w + 1.6, S.C[4], 1.2 - u); p.beam(0, -62, x, y, w, u < 0.35 ? WHITE : S.C[6]); p.glowLine(0, -62, x, y, 13, S.C[4], 0.7 * (1 - u)); p.circle(x, y, 4 * (1 - u), WHITE); }); p.circle(0, -62, 5 * bump(t, 0, 0.85), WHITE, t < 0.85 ? 1 : 0); p.glow(0, -62, 26, S.C[4], 0.6 * bump(t, 0, 0.9)); },
}));
