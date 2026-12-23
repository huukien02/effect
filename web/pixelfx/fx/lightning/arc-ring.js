import { motes, rng, fit, TAU, WHITE, PAL, band, bolt } from "../_kit.js";

export const meta = {
  name: "Arc ring",
  desc: "A ring on the floor crackles with arcs that leap between points on its rim, sparks spitting up.",
  tags: ["lightning","arc","ring","loop"],
  size: [130, 70],
  origin: [65, 50],
  duration: 1.2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.electric, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.2, f = Math.floor(t * 20 + 1e-6) % 24, R0 = 46, at = (a) => [Math.cos(a) * R0, Math.sin(a) * R0 * 0.26];
  p.glow(0, 0, 60, C[4], 0.35);
  band(p, 0, 0, R0, 0.26, 2, 0.8 + 0.2 * Math.sin((t / D) * TAU * 3), [C[2], C[3], C[5], C[6]]);
  for (let i = 0; i < 7; i++) { const r = rng(i, f, 3); if (r.chance(0.25)) continue; const a = r.range(0, TAU), b = a + r.range(0.5, 1.3), [x0, y0] = at(a), [x1, y1] = at(b), h = r.range(6, 16), path = bolt(rng(i, f, 5), x0, y0 - 1, x1, y1 - 1, { jag: 0.35, depth: 4 }).map(([x, y], j, l) => [x, y - Math.sin((j / (l.length - 1)) * Math.PI) * h]); p.polyline(path.map(([x, y]) => [x, y + 1]), C[4]); p.polyline(path, i % 2 ? WHITE : C[6]); p.glow(x0, y0, 8, C[5], 0.6); p.glow(x1, y1, 8, C[5], 0.6); }
  motes(p, t, D, 14, 2, 0.4, (r) => { const a = r.range(0, TAU); return { x: Math.cos(a) * R0, y: Math.sin(a) * R0 * 0.26, vx: r.range(-30, 30), vy: -r.range(20, 70), c: r.pick([WHITE, C[6]]) }; });
}
