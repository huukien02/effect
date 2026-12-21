import { sim, P, clamp, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Dash smoke",
  desc: "A long trail of puffs left behind by a dash, thickest where it started, with speed lines through it.",
  tags: ["smoke","dash","one-shot"],
  size: [180, 70],
  origin: [130, 50],
  duration: 0.9,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.smoke, seed: 1 },
};

export const create = sim(meta, (S) => ({
  tick() { if (S.t < 0.2) { const x = -110 + 115 * (S.t / 0.2); for (let i = 0; i < 2; i++) S.ps.spawn(P.DUST, x + S.R.range(-6, 6), -S.R.range(2, 20), -S.R.range(5, 50), -S.R.range(4, 22), S.R.range(0.35, 0.7), S.R.pick([S.C[5], S.C[6], S.C[7]]), S.R.range(3, 7) * (1.3 - S.t * 3)); } },
  cues: [[0, () => { S.spray(P.DUST, 12, -110, -3, [Math.PI, Math.PI + 1.3], [10, 50], [0.4, 0.8], [S.C[5], S.C[6]], [4, 8]); S.lights.add(-104, -14, 28, S.C[7], 0.4, 0.15); }]],
  draw(p, t) { for (let i = 0; i < 6; i++) { const h = clamp((t - i * 0.01) / 0.18), b = clamp((t - 0.09 - i * 0.012) / 0.24); if (b < h) p.line(-110 + 145 * b, -6 - i * 5, -110 + 145 * h, -6 - i * 5, i % 2 ? S.C[7] : WHITE, (u) => 0.3 + u); } },
}));
