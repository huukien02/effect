import { sim, P, fit, clamp, smooth, lerp, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Beam saber",
  desc: "A plasma blade hums out of its hilt, cuts one fast arc that leaves a trail of light, and shuts off.",
  tags: ["scifi","beam","saber","one-shot"],
  size: [170, 140],
  origin: [70, 112],
  duration: 1.3,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.neon, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C } = S, A = (t) => (t < 0.35 ? -2.2 : t < 0.55 ? lerp(-2.2, 0.6, ease.inOutCubic((t - 0.35) / 0.2)) : 0.6), L = (t) => 62 * ease.outBack(clamp(t / 0.2)) * (1 - ease.inCubic(clamp((t - 0.95) / 0.2)));
  const at = (t, l) => [-6 + Math.cos(A(t)) * l, -46 + Math.sin(A(t)) * l];
  return {
    cues: [[0.05, () => S.boom(-6, -46, 40, 0.6, 0.2)], [0.5, () => { S.boom(40, -30, 60, 0.8, 0.25); S.spray(P.SPARK, 20, 44, -16, [-1.8, 1], [80, 220], [0.2, 0.4], 0); }]],
    tick() { if (S.t < 1.1 && S.R.chance(0.3)) { const [x, y] = at(S.t, S.R.range(10, Math.max(11, L(S.t)))); S.ps.spawn(P.MOTE, x, y, S.R.range(-15, 15), S.R.range(-15, 15), 0.25, C[6], 0.8); } },
    draw(p, t) {
      const l = L(t), a = A(t), ca = Math.cos(a), sa = Math.sin(a), m = fit(PAL.metal, 6), hk = 1 - smooth(1.1, 1.25, t); if (hk <= 0) return;
      for (const [d, c, k] of [[0.08, C[4], 0.3], [0.04, C[5], 0.55]]) { const a0 = A(t - d); if (a - a0 > 0.03 && l > 16) p.arc(-6, -46, (l + 14) / 2, l - 14, a0, a, c, k); }
      p.beam(-6 - ca * 11, -46 - sa * 11, -6, -46, 2.4, m[2], hk); p.line(-6 - ca * 11, -46 - sa * 11, -6, -46, m[4], hk); p.beam(-6 - sa * 4, -46 + ca * 4, -6 + sa * 4, -46 - ca * 4, 1.2, m[3], hk);
      if (l > 1) { const [x, y] = at(t, l); p.glowLine(-6, -46, x, y, 16, C[5], 0.6); p.beam(-6, -46, x, y, 3.2, C[5]); p.beam(-6, -46, x, y, 1.4, WHITE); }
    },
  };
});
