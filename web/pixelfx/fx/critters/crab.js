import { fit, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Crab",
  desc: "A little red crab scuttles side to side, legs ticking, snapping its claws and blinking on its stalks.",
  tags: ["critters","crab","loop"],
  size: [80, 50],
  origin: [40, 46],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#2a0a06","#5a140c","#8e2414","#c83c1c","#ec6a34","#ff9a60","#ffd0a8","#ffffff"], seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2, w = (t / D) * TAU, x = Math.sin(w) * 16, step = Math.sin(w * 6), snap = Math.max(0, Math.sin(w * 2 + 1)) ** 4, ph = (t / D) % 1, blink = ph > 0.7 && ph < 0.75, by = -9 - Math.abs(step) * 0.8;
  p.ellipse(x, 0, 14, 2, C[0], 0.35);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const lx = x + s * (4 + i * 2.5), q = step * (i % 2 ? 1 : -1) * s, kx = lx + s * 5, ky = by - 2 + q * 0.8, fx = lx + s * 8 + q * 1.5; p.line(lx, by + 1, kx, ky, C[2]); p.line(kx, ky, fx, -0.5 - Math.max(0, q) * 1.2, C[2]); }
  for (const s of [-1, 1]) { const ax = x + s * 15, ay = by - 6, op = 0.25 + 0.5 * (1 - snap); p.line(x + s * 8, by - 1, ax, ay + 2, C[3]); p.poly([[ax, ay], [ax + s * 6 * Math.cos(op), ay - 6 * Math.sin(op) - 1], [ax + s * 2, ay - 2]], C[5]); p.poly([[ax, ay], [ax + s * 6, ay + 1], [ax + s * 2, ay + 1.5]], C[4]); p.circle(ax, ay, 3, C[4]); p.px(ax - s, ay - 1, C[6]); }
  p.ellipse(x, by, 10.5, 6.5, C[1]); p.ellipse(x, by, 10, 6, (d) => (d > 0.8 ? C[3] : d > 0.4 ? C[4] : C[5])); p.ellipse(x - 2, by - 2.5, 4, 1.6, C[6]);
  for (const s of [-1, 1]) { const ex = x + s * 3.5, ey = by - 9; p.line(x + s * 3, by - 5, ex, ey, C[3]); p.circle(ex, ey, 2.2, C[1]); if (blink) p.line(ex - 1.5, ey, ex + 1.5, ey, C[0]); else { p.circle(ex, ey, 1.6, WHITE); p.px(ex + (Math.cos(w) > 0 ? 0.5 : -0.5), ey, C[0]); } }
}
