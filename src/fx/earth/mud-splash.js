import { UP, sim, P, clamp, smooth, bump, ease } from "../_kit.js";

export const meta = {
  name: "Mud splash",
  desc: "A thick brown splat: a crown of mud rises, blobs arc out and slap the floor, leaving wet spots.",
  tags: ["earth","mud","splash","one-shot"],
  size: [208, 122],
  origin: [104, 96],
  duration: 1.5,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#1a0f08","#33200f","#523418","#734c24","#966737","#bb8a55","#dcb488"], seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R } = S, bl = Array.from({ length: 24 }, () => { const a = UP + R.range(-1.05, 1.05), v = R.range(90, 250); return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: R.range(1.4, 4) }; });
  for (const b of bl) (b.land = (-2 * b.vy) / 620), (b.fy = R.range(-2, 5));
  return {
    cues: [[0.01, () => S.spray(P.GRIT, 30, 0, -2, [UP - 1.1, UP + 1.1], [60, 260], [0.6, 1.1], [C[3], C[4], C[5]], [1, 2])]],
    draw(p, t) {
      const out = 1 - smooth(1.05, 1.45, t), pw = 26 * ease.outCubic(clamp(t / 0.25));
      p.ellipse(0, 1, pw, pw * 0.14, C[2], out); p.ellipse(-3, 0.4, pw * 0.7, pw * 0.07, C[4], out);
      const c = bump(t, 0, 0.42); if (c > 0) p.shade(-34, -40, 34, 1, (x, y) => { const w = 10 + 14 * (t / 0.42), v = -y / (30 * c + 0.1), tip = 0.55 + 0.45 * Math.abs(Math.sin(x * 0.33)); if (v > tip || Math.abs(x) > w * (0.75 + v * 0.45)) return; const e = Math.abs(x) / (w * (0.75 + v * 0.45)); return v > tip - 0.12 ? C[6] : e > 0.85 ? C[2] : x < 0 ? C[4] : C[3]; });
      for (const b of bl) { const u = Math.min(t, b.land), x = b.vx * u, y = b.vy * u + 310 * u * u + b.fy * (u / b.land); if (t < b.land) { p.circle(x, y, b.r + 0.6, C[1]); p.circle(x, y, b.r, C[4]); p.px(x - b.r * 0.4, y - b.r * 0.5, C[7]); } else p.ellipse(x, b.fy, b.r * 1.9, 1.1, C[3], out); }
    },
  };
});
