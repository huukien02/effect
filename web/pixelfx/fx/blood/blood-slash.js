import { sim, crescent, onArc, B, clamp, PAL } from "../_kit.js";

export const meta = {
  name: "Blood slash",
  desc: "A crimson crescent that bleeds: drops fall in a line from the whole length of the cut.",
  tags: ["blood","slash","one-shot"],
  size: [170, 140],
  origin: [80, 112],
  duration: 1.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.blood, seed: 1 },
};

const ARC = { r: 50, w: 15, a0: -2.5, a1: 0.7, sy: 0.72, rot: -0.1 };
export const create = sim(meta, (S) => ({
  cues: [[0.02, () => S.boom(26, -44, 56, 0.8)]],
  tick() { if (S.t < 0.45) for (let i = 0; i < 2; i++) if (S.R.chance(0.6)) { const [x, y] = onArc(0, -40, ARC, S.R.next() * clamp(S.t / 0.15)); S.bits.add({ kind: B.DRIP, x: x * 0.95, y, vx: S.R.range(-10, 40), vy: S.R.range(-50, 20), c: S.R.pick([S.C[4], S.C[5], S.C[3]]), life: 0.9, g: 0.6 }); } },
  draw: (p, t) => crescent(p, 0, -40, { ...ARC, q: t / 0.6, ragged: 0.8 }, S.C),
}));
