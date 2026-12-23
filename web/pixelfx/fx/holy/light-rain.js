import { sim, wave, ray, P, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Light rain",
  desc: "Spears of golden light come down one after another and strike the floor in bursts of motes.",
  tags: ["holy","light","rain","one-shot"],
  size: [218, 224],
  origin: [108, 212],
  duration: 1.9,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.holy, seed: 1 },
};

const BL = [[-60, 0.1], [40, 0.3], [-10, 0.5], [75, 0.7], [-80, 0.9], [15, 1.1]];
export const create = sim(meta, (S) => ({
  cues: BL.map(([x, at]) => [at + 0.12, () => { S.boom(x, -6, 50, 0.9, 0.3); S.spray(P.MOTE, 14, x, -2, [-Math.PI, 0], [40, 160], [0.25, 0.5], [WHITE, S.C[6]], [0.8, 1.4], { flat: 0.4 }); S.spray(P.STAR, 3, x, -6, [-Math.PI, 0], [20, 60], [0.3, 0.5], WHITE, [1, 3]); }]),
  draw(p, t) { for (const [x, at] of BL) { const u = t - at; wave(p, x, 0, 24, (u - 0.12) / 0.35, S.C, 0.22, 3); if (u < 0 || u > 0.5) continue; if (u < 0.12) { const y = -178 + 178 * ease.inQuad(u / 0.12); p.beam(x, y - 30, x, y, 2, S.C[6]); p.line(x, y - 30, x, y, WHITE); p.glow(x, y, 12, S.C[5], 0.6); } else { const k = 1 - (u - 0.12) / 0.38; ray(p, x, -178, x, 0, 6 * k + 1, t, S.C, k, 0.4); p.ellipse(x, 0, 14 * k + 2, 3 * k + 0.6, (d) => (d > 0.6 ? S.C[5] : WHITE)); } } },
}));
