import { sim, pop, wave, P, clamp, smooth, lerp, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Pixel gather",
  desc: "Specks of light fly in from all round and pack into a glowing figure, which flashes and lifts away as light.",
  tags: ["spawn","pixel","gather","one-shot"],
  size: [170, 150],
  origin: [85, 140],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.cyber, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R } = S, DONE = 1.05, P0 = Array.from({ length: 170 }, () => { const ty = -R.range(2, 58), hw = 9 * Math.sqrt(Math.max(0, 1 - ((ty + 30) / 30) ** 2)) + 1, a = R.range(0, TAU), d = R.range(50, 80); return { tx: R.range(-hw, hw), ty, sx: Math.cos(a) * d, sy: Math.min(-2, -30 + Math.sin(a) * d * 0.8), at: R.range(0, 0.55), c: R.pick([C[5], C[6], C[4]]) }; });
  return {
    cues: [[DONE, () => { S.boom(0, -30, 70, 1, 0.4); S.spray(P.STAR, 10, 0, -30, [0, TAU], [20, 90], [0.3, 0.6], [WHITE, C[6]], [1, 3]); }]],
    back(p, t) { p.glow(0, -30, 46, C[4], 0.4 * smooth(0.4, DONE, t) * (1 - smooth(DONE, 1.7, t))); },
    draw(p, t) {
      for (const q of P0) { const u = clamp((t - q.at) / 0.45); if (u <= 0) continue; const e = ease.inOutCubic(u), x = lerp(q.sx, q.tx, e), y = lerp(q.sy, q.ty, e) - Math.sin(u * Math.PI) * 10;
        if (t < DONE) { if (u < 1) p.line(x, y, lerp(q.sx, q.tx, Math.max(0, e - 0.08)), lerp(q.sy, q.ty, Math.max(0, e - 0.08)) - Math.sin(Math.max(0, u - 0.08) * Math.PI) * 10, q.c, 0.5); p.px(x, y, u < 1 ? WHITE : q.c); }
        else { const v = t - DONE; p.dot(q.tx + Math.sin(q.at * 40) * v * 30, q.ty - v * (20 + q.at * 60), v < 0.1 ? WHITE : q.c, 1 - v / 0.6); } }
      wave(p, 0, 0, 30, (t - DONE) / 0.4, C, 0.24, 3); pop(p, 0, -30, 14, (t - DONE) / 0.25, C);
    },
  };
});
