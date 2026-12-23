import { fit, TAU, WHITE, PAL, sparkle, rand } from "../_kit.js";

export const meta = {
  name: "Starry night",
  desc: "A night sky of twinkling stars with a faint milky band, a crescent moon, and one shooting star per loop.",
  tags: ["weather","starry","night","loop"],
  size: [240, 130],
  origin: [120, 130],
  duration: 4,
  loop: true,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.night, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 4, w = (t / D) * TAU;
  p.shade(-120, -128, 119, -4, (x, y) => { const d = (y + 64 + x * 0.3) / 26, n = 0.5 + 0.25 * Math.sin(x * 0.13 + y * 0.07) + 0.25 * Math.sin(x * 0.05 - y * 0.17), k = Math.exp(-d * d) * n; if (k > 0.12) p.blend(x, y, C[3], k * 0.3); });
  for (let i = 0; i < 90; i++) { const x = -116 + rand(i, 1) * 232, y = -126 + rand(i, 2) * 116, b = rand(i, 3), tw = 0.5 + 0.5 * Math.sin(w * (1 + (i % 3)) + i * 1.7); p.dot(x, y, b > 0.8 ? WHITE : b > 0.5 ? C[6] : C[5], (0.3 + 0.7 * tw) * (0.5 + 0.5 * b)); if (b > 0.93) sparkle(p, x, y, 2 + 2 * tw, WHITE, C[6], 0.8 * tw); }
  const mx = 76, my = -98; p.glow(mx, my, 40, C[5], 0.4); p.shade(mx - 13, my - 13, mx + 13, my + 13, (x, y) => { const d = Math.hypot(x - mx, y - my), e = Math.hypot(x - mx + 6, y - my + 3); if (d > 12 || e < 11) return; return d > 11 || x - mx > 6 ? C[6] : WHITE; });
  const q = (t / D - 0.3) / 0.12; if (q > 0 && q < 1) { const hx = -100 + 90 * q, hy = -122 + 40 * q, l = Math.min(1, q * 3); p.line(hx - 24 * l, hy - 11 * l, hx, hy, WHITE, (u) => u * (1 - q)); p.glow(hx, hy, 8, C[6], 0.6 * (1 - q)); }
}
