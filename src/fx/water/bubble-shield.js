import { fit, TAU, WHITE, PAL, band, cycle } from "../_kit.js";

export const meta = {
  name: "Bubble shield",
  desc: "A sphere of water wraps round where a fighter stands: light ripples through it and bubbles drift up inside.",
  tags: ["water","bubble","shield","loop"],
  size: [120, 138],
  origin: [60, 124],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.water, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2.4, w = (t / D) * TAU, R0 = 44, Y = -48;
  p.glow(0, Y, 60, C[4], 0.2);
  p.shade(-R0 - 2, Y - R0 - 2, R0 + 2, Y + R0 + 2, (x, y) => {
    const dy = y - Y, g = Math.atan2(dy, x), r = R0 + 1.2 * Math.sin(g * 5 + w) + 0.8 * Math.sin(g * 3 - w * 2), d = Math.hypot(x, dy); if (d > r) return;
    const e = r - d, c = Math.sin(x * 0.22 + w + Math.sin(dy * 0.18 - w)) + Math.sin(dy * 0.25 - w * 2 + Math.sin(x * 0.15));
    if (e < 1.2) return C[6]; if (e < 2.5) return void p.blend(x, y, C[5], 0.7);
    if (Math.abs(c - 1.25) < 0.09) return void p.blend(x, y, C[6], 0.6);
    p.blend(x, y, C[4], 0.1 + 0.25 * (1 - e / R0) ** 2);
  });
  p.arc(0, Y, R0 - 5, 2, 3.6, 4.4, WHITE); p.arc(0, Y, R0 - 5, 1, 0.5, 0.9, C[7]);
  cycle(t, D, 10, 3, 1.4, (age, L, r) => { const x = r.range(-30, 30), y = Y + 36 - age * 52, s = r.range(1, 2.5); if (Math.hypot(x, y - Y) < R0 - 4) p.ring(x + Math.sin(age * 6) * 2, y, s, 1, C[6]); });
  for (let i = 0; i < 2; i++) { const q = (t / D + i / 2) % 1; band(p, 0, 0, 20 + 26 * q, 0.22, 1.5, 1 - q, [C[2], C[3], C[5], C[6]]); }
}
