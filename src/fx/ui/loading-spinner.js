import { fit, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Loading spinner",
  desc: "A ring of dots with a bright head that chases round, the tail fading behind it.",
  tags: ["ui","loading","spinner","loop"],
  size: [60, 60],
  origin: [30, 30],
  duration: 1.2,
  loop: true,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.cyber, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.2, h = (t / D) * 8;
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU - Math.PI / 2, d = (((h - i) % 8) + 8) % 8, k = Math.max(0, 1 - d / 6), x = Math.cos(a) * 16, y = Math.sin(a) * 16, r = 2 + 2 * k; if (k > 0.5) p.glow(x, y, 8, C[5], 0.4 * k); p.circle(x, y, r + 1, C[1]); p.circle(x, y, r, k > 0.85 ? WHITE : k > 0.5 ? C[6] : k > 0.2 ? C[4] : C[2]); }
}
