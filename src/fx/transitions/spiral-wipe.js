import { sim, clamp, ease, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Spiral wipe",
  desc: "Darkness winds in from the edges in a spiral with a glowing rim, closes on the middle, then unwinds back out.",
  tags: ["transitions","spiral","wipe","one-shot"],
  size: [320, 180],
  origin: [0, 0],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "sky",
  options: { palette: ["#0b0a14","#1a1630","#2e2856","#4a3f8a","#7a6ad0","#b0a4ff","#e0dcff","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => {
  const C = S.C, R0 = Math.hypot(160, 90);
  return {
    draw(p, t) {
      const cl = ease.inOutQuad(clamp(t / 0.8)) * 1.03, op = t < 1.1 ? -1 : ease.inOutQuad(clamp((t - 1.1) / 0.8)) * 1.03 - 0.03; if (op >= 1) return;
      for (let y = 0; y < 180; y += 2) for (let x = 0; x < 320; x += 2) { const dx = x + 1 - 160, dy = y + 1 - 90, a = (Math.atan2(dy, dx) / TAU + 1) % 1, s = (a + (1 - Math.hypot(dx, dy) / R0) * 1.2) / 2.2; if (s > cl || s < op) { const e = Math.min(cl < 1.02 ? s - cl : 9, op > -1 ? op - s : 9); if (e >= 0 && e < 0.02) p.rect(x, y, 2, 2, e < 0.007 ? WHITE : e < 0.013 ? C[6] : C[4]); continue; } p.rect(x, y, 2, 2, C[0]); }
    },
  };
});
