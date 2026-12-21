import { sim, pop, P, fit, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Wind blast",
  desc: "A cone of compressed air blows out to the right in rings that widen as they go, sweeping dust off the floor.",
  tags: ["wind","blast","one-shot"],
  size: [220, 120],
  origin: [30, 90],
  duration: 1.1,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#14262a","#274a50","#44777c","#74abab","#a9d6d2","#dcf4f0","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.02, () => { S.boom(6, -34, 50, 0.7, 0.25); S.spray(P.MOTE, 44, 4, -34, [-0.42, 0.42], [150, 420], [0.25, 0.55], [WHITE, S.C[6], S.C[5]], [0.7, 1.6]); }], [0.14, () => S.spray(P.DUST, 22, 60, -3, [-0.25, 0.02], [80, 220], [0.5, 0.9], fit(PAL.dust, 6)[4], [4, 8], { sx: 36 })]],
  draw(p, t) {
    for (let i = 0; i < 6; i++) { const u = (t - i * 0.075) / 0.5; if (u <= 0 || u >= 1) continue; const e = ease.outQuad(u), x = 8 + 150 * e, h = 5 + 40 * e, w = 3 + 9 * e; for (let a = 0; a < TAU; a += 0.7 / h) { const b = Math.cos(a); p.dot(x + b * w, -36 + Math.sin(a) * h * 0.95, b > 0 ? (u < 0.4 ? WHITE : S.C[6]) : S.C[4], (b > 0 ? 1.2 : 0.7) * (1 - u)); } p.glow(x, -36, h, S.C[5], 0.18 * (1 - u)); }
    pop(p, 6, -35, 11, t / 0.18, S.C);
  },
}));
