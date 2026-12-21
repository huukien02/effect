import { sim, pop, wave, P, B, smooth, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Blood nova",
  desc: "Blood gathers into a dark bead, tightens, and explodes in a spiked red corona.",
  tags: ["blood","nova","one-shot"],
  size: [180, 160],
  origin: [90, 130],
  duration: 1.7,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.blood, seed: 1 },
};

const GO = 0.45, Y = -54;
export const create = sim(meta, (S) => {
  const sp = Array.from({ length: 22 }, (_, i) => ({ a: (i / 22) * TAU + S.R.range(-0.1, 0.1), l: S.R.range(26, 62), w: S.R.range(3, 6) }));
  return {
    tick() { if (S.t < GO - 0.05) S.gather(0, Y, 62, [S.C[4], S.C[5]], 0.7); },
    cues: [[GO, () => { S.boom(0, Y, 96, 1); for (let i = 0; i < 40; i++) { const a = S.R.range(0, TAU), v = S.R.range(80, 260); S.bits.add({ kind: B.DRIP, x: 0, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: S.R.pick([S.C[4], S.C[5]]), life: 1, g: 0.5 }); } S.spray(P.VAPOUR, 16, 0, Y, [0, TAU], [20, 100], [0.4, 0.9], [S.C[2], S.C[3]], [6, 11]); }]],
    draw(p, t) {
      if (t < GO) { const r = 3 + 10 * smooth(0, GO * 0.75, t) - 6 * smooth(GO * 0.75, GO, t) + Math.sin(t * 60) * 0.6; p.circle(0, Y, r + 1.3, S.C[5]); p.circle(0, Y, r, S.C[2]); p.circle(-r * 0.3, Y - r * 0.35, r * 0.3, S.C[6]); p.glow(0, Y, 30, S.C[5], 0.5); return; }
      const u = (t - GO) / 0.42; if (u < 1) for (const s of sp) { const h = s.l * ease.outExpo(u), b = h * ease.inQuad(u), ca = Math.cos(s.a), sa = Math.sin(s.a), w = s.w * (1 - u); p.poly([[ca * b - sa * w, Y + sa * b + ca * w], [ca * h, Y + sa * h], [ca * b + sa * w, Y + sa * b - ca * w]], u < 0.2 ? WHITE : u < 0.5 ? S.C[6] : S.C[4]); }
      pop(p, 0, Y, 15, (t - GO) / 0.2, S.C); wave(p, 0, Y, 74, (t - GO) / 0.5, S.C, 1, 5);
    },
  };
});
