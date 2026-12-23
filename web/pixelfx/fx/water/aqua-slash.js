import { sim, crescent, onArc, P, B, clamp, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Aqua slash",
  desc: "A crescent of water cuts the air and sheds a rain of drops all along its arc.",
  tags: ["water","aqua","slash","one-shot"],
  size: [170, 140],
  origin: [80, 112],
  duration: 1.3,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.water, seed: 1 },
};

const ARC = { r: 50, w: 14, a0: -2.5, a1: 0.75, sy: 0.72, rot: -0.12 };
export const create = sim(meta, (S) => ({
  cues: [[0.03, () => S.boom(26, -46, 60, 0.7)]],
  tick() { if (S.t < 0.3) for (let i = 0; i < 2; i++) { const [x, y] = onArc(0, -40, ARC, S.R.next() * clamp(S.t / 0.16)); S.bits.add({ kind: B.DRIP, x, y, vx: S.R.range(-20, 60), vy: S.R.range(-80, 0), c: S.R.pick([S.C[5], S.C[6], WHITE]), life: 0.9 }); if (S.R.chance(0.3)) S.ps.spawn(P.VAPOUR, x, y, S.R.range(0, 30), -10, 0.4, S.C[6], S.R.range(3, 5)); } },
  draw: (p, t) => crescent(p, 0, -40, { ...ARC, q: t / 0.5, ragged: 0.5 }, S.C),
}));
