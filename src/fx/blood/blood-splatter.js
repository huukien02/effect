import { sim, P, B, smooth, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Blood splatter",
  desc: "A hard hit: blood sprays to the right in strings and drops, spots the floor and fades.",
  tags: ["blood","splatter","one-shot"],
  size: [190, 120],
  origin: [50, 90],
  duration: 1.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.blood, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R } = S, st = Array.from({ length: 8 }, () => ({ a: R.range(-0.75, 0.25), l: R.range(26, 62), w: R.range(1.5, 3.6) })), spots = [];
  return {
    cues: [[0.01, () => { S.lights.add(0, -36, 40, C[5], 0.6, 0.16); for (let i = 0; i < 46; i++) { const a = R.range(-1.05, 0.35), v = R.range(60, 270); S.bits.add({ kind: B.DRIP, x: 0, y: -36, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: R.pick([C[3], C[4], C[5]]), life: 1.1, g: 0.8 }); } S.spray(P.VAPOUR, 12, 4, -36, [-0.8, 0.4], [30, 130], [0.2, 0.45], [C[3], C[4]], [3, 6]); }]],
    tick() { for (const b of S.bits.list) if (b.y > -3 && b.vy > 0 && spots.length < 40) spots.push({ x: b.x, y: R.range(-2, 5), w: R.range(1, 3.6) }); },
    back(p, t) { for (const q of spots) p.ellipse(q.x, q.y, q.w * 1.6, 1, C[3], 1 - smooth(1, 1.35, t)); },
    draw(p, t) { const u = t / 0.3; if (u < 1) for (const s of st) { const h = ease.outCubic(u) * s.l, b = ease.inQuad(u) * s.l; for (let d = b; d < h; d += 0.6) { const w = s.w * (1 - d / s.l * 0.7) * (1 - u); const x = Math.cos(s.a) * d, y = -36 + Math.sin(s.a) * d + d * d * 0.004; p.circle(x, y, w + 0.4, d > h - 4 ? C[6] : C[4]); } } if (t < 0.06) p.circle(0, -36, 8, WHITE); },
  };
});
