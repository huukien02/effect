import { sim, pop, P, B, smooth, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Venom bite",
  desc: "Two rows of glowing fangs snap shut on the target and burst into drops of venom.",
  tags: ["poison","venom","bite","one-shot"],
  size: [120, 120],
  origin: [60, 96],
  duration: 1,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.poison, seed: 1 },
};

const HIT = 0.2;
export const create = sim(meta, (S) => ({
  cues: [[HIT, () => { S.boom(0, -46, 60, 0.9); S.spray(P.SPARK, 22, 0, -46, [0, TAU], [70, 210], [0.2, 0.45], 0); for (let i = 0; i < 18; i++) S.bits.add({ kind: B.DRIP, x: S.R.range(-18, 18), y: -46, vx: S.R.range(-80, 80), vy: S.R.range(-150, 20), c: S.R.pick([S.C[5], S.C[6]]), life: 0.7 }); S.spray(P.VAPOUR, 9, 0, -46, [0, TAU], [10, 50], [0.35, 0.6], S.C[4], [4, 8], { sx: 16 }); }]],
  draw(p, t) {
    const gap = t < HIT ? 30 * (1 - ease.inCubic(t / HIT)) : 0, a = 1 - smooth(0.45, 0.7, t), hot = t > HIT && t < HIT + 0.07; if (a <= 0) return;
    for (const s of [-1, 1]) for (let i = -2; i <= 2; i++) { const big = Math.abs(i) === 1, l = big ? 25 : i ? 13 : 11, x = i * 11 + s * 2.75, base = -46 + s * (gap + (big ? 15 : 11)), c = (d) => (hot ? WHITE : d < 0.5 ? S.C[7] : S.C[5]); for (let q = 0; q <= l; q += 0.7) { const w = (big ? 4 : 2.8) * (1 - (q / l) ** 1.6); for (let d = -w; d <= w; d += 0.8) p.dot(x + d - i * (q / l) * 1.5, base - s * q, Math.abs(d) > w - 1 ? S.C[2] : c((d + w) / (2 * w)), a); } }
    p.glow(0, -46, 40, S.C[5], 0.5 * a); pop(p, 0, -46, 12, (t - HIT) / 0.2, S.C);
  },
}));
