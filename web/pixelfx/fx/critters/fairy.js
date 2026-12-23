import { fit, TAU, WHITE, rand } from "../_kit.js";

export const meta = {
  name: "Fairy",
  desc: "A glowing fairy flits round in a figure of eight, wings flickering, shedding a trail of twinkling dust.",
  tags: ["critters","fairy","loop"],
  size: [110, 110],
  origin: [55, 100],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#0a2a20","#14503c","#20806a","#3cc0a0","#7af0d0","#c0fff0","#f0fffa","#ffffff"], seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 3, w = (t / D) * TAU, at = (q) => [Math.sin(q) * 32, -56 + Math.sin(q * 2) * 16 + Math.sin(q * 5) * 2], [x, y] = at(w), [px] = at(w - 0.05), dir = x >= px ? 1 : -1, f = Math.floor(t * 30) % 3;
  for (let j = 1; j < 34; j++) { const [tx, ty] = at(w - j * 0.045), tw = rand(j, Math.floor(t * 15) % 45) > 0.5; p.dot(tx + Math.sin(j * 1.7) * j * 0.15, ty + j * j * 0.03, tw ? WHITE : C[5], (1 - j / 34) * 0.9); }
  p.glow(x, y, 28, C[5], 0.5);
  for (const s of [-1, 1]) { p.ellipse(x - dir * 1 + s * 4, y - 3 - f * 0.6, 4, 2.4 + f * 0.4, C[6], 0.5); p.ellipse(x - dir * 1 + s * 3, y + 1, 2.6, 1.6, C[5], 0.5); }
  p.circle(x, y, 3.6, C[5]); p.circle(x, y, 2.4, WHITE); p.line(x - 6, y, x + 6, y, WHITE, (u) => 1 - Math.abs(u - 0.5) * 2); p.line(x, y - 6, x, y + 6, WHITE, (u) => 1 - Math.abs(u - 0.5) * 2);
}
