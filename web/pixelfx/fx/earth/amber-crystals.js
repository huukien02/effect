import { UP, sim, wave, P, clamp, smooth, bump, ease, TAU, WHITE, PAL, sparkle, crystal } from "../_kit.js";

export const meta = {
  name: "Amber crystals",
  desc: "A cluster of amber crystals bursts from the floor, glints, then shatters into falling shards.",
  tags: ["earth","amber","crystals","one-shot"],
  size: [160, 140],
  origin: [80, 116],
  duration: 2.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.gold, seed: 1 },
};

const END = 1.5;
export const create = sim(meta, (S) => {
  const { C, R } = S, X = [[0, 62, 17, 0], [-17, 44, 13, -9], [17, 48, 13, 10], [-31, 27, 10, -11], [32, 30, 10, 12], [-9, 30, 9, -3], [10, 26, 9, 4]].map((q, i) => ({ q, at: 0.05 + i * 0.035 }));
  return {
    cues: [[0.05, () => { S.boom(0, -20, 66, 0.8); S.spray(P.GRIT, 26, 0, -2, [UP - 1, UP + 1], [80, 240], [0.7, 1.2], [C[3], C[4]], [1, 2], { sx: 20 }); }], [END, () => { S.boom(0, -28, 74, 0.9); for (const { q: [x, h] } of X) for (let i = 0; i < h / 4; i++) S.bits.add({ x: x + R.range(-6, 6), y: -R.range(2, h), vx: R.range(-90, 90), vy: R.range(-180, 20), a: R.range(0, 6), va: R.range(-14, 14), s: R.range(2, 6), c: R.pick([C[5], C[6]]), bounce: 0.3, life: R.range(0.5, 0.85) }); S.spray(P.STAR, 12, 0, -28, [0, TAU], [20, 110], [0.3, 0.7], [WHITE, C[6]], [1, 3], { sx: 24, sy: 16 }); }]],
    back(p, t) { const k = smooth(0, 0.2, t) * (1 - smooth(END, END + 0.4, t)); p.glow(0, -8, 56, C[4], 0.45 * k); },
    draw(p, t) { if (t < END) for (const { q: [x, h, w, l], at } of [...X].reverse()) crystal(p, x, 0, h * ease.outBack(clamp((t - at) / 0.16)), w, l, C, { white: t - at < 0.05 || t > END - 0.04, glint: ((t - 0.5) * 1.5 + x * 0.01) }); if (t > 0.5 && t < END) sparkle(p, -4, -52, 5 * bump(t, 0.6, 0.95), WHITE, C[6]), sparkle(p, 18, -34, 4 * bump(t, 0.95, 1.3), WHITE, C[6]); wave(p, 0, 0, 64, (t - 0.04) / 0.45, C, 0.2, 4); },
  };
});
