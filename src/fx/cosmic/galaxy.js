import { fit, hex, TAU, WHITE, PAL, sparkle, rand } from "../_kit.js";

export const meta = {
  name: "Galaxy",
  desc: "A tilted spiral galaxy turns in the dark: a bright core, two arms of stars and drifts of violet dust.",
  tags: ["cosmic","galaxy","loop"],
  size: [200, 120],
  origin: [100, 60],
  duration: 4,
  loop: true,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.arcane, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 4;
  p.glow(0, 0, 80, C[4], 0.35);
  const put = (a, r, f) => { const x = Math.cos(a) * r, y = Math.sin(a) * r * 0.42; f(x * 0.96 - y * 0.24, y * 0.96 + x * 0.2); };
  for (let i = 0; i < 70; i++) { const j = i >> 1, r = 10 + 72 * (j / 35); put(rand(j, 1) * 0.9 + (i % 2) * Math.PI + r * 0.055 + (t / D) * Math.PI, r, (x, y) => p.disc(x, y, 5 + 5 * rand(j, 2), j % 3 ? C[2] : C[3], 0.3 * (1 - j / 47))); };
  for (let n = 0; n < 420; n++) { const i = n >> 1, u = Math.pow(rand(i, 3), 0.75), r = 5 + 80 * u, sp = (rand(i, 4) + rand(i, 5) - 1) * (0.55 + u * 0.35); put((n % 2) * Math.PI + r * 0.055 + sp + (t / D) * Math.PI, r, (x, y) => { const tw = 0.5 + 0.5 * Math.sin((t / D) * TAU * (1 + (i % 3)) + i); p.dot(x, y, u < 0.25 ? WHITE : i % 7 === 0 ? hex("#8ad8ff") : i % 5 ? C[6] : C[5], 0.45 + 0.6 * tw); if (i % 12 === 0) sparkle(p, x, y, 1 + 2 * tw, WHITE, C[6], 0.4 * tw); }); }
  p.ellipse(0, 0, 13, 7.5, (d) => (d > 0.75 ? C[5] : d > 0.45 ? C[6] : WHITE)); p.glow(0, 0, 38, C[6], 0.8);
}
