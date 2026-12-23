import { sim, pop, wave, circleOnFloor, P, smooth, lerp, ease, TAU, WHITE, PAL, band, rand } from "../_kit.js";

export const meta = {
  name: "Glyph stamp",
  desc: "A magic seal drops out of the air and slams flat onto the floor, flaring into a turning circle with rays of light.",
  tags: ["arcane","glyph","stamp","one-shot"],
  size: [170, 160],
  origin: [85, 136],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.arcane, seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.45, () => { S.boom(0, -6, 90, 1, 0.4); S.spray(P.MOTE, 40, 0, -4, [-Math.PI, 0], [60, 200], [0.25, 0.5], [WHITE, S.C[6], S.C[5]], [0.8, 1.5], { flat: 0.3 }); S.spray(P.STAR, 10, 0, -4, [-Math.PI, 0], [20, 80], [0.4, 0.7], [WHITE, S.C[6]], [1, 3], { flat: 0.3 }); }]],
  draw(p, t) {
    const C = S.C, k = 1 - smooth(1.1, 1.55, t);
    if (t < 0.45) { const u = ease.inCubic(t / 0.45), y = -90 * (1 - u), sy = lerp(1, 0.26, u); band(p, 0, y, 30 + 22 * u, sy, 2, 0.4 + 0.6 * (t / 0.45), [C[3], C[4], C[6], WHITE]); band(p, 0, y, 20 + 16 * u, sy, 1, 0.8, [C[3], C[4], C[6], WHITE]); p.glow(0, y, 40, C[5], 0.4); return; }
    circleOnFloor(p, 0, 0, 56, (t - 0.45) * 0.3, C, k, 7, TAU);
    const g = Math.exp(-(t - 0.45) * 4); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, x = Math.cos(a) * 44, y = Math.sin(a) * 44 * 0.26; p.line(x, y, x, y - (20 + 30 * rand(i, 3)) * (0.3 + g), C[6], (u) => (1 - u) * k * 0.9); }
    pop(p, 0, -4, 18, (t - 0.45) / 0.22, C); wave(p, 0, 0, 74, (t - 0.45) / 0.5, C, 0.26, 4);
  },
}));
