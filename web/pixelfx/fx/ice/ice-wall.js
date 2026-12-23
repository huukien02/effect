import { UP, sim, P, clamp, smooth, ease, TAU, WHITE, PAL, crystal } from "../_kit.js";

export const meta = {
  name: "Ice wall",
  desc: "A wall of ice crystals grows along the floor from left to right, glints, then shatters into falling shards.",
  tags: ["ice","wall","one-shot"],
  size: [230, 130],
  origin: [115, 120],
  duration: 2.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.ice, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R } = S, END = 1.9, X = Array.from({ length: 11 }, (_, i) => ({ x: -95 + i * 19 + R.range(-3, 3), h: R.range(40, 70) * (1 - Math.abs(i - 5) * 0.05), w: R.range(11, 15), l: R.range(-5, 5), at: 0.05 + i * 0.05 }));
  return {
    cues: [...X.map((c) => [c.at, () => { S.spray(P.FLAKE, 6, c.x, -6, [UP - 0.8, UP + 0.8], [30, 90], [0.4, 0.8], [WHITE, C[6]], [1, 2]); S.spray(P.VAPOUR, 2, c.x, -3, [-Math.PI, 0], [10, 30], [0.5, 0.9], C[6], [4, 7], { flat: 0.4 }); }]),
      [END, () => { S.boom(0, -30, 110, 0.9, 0.3); for (const c of X) for (let i = 0; i < 5; i++) S.bits.add({ x: c.x + R.range(-5, 5), y: -R.range(4, c.h), vx: R.range(-80, 80), vy: R.range(-160, 0), a: R.range(0, 6), va: R.range(-14, 14), s: R.range(2, 5), c: R.pick([C[5], C[6], WHITE]), bounce: 0.3, life: R.range(0.4, 0.62) }); S.spray(P.STAR, 12, 0, -30, [0, TAU], [20, 100], [0.3, 0.5], WHITE, [1, 3], { sx: 90, sy: 20 }); }]],
    back(p, t) { const k = smooth(0, 0.6, t) * (1 - smooth(END, END + 0.4, t)); p.glow(0, -20, 110, C[4], 0.3 * k); for (let x = -104; x < 104; x++) p.dot(x, 0, C[5], 0.6 * k); },
    draw(p, t) { if (t < END) for (const c of X) crystal(p, c.x, 0, c.h * ease.outBack(clamp((t - c.at) / 0.2)), c.w, c.l, C, { white: t - c.at < 0.04 || t > END - 0.04, glint: (t - 0.8) * 1.5 - c.x * 0.005 }); },
  };
});
