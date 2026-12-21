import { flames, fit, TAU, PAL, cycle } from "../_kit.js";

export const meta = {
  name: "Lava fountain",
  desc: "A small vent throws up a steady fan of molten drops that arc over and fade on the floor.",
  tags: ["lava","fountain","loop"],
  size: [130, 120],
  origin: [65, 100],
  duration: 1.6,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.lava, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.6;
  p.glow(0, -14, 56, C[5], 0.4 + 0.08 * Math.sin((t / D) * TAU * 3));
  p.shade(-20, -9, 20, 1, (x, y) => { const h = 8 * (1 - (Math.abs(x) / 20) ** 1.3); if (-y > h) return; return Math.abs(x) < 6 && -y > h - 2.5 ? C[7] : x < 0 && -y > h - 1.5 ? C[4] : C[1]; });
  flames(p, t, D, { x: 0, y: -6, w: 20, h: 38, C, seed: 2 });
  cycle(t, D, 34, 3, 1.05, (age, L, r) => {
    const vx = r.range(-46, 46), vy = -r.range(130, 235), g = 460, x = vx * age, y = -8 + vy * age + 0.5 * g * age * age, land = (-vy + Math.sqrt(vy * vy - 2 * g * -7)) / g, s = r.range(1, 2.4);
    if (age < land) { const u = Math.hypot(vx, vy + g * age) || 1; p.line(x - (vx / u) * 4, y - ((vy + g * age) / u) * 4, x, y, C[4]); p.circle(x, y, s, age < 0.35 ? C[7] : C[6]); p.glow(x, y, 7, C[5], 0.35); }
    else { const k = 1 - (age - land) / (L - land); p.ellipse(vx * land, 0, s * 2.2 * k, 1, k > 0.5 ? C[6] : C[4], k * 1.4); }
  });
}
