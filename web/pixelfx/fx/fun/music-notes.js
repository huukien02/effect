import { fit, scale, TAU, WHITE, PAL, cycle } from "../_kit.js";

export const meta = {
  name: "Music notes",
  desc: "Notes hop up off a wavy staff, each in its own color, bobbing to the beat.",
  tags: ["fun","music","notes","loop"],
  size: [140, 120],
  origin: [70, 98],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.candy, seed: 1 },
};

const NOTE = ["...##.", "...###", "...#.#", "...#..", ".###..", "####..", "###...", ".#...."], PAIR = [".#####", ".#####", ".#...#", ".#...#", "##..##", "##..##"];
export function draw(p, t, o) {
  const C = fit(o.palette, 7), D = 2.4, w = (t / D) * TAU;
  for (let i = 0; i < 5; i++) for (let x = -56; x <= 56; x++) p.dot(x, -8 - i * 5 + Math.sin(x * 0.07 + w) * 4, C[(i + 4) % 7], 0.8 * (1 - (Math.abs(x) / 58) ** 3));
  cycle(t, D, 9, 5, 1.7, (age, L, r, i) => { const k = age / L, x = r.range(-46, 46) + Math.sin(age * 4 + i) * 5, y = -16 - 66 * k - Math.abs(Math.sin(age * 5.2)) * 5, a = Math.min(1, k * 8, (1 - k) * 4), c = C[i % 7], s = i % 3 ? NOTE : PAIR; p.sprite(s, { "#": scale(c, 0.4) }, x + 1, y + 1, { scale: 2, a }); p.sprite(s, { "#": c }, x, y, { scale: 2, a }); p.px(x + 1, y + 10, WHITE); p.glow(x + 5, y + 7, 14, c, 0.35 * a); });
}
