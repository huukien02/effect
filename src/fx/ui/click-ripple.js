import { sim, clamp, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Click ripple",
  desc: "A tap marker: a bright dot, four ticks flicking out and rings rippling away.",
  tags: ["ui","click","ripple","one-shot"],
  size: [80, 80],
  origin: [40, 40],
  duration: 0.8,
  loop: false,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.cyber, seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.01, () => S.lights.add(0, 0, 30, S.C[5], 0.7, 0.15)]],
  draw(p, t) {
    const C = S.C; for (let i = 0; i < 3; i++) { const u = (t - i * 0.09) / 0.45; if (u > 0 && u < 1) p.ring(0, 0, 4 + 26 * ease.outCubic(u), 2 * (1 - u) + 0.6, i ? C[5] : WHITE, 1 - u); }
    const k = 1 - clamp(t / 0.3); if (k > 0) { p.circle(0, 0, 5 * k + 1, C[5]); p.circle(0, 0, 4 * k, WHITE); for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + Math.PI / 4, r0 = 8 + 14 * (1 - k); p.line(Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * (r0 + 5 * k), Math.sin(a) * (r0 + 5 * k), WHITE); } }
  },
}));
