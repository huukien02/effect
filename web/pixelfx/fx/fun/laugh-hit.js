import { sim, P, clamp, ease, TAU, WHITE, PAL, star } from "../_kit.js";

export const meta = {
  name: "Comic bonk",
  desc: "A cartoon bonk: a yellow burst star, wobble lines, and three little stars that hop away.",
  tags: ["fun","laugh","hit","one-shot"],
  size: [130, 110],
  origin: [65, 74],
  duration: 1,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.volt, seed: 1 },
};

export const create = sim(meta, (S) => {
  const C = S.C;
  return {
    cues: [[0.02, () => { S.lights.add(0, -20, 60, C[5], 0.8, 0.25); S.spray(P.SPARK, 12, 0, -20, [0, TAU], [80, 200], [0.2, 0.4], 0); }]],
    draw(p, t) {
      const k = ease.outBack(clamp(t / 0.1), 3) * (1 - ease.inBack(clamp((t - 0.4) / 0.2))); if (k > 0.05) { const r = -0.12 + 0.1 * Math.sin(t * 40) * (1 - clamp(t / 0.4)); p.shade(-36, -56, 36, 16, (x, y) => { const q = ((((Math.atan2(y + 20, x) - r) / TAU) * 9) % 1 + 1) % 1, tip = Math.abs(q - 0.5) * 2, f = Math.hypot(x, y + 20) / k / (0.5 + 0.5 * tip ** 1.5); return f > 33 ? undefined : f > 29 ? C[1] : f > 22 ? C[3] : f > 14 ? C[5] : WHITE; }); p.glow(0, -20, 48, C[4], 0.4 * k); }
      const u = t / 0.3; if (u < 1) for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + 0.3; p.line(Math.cos(a) * (32 + 10 * u), -20 + Math.sin(a) * (30 + 8 * u), Math.cos(a) * (38 + 15 * u), -20 + Math.sin(a) * (34 + 11 * u), WHITE, 1.2 - u); }
      for (let i = 0; i < 3; i++) { const v = (t - 0.15) / 0.75; if (v < 0 || v >= 1) continue; const x = (i - 1) * 42 * v + (i - 1) * 6, y = -26 - 78 * v * (1 - v) + 8 * v, s = 5.5 * Math.min(1, (1 - v) * 4); p.poly(star(x, y, (s + 1.4) * 0.5, s + 1.4, 5, t * 7 + i), C[1]); p.poly(star(x, y, s * 0.5, s, 5, t * 7 + i), i === 1 ? WHITE : C[5]); }
    },
  };
});
