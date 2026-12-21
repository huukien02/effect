import { sim, pop, wave, P, fit, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Air ring",
  desc: "A pressure ring snaps outward at chest height with a second behind it, bending dust along the floor.",
  tags: ["wind","air","ring","one-shot"],
  size: [200, 140],
  origin: [100, 112],
  duration: 0.9,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#14262a","#274a50","#44777c","#74abab","#a9d6d2","#dcf4f0","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.01, () => { S.boom(0, -40, 74, 0.8, 0.3); S.spray(P.MOTE, 50, 0, -40, [0, TAU], [120, 300], [0.2, 0.45], [WHITE, S.C[6]], [0.6, 1.3], { flat: 0.35 }); for (const a of [0, Math.PI]) S.spray(P.DUST, 14, 0, -2, [a - 0.05, a + 0.05], [70, 230], [0.4, 0.8], fit(PAL.dust, 6)[4], [4, 7]); }]],
  back: (p, t) => { wave(p, 0, -40, 88, t / 0.55, S.C, 0.32, 6, (g) => Math.sin(g) < 0); wave(p, 0, -40, 60, (t - 0.12) / 0.5, S.C, 0.32, 3, (g) => Math.sin(g) < 0); },
  draw: (p, t) => { wave(p, 0, -40, 88, t / 0.55, S.C, 0.32, 6, (g) => Math.sin(g) >= 0); wave(p, 0, -40, 60, (t - 0.12) / 0.5, S.C, 0.32, 3, (g) => Math.sin(g) >= 0); pop(p, 0, -40, 15, t / 0.2, S.C); const e = t / 0.55; if (e < 1) p.glowRing(0, -40, 60 * ease.outCubic(e), 20, S.C[5], 0.3 * (1 - e)); },
}));
