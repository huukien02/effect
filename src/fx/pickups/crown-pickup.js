import { fit, hex, TAU, WHITE, PAL, sparkle } from "../_kit.js";

export const meta = {
  name: "Crown",
  desc: "A golden crown set with three gems bobs in the air while a shine sweeps across it.",
  tags: ["pickups","crown","pickup","loop"],
  size: [60, 60],
  origin: [30, 52],
  duration: 1.6,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.gold, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.6, w = (t / D) * TAU, Y = -20 + Math.sin(w) * 2, sweep = -30 + ((t / D) % 1) * 90, PK = [[-10, 8], [0, 11], [10, 8]];
  p.ellipse(0, 0, 11, 1.8, C[0], 0.45); p.glow(0, Y - 4, 26, C[5], 0.3);
  p.shade(-13, Y - 18, 13, Y + 1, (x, y) => { const yy = y - Y; if (Math.abs(x) > 12 || yy > 0) return; let top = -5; for (const [px, h] of PK) top = Math.min(top, -5 - (h - Math.abs(x - px) * 1.7)); if (yy < top) return; const edge = yy < top + 1 || Math.abs(x) > 11 || yy > -1, sh = x + yy * 0.6 - sweep; if (sh > 0 && sh < 2.5 && !edge) return WHITE; return edge ? C[2] : yy > -5 ? (yy > -2 ? C[3] : C[4]) : x < -3 ? C[6] : C[5]; });
  for (const [x, c] of [[-7, "#ff3050"], [0, "#40a0ff"], [7, "#40e070"]]) { p.circle(x, Y - 2.5, 1.8, hex(c)); p.px(x - 0.5, Y - 3.5, WHITE); }
  for (const [px, h] of PK) p.circle(px, Y - 6 - h, 1.5, C[7]);
  const g = (t / D) % 1; if (g > 0.5 && g < 0.75) sparkle(p, 0, Y - 18, 4 * Math.sin(((g - 0.5) / 0.25) * Math.PI), WHITE, C[6], 0.9);
}
