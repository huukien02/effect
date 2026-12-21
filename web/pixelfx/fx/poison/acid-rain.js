import { fit, TAU, PAL, band, cycle, rand } from "../_kit.js";

export const meta = {
  name: "Acid rain",
  desc: "Green rain falls on a patch of floor; every drop splashes, smokes and eats a glowing spot.",
  tags: ["poison","acid","rain","loop"],
  size: [150, 156],
  origin: [75, 134],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.poison, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2;
  p.glow(0, -2, 66, C[4], 0.28);
  for (let i = 0; i < 9; i++) { const x = (rand(i, 7) - 0.5) * 112, w = 5 + 7 * rand(i, 8); p.ellipse(x, 1, w, 1.4, C[i % 2 ? 3 : 4], 0.7 + 0.2 * Math.sin((t / D) * TAU + i)); }
  cycle(t, D, 96, 5, 0.78, (age, L, r) => {
    const x0 = r.range(-62, 56), y1 = r.range(-2, 3), T = 0.34;
    if (age < T) { const u = age / T, y = -122 + (122 + y1) * u, x = x0 + 8 * u; p.line(x - 0.8, y - 9, x, y, (v) => (v > 0.6 ? C[7] : v > 0.3 ? C[6] : C[4])); p.glow(x, y, 5, C[5], 0.25); }
    else { const k = (age - T) / (L - T), x = x0 + 8; band(p, x, y1, 1 + 7 * k, 0.28, 1.5, 1 - k, [C[3], C[4], C[5], C[7]]); if (k < 0.5) for (const s of [-1, 1]) p.px(x + s * 7 * k * 2, y1 - 8 * Math.sin(k * 2 * Math.PI) , C[6]); p.disc(x, y1 - 12 * k, 2 + 3 * k, C[5], 0.3 * (1 - k)); }
  });
}
