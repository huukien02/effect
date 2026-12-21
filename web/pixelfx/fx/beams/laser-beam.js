import { sim, pop, ray, P, clamp, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Laser beam",
  desc: "A point charges at the muzzle, then a thick beam fires right across, crawling with light, and pinches shut.",
  tags: ["beams","laser","beam","one-shot"],
  size: [310, 130],
  origin: [48, 94],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.cyber, seed: 1 },
};

const GO = 0.45, END = 1.35;
export const create = sim(meta, (S) => ({
  tick() { const t = S.t; if (t < GO - 0.06) S.gather(0, -32, 44, [S.C[6], S.C[5]], 0.7); if (t > GO && t < END) { if (S.R.chance(0.6)) S.ps.spawn(P.MOTE, S.R.range(0, 200), -32 + S.R.sign() * S.R.range(5, 10), S.R.range(60, 200), S.R.range(-25, 25), S.R.range(0.15, 0.35), S.R.pick([S.C[6], WHITE]), 0.9); if (S.R.chance(0.2)) S.lights.add(6, -32, 44, S.C[5], 0.5, 0.15); } },
  cues: [[GO, () => { S.boom(0, -32, 90, 1); S.spray(P.SPARK, 24, 4, -32, [-1.2, 1.2], [80, 240], [0.2, 0.4], 0); }]],
  draw(p, t) { if (t < GO) { const r = 6 * (t / GO); p.circle(0, -32, r + 1.3, S.C[5]); p.circle(0, -32, r, WHITE); p.glow(0, -32, 12 + 24 * (t / GO), S.C[5], 0.7); } const k = ease.outBack(clamp((t - GO) / 0.09), 2.4) * (1 - ease.inCubic(clamp((t - END) / 0.25))); if (t > GO && k > 0) ray(p, 0, -32, 222, -32, 8.5, t, S.C, k), p.circle(0, -32, 11 * k, WHITE), p.ring(0, -32, 13.5 * k, 1.5, S.C[6]); pop(p, 0, -32, 17, (t - GO) / 0.22, S.C); },
}));
