import { fit, ease, WHITE, PAL, cycle } from "../_kit.js";

export const meta = {
  name: "Steam vent",
  desc: "White steam hisses out of a grate in a hard jet that spreads and thins as it climbs.",
  tags: ["smoke","steam","vent","loop"],
  size: [90, 150],
  origin: [45, 134],
  duration: 1.6,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#3a4654","#5c6c7c","#8292a2","#a8b8c4","#ccd8e0","#e8f0f4","#ffffff"], seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.6, g = fit(PAL.metal, 6);
  cycle(t, D, 46, 4, 1.15, (age, L, r) => { const k = age / L, y = -5 - 118 * ease.outQuad(k) * r.range(0.75, 1), x = r.range(-1, 1) * (3 + 20 * k) + Math.sin(k * 5 + r.next() * 6) * 5 * k; p.disc(x, y, 2.5 + 9 * k, k < 0.35 ? C[7] : k < 0.7 ? C[6] : C[5], 0.42 * (1 - k) * Math.min(1, k * 9)); });
  cycle(t, D, 12, 8, 0.3, (age, L, r) => { const x = r.range(-4, 4), y = -5 - age * 220; p.line(x, y, x * 1.15, y - 8, WHITE, 1 - age / L); });
  p.rect(-14, -3, 28, 4, g[2]); p.rect(-14, -3, 28, 1, g[5]); for (let i = -11; i < 12; i += 4) p.rect(i, -2, 2, 2, g[0]);
}
