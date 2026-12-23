import { fit, TAU, WHITE, PAL, cycle } from "../_kit.js";

export const meta = {
  name: "Angel wings",
  desc: "A pair of feathered wings of light spread behind the body and beat slowly, shedding glowing feathers.",
  tags: ["holy","angel","wings","loop"],
  size: [180, 130],
  origin: [90, 122],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.holy, seed: 1 },
};

export function drawBack(p, t, o) {
  const C = fit(o.palette, 8), D = 2.4, f = Math.sin((t / D) * TAU) * 0.16, Y0 = -62;
  p.glow(0, Y0, 70, C[4], 0.35);
  for (const s of [-1, 1]) for (let row = 2; row >= 0; row--) { const n = [9, 8, 6][row], L = [52, 36, 20][row]; for (let i = 0; i < n; i++) { const q = i / (n - 1), a = -Math.PI / 2 + s * (0.35 + q * 1.9) - s * f * (1 + q), base = 6 + q * 18 * (row ? 0.6 : 1), bx = s * 4 + Math.cos(-Math.PI / 2 + s * (0.2 + q * 1.4)) * base * 0.5, by = Y0 + 4 + q * 10, l = L * (row === 0 ? 0.65 + 0.35 * Math.sin(q * Math.PI * 0.9 + 0.3) : 0.7 + 0.3 * Math.sin(q * Math.PI)), tx = bx + Math.cos(a) * l, ty = by + Math.sin(a) * l * 0.85; p.beam(bx, by, tx, ty, row === 0 ? 2.6 : 3.2, C[row === 0 ? 5 : row === 1 ? 6 : 7]); p.line(bx, by, tx, ty, row === 2 ? WHITE : C[7]); } }
}
export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2.4;
  cycle(t, D, 6, 4, 1.6, (age, L, r) => { const x = r.sign() * r.range(20, 66) + Math.sin(age * 3) * 6, y = -r.range(60, 100) + age * 30, g = Math.cos(age * 3 + r.next() * 6) * 0.7, a = Math.min(1, age * 5, (L - age) * 4); for (let d = -3; d <= 3; d++) p.dot(x + d, y + d * g, d > 1 ? C[5] : WHITE, a); p.glow(x, y, 7, C[5], 0.3 * a); });
}
