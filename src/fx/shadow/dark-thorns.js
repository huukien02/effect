import { UP, sim, wave, P, clamp, ease, PAL } from "../_kit.js";

export const meta = {
  name: "Dark thorns",
  desc: "Barbed black thorns stab up out of the floor in a wave from the middle outward, rimmed in violet, then crumble to smoke.",
  tags: ["shadow","dark","thorns","one-shot"],
  size: [230, 134],
  origin: [115, 110],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.shadow, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R } = S, T = Array.from({ length: 12 }, (_, i) => { const s = i % 2 ? 1 : -1, j = (i >> 1) + 0.5; return { x: s * j * 16 + R.range(-3, 3), h: R.range(30, 52) * (1 - j * 0.07), l: s * R.range(4, 10), at: 0.05 + j * 0.06 }; });
  return {
    cues: T.map((q) => [q.at, () => { S.spray(P.GRIT, 5, q.x, -2, [UP - 0.8, UP + 0.8], [50, 140], [0.4, 0.7], C[3], [1, 2]); S.lights.add(q.x, -14, 24, C[5], 0.5, 0.25); }]).concat([[1.3, () => { for (const q of T) S.spray(P.VAPOUR, 4, q.x, -q.h * 0.4, [UP - 1, UP + 1], [10, 40], [0.4, 0.6], [C[1], C[2], C[3]], [4, 7], { sy: q.h * 0.3 }); }]]),
    draw(p, t) { for (const q of T) { const h = q.h * ease.outBack(clamp((t - q.at) / 0.14), 1.6) * (1 - ease.inQuad(clamp((t - 1.25) / 0.3))); if (h < 1.5) continue; p.shade(q.x - 14, -h - 2, q.x + 14, 0, (x, y) => { const v = -y / h, c = q.x + q.l * v * v, hw = 6 * (1 - v) ** 1.2 + 0.3, d = x - c, barb = (Math.floor(v * 4) % 2 ? 1 : -1) * Math.max(0, Math.sin(v * 4 * Math.PI)) * 3 * (1 - v), w2 = hw + (Math.sign(d) === Math.sign(barb) ? Math.abs(barb) : 0); if (Math.abs(d) > w2 || v > 1 || v < 0) return; return Math.abs(d) > w2 - 1 ? (d < 0 ? C[7] : C[5]) : d < -hw * 0.3 ? C[4] : d < hw * 0.3 ? C[2] : C[1]; }); } wave(p, 0, 0, 100, t / 0.5, C, 0.2, 3); },
  };
});
