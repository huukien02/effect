import { sim, crescent, onArc, P, clamp, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Ice slash",
  desc: "A pale crescent of frost that leaves a row of ice shards hanging on its arc, then they crack and fall.",
  tags: ["slashes","ice","slash","one-shot"],
  size: [170, 140],
  origin: [80, 112],
  duration: 1.5,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.ice, seed: 1 },
};

const ARC = { r: 50, w: 13, a0: -2.5, a1: 0.7, sy: 0.75, rot: -0.1 }, N = 9;
export const create = sim(meta, (S) => {
  const { C, R, ps, bits } = S, sh = Array.from({ length: N }, (_, i) => { const u = (i + 0.7) / N, [x, y] = onArc(0, -40, ARC, u); return { x, y, u, a: Math.atan2(y + 40, x) + R.range(-0.2, 0.2), l: R.range(7, 13), at: 0.03 + u * 0.13, end: 0.55 + i * 0.035 }; });
  return {
    cues: [[0.03, () => S.boom(26, -46, 64)], [0.05, () => S.spray(P.FLAKE, 26, 30, -44, [-1.8, 0.8], [30, 130], [0.5, 1.1], [C[6], C[7]], [1, 2], { sx: 18, sy: 22 })], ...sh.map((q) => [q.end, () => { for (let i = 0; i < 4; i++) bits.add({ x: q.x + R.range(-3, 3), y: q.y + R.range(-3, 3), vx: R.range(-30, 60), vy: R.range(-50, 20), a: R.range(0, 6), va: R.range(-14, 14), s: R.range(2, 5), c: C[6], life: 0.5, bounce: 0.3 }); S.spray(P.STAR, 1, q.x, q.y, [0, TAU], [5, 20], [0.2, 0.35], C[7], [2, 3]); }])],
    draw(p, t) {
      crescent(p, 0, -40, { ...ARC, q: t / 0.5 }, C);
      for (const q of sh) if (t > q.at && t < q.end) { const k = ease.outBack(clamp((t - q.at) / 0.1)) * q.l, ca = Math.cos(q.a), sa = Math.sin(q.a); p.poly([[q.x - ca * k * 0.5, q.y - sa * k * 0.5], [q.x - sa * 2.4, q.y + ca * 2.4], [q.x + ca * k, q.y + sa * k], [q.x + sa * 2.4, q.y - ca * 2.4]], C[5]); p.line(q.x - ca * k * 0.4, q.y - sa * k * 0.4, q.x + ca * k, q.y + sa * k, WHITE); p.glow(q.x, q.y, 9, C[5], 0.3); }
    },
  };
});
