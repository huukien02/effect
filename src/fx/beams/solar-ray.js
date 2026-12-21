import { sim, P, clamp, smooth, lerp, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Solar ray",
  desc: "A sunlike ball swells overhead and pours a slanting shaft of gold onto the floor, motes swimming in it.",
  tags: ["beams","solar","ray","one-shot"],
  size: [180, 190],
  origin: [90, 164],
  duration: 2.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.holy, seed: 1 },
};

export const create = sim(meta, (S) => ({
  tick() { const t = S.t; if (t < 0.45) S.gather(-46, -132, 40, [S.C[6], S.C[5]], 0.5); if (t > 0.55 && t < 1.7) { const u = S.R.next(); S.ps.spawn(P.EMBER, lerp(-46, 34, u) + S.R.range(-14, 14), lerp(-132, 0, u), S.R.range(-6, 6), S.R.range(-10, 10), S.R.range(0.4, 0.8), S.C[6]); if (S.R.chance(0.4)) S.ps.spawn(P.SPARK, 34 + S.R.range(-16, 16), -1, S.R.range(-60, 60), -S.R.range(50, 170), S.R.range(0.2, 0.4)); } },
  cues: [[0.52, () => { S.boom(-46, -132, 40, 0.8); S.boom(34, -4, 56, 0.9); }]],
  draw(p, t) {
    const r = 13 * ease.outBack(clamp(t / 0.45)) * (1 - smooth(1.75, 2.2, t)), k = clamp((t - 0.52) / 0.12) * (1 - smooth(1.6, 1.95, t)), C = S.C, x0 = -46, y0 = -132;
    if (k > 0) { p.shade(-60, -132, 66, 1, (x, y) => { const v = (y - y0) / 132, c = lerp(x0, 34, v), w = (8 + 15 * v) * k, d = Math.abs(x - c) / w; if (d > 1) return; const s = Math.sin((x - c) * 0.5 + t * 3) * 0.12; if (d < 0.35 + s) p.px(x, y, d < 0.16 ? WHITE : C[6]); else p.blend(x, y, d < 0.7 ? C[5] : C[4], 0.55 * (1.15 - d) * k); }); p.ellipse(34, 0, 26 * k, 5 * k, (d) => (d > 0.8 ? C[4] : d > 0.5 ? C[6] : WHITE)); p.glowLine(x0, y0, 34, 0, 30, C[5], 0.35 * k); p.glow(34, -2, 48, C[5], 0.5 * k); }
    if (r > 0.6) { for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + t * 1.2, l = r + (i % 2 ? 5 : 10) * (0.8 + 0.2 * Math.sin(t * 14 + i)) * (r / 13); p.line(x0 + Math.cos(a) * (r + 2), y0 + Math.sin(a) * (r + 2), x0 + Math.cos(a) * l, y0 + Math.sin(a) * l, C[5]); } p.circle(x0, y0, r + 1.5, C[4]); p.circle(x0, y0, r, C[6]); p.circle(x0, y0, r * 0.72, WHITE); p.glow(x0, y0, r * 3.2, C[5], 0.7); }
  },
}));
