import { sim, pop, P, clamp, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Helix beam",
  desc: "Two ribbons of light twist round a thin core as they drill to the right.",
  tags: ["beams","helix","beam","one-shot"],
  size: [270, 120],
  origin: [36, 84],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.neon, seed: 1 },
};

export const create = sim(meta, (S) => ({
  tick() { if (S.t < 0.25) S.gather(0, -34, 36, [S.C[6], S.C[5]], 0.6); if (S.t > 0.35 && S.t < 1.15 && S.R.chance(0.5)) S.ps.spawn(P.STAR, S.R.range(10, 195), -34 + S.R.range(-14, 14), S.R.range(30, 90), 0, S.R.range(0.2, 0.4), S.R.pick([WHITE, S.C[6]]), S.R.range(0.8, 2)); },
  cues: [[0.28, () => { S.boom(0, -34, 70, 0.9); S.spray(P.SPARK, 16, 0, -34, [-1, 1], [80, 200], [0.2, 0.4], 0); }]],
  draw(p, t) {
    const L = 210 * ease.outCubic(clamp((t - 0.28) / 0.25)), b = 210 * ease.inQuad(clamp((t - 1.05) / 0.35)); if (t < 0.28) return p.circle(0, -34, 7 * (t / 0.28), WHITE), p.glow(0, -34, 24, S.C[5], 0.7);
    for (const z of [-1, 1]) for (let x = b; x < L; x += 0.5) for (let i = 0; i < 2; i++) { const a = x * 0.13 - t * 24 + i * Math.PI, c = Math.cos(a); if (c < 0 === z > 0) continue; const y = -34 + Math.sin(a) * 13 * Math.min(1, x / 24 + 0.15); for (let d = 0; d < (z > 0 ? 3 : 2); d++) p.px(x, y + d - 1, z > 0 ? (d === 0 ? WHITE : i ? S.C[6] : S.C[5]) : S.C[3]); if (x % 8 === 0) p.glow(x, y, 9, S.C[5], 0.25); }
    if (b < L) { p.beam(b, -34, L, -34, 2, WHITE); p.glowLine(b, -34, L, -34, 15, S.C[5], 0.5); p.glow(L, -34, 22, S.C[6], 0.7); } pop(p, 0, -34, 13, (t - 0.28) / 0.2, S.C);
  },
}));
