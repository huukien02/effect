import { sim, crescent, onArc, zap, P, smooth, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Thunder slash",
  desc: "A crackling blue cut: the crescent snaps past, then lightning jumps along its path and spits sparks.",
  tags: ["slashes","thunder","slash","one-shot"],
  size: [180, 150],
  origin: [84, 118],
  duration: 1,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.electric, seed: 1 },
};

const ARC = { r: 54, w: 13, a0: -2.6, a1: 0.8, sy: 0.7, rot: -0.15 };
export const create = sim(meta, (S) => ({
  cues: [[0.02, () => S.boom(28, -48, 80, 1)], [0.1, () => S.spray(P.SPARK, 34, 34, -40, [-2.4, 1.2], [80, 260], [0.2, 0.5], 0, [1, 1], { sx: 14, sy: 24 })], [0.28, () => { S.boom(36, -30, 44, 0.7, 0.2); S.spray(P.SPARK, 14, 44, -26, [-2.6, 0], [60, 180], [0.2, 0.4], 0); }]],
  draw(p, t) {
    crescent(p, 0, -42, { ...ARC, q: t / 0.42 }, S.C);
    if (t > 0.08 && t < 0.62) { const k = 1 - smooth(0.4, 0.62, t); for (let i = 0; i < 5; i++) if (rand(i, Math.floor(t * 20)) < 0.72 * k + 0.1) { const a = onArc(0, -42, ARC, i * 0.19 + 0.04), b = onArc(0, -42, ARC, i * 0.19 + 0.25); zap(p, a[0] * 0.92, a[1], b[0] * 0.92, b[1], t, S.C, i + 1, 1, 0.3); } }
  },
}));
