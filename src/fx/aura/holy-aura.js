import { motes, circleOnFloor, fit, TAU, WHITE, PAL, cycle } from "../_kit.js";

export const meta = {
  name: "Holy aura",
  desc: "Soft shafts of light rise from a turning circle of gold, with feathers of light drifting down through them.",
  tags: ["aura","holy","loop"],
  size: [130, 150],
  origin: [65, 126],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.holy, seed: 1 },
};

export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 3;
  if (back) {
    circleOnFloor(p, 0, 0, 44, (t / D) * (TAU / 6) , C, 1, 6);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + (t / D) * TAU / 12 * 1, x = Math.cos(a) * 40, z = Math.sin(a), h = 70 + 26 * Math.sin((t / D) * TAU * 2 + i * 1.7); for (let y = 0; y < h; y++) { const k = (1 - y / h) * (z < 0 ? 0.4 : 0.55); p.blend(x, z * 10 - y, C[6], k); p.blend(x + 1, z * 10 - y, C[5], k * 0.7); } }
    return;
  }
  cycle(t, D, 10, 5, 1.6, (age, L, r) => { const x = r.range(-40, 40) + Math.sin(age * 3 + r.next() * 6) * 7, y = -r.range(70, 104) + age * r.range(24, 40), f = Math.cos(age * 3 + r.next() * 6) * 0.6, a = Math.min(1, age * 5, (L - age) * 4); for (let d = -4; d <= 4; d++) { p.dot(x + d, y + d * f + (d * d) * 0.08, d > 2 ? C[5] : WHITE, a); if (Math.abs(d) < 3) p.dot(x + d, y + d * f + 1 + d * d * 0.08, C[6], a); } p.glow(x, y, 9, C[5], 0.3 * a); });
  motes(p, t, D, 20, 9, 1.2, (r) => ({ x: r.range(-42, 42), y: -r.range(0, 60), vy: -r.range(14, 34), kind: r.chance(0.4) ? "star" : "px", s: 2.4, c: r.pick([C[6], WHITE]) }));
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
