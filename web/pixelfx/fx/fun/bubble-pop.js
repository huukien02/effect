import { sim, P, B, clamp, ease, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Bubble pop",
  desc: "A soap bubble swells, wobbles with a rainbow skin and pops into a ring of drops.",
  tags: ["fun","bubble","pop","one-shot"],
  size: [100, 110],
  origin: [50, 84],
  duration: 1.5,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#ff8ad0","#ffc86a","#a8f090","#6ad8ff","#a48cff","#f0f8ff","#ffffff"], seed: 1 },
};

const GO = 0.95;
export const create = sim(meta, (S) => ({
  cues: [[GO, () => { S.lights.add(0, -42, 50, WHITE, 0.6, 0.2); for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; S.bits.add({ kind: B.DRIP, x: Math.cos(a) * 24, y: -42 + Math.sin(a) * 24, vx: Math.cos(a) * S.R.range(30, 80), vy: Math.sin(a) * S.R.range(30, 80), c: S.R.pick(S.C), life: 0.45, g: 0.35 }); } S.spray(P.STAR, 6, 0, -42, [0, TAU], [20, 70], [0.25, 0.45], WHITE, [1, 3], { sx: 14, sy: 14 }); }]],
  draw(p, t) {
    if (t < GO) { const r = 25 * ease.outBack(clamp(t / 0.55)), w = 1 + 0.07 * Math.sin(t * 17) * (1 - t * 0.5); p.shade(-32, -74, 32, -10, (x, y) => { const dx = x / w, dy = (y + 42) * w, d = Math.hypot(dx, dy) / r; if (d > 1) return; const a = Math.atan2(dy, dx) / TAU + 0.5, c = S.C[Math.floor((((a * 2 + t * 0.6 + d * 0.4) % 1) + 1) % 1 * 5)]; if (d > 0.94) return c; if (d > 0.72) { p.blend(x, y, c, (d - 0.72) * 1.9); return; } p.blend(x, y, WHITE, 0.05); }); p.arc(0, -42, r * 0.78, 2, 3.5, 4.4, WHITE); p.circle(-r * 0.62, -42 + r * 0.02, 1, WHITE); p.arc(0, -42, r * 0.8, 1, 0.5, 1.1, WHITE); p.glow(0, -42, r * 1.5, S.C[3], 0.22); return; }
    const u = (t - GO) / 0.22; if (u < 1) for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; p.line(Math.cos(a) * (26 + 8 * u), -42 + Math.sin(a) * (26 + 8 * u), Math.cos(a) * (30 + 14 * u), -42 + Math.sin(a) * (30 + 14 * u), i % 2 ? WHITE : S.C[i % 5], 1.2 - u); }
  },
}));
