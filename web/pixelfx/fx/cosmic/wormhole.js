import { fit, TAU, WHITE, cycle } from "../_kit.js";

export const meta = {
  name: "Wormhole",
  desc: "Rings of light fall away down a tunnel that bends as it turns, stars stretching into it.",
  tags: ["cosmic","wormhole","loop"],
  size: [160, 160],
  origin: [80, 80],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "dark",
  options: { palette: ["#060a24","#10205c","#2448b0","#4a84f0","#8a7cff","#d08cff","#ffd8ff","#ffffff"], seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2.4, w = (t / D) * TAU;
  p.glow(0, 0, 78, C[4], 0.35); p.circle(0, 0, 62, C[0]);
  for (let i = 11; i >= 0; i--) { const q = (i + (t / D) * 12) % 12 / 12, z = 1 - q, r = 64 * Math.pow(1 - z, 1.6) + 3, k = z, bx = Math.cos(w + z * 2) * 13 * k * k, by = Math.sin(w + z * 2) * 13 * k * k; for (let a = 0; a < TAU; a += 0.7 / r) { const s = 0.5 + 0.5 * Math.sin(a * 3 + i * 0.8 * 0 + q * 9 - w); p.dot(bx + Math.cos(a) * r, by + Math.sin(a) * r, q > 0.75 ? (s > 0.6 ? WHITE : C[6]) : q > 0.4 ? C[5] : C[3], (0.35 + s * 0.8) * Math.min(1, (1 - q) * 8, q * 6)); } if (q > 0.5) p.glowRing(bx, by, r, 5, C[4], 0.25); }
  cycle(t, D, 40, 6, 0.9, (age, L, r) => { const a = r.range(0, TAU), k = age / L, d = 74 * (1 - k) ** 1.5, e = d + 9 * (1 - k); p.line(Math.cos(a + k) * e, Math.sin(a + k) * e, Math.cos(a + k) * d, Math.sin(a + k) * d, r.pick([WHITE, C[6], C[4]]), Math.min(1, k * 5)); });
  const cx = Math.cos(w + 2) * 13, cy = Math.sin(w + 2) * 13; p.circle(cx, cy, 5, WHITE); p.glow(cx, cy, 28, C[6], 0.8);
}
