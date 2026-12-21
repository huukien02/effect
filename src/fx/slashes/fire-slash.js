import { sim, crescent, onArc, P, PAL } from "../_kit.js";

export const meta = {
  name: "Fire slash",
  desc: "A burning crescent: the edge is white hot, flames peel off its arc and embers drift up from the cut.",
  tags: ["slashes","fire","slash","one-shot"],
  size: [170, 140],
  origin: [80, 112],
  duration: 1.1,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

const ARC = { r: 50, w: 17, a0: -2.5, a1: 0.75, sy: 0.72, rot: -0.12 };
export const create = sim(meta, ({ C, R, ps, boom, spray, ...S0 }) => {
  let t = 0;
  return {
    cues: [[0.03, () => boom(26, -46, 70)]],
    tick(dt) {
      t += dt;
      if (t < 0.34) for (let i = 0; i < 2; i++) { const u = Math.min(1, t / 0.2) * R.range(0.2, 1), [x, y] = onArc(0, -40, ARC, u); ps.spawn(P.FIRE, x * 0.95, y, R.range(-10, 40), R.range(-40, 0), R.range(0.2, 0.5), 0, R.range(1.8, 4.2)); if (R.chance(0.25)) ps.spawn(P.EMBER, x, y, R.range(-20, 60), R.range(-60, 0), R.range(0.4, 0.8), C[6]); }
    },
    draw: (p) => crescent(p, 0, -40, { ...ARC, q: t / 0.55, ragged: 0.6 }, C),
  };
});
