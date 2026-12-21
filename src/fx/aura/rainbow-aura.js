import { motes, fit, mix, TAU, WHITE, PAL, tileFbm } from "../_kit.js";

export const meta = {
  name: "Rainbow aura",
  desc: "Bands of every color flow upward round a star player, dotted with twinkling stars.",
  tags: ["aura","rainbow","loop"],
  size: [120, 140],
  origin: [60, 118],
  duration: 1.8,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.candy, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 7), D = 1.8, col = (q) => { const i = (((q % 1) + 1) % 1) * 7, a = Math.floor(i); return mix(C[a], C[(a + 1) % 7], i - a); };
  p.glow(0, -44, 60, WHITE, 0.16);
  p.shade(-40, -104, 40, 0, (x, y) => { const v = -y / 102, n = tileFbm(x / 9, y / 14 + (t / D) * 7, 0, 7, 2, 2), w = 32 * Math.pow(1 - v ** 2.4, 0.6) * (1 + 0.28 * n), e = w - Math.abs(x); if (e < 0) return; const c = col(v * 1.4 - t / D); if (e < 1.5) return mix(c, WHITE, 0.6); if (e < 4.5) return c; p.blend(x, y, c, 0.38 * Math.max(0.15, 1 - e / 18)); });
  for (let i = 0; i < 7; i++) { const g = col(i / 7 - t / D); p.glow(Math.cos((i / 7) * TAU) * 26, -44 + Math.sin((i / 7) * TAU) * 34, 24, g, 0.22); }
  motes(p, t, D, 18, 5, 0.8, (r) => ({ x: r.range(-42, 42), y: -r.range(4, 88), vy: -22, kind: "star", s: r.range(1.5, 4), c: r.pick(C) }));
}
