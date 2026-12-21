import { motes, fit, hex, PAL, cycle } from "../_kit.js";

export const meta = {
  name: "Chimney smoke",
  desc: "Dark smoke rolls out in fat lit puffs that lean with the breeze and fade.",
  tags: ["smoke","chimney","loop"],
  size: [130, 150],
  origin: [40, 132],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.smoke, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 3;
  cycle(t, D, 24, 7, 2.5, (age, L, r) => { const k = age / L, s = r.range(4, 6) + 12 * k, x = r.range(-3, 3) + 58 * k ** 1.4 + Math.sin(k * 6 + r.next() * 6) * 3, y = -3 - 108 * k ** 0.85, a = Math.min(1, k * 8) * (1 - k) ** 0.8; p.disc(x, y, s, k < 0.4 ? C[2] : C[3], 0.6 * a); p.disc(x - s * 0.2, y - s * 0.22, s * 0.68, k < 0.4 ? C[3] : C[4], 0.55 * a); p.disc(x - s * 0.35, y - s * 0.42, s * 0.36, C[6], 0.45 * a); });
  p.glow(0, -2, 12, hex("#ff8a2a"), 0.35); motes(p, t, D, 7, 3, 0.9, (r) => ({ x: r.range(-4, 4), y: -4, vx: 9, vy: -r.range(30, 60), sway: 2, c: hex("#ff9a3a") }));
}
