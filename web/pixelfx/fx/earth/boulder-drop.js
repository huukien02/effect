import { UP, sim, wave, cracks, drawCracks, P, clamp, smooth, TAU, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Boulder drop",
  desc: "A shadow grows on the floor, a boulder slams down out of the sky, cracks the ground and breaks apart.",
  tags: ["earth","boulder","drop","one-shot"],
  size: [190, 212],
  origin: [95, 186],
  duration: 2.2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.stone, seed: 1 },
};

const HIT = 0.42, RR = 17;
export const create = sim(meta, (S) => {
  const { C } = S, K = cracks(S.R, 10, 60);
  return {
    cues: [[HIT, () => { S.boom(0, -10, 70, 0.6, 0.25); S.spray(P.GRIT, 46, 0, -2, [UP - 1.2, UP + 1.2], [110, 330], [0.8, 1.5], [C[4], C[5], C[6]], [1, 2]); for (const s of [0, Math.PI]) S.spray(P.DUST, 18, 0, -3, [s - 0.12, s + 0.12], [60, 230], [0.6, 1.2], [C[4], C[5]], [5, 10]); }], [HIT + 0.35, () => { S.rocks(15, 0, -12, [UP - 1.3, UP + 1.3], [60, 220], [3.5, 8]); S.spray(P.DUST, 16, 0, -12, [0, TAU], [15, 80], [0.5, 1], [C[4], C[5]], [6, 10], { sx: 10, sy: 8 }); }]],
    back(p, t) { if (t < HIT) p.ellipse(0, 1, 6 + 20 * (t / HIT), (6 + 20 * (t / HIT)) * 0.2, C[0], 0.4 + 0.5 * (t / HIT)); else drawCracks(p, K, (t - HIT) / 0.08, C, 0, 1 - smooth(1.6, 2.1, t)); },
    draw(p, t) {
      if (t < HIT + 0.35) {
        const y = t < HIT ? -RR - 2 - 135 * (1 - (t / HIT) ** 2) : -RR + 4 + (t < HIT + 0.12 ? Math.sin(t * 90) * 1 : 0), lit = 5 * clamp((t - HIT) / 0.35);
        p.shade(-RR - 3, y - RR - 3, RR + 3, y + RR + 3, (x, py) => {
          const dy = py - y, a = Math.atan2(dy, x), d = Math.hypot(x, dy), r = RR * (0.94 + 0.09 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7)); if (py > 0 || d > r + 1) return;
          if (d > r) return C[0];
          if (t > HIT && Math.abs(Math.sin(a * 2.5 + d * 0.35)) < 0.05 + lit * 0.015) return C[0];
          const l = (-x * 0.55 - dy * 0.8) / r + (rand(Math.floor(x / 4), Math.floor(dy / 4), 9) - 0.5) * 0.35; return l > 0.6 ? C[7] : l > 0.3 ? C[6] : l > -0.05 ? C[5] : l > -0.45 ? C[3] : C[2];
        });
        if (t < HIT) for (let i = -2; i <= 2; i++) p.line(i * 7, y - RR - 4, i * 7, y - RR - 14 - 8 * rand(i, 4), C[6], (u) => 0.8 - u);
      }
      wave(p, 0, 0, 82, (t - HIT) / 0.5, C, 0.18, 6);
    },
  };
});
