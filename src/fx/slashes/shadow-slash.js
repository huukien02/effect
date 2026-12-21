import { sim, crescent, onArc, P, clamp, ease, PAL } from "../_kit.js";

export const meta = {
  name: "Shadow slash",
  desc: "A black cut rimmed in violet: the wound stays open in the air for a moment, leaking dark smoke, then seals.",
  tags: ["slashes","shadow","slash","one-shot"],
  size: [170, 140],
  origin: [80, 112],
  duration: 1.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.shadow, seed: 1 },
};

const ARC = { r: 50, w: 15, a0: -2.5, a1: 0.7, sy: 0.72, rot: -0.1 };
export const create = sim(meta, (S) => ({
  cues: [[0.02, () => S.boom(26, -44, 60, 0.8)], [0.06, () => S.spray(P.MOTE, 24, 30, -40, [-2.4, 1], [40, 160], [0.3, 0.7], [S.C[6], S.C[7]], [0.8, 1.5], { sx: 16, sy: 24 })]],
  tick() { if (S.t > 0.06 && S.t < 0.8 && S.R.chance(0.35)) { const [x, y] = onArc(0, -40, ARC, S.R.range(0.1, 0.95)); S.ps.spawn(P.VAPOUR, x, y, S.R.range(-8, 14), S.R.range(-26, -6), S.R.range(0.35, 0.7), S.R.pick([S.C[2], S.C[3], S.C[4]]), S.R.range(3, 6)); } },
  draw(p, t) {
    const open = ease.outCubic(clamp(t / 0.12)) * (1 - ease.inCubic(clamp((t - 0.65) / 0.3)));
    if (t > 0.05 && open > 0) for (let i = 0; i < 90; i++) { const u = i / 90, [x, y] = onArc(0, -40, ARC, u), h = Math.sin(u * Math.PI) * 5 * open, a = Math.atan2(y + 40, x); if (u > clamp(t / 0.14)) break; for (let d = -h; d <= h; d += 0.6) p.px(x - Math.cos(a) * (6 + d), y - Math.sin(a) * (6 + d), Math.abs(d) > h - 1 ? S.C[7] : S.C[0]); if (i % 9 === 0) p.glow(x, y, 12, S.C[6], 0.3 * open); }
    crescent(p, 0, -40, { ...ARC, q: t / 0.4 }, S.C);
  },
}));
