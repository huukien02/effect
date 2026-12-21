import { flames, motes, fit, TAU, PAL, cycle, tileFbm } from "../_kit.js";

export const meta = {
  name: "Magma orb",
  desc: "A ball of molten rock hangs in the air, plates of dark crust sliding over a white-hot core, dripping fire.",
  tags: ["lava","magma","orb","loop"],
  size: [110, 128],
  origin: [55, 108],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.lava, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2.4, Y = -58 + Math.sin((t / D) * TAU) * 2, R0 = 19;
  p.glow(0, Y, 52, C[5], 0.55); p.glow(0, -1, 34, C[4], 0.3);
  flames(p, t, D, { x: 0, y: Y + 6, w: 46, h: 44, C, seed: 3, k: 0.8, shape: (u, v) => 1 - u * u * 1.3 - v * 0.15 });
  p.shade(-R0 - 1, Y - R0 - 1, R0 + 1, Y + R0 + 1, (x, y) => {
    const d = Math.hypot(x, y - Y) / R0; if (d > 1) return;
    const z = Math.sqrt(1 - d * d), lon = Math.atan2(x / R0, z), n = tileFbm((lon / TAU) * 10 + (t / D) * 10, (y - Y) / 6, 10, 0, 5, 2);
    return Math.abs(n) < 0.06 ? C[7] : Math.abs(n) < 0.14 ? C[6] : Math.abs(n) < 0.2 ? C[5] : d > 0.9 ? C[4] : (x + (y - Y)) / R0 < -0.5 ? C[3] : z > 0.6 ? C[2] : C[1];
  });
  cycle(t, D, 5, 4, 0.7, (age, L, r) => { const x = r.range(-10, 10), y = Y + 16 + 170 * age * age; if (y < 0) p.line(x, y - 3, x, y, C[6]), p.px(x, y, C[7]), p.glow(x, y, 6, C[5], 0.4); });
  motes(p, t, D, 16, 7, 0.9, (r) => ({ x: r.range(-22, 22), y: Y + r.range(-14, 10), vy: -r.range(20, 50), sway: 2, c: r.pick([C[6], C[5]]) }));
}
