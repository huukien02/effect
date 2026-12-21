import { flames, motes, fit, PAL } from "../_kit.js";

export const meta = {
  name: "Fire aura",
  desc: "Flames roar up round where a fighter stands, hollow in the middle, embers streaming off the top.",
  tags: ["aura","fire","loop"],
  size: [110, 140],
  origin: [55, 120],
  duration: 1.6,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.6;
  p.glow(0, -34, 62, C[5], 0.4); p.glow(0, -1, 42, C[4], 0.4);
  flames(p, t, D, { w: 90, h: 112, C, seed: 4, hollow: 0.85, cell: 7, shape: (u, v) => 1.15 - Math.abs(u) ** 4 * 1.5 - v ** 2 * 0.55 });
  motes(p, t, D, 22, 6, 0.9, (r) => ({ x: r.range(-32, 32), y: -r.range(10, 60), vy: -r.range(35, 65), sway: 2, c: r.pick([C[6], C[7], C[5]]) }));
}
