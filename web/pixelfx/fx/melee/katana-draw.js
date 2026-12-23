import { sim, pop, P, clamp, ease, TAU, WHITE, sparkle } from "../_kit.js";

export const meta = {
  name: "Katana draw",
  desc: "A single lightning-fast cut draws a hair-thin line through the air; a beat later it bursts into a star of cuts.",
  tags: ["melee","katana","draw","one-shot"],
  size: [220, 130],
  origin: [110, 110],
  duration: 1.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#0c1424","#1a2a48","#2e4a7a","#4c74b0","#7aa4dc","#b0d0f4","#e4f2ff","#ffffff"], seed: 1 },
};

const CUTS = [[0, 0.46], [0.5, 0.52], [-0.45, 0.56], [1.2, 0.6]];
export const create = sim(meta, (S) => ({
  cues: [[0.02, () => S.boom(0, -34, 40, 0.6, 0.15)], [0.46, () => { S.boom(0, -34, 90, 1, 0.3); S.spray(P.SPARK, 30, 0, -34, [0, TAU], [100, 280], [0.2, 0.45], 0); S.spray(P.FLAKE, 18, 0, -34, [0, TAU], [30, 120], [0.4, 0.9], [WHITE, S.C[6], S.C[5]], [1, 2], { sx: 60, sy: 6 }); }]],
  draw(p, t) {
    const C = S.C, L = 96;
    if (t < 0.46) { const h = ease.outExpo(clamp(t / 0.06)); p.line(L - 2 * L * h, -34, L, -34, WHITE); p.glowLine(L - 2 * L * h, -34, L, -34, 8, C[5], 0.6); if (t > 0.06) sparkle(p, -L + 2 * L * ((t - 0.06) / 0.4), -34, 4, WHITE, C[6], 0.9); }
    for (const [a, at] of CUTS) { const u = (t - at) / 0.4; if (u <= 0 || u >= 1) continue; const l = (a ? 50 : L) * ease.outExpo(clamp(u / 0.15)), w = 5 * (1 - u) * (a ? 0.7 : 1), ca = Math.cos(a), sa = Math.sin(a), blade = (s) => [[-ca * l * s, -34 - sa * l * s], [-sa * w * s, -34 + ca * w * s], [ca * l * s, -34 + sa * l * s], [sa * w * s, -34 - ca * w * s]]; p.glowLine(-ca * l, -34 - sa * l, ca * l, -34 + sa * l, 14, C[5], 0.5 * (1 - u)); p.poly(blade(1), u < 0.25 ? WHITE : C[6]); p.poly(blade(0.6), WHITE); }
    pop(p, 0, -34, 16, (t - 0.46) / 0.22, C);
  },
}));
