import { sim, pop, wave, P, clamp, smooth, ease, TAU, WHITE, PAL, band } from "../_kit.js";

export const meta = {
  name: "Warp rings",
  desc: "Rings of light stack up from the floor round a column of light, then drop and collapse in a flash.",
  tags: ["spawn","warp","rings","one-shot"],
  size: [110, 146],
  origin: [55, 134],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.arcane, seed: 1 },
};

function rings(p, t, C, back) { for (let i = 0; i < 5; i++) { const at = i * 0.12, u = clamp((t - at) / 0.4), down = clamp((t - 0.8) / 0.15); if (t < at || t > 1.1) continue; band(p, 0, -(i * 22 + 6) * ease.outBack(u) * (1 - down), 20 - i * 1.5, 0.3, 2, 1 - smooth(0.95, 1.1, t), [C[3], C[4], C[6], WHITE], (g) => (Math.sin(g) < 0) === back); } }
export const create = sim(meta, (S) => ({
  cues: [[0.95, () => { S.boom(0, -30, 70, 1, 0.4); S.spray(P.MOTE, 30, 0, -40, [0, TAU], [40, 160], [0.25, 0.5], [WHITE, S.C[6]], [0.8, 1.4], { sx: 10, sy: 30 }); }]],
  back: (p, t) => rings(p, t, S.C, true),
  draw(p, t) { rings(p, t, S.C, false); const k = smooth(0.3, 0.9, t) * (1 - smooth(0.95, 1.2, t)); if (k > 0) p.shade(-16, -110, 16, 0, (x, y) => { const v = -y / 110, w = 14 * (1 - v * 0.3), e = Math.abs(x) / w; if (e > 1) return; p.blend(x, y, e < 0.3 ? WHITE : S.C[5], (1 - e) * 0.6 * k * (1 - v)); }); pop(p, 0, -40, 18, (t - 0.95) / 0.25, S.C); wave(p, 0, 0, 44, (t - 0.95) / 0.4, S.C, 0.24, 3); },
}));
