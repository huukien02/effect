import { UP, sim, P, fit, clamp, smooth, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Blade wave",
  desc: "A standing crescent of energy tears along the floor to the right, ripping up rocks and dust as it goes.",
  tags: ["melee","blade","wave","one-shot"],
  size: [240, 110],
  origin: [30, 96],
  duration: 1.5,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.neon, seed: 1 },
};

export const create = sim(meta, (S) => {
  const C = S.C, X = (t) => 10 + 186 * ease.outQuad(clamp(t / 0.9)), K = (t) => 1 - smooth(0.7, 1, t);
  return {
    cues: [[0.02, () => S.boom(10, -30, 50, 0.8, 0.2)]],
    tick() { if (S.t < 0.9) { const x = X(S.t); S.rocks(S.R.chance(0.35) ? 1 : 0, x - 6, -1, [UP - 0.8, UP + 0.2], [80, 200], [1.5, 3.5], fit(PAL.stone, 6)); S.spray(P.DUST, 1, x - 8, -2, [Math.PI + 0.2, Math.PI + 1], [20, 60], [0.4, 0.8], fit(PAL.dust, 6)[4], [3, 6]); if (S.R.chance(0.5)) S.ps.spawn(P.SPARK, x, -S.R.range(2, 40), -S.R.range(40, 120), -S.R.range(0, 60), 0.3); } },
    draw(p, t) {
      const k = K(t), x0 = X(t); if (k <= 0) return;
      for (let x = 10; x < x0; x++) p.dot(x, 0, C[5], k * clamp(1 - (x0 - x) / 120));
      for (let j = 3; j >= 0; j--) { const x = X(Math.max(0, t - j * 0.035)), a = k * (j ? 0.5 - j * 0.12 : 1.2), th = j ? 3 : 8; p.shade(x - 26, -58, x + 2, 1, (px, y) => { const v = -y / 56, s = 2 * v - 1, outer = x - 16 * s * s, inner = outer - th * (1 - s * s) - 1; if (v < 0 || v > 1 || px > outer || px < inner) return; const q = (outer - px) / (outer - inner); p.dot(px, y, j ? C[5] : q < 0.25 ? WHITE : q < 0.6 ? C[6] : C[4], a); }); }
      p.glow(x0 - 6, -28, 34, C[5], 0.5 * k);
    },
  };
});
