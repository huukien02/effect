import { fit, TAU, WHITE, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Dust motes",
  desc: "A warm shaft of sunlight slants down, and dust drifting through it catches the light and glints.",
  tags: ["weather","dust","motes","loop"],
  size: [160, 140],
  origin: [80, 132],
  duration: 4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.gold, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 4, cx = (y) => -40 + ((y + 128) / 128) * 80, hw = (y) => 16 + ((y + 128) / 128) * 14;
  p.shade(-80, -128, 80, 0, (x, y) => { const d = Math.abs(x - cx(y)) / hw(y); if (d > 1) return; p.blend(x, y, C[6], (1 - d) ** 1.5 * 0.22 * (0.85 + 0.15 * Math.sin(y * 0.1 + (t / D) * TAU))); });
  p.ellipse(40, 0, 30, 4, C[6], 0.3);
  for (let i = 0; i < 70; i++) { const q = (rand(i, 2) + t / D) % 1, x = -72 + rand(i, 1) * 144 + Math.sin((t / D) * TAU + i) * 5, y = -4 - q * 120, d = Math.abs(x - cx(y)) / hw(y), k = Math.min(1, q * 6, (1 - q) * 6), lit = d < 1 ? 1 - d : 0; p.dot(x, y, lit > 0.3 ? WHITE : C[4], k * (0.25 + 0.75 * lit)); if (lit > 0.6 && rand(i, 5) > 0.7) p.glow(x, y, 4, C[6], 0.4 * k); }
}
