import { sim, P, hex, TAU, PAL } from "../_kit.js";

export const meta = {
  name: "Raven burst",
  desc: "Black smoke bursts open and a flock of ravens flaps out of it in every direction, scattering feathers.",
  tags: ["shadow","raven","burst","one-shot"],
  size: [200, 150],
  origin: [100, 120],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.shadow, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R } = S, BR = Array.from({ length: 11 }, (_, i) => ({ a: -Math.PI * (0.1 + 0.8 * (i / 10)) + R.range(-0.1, 0.1), v: R.range(55, 80), ph: R.range(0, 6), s: R.range(0.8, 1.2) }));
  return {
    cues: [[0.05, () => { S.boom(0, -40, 60, 0.6, 0.3); S.spray(P.VAPOUR, 30, 0, -40, [0, TAU], [30, 140], [0.5, 1], [C[0], C[1], C[2]], [6, 12]); S.spray(P.MOTE, 20, 0, -40, [0, TAU], [60, 160], [0.3, 0.5], [C[6], C[5]], [0.8, 1.3]); for (let i = 0; i < 12; i++) S.bits.add({ x: 0, y: -40, vx: R.range(-80, 80), vy: R.range(-90, 0), a: R.range(0, 6), va: R.range(-6, 6), s: 3, c: C[1], g: 0.08, drag: 1.4, life: R.range(0.9, 1.5) }); }]],
    draw(p, t) {
      const u = t - 0.05; if (u <= 0) return;
      for (const b of BR) { const d = b.v * u * (1 + u * 0.6), x = Math.cos(b.a) * d, y = -40 + Math.sin(b.a) * d * 0.8 - u * u * 10, k = Math.min(1, (1.6 - u) * 3, (72 - Math.abs(x)) / 10, (96 + y) / 10); if (k <= 0) continue; const f = Math.sin(u * 26 + b.ph), sc = b.s * (0.6 + Math.min(1, u * 3) * 0.6), dir = Math.cos(b.a) < 0 ? -1 : 1;
        const Z = sc * 1.5; p.glow(x, y, 10 * Z, C[5], 0.25 * k); for (const s of [-1, 1]) { p.poly([[x - s, y - 1], [x + s * 5 * Z, y - 4 * Z * f - 1], [x + s * 10 * Z, y - 2 * Z * f - 2], [x + s * 6 * Z, y - 1 * Z * f + 1], [x, y + 1]], C[2], k); p.polyline([[x - s, y - 1], [x + s * 5 * Z, y - 4 * Z * f - 1], [x + s * 10 * Z, y - 2 * Z * f - 2]], C[5], k); }
        p.ellipse(x, y, 3.4 * Z, 2 * Z, C[1], k); p.ellipse(x, y - 0.5, 2.6 * Z, 1.2 * Z, C[3], k); p.poly([[x - dir * 3 * Z, y], [x - dir * 7 * Z, y - 1], [x - dir * 7 * Z, y + 2]], C[2], k); p.circle(x + dir * 3.4 * Z, y - 1, 1.6 * Z, C[1], k); p.px(x + dir * 3.8 * Z, y - 1.5, hex("#ff4060")); p.px(x + dir * 5.4 * Z, y - 0.5, hex("#e0b040")); }
    },
  };
});
