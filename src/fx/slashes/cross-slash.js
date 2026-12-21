import { sim, pop, wave, P, clamp, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Cross slash",
  desc: "Two straight cuts cross in an X; the crossing bursts into a white star and a ring.",
  tags: ["slashes","cross","slash","one-shot"],
  size: [150, 150],
  origin: [75, 120],
  duration: 0.9,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.volt, seed: 1 },
};

const cut = (p, C, q, dir) => {
  if (q <= 0 || q >= 1) return;
  const L = 50, h = ease.outCubic(clamp(q / 0.25)) * 2 - 1, tl = ease.inQuad(clamp((q - 0.2) / 0.8)) * 2 - 1;
  for (let s = tl; s <= h; s += 0.012) { const w = 5.5 * (1 - s * s) * (1 - q), x = s * L * dir, y = -48 + s * L * 0.8; for (let d = -w; d <= w; d += 0.7) p.px(x + d * 0.6 * dir, y - d * 0.75, Math.abs(d) < w * 0.45 ? WHITE : Math.abs(d) < w * 0.75 ? C[6] : C[4]); }
  p.glowLine(tl * L * dir, -48 + tl * L * 0.8, h * L * dir, -48 + h * L * 0.8, 14, C[5], 0.6 * (1 - q));
};
export const create = sim(meta, (S) => ({
  cues: [[0.22, () => { S.boom(0, -48, 76, 1); S.spray(P.SPARK, 40, 0, -48, [0, TAU], [90, 280], [0.2, 0.5], 0); S.spray(P.STAR, 8, 0, -48, [0, TAU], [30, 110], [0.3, 0.55], [WHITE, S.C[6]], [1, 3]); }]],
  draw(p, t) { cut(p, S.C, t / 0.42, 1); cut(p, S.C, (t - 0.13) / 0.42, -1); pop(p, 0, -48, 15, (t - 0.22) / 0.22, S.C); wave(p, 0, -48, 46, (t - 0.22) / 0.4, S.C, 1, 3); },
}));
