import { motes, rng, fit, TAU, WHITE, PAL, bolt } from "../_kit.js";

export const meta = {
  name: "Electric aura",
  desc: "Arcs snap up and down round the body and crawl over the floor, over a steady blue glow.",
  tags: ["aura","electric","loop"],
  size: [130, 140],
  origin: [65, 118],
  duration: 1.2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.electric, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.2, f = Math.floor(t * 20 + 1e-6) % 24;
  p.glow(0, -42, 60, C[4], 0.42); p.glow(0, 0, 50, C[4], 0.35);
  const at = (a, h) => [Math.cos(a) * 30, -h + Math.sin(a) * 6];
  for (let i = 0; i < 6; i++) { const g = Math.floor((f + i * 4) / 4) % 6, r = rng(i, g, 5), life = (f + i * 4) % 4; if (r.chance(0.3)) continue; const a = r.range(0, TAU), h = r.range(4, 60), b = a + r.range(-0.9, 0.9), h2 = h + r.range(18, 34), [x0, y0] = at(a, h), [x1, y1] = at(b, h2), path = bolt(rng(i, f, 9), x0 * 1.1, y0, x1, y1, { jag: 0.3, depth: 4 }); p.polyline(path.map(([x, y]) => [x + 1, y]), C[4], 1 - life * 0.2); p.polyline(path, life < 2 ? WHITE : C[6], 1 - life * 0.2); for (let j = 0; j < path.length; j += 4) p.glow(...path[j], 9, C[5], 0.4); }
  for (let i = 0; i < 3; i++) { const r = rng(i, Math.floor(f / 3), 11), a = r.range(0, TAU), path = bolt(rng(i, f, 13), Math.cos(a) * 12, Math.sin(a) * 3, Math.cos(a) * 52, Math.sin(a) * 11, { jag: 0.22, depth: 4 }); p.polyline(path, C[6]); p.glow(...path[path.length - 1], 9, C[5], 0.5); }
  motes(p, t, D, 16, 3, 0.45, (r) => ({ x: r.range(-38, 38), y: -r.range(4, 90), vx: r.range(-40, 40), vy: -r.range(0, 50), c: r.pick([WHITE, C[6]]) }));
}
