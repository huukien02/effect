import { sim, pop, wave, P, clamp, smooth, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Frost hit",
  desc: "An icy blow: spikes of ice snap out from the point of impact, shards and frost spray forward.",
  tags: ["impacts","frost","hit","one-shot"],
  size: [140, 110],
  origin: [50, 90],
  duration: 0.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.ice, seed: 1 },
};

export const create = sim(meta, (S) => {
  const sp = Array.from({ length: 9 }, (_, i) => ({ a: -1.3 + i * 0.32 + S.R.range(-0.1, 0.1), l: S.R.range(14, 30) }));
  return {
    cues: [[0.01, () => { S.boom(0, -34, 60, 1, 0.3); S.spray(P.FLAKE, 26, 0, -34, [-1.4, 1.4], [60, 200], [0.3, 0.6], [WHITE, S.C[6], S.C[5]], [1, 2]); for (let i = 0; i < 12; i++) S.bits.add({ x: 0, y: -34, vx: S.R.range(20, 160), vy: S.R.range(-140, 60), a: S.R.range(0, 6), va: S.R.range(-15, 15), s: S.R.range(2, 4.5), c: S.R.pick([S.C[5], S.C[6], WHITE]), bounce: 0.3, life: 0.5 }); S.spray(P.VAPOUR, 8, 0, -34, [-1, 1], [20, 80], [0.4, 0.6], S.C[6], [4, 7]); }]],
    draw(p, t) { const k = ease.outBack(clamp(t / 0.08)) * (1 - smooth(0.3, 0.5, t)); if (k > 0) for (const s of sp) { const l = s.l * k, ca = Math.cos(s.a), sa = Math.sin(s.a); p.poly([[-sa * 2.5, -34 + ca * 2.5], [ca * l, -34 + sa * l], [sa * 2.5, -34 - ca * 2.5]], S.C[5]); p.line(0, -34, ca * l, -34 + sa * l, WHITE); } pop(p, 0, -34, 14, t / 0.2, S.C); wave(p, 0, -34, 34, t / 0.35, S.C, 1, 2); },
  };
});
