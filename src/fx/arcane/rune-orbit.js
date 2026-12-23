import { motes, circleOnFloor, fit, scale, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Rune orbit",
  desc: "Glowing runes circle the waist on a tilted ring over a turning magic circle, passing in front and behind.",
  tags: ["arcane","rune","orbit","loop"],
  size: [130, 116],
  origin: [65, 100],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.arcane, seed: 1 },
};

const RUNES = [[".#.", "###", ".#.", ".#.", "#.#"], ["#.#", ".#.", "###", "#..", "##."], ["###", "#.#", ".#.", "#.#", "###"], ["#..", "##.", "#.#", ".##", "..#"], [".#.", "#.#", "#.#", ".#.", "###"], ["##.", "#.#", "##.", "#.#", "##."]];
export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 3, w = (t / D) * TAU;
  if (back) { circleOnFloor(p, 0, 0, 40, t / D, C, 0.9, 5, TAU); p.glow(0, -40, 60, C[4], 0.3); }
  RUNES.forEach((r, i) => { const a = w + (i / 6) * TAU, z = Math.sin(a); if ((z < 0) !== back) return; const x = Math.cos(a) * 42, y = -40 + z * 10 + Math.sin(w * 2 + i) * 3, k = 0.55 + 0.45 * z; p.glow(x, y, 12, C[5], 0.5 * k); p.sprite(r, { "#": back ? C[4] : z > 0.5 ? WHITE : C[6] }, x - 3, y - 5, { scale: 2, a: back ? 0.6 : 1 }); });
  if (!back) motes(p, t, D, 14, 7, 1, (r) => ({ x: r.range(-40, 40), y: -r.range(10, 70), vy: -r.range(10, 25), kind: "star", s: 2, c: C[6] }));
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
