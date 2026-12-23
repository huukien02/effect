import { sim, P, clamp, smooth, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Holy cross",
  desc: "A cross of light draws itself in the air with spinning rays behind it, shines, and breaks into motes.",
  tags: ["holy","cross","one-shot"],
  size: [140, 170],
  origin: [70, 160],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.holy, seed: 1 },
};

const CY = -100;
export const create = sim(meta, (S) => ({
  cues: [[0.4, () => S.boom(0, CY, 80, 0.9, 0.5)], [1.35, () => { S.spray(P.MOTE, 40, 0, CY, [0, TAU], [30, 140], [0.4, 0.6], [WHITE, S.C[6], S.C[5]], [0.8, 1.6], { sx: 6, sy: 40 }); S.spray(P.STAR, 10, 0, CY, [0, TAU], [20, 70], [0.3, 0.6], [WHITE, S.C[6]], [1, 3], { sx: 20, sy: 30 }); }]],
  back(p, t) { const k = smooth(0.2, 0.6, t) * (1 - smooth(1.3, 1.5, t)); if (k <= 0) return; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + t * 0.6, l = 52 + 10 * Math.sin(t * 5 + i); p.poly([[0, CY], [Math.cos(a - 0.08) * l, CY + Math.sin(a - 0.08) * l], [Math.cos(a + 0.08) * l, CY + Math.sin(a + 0.08) * l]], S.C[5], 0.25 * k); } p.glow(0, CY, 70, S.C[5], 0.5 * k); },
  draw(p, t) {
    const v = ease.outCubic(clamp((t - 0.1) / 0.35)), h = ease.outCubic(clamp((t - 0.3) / 0.3)), k = 1 - smooth(1.3, 1.45, t), C = S.C; if (k <= 0 || v <= 0) return;
    const bar = (x, y, w, hh) => { p.rect(x, y, w, hh, C[5], k); p.rect(x + 1.5, y + 1.5, w - 3, hh - 3, C[7], k); p.rect(x + w / 2 - 0.5, y + 2, 1, hh - 4, WHITE, k); };
    bar(-5, CY - 42 * v, 10, 106 * v);
    if (h > 0) { p.rect(-28 * h, CY - 30, 56 * h, 10, C[5], k); p.rect(-28 * h + 1.5, CY - 28.5, 56 * h - 3, 7, C[7], k); p.rect(-28 * h + 2, CY - 25.5, 56 * h - 4, 1, WHITE, k); }
    p.glow(0, CY - 25, 30, WHITE, 0.4 * k);
  },
}));
