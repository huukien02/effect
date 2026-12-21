import { motes, fit, PAL, tileFbm } from "../_kit.js";

export const meta = {
  name: "Dark aura",
  desc: "Black flame edged in violet climbs and curls, swallowing the light round it.",
  tags: ["aura","dark","loop"],
  size: [120, 150],
  origin: [60, 128],
  duration: 1.8,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.shadow, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.8;
  p.glow(0, -40, 66, C[6], 0.4);
  p.shade(-46, -118, 46, 0, (x, y) => {
    const v = -y / 116, u = x / 40, n = tileFbm(x / 10, y / 17 + (t / D) * 7, 0, 7, 6, 2), q = (1 - Math.abs(u * (1 + v * 0.35)) ** 3) * (1.2 - v * 1.05) + n * (0.28 + v * 0.3) - v * v * 0.12; if (q < 0.25) return;
    if (q < 0.33) return C[7]; if (q < 0.42) return C[5]; if (q < 0.56) return C[3]; const mid = Math.abs(u) < 0.42 && v < 0.62; if (mid) { p.blend(x, y, C[1], 0.35); return; } return q < 0.75 ? C[1] : C[0];
  });
  motes(p, t, D, 20, 4, 0.9, (r) => ({ x: r.range(-36, 36), y: -r.range(5, 90), vy: -r.range(25, 50), sway: 3, c: r.pick([C[7], C[6]]), s: r.range(1, 2) }));
}
