import { sim, wave, P, clamp, smooth, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Blood drain",
  desc: "Streams of blood are pulled out of the target on the right and wind into a pulsing heart of light on the left.",
  tags: ["blood","drain","one-shot"],
  size: [200, 110],
  origin: [50, 86],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.blood, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C } = S, F = Array.from({ length: 7 }, (_, i) => ({ y: (i - 3) * 7, b: (i % 2 ? 1 : -1) * (8 + i * 3), ph: i * 0.07 }));
  return {
    cues: [[0.03, () => S.lights.add(118, -40, 34, C[5], 0.7, 0.3)], [1.35, () => { S.boom(0, -40, 60, 0.9); S.spray(P.STAR, 10, 0, -40, [0, TAU], [20, 80], [0.3, 0.5], [WHITE, C[6]], [1, 3]); }]],
    tick() { if (S.t < 1.1 && S.R.chance(0.35)) S.spray(P.MOTE, 1, 118, -40, [2.4, 3.9], [30, 120], [0.3, 0.5], [C[5], C[4]], [0.8, 1.4], { sy: 18 }); },
    draw(p, t) {
      for (const f of F) { const h = clamp((t - f.ph) / 0.45), tl = clamp((t - 0.85 - f.ph) / 0.45); for (let q = tl; q < h; q += 0.006) { const x = 118 * (1 - q), y = -40 + f.y * (1 - q) + f.b * Math.sin(q * Math.PI) + 2.5 * Math.sin(q * 16 - t * 18 + f.ph * 40) * Math.sin(q * Math.PI), pulse = Math.sin(q * 22 - t * 26 + f.ph * 30) > 0.35; p.px(x, y, pulse ? C[6] : C[4]); p.px(x, y + 1, pulse ? C[5] : C[2]); if (pulse) p.light(x, y, C[5], 0.3); } }
      const k = smooth(0.35, 0.6, t) * (1 - smooth(1.35, 1.75, t)), r = 6 * k * (1 + 0.18 * Math.sin(t * 17)); if (k > 0) p.circle(0, -40, r + 2, C[3]), p.circle(0, -40, r, C[5]), p.circle(0, -40, r * 0.5, WHITE), p.glow(0, -40, 34, C[5], 0.6 * k); wave(p, 0, -40, 34, (t - 1.35) / 0.35, C, 1, 3);
    },
  };
});
