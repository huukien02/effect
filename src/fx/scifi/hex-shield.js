import { fit, PAL, band, rand } from "../_kit.js";

export const meta = {
  name: "Hex shield",
  desc: "A dome of hexagonal cells stands over the floor; a pulse runs out through it and lights the cells as it passes.",
  tags: ["scifi","hex","shield","loop"],
  size: [130, 140],
  origin: [65, 124],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.cyber, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2, w = t / D, R0 = 52, q = 5.5;
  p.glow(0, -20, 64, C[4], 0.22);
  p.shade(-R0 - 1, -R0 - 1, R0 + 1, 0, (x, y) => { const dy = -y, d = Math.hypot(x, dy); if (d > R0 || y > 0) return; const e = R0 - d;
    const hy = dy / (q * 0.866), row = Math.round(hy), col = Math.round(x / q - (row & 1) * 0.5), cx = (col + (row & 1) * 0.5) * q, cy = row * q * 0.866, dd = Math.max(Math.abs(x - cx) * 1.15, Math.abs(dy - cy) * 1.3 + Math.abs(x - cx) * 0.4);
    const sw = (((d / R0 - w) % 1) + 1) % 1, lit = Math.exp(-(((sw < 0.5 ? sw : 1 - sw) * 9) ** 2)), cell = 0.3 + 0.7 * rand(row, col, 1);
    if (e < 1.3) return C[6]; if (dd > q * 0.43) return void p.blend(x, y, C[5], 0.3 + 0.5 * lit); p.blend(x, y, C[4], 0.08 + 0.32 * lit * cell + 0.1 * (1 - e / R0) ** 3); });
  band(p, 0, 0, R0, 0.25, 2, 1, [C[2], C[4], C[5], C[6]]);
}
