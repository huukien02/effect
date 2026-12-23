import { fit, TAU, WHITE, PAL, sparkle, cycle } from "../_kit.js";

export const meta = {
  name: "Mana vortex",
  desc: "A swirl of violet light spins in the air, spiral arms winding into a white-hot eye as specks are drawn in.",
  tags: ["arcane","mana","vortex","loop"],
  size: [120, 100],
  origin: [60, 90],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.arcane, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2, w = (t / D) * TAU, Y = -46;
  p.glow(0, Y, 60, C[4], 0.45);
  p.shade(-48, Y - 30, 48, Y + 30, (x, y) => { const dy = (y - Y) / 0.62, d = Math.hypot(x, dy); if (d > 46) return; const a = Math.atan2(dy, x), s = Math.sin(a * 3 - Math.log(d + 1) * 4.5 + w * 2), v = (s + 0.5) * (1 - d / 46); if (v < 0.35) return; p.blend(x, y, v > 1.05 ? WHITE : v > 0.8 ? C[6] : v > 0.6 ? C[5] : C[4], Math.min(1, (v - 0.35) * 2.2)); });
  cycle(t, D, 24, 3, 0.9, (age, L, r) => { const k = age / L, a = r.range(0, TAU) + k * 4, d = 46 * (1 - k) ** 1.4; p.dot(Math.cos(a) * d, Y + Math.sin(a) * d * 0.62, k > 0.7 ? WHITE : C[6], Math.min(1, k * 5)); });
  p.circle(0, Y, 4, WHITE); sparkle(p, 0, Y, 8 + 2 * Math.sin(w * 3), WHITE, C[6], 0.8);
}
