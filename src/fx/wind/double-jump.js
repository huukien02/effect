import { sim, wave, P, clamp, WHITE } from "../_kit.js";

export const meta = {
  name: "Double jump",
  desc: "A puff of air under the feet: a flat ring, a soft cushion of cloud and lines streaking down.",
  tags: ["wind","double","jump","one-shot"],
  size: [110, 80],
  origin: [55, 46],
  duration: 0.7,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#2a3448","#46587a","#6d86aa","#9cb6d2","#c8dcec","#ecf6fc","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => ({
  cues: [[0.01, () => { S.lights.add(0, -4, 34, S.C[5], 0.6, 0.25); for (const a of [0, Math.PI]) S.spray(P.DUST, 9, 0, -4, [a - 0.2, a + 0.2], [40, 130], [0.3, 0.6], [S.C[6], S.C[5], WHITE], [3, 6]); S.spray(P.MOTE, 10, 0, -10, [1.1, 2.04], [70, 190], [0.12, 0.2], [WHITE, S.C[6]], [0.7, 1.2], { sx: 12 }); }]],
  draw(p, t) { wave(p, 0, -4, 38, t / 0.4, S.C, 0.26, 4); wave(p, 0, 1, 24, (t - 0.08) / 0.4, S.C, 0.26, 2); for (let i = -2; i <= 2; i++) { const u = clamp(t / 0.25); p.line(i * 6, -22 + 18 * u, i * 7, -8 + 14 * u, S.C[6], 1 - u); } },
}));
