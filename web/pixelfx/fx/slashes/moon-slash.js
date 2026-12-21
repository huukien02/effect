import { sim, P, clamp, bump, ease, TAU, WHITE, sparkle } from "../_kit.js";

export const meta = {
  name: "Moon slash",
  desc: "A full moon of steel light: the blade draws a complete circle that hangs, thins to a crescent and scatters into petals of light.",
  tags: ["slashes","moon","slash","one-shot"],
  size: [180, 170],
  origin: [90, 146],
  duration: 1.5,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#101a3a","#22408a","#3f74d8","#7fb4ff","#bcdcff","#e6f4ff","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.2, () => S.boom(0, -66, 84, 0.8, 0.5)], [0.55, () => { for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; S.ps.spawn(i % 3 ? P.FLAKE : P.STAR, Math.cos(a) * 52, -66 + Math.sin(a) * 52, Math.cos(a + 1.2) * 34, Math.sin(a + 1.2) * 34, S.R.range(0.4, 0.8), S.R.pick([WHITE, S.C[6], S.C[5]]), S.R.range(1, 2.4)); } }]],
  back(p, t) { const k = bump(t, 0.05, 0.9); if (k > 0) p.disc(0, -66, 50, S.C[3], 0.22 * k), p.glow(0, -66, 70, S.C[4], 0.4 * k); },
  draw(p, t) {
    const h = ease.inOutCubic(clamp(t / 0.28)), gone = ease.inOutQuad(clamp((t - 0.45) / 0.5));
    if (gone >= 1) return;
    p.shade(-56, -122, 56, -10, (x, y) => {
      const dy = y + 66, d = Math.hypot(x, dy); if (d > 54) return;
      let a = Math.atan2(dy, x) + Math.PI / 2; if (a < 0) a += TAU; if (a / TAU > h) return;
      const inner = Math.hypot(x - 10 - gone * 4, dy + 4) - (44 + gone * 13); if (inner < 0) return;
      p.dot(x, y, d > 52 ? WHITE : d > 49.5 ? S.C[7] : inner > 5 ? S.C[5] : S.C[4], (1.25 - (54 - d) / 22) * (1 - gone * 0.7));
    });
    if (t < 0.3) { const a = h * TAU - Math.PI / 2; sparkle(p, Math.cos(a) * 52, -66 + Math.sin(a) * 52, 6, WHITE, S.C[6], 0.9); }
    p.glowRing(0, -66, 52, 9, S.C[5], 0.5 * (1 - gone));
  },
}));
