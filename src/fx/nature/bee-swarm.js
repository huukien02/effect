import { fit, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Bee swarm",
  desc: "A handful of bees buzz round in looping paths, wings flickering, leaving dotted trails.",
  tags: ["nature","bee","swarm","loop"],
  size: [130, 110],
  origin: [65, 100],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#1a1208","#3a2a10","#806010","#e0a820","#ffd040","#ffe880","#fff6d0","#ffffff"], seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2.4, w = (t / D) * TAU;
  for (let i = 0; i < 6; i++) {
    const at = (q) => [Math.sin(q * (1 + (i % 3)) + i * 1.3) * (34 + i * 3), -50 + Math.sin(q * (2 + (i % 2)) + i) * 22 + Math.sin(q * 7 + i) * 3], [x, y] = at(w), [px] = at(w - 0.06), dir = x > px ? 1 : -1, f = Math.floor(t * 30 + i) % 2;
    for (let j = 1; j < 10; j += 2) { const [tx, ty] = at(w - j * 0.05); p.dot(tx, ty, C[6], 0.45 * (1 - j / 10)); }
    p.ellipse(x - dir * 0.5, y - 3 - f, 2.2, 1.4, WHITE, 0.75); p.ellipse(x + dir * 1.5, y - 3 + f * 0.5, 1.8, 1.2, C[7], 0.6);
    p.ellipse(x, y, 3.6, 2.5, C[0]); p.ellipse(x, y, 3, 2, C[4]); for (const s of [-1, 1]) p.line(x + s, y - 2, x + s, y + 2, C[0]); p.px(x + dir * 3, y, C[0]); p.px(x - dir * 4, y, C[1]); p.px(x + dir * 1.5 - 0.5, y - 1, C[6]);
  }
}
