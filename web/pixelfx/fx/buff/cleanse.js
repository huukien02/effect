import { sim, P, hex, clamp, TAU, WHITE, PAL, band } from "../_kit.js";

export const meta = {
  name: "Cleanse",
  desc: "A bright ring sweeps up through the body, and dark specks burst off it into sparkles.",
  tags: ["buff","cleanse","one-shot"],
  size: [124, 146],
  origin: [62, 120],
  duration: 1.5,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.cyber, seed: 1 },
};

export const create = sim(meta, (S) => ({
  tick() { const y = -96 * clamp((S.t - 0.1) / 0.75); if (S.t > 0.1 && S.t < 0.85) { const a = S.R.range(0, TAU), x = Math.cos(a) * 28; S.ps.spawn(P.MOTE, x, y, Math.cos(a) * S.R.range(30, 100), -S.R.range(0, 40), S.R.range(0.2, 0.4), hex("#5a2a6a"), 1.4); if (S.R.chance(0.5)) S.ps.spawn(P.STAR, x, y, Math.cos(a) * 30, -10, S.R.range(0.3, 0.55), S.R.pick([WHITE, S.C[6]]), S.R.range(1, 3)); } },
  cues: [[0.86, () => { S.boom(0, -96, 40, 0.8); S.spray(P.STAR, 9, 0, -92, [-Math.PI, 0], [20, 80], [0.3, 0.55], [WHITE, S.C[6]], [1, 3]); }]],
  back: (p, t) => half(p, t, S.C, true),
  draw: (p, t) => half(p, t, S.C, false),
}));
function half(p, t, C, back) {
  const u = (t - 0.1) / 0.75, keep = (g) => (Math.sin(g) < 0) === back; if (u < 0 || u > 1.15) return; const y = -96 * Math.min(1, u), k = Math.min(1, u * 8, (1.15 - u) * 6);
  for (let j = 0; j < 5; j++) band(p, 0, y + j * 5, 30 - j, 0.25, j ? 1 : 4, k * (j ? 0.55 - j * 0.1 : 1.2), [C[3], C[4], C[5], C[7]], keep, !j); if (!back) p.glow(0, y, 44, C[5], 0.5 * k);
}
