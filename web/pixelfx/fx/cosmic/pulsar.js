import { fit, TAU, WHITE, PAL, sparkle, band } from "../_kit.js";

export const meta = {
  name: "Pulsar",
  desc: "A tiny white star spins with two beams sweeping round it, a ring of light shed on every turn.",
  tags: ["cosmic","pulsar","loop"],
  size: [180, 150],
  origin: [90, 75],
  duration: 1.8,
  loop: true,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.cyber, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.8, a = (t / D) * TAU;
  p.glow(0, 0, 66, C[4], 0.4);
  for (let i = 0; i < 3; i++) { const q = (t / D + i / 3) % 1; band(p, 0, 0, 12 + 72 * q, 0.34, 2.5, (1 - q) * Math.min(1, q * 6), [C[2], C[3], C[5], C[6]]); }
  for (const s of [0, Math.PI]) { const dx = Math.cos(a + s) * 0.55, dy = -Math.cos(s) * 0.83 * 1 + Math.sin(a + s) * 0.18, L = 70 / Math.max(0.6, Math.abs(dy)); for (let d = 6; d < L; d += 0.8) { const w = 1 + d * 0.085, k = 1 - d / L; for (let e = -w; e <= w; e += 0.8) p.dot(dx * d - dy * e, dy * d + dx * e, Math.abs(e) < w * 0.35 ? WHITE : Math.abs(e) < w * 0.7 ? C[6] : C[4], k * 1.3 * (1.2 - Math.abs(e) / w)); } p.glowLine(0, 0, dx * L * 0.8, dy * L * 0.8, 18, C[5], 0.4); }
  p.circle(0, 0, 8, C[5]); p.circle(0, 0, 6.5, WHITE); sparkle(p, 0, 0, 13 + 3 * Math.sin(a * 4), C[6], C[5], 0.6);
}
