import { sim, P, clamp, smooth, ease, WHITE } from "../_kit.js";

export const meta = {
  name: "Wind blade",
  desc: "A thin crescent flies off to the right, spinning up smaller blades and curls of air behind it.",
  tags: ["slashes","wind","blade","one-shot"],
  size: [230, 110],
  origin: [40, 82],
  duration: 0.9,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#0e2a24","#1a4a40","#2f7a66","#58b498","#94e0c4","#cdf8e4","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => {
  const X = (t) => -6 + 176 * ease.outQuad(clamp(t / 0.7));
  return {
    tick() { if (S.t < 0.62 && S.R.chance(0.5)) S.ps.spawn(P.MOTE, X(S.t) - S.R.range(2, 20), -40 + S.R.range(-24, 24), -S.R.range(20, 90), S.R.range(-8, 8), S.R.range(0.2, 0.4), S.R.pick([S.C[5], S.C[6]]), 0.9); },
    draw(p, t) {
      for (let j = 3; j >= 0; j--) {
        const u = t - j * 0.05, k = 1 - smooth(0.5, 0.8, t); if (u <= 0 || k <= 0) continue;
        const x = X(u) - 34, r = 36 - j * 3;
        for (let a = -1.05; a <= 1.05; a += 0.02) { const w = (1 - (a / 1.05) ** 2) * (j ? 1.6 : 7); for (let d = 0; d <= w; d += 0.8) p.dot(x + Math.cos(a) * (r - d), -40 + Math.sin(a) * (r - d) * 0.86, j ? S.C[5] : d < 1.4 ? WHITE : d < w * 0.5 ? S.C[6] : S.C[4], k * (j ? 0.65 - j * 0.12 : 1.3 - d / 9)); }
        if (!j) p.glow(x + r, -40, 30, S.C[5], 0.55 * k);
      }
    },
  };
});
