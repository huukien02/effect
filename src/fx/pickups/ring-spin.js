import { fit, hex, TAU, WHITE, PAL, sparkle } from "../_kit.js";

export const meta = {
  name: "Ring spin",
  desc: "A gold ring set with a red gem spins and bobs over its shadow, flashing a glint each turn.",
  tags: ["pickups","ring","spin","loop"],
  size: [50, 60],
  origin: [25, 52],
  duration: 1.6,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.gold, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.6, w = (t / D) * TAU, Y = -26 + Math.sin(w) * 2.5, sx = Math.cos(w), R0 = 9, ax = Math.max(0.08, Math.abs(sx));
  p.ellipse(0, 0, 7 - Math.sin(w), 1.6, C[1], 0.5); p.glow(0, Y, 20, C[5], 0.3);
  p.shade(-11, Y - 11, 11, Y + 11, (x, y) => { const dy = y - Y, d = Math.hypot(x / ax, dy); if (d > R0 + 0.5 || d < R0 - 3) return ax < 0.25 && Math.abs(x) < 1.3 && Math.abs(dy) < R0 ? C[4] : undefined; const a = Math.atan2(dy, x / ax), l = -Math.sin(a) * 0.6 - Math.cos(a) * 0.4; return d > R0 - 0.5 || d < R0 - 2.5 ? C[2] : l > 0.4 ? WHITE : l > 0 ? C[6] : C[4]; });
  const gw = 3 * Math.max(0.3, ax); p.ellipse(0, Y - R0, gw + 1, 3.5, hex("#5a0010")); p.ellipse(0, Y - R0, gw, 2.6, hex("#ff3050")); p.px(-gw * 0.4, Y - R0 - 1, WHITE);
  const g = (t / D) % 1; if (g < 0.2) sparkle(p, 6 * sx, Y - 4, 4 * Math.sin((g / 0.2) * Math.PI), WHITE, C[6], 0.9);
}
