import { sim, pop, wave, P, B, fit, TAU, WHITE, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Asteroid burst",
  desc: "A tumbling asteroid cracks, glows from inside and breaks into spinning pieces that keep drifting.",
  tags: ["cosmic","asteroid","burst","one-shot"],
  size: [190, 170],
  origin: [95, 85],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.stone, seed: 1 },
};

const GO = 0.5;
export const create = sim(meta, (S) => {
  const C = S.C, H = fit(PAL.fire, 8), space = () => Infinity; S.ps.ground = S.bits.ground = space;
  return {
    cues: [[GO, () => { S.lights.add(0, 0, 84, H[5], 0.9, 0.4); S.lights.add(0, 0, 40, WHITE, 0.9, 0.1); for (let i = 0; i < 22; i++) { const a = S.R.range(0, TAU), v = S.R.range(20, 130); S.bits.add({ kind: B.CHUNK, x: Math.cos(a) * 9, y: Math.sin(a) * 9, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0, drag: 0.7, a: a, va: S.R.range(-7, 7), s: S.R.range(2.5, 9), ramp: C.slice(1, 7), life: S.R.range(0.8, 1.45) }); } S.spray(P.MOTE, 40, 0, 0, [0, TAU], [60, 260], [0.25, 0.6], [WHITE, H[6], H[5]], [0.8, 1.5]); S.spray(P.DUST, 18, 0, 0, [0, TAU], [20, 90], [0.6, 1.2], [C[4], C[5]], [5, 9]); }]],
    draw(p, t) {
      if (t < GO) { const rot = t * 2.2, hot = t / GO; p.shade(-28, -28, 28, 28, (x, y) => { const g = Math.atan2(y, x) - rot, d = Math.hypot(x, y), r = 22 * (0.92 + 0.08 * Math.sin(g * 3 + 1) + 0.06 * Math.sin(g * 5) + 0.03 * Math.sin(g * 11)); if (d > r + 1) return; if (d > r) return C[0]; const u = Math.cos(g) * d, v = Math.sin(g) * d; for (const [cx, cy, cr] of [[-7, 5, 6], [8, -7, 5], [6, 10, 3.5], [-9, -9, 3.5]]) { const e = Math.hypot(u - cx, v - cy); if (e < cr) return e > cr - 1.2 ? (x + y > 0 ? C[6] : C[1]) : C[2]; } if (Math.abs(Math.sin(g * 2 + d * 0.22)) < hot * 0.13 && d > 3) return hot > 0.7 ? H[7] : H[5]; const l = (-x * 0.6 - y * 0.8) / r + (rand(Math.floor(u / 3), Math.floor(v / 3)) - 0.5) * 0.3; return l > 0.5 ? C[7] : l > 0.15 ? C[6] : l > -0.25 ? C[4] : C[2]; }); p.glow(0, 0, 44, H[5], 0.5 * hot * hot); }
      pop(p, 0, 0, 20, (t - GO) / 0.22, H); wave(p, 0, 0, 78, (t - GO) / 0.5, H, 1, 4);
    },
  };
});
