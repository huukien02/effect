import { fit, TAU, PAL, cycle } from "../_kit.js";

export const meta = {
  name: "Blood orb",
  desc: "A sphere of blood turns in the air, its surface rippling, thin streams circling it and falling back.",
  tags: ["blood","orb","loop"],
  size: [100, 120],
  origin: [50, 100],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.blood, seed: 1 },
};

export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 2.4, w = (t / D) * TAU, Y = -56 + Math.sin(w) * 2;
  if (back) p.glow(0, Y, 46, C[5], 0.4);
  for (let i = 0; i < 3; i++) for (let s = 0; s < 1; s += 0.012) { const a = w + (i / 3) * TAU - s * 2.4, r = 27 - 5 * Math.sin(s * 3), z = Math.sin(a), x = Math.cos(a) * r, y = z * 8 * Math.cos(i * 1.1 - 0.6) + Math.cos(a) * 9 * Math.sin(i * 2.1); if (z < 0 !== back) continue; const q = 2.3 * (1 - s); p.circle(x, Y + y, q, s < 0.12 ? C[7] : back ? C[2] : C[4]); }
  if (back) return;
  p.shade(-21, Y - 21, 21, Y + 21, (x, y) => { const g = Math.atan2(y - Y, x), d = Math.hypot(x, y - Y), r = 16.5 + 0.7 * Math.sin(g * 3 + w * 2) + 0.35 * Math.sin(g * 5 - w * 3); if (d > r) return; const l = (-x * 0.6 - (y - Y) * 0.8) / r, n = Math.sin(x * 0.35 + w * 2 + Math.sin(y * 0.3 + w)) * 0.18; return d > r - 1.2 ? C[1] : l + n > 0.62 ? C[7] : l + n > 0.4 ? C[5] : l + n > -0.1 ? C[4] : l + n > -0.55 ? C[3] : C[2]; });
  cycle(t, D, 4, 3, 0.75, (age, L, r) => { const x = r.range(-9, 9), y = Y + 15 + 180 * age * age; if (y < 0) p.px(x, y, C[5]), p.px(x, y - 1, C[4]), p.px(x, y - 2, C[3]); else p.ellipse(x, 0, 3 * (1 - (age - 0.47) / 0.28), 0.9, C[4]); });
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
