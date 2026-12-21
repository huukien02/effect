import { UP, sim, P, clamp, ease, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Stone pillars",
  desc: "Four stone pillars punch out of the floor one after another, each taller, stand, then crumble into rubble.",
  tags: ["earth","stone","pillars","one-shot"],
  size: [220, 174],
  origin: [60, 148],
  duration: 2.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.stone, seed: 1 },
};

const N = 4, HGT = [42, 62, 84, 108], X = (i) => -20 + i * 40, AT = (i) => 0.05 + i * 0.16, END = (i) => 1.35 + i * 0.12;
export const create = sim(meta, (S) => {
  const { C, R } = S, tall = (i, t) => (t < AT(i) || t > END(i) + 0.3 ? 0 : HGT[i] * ease.outBack(clamp((t - AT(i)) / 0.16), 1.2) * (1 - ease.inQuad(clamp((t - END(i)) / 0.3))));
  return {
    cues: Array.from({ length: N }, (_, i) => [[AT(i), () => { S.spray(P.GRIT, 16, X(i), -2, [UP - 0.8, UP + 0.8], [90, 260], [0.7, 1.2], [C[4], C[5]], [1, 2]); S.spray(P.DUST, 12, X(i), -2, [-Math.PI, 0], [20, 110], [0.5, 1], [C[4], C[5]], [4, 8], { flat: 0.4 }); }], [END(i), () => { S.rocks(9, X(i), -HGT[i] * 0.5, [UP - 1.4, UP + 1.4], [20, 130], [3, 6]); S.spray(P.DUST, 14, X(i), -8 - HGT[i] * 0.3, [-Math.PI, 0], [15, 90], [0.5, 1], [C[4], C[5]], [5, 9], { sy: HGT[i] * 0.3, sx: 7 }); }]]).flat(),
    draw(p, t) {
      for (let i = 0; i < N; i++) {
        const h = tall(i, t); if (h < 2) continue;
        const w = 9 + i, x0 = X(i), jig = t < AT(i) + 0.2 ? (Math.floor(t * 40) % 2) * 1 : 0;
        p.shade(x0 - w - 2, -h - 5, x0 + w + 3, 1, (x, y) => {
          const dx = x - x0 - jig, v = -y, top = h - Math.abs(dx - 2) * 0.35; if (v < 0) return;
          const hw = w * (1 - 0.16 * (v / HGT[i])) + (rand(Math.floor(v / 5), i, 3) - 0.5) * 2.2;
          if (Math.abs(dx) > hw || v > top) return Math.abs(dx) < hw + 1 && v < top + 1 ? C[0] : undefined;
          if (v > top - 3) return dx < 0 ? C[7] : C[6];
          const seam = Math.floor((v + rand(i, Math.floor(dx / 6)) * 6) / 13), cut = ((v + rand(i, Math.floor(dx / 6)) * 6) % 13) < 1;
          return cut ? C[1] : dx < -hw * 0.55 ? C[6] : dx < -hw * 0.05 ? (rand(seam, i) < 0.4 ? C[4] : C[5]) : dx < hw * 0.5 ? C[3] : C[2];
        });
      }
    },
  };
});
