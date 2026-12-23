import { fit, scale, TAU, WHITE, PAL, band, cycle } from "../_kit.js";

export const meta = {
  name: "Regeneration",
  desc: "Green crosses float up around the body while a soft ring pulses at the feet: health ticking back.",
  tags: ["status","regen","loop"],
  size: [60, 80],
  origin: [30, 72],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.heal, seed: 1 },
};

const PLUS = ["..###..", "..#o#..", "###o###", "#ooooo#", "###o###", "..#o#..", "..###.."];
export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2;
  p.glow(0, -20, 34, C[4], 0.25 + 0.1 * Math.sin((t / D) * TAU));
  for (let i = 0; i < 2; i++) { const q = (t / D + i / 2) % 1; band(p, 0, 0, 10 + 16 * q, 0.3, 1.5, (1 - q) * 0.9, [C[2], C[3], C[5], C[6]]); }
  cycle(t, D, 6, 5, 1.3, (age, L, r) => { const x = r.range(-20, 20), y = -r.range(4, 24) - age * 30, k = Math.min(1, age * 5, (L - age) * 3), s = r.chance(0.5) ? 2 : 1; p.glow(x, y, 9, C[5], 0.4 * k); p.sprite(PLUS, { "#": C[2], o: s > 1 ? C[6] : WHITE }, x - 3.5 * s, y - 3.5 * s, { scale: s, a: k }); });
}
