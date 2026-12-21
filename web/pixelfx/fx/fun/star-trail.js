import { sim, pop, P, clamp, TAU, WHITE, PAL, sparkle } from "../_kit.js";

export const meta = {
  name: "Star trail",
  desc: "A wand's path: a glitter of stars pours along a looping curve and falls like dust.",
  tags: ["fun","star","trail","one-shot"],
  size: [190, 150],
  origin: [95, 118],
  duration: 1.9,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.gold, seed: 1 },
};

export const create = sim(meta, (S) => {
  const at = (u) => { const a = u * TAU * 1.15 - 2.6; return [-60 + 120 * u + Math.cos(a) * 18, -54 + Math.sin(a) * 30]; };
  return {
    tick() { const u = S.t / 1.05; if (u < 1) for (let i = 0; i < 3; i++) { const [x, y] = at(u - S.R.range(0, 0.02)); S.ps.spawn(S.R.chance(0.35) ? P.STAR : P.FLAKE, x + S.R.range(-2, 2), y + S.R.range(-2, 2), S.R.range(-16, 16), S.R.range(-8, 34), S.R.range(0.4, 1), S.R.pick([WHITE, S.C[6], S.C[5], S.C[4]]), S.R.range(1, 3)); } },
    cues: [[1.05, () => { const [x, y] = at(1); S.boom(x, y, 56, 0.9); S.spray(P.STAR, 12, x, y, [0, TAU], [20, 100], [0.35, 0.7], [WHITE, S.C[6]], [1, 4]); S.spray(P.MOTE, 24, x, y, [0, TAU], [50, 170], [0.2, 0.45], [WHITE, S.C[5]], [0.8, 1.4]); }]],
    draw(p, t) { const h = clamp(t / 1.05), b = clamp((t - 0.35) / 1.05); for (let u = b; u < h; u += 0.003) { const [x, y] = at(u), k = (u - b) / Math.max(0.01, h - b); p.dot(x, y, k > 0.7 ? WHITE : S.C[5], k * 1.3); if (k > 0.5) p.dot(x, y + 1, S.C[4], k); } if (h < 1) { const [x, y] = at(h); sparkle(p, x, y, 6 + 2 * Math.sin(t * 40), WHITE, S.C[5], 0.8); p.glow(x, y, 26, S.C[5], 0.7); } else { const [x, y] = at(1); pop(p, x, y, 13, (t - 1.05) / 0.22, S.C); } },
  };
});
