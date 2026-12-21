import { sim, pop, wave, P, clamp, smooth, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Mana restore",
  desc: "Blue drops spiral in from the floor and fill the body with light; it ends on a clear chime of sparkles.",
  tags: ["buff","mana","restore","one-shot"],
  size: [120, 140],
  origin: [60, 118],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.water, seed: 1 },
};

export const create = sim(meta, (S) => {
  const N = 14, C = S.C;
  return {
    cues: [[1.05, () => { S.boom(0, -46, 74, 0.9); S.spray(P.STAR, 14, 0, -46, [0, TAU], [20, 110], [0.35, 0.65], [WHITE, C[6], C[5]], [1, 4]); S.spray(P.MOTE, 22, 0, -46, [0, TAU], [60, 180], [0.25, 0.5], [C[6], WHITE], [0.8, 1.4]); }]],
    draw(p, t) {
      const g = smooth(0.2, 1, t) * (1 - smooth(1.05, 1.4, t)); p.glow(0, -46, 50, C[4], 0.55 * g); for (let i = 0; i < 3; i++) wave(p, 0, 0, 44, ((t - i * 0.3) / 0.7), C, 0.22, 3);
      for (let i = 0; i < N; i++) { const u = clamp((t - i * 0.045) / 0.62); if (u <= 0 || u >= 1) continue; const e = ease.inOutQuad(u); for (let j = 4; j >= 0; j--) { const q = Math.max(0, e - j * 0.025), a = ((i * 5) % N / N) * TAU + q * 5, r = 48 * (1 - q), x = Math.cos(a) * r, y = Math.sin(a) * r * 0.3 - 46 * q * q; if (j) p.dot(x, y, C[4], 1 - j / 6); else { p.circle(x, y, 2.4, C[5]); p.px(x, y - 3, C[5]); p.px(x - 1, y - 1, WHITE); p.glow(x, y, 9, C[5], 0.5); } } }
      pop(p, 0, -46, 13, (t - 1.05) / 0.25, C); wave(p, 0, -46, 44, (t - 1.05) / 0.45, C, 1, 3);
    },
  };
});
