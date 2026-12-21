import { motes, fit, TAU, WHITE, PAL, cycle } from "../_kit.js";

export const meta = {
  name: "Toxic bubbles",
  desc: "Fat green bubbles swell off the floor, wobble upward and pop into specks and fumes.",
  tags: ["poison","toxic","bubbles","loop"],
  size: [120, 130],
  origin: [60, 112],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.poison, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 3;
  p.glow(0, -14, 54, C[4], 0.32); p.ellipse(0, 0, 40, 4.5, (d) => (d > 0.9 ? C[2] : d > 0.72 ? C[5] : C[3]));
  motes(p, t, D, 14, 2, 1.2, (r) => ({ x: r.range(-34, 34), y: -2, vy: -r.range(16, 34), kind: "puff", s: r.range(4, 8), c: r.pick([C[3], C[4]]) }));
  cycle(t, D, 17, 9, (g) => g.range(1.3, 2.1), (age, L, r) => {
    const s = r.range(2.5, 8), k = age / L, x = r.range(-32, 32) + Math.sin(age * 4 + r.next() * 6) * 3, y = -s * 0.5 - Math.max(0, age - 0.25) * r.range(30, 46), g = Math.min(1, age / 0.25) * s;
    if (k < 0.92) { const w = 1 + 0.08 * Math.sin(age * 13); p.ellipse(x, y, g * w, g / w, (d) => (d > 0.8 ? C[6] : C[4]), (d) => (d > 0.8 ? 1 : 0)); p.disc(x, y, g * 0.8, C[4], 0.35); p.arc(x, y, g * 0.68, 1, 3.5, 4.5, WHITE); p.px(x + g * 0.35, y + g * 0.35, C[6]); p.glow(x, y, g * 2, C[5], 0.2); }
    else { const q = (k - 0.92) / 0.08; for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; p.line(x + Math.cos(a) * s * (1 + q * 0.3), y + Math.sin(a) * s * (1 + q * 0.3), x + Math.cos(a) * s * (1.2 + q * 0.8), y + Math.sin(a) * s * (1.2 + q * 0.8), C[7]); } }
  });
}
