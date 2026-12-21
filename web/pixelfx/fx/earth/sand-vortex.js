import { motes, fit, clamp, TAU, PAL, tileFbm } from "../_kit.js";

export const meta = {
  name: "Sand vortex",
  desc: "A funnel of sand turns in place: bands of grains wind round it, brighter in front, with dust boiling at its foot.",
  tags: ["earth","sand","vortex","loop"],
  size: [150, 160],
  origin: [75, 142],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.dust, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2, H = 118;
  for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + (t / D) * TAU; p.disc(Math.cos(a) * 17, -3 + Math.sin(a) * 3, 7 + 2 * Math.sin(a * 2), C[4], 0.28); }
  for (let y = 0; y < H; y++) {
    const v = y / H, w = 7 + 34 * v ** 1.35, cx = Math.sin(v * 5 - (t / D) * TAU) * 5 * v;
    for (let x = -w; x <= w; x++) {
      const u = x / w, th = Math.asin(clamp(u, -1, 1)), n = tileFbm((th / TAU) * 12 + (t / D) * 12 - v * 7, y / 7, 12, 0, 3, 2), f = Math.cos(th) * 0.5 + n * 0.9;
      const back = tileFbm((-th / TAU) * 12 + 6 + (t / D) * 12 - v * 7, y / 7, 12, 0, 3, 2);
      if (f > 0.42) p.dot(cx + x, -y - 1, f > 0.95 ? C[7] : f > 0.74 ? C[6] : C[5], (1.15 - v * 0.5) * (Math.abs(u) > 0.9 ? 0.6 : 1));
      else if (back > 0.12) p.blend(cx + x, -y - 1, C[3], 0.5 * (1 - v * 0.5));
    }
  }
  motes(p, t, D, 26, 8, 0.8, (r) => { const s = r.sign(); return { x: s * r.range(8, 30), y: -r.range(4, 90), vx: s * r.range(10, 45), vy: -r.range(5, 40), c: r.pick([C[6], C[5]]), s: r.range(1, 2) }; });
}
