import { motes, fit, TAU, WHITE, PAL, crystal, cycle, rand } from "../_kit.js";

export const meta = {
  name: "Ice aura",
  desc: "Cold rolls off the body: mist hugs the floor, flakes turn slowly round and crystals grow and fade.",
  tags: ["aura","ice","loop"],
  size: [130, 130],
  origin: [65, 108],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.ice, seed: 1 },
};

export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 3;
  if (back) { p.glow(0, -30, 60, C[4], 0.35); motes(p, t, D, 22, 3, 1.5, (r) => ({ x: r.range(-38, 38), y: -r.range(0, 8), vx: r.sign() * 9, vy: -r.range(1, 6), kind: "puff", s: r.range(6, 11), c: r.pick([C[5], C[6]]) })); }
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + (t / D) * TAU, z = Math.sin(a); if (z < 0 !== back) continue; const r = 36 + 10 * rand(i, 1), x = Math.cos(a) * r, y = -10 - 74 * rand(i, 2) + z * 8, tw = 0.5 + 0.5 * Math.sin((t / D) * TAU * 3 + i * 2); p.px(x, y, back ? C[4] : WHITE); if (tw > 0.45) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.px(x + dx, y + dy, back ? C[3] : C[6]); p.glow(x, y, 6, C[5], 0.35 * tw); }
  if (!back) cycle(t, D, 9, 7, 1.4, (age, L, r) => { const x = r.range(-42, 42), k = Math.min(1, age * 6, (L - age) * 4); crystal(p, x, 1, r.range(8, 19) * k, 6, x * 0.12, C); });
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
