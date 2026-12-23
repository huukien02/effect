import { sim, fit, clamp, ease, PAL } from "../_kit.js";

export const meta = {
  name: "Curtain close",
  desc: "Red stage curtains sweep in from both sides under a gold-trimmed valance, meet, and draw back open.",
  tags: ["transitions","curtain","close","one-shot"],
  size: [320, 180],
  origin: [0, 0],
  duration: 2.2,
  loop: false,
  fps: 30,
  bg: "sky",
  options: { palette: ["#1a0206","#3a0610","#64101c","#8e1a28","#b82a36","#d84a4a","#f07a6a","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => {
  const C = S.C, G = fit(PAL.gold, 6), X = (t) => (t < 0.8 ? ease.inOutCubic(t / 0.8) : t < 1.2 ? 1 : 1 - ease.inOutCubic(clamp((t - 1.2) / 0.85)));
  return {
    draw(p, t) {
      const c = X(t), half = 161 * c, sw = Math.sin(Math.PI * clamp(t < 0.8 ? t / 0.8 : (t - 1.2) / 0.85)) * (t < 0.8 ? 1 : -1); if (half < 0.5) return;
      for (const s of [-1, 1]) p.shade(s < 0 ? 0 : 320 - half, 1, s < 0 ? half : 319, 179, (x, y) => { const from = s < 0 ? x : 320 - x; if (from > half || x > 319.5 || x < 0) return; const u = from / half, l = Math.sin(u * 14 * Math.PI + (y / 180) * sw * 2) * 0.5 + 0.5; return 180 - y < 4 ? G[3] : half - from < 2 ? C[2] : l > 0.85 ? C[6] : l > 0.6 ? C[5] : l > 0.35 ? C[4] : l > 0.15 ? C[3] : C[2]; });
      const vy = 18 * Math.min(1, c * 2); if (vy > 1) { p.rect(0, 0, 320, vy, C[3]); for (let x = 0; x < 320; x += 16) p.circle(x + 8, vy, Math.min(8, vy - 1), C[3]); if (vy > 2) p.rect(0, vy - 2, 320, 2, G[4]); }
    },
  };
});
