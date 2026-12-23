import { sim, clamp, ease } from "../_kit.js";

export const meta = {
  name: "Ink wipe",
  desc: "Blots of ink splash across the screen and spread until it is black, then shrink away again.",
  tags: ["transitions","ink","wipe","one-shot"],
  size: [320, 180],
  origin: [0, 0],
  duration: 2.2,
  loop: false,
  fps: 30,
  bg: "sky",
  options: { palette: ["#07060c","#14121e","#22203a","#3a3660","#5a5690","#8a86c0","#c4c0ec","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => {
  const C = S.C, R = S.R, BL = Array.from({ length: 15 }, (_, i) => ({ x: (i % 5) * 80 + R.range(-15, 15), y: Math.floor(i / 5) * 90 + R.range(-15, 15), r: R.range(72, 100), at: R.range(0, 0.35), out: 1.2 + R.range(0, 0.35), ph: R.range(0, 6) }));
  return {
    draw(p, t) {
      const rad = BL.map((b) => b.r * ease.outCubic(clamp((t - b.at) / 0.45)) * (1 - ease.inCubic(clamp((t - b.out) / 0.5)))); if (rad.every((r) => r < 0.5)) return;
      for (let y = 0; y < 180; y += 2) for (let x = 0; x < 320; x += 2) { let f = -1; for (let i = 0; i < 15; i++) { if (rad[i] < 0.5) continue; const b = BL[i], dx = x + 1 - b.x, dy = y + 1 - b.y, d2 = dx * dx + dy * dy, m = rad[i] * 1.12; if (d2 > m * m) continue; const a = Math.atan2(dy, dx), e = rad[i] * (1 + 0.07 * Math.sin(a * 7 + b.ph) + 0.04 * Math.sin(a * 13 + b.ph * 2)) - Math.sqrt(d2); if (e > f) f = e; if (f > 6) break; } if (f < 0) continue; p.rect(x, y, 2, 2, f < 2 ? C[3] : f < 5 ? C[1] : C[0]); }
    },
  };
});
