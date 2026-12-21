import { sim, pop, P, B, clamp, smooth, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Beast bite",
  desc: "A huge pair of red jaws opens and clamps shut with a flash.",
  tags: ["blood","bite","one-shot"],
  size: [150, 130],
  origin: [75, 104],
  duration: 0.95,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.blood, seed: 1 },
};

const HIT = 0.24;
export const create = sim(meta, (S) => ({
  cues: [[HIT, () => { S.boom(0, -48, 76, 1); S.spray(P.SPARK, 34, 0, -48, [0, TAU], [80, 260], [0.2, 0.45], 0); for (let i = 0; i < 14; i++) S.bits.add({ kind: B.DRIP, x: S.R.range(-26, 26), y: -48, vx: S.R.range(-90, 90), vy: S.R.range(-150, 0), c: S.C[4], life: 0.6 }); }]],
  draw(p, t) {
    const o = t < 0.1 ? ease.outCubic(t / 0.1) : 1 - ease.inExpo(clamp((t - 0.1) / (HIT - 0.1))), a = 1 - smooth(0.42, 0.75, t); if (a <= 0) return;
    for (const s of [-1, 1]) p.shade(-56, s < 0 ? -102 : -52, 56, s < 0 ? -44 : 4, (x, y) => { const dy = (y + 48) * s - o * 26, u = x / 50; if (Math.abs(u) > 1) return; const gum = 9 - 5 * u * u + 8 * (1 - u * u), cell = ((x + 200) % 12) - 6, big = Math.abs(Math.floor((x + 200) / 12) - 16.6) > 2 ? 15 : 9, tooth = (1 - Math.abs(cell) / 6) * big * (1 - u * u * 0.5), y0 = 13 - 8 * u * u * o; const top = y0 + gum, d = dy; if (d > top || d < y0 - tooth) return; const flash_ = t > HIT && t < HIT + 0.06; return p.dot(x, y, flash_ ? WHITE : d > y0 ? (d > top - 1.5 ? S.C[1] : d > y0 + 2 ? S.C[3] : S.C[4]) : cell < 0 ? WHITE : S.C[6], a), undefined; });
    p.glow(0, -48, 60, S.C[5], 0.45 * a); pop(p, 0, -48, 14, (t - HIT) / 0.2, S.C);
  },
}));
