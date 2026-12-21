import { UP, sim, pop, P, fit, mix, scale, clamp, smooth, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Gift pop",
  desc: "A wrapped box shakes, the lid flies off, and streamers, stars and light spring out.",
  tags: ["fun","gift","pop","one-shot"],
  size: [150, 160],
  origin: [75, 136],
  duration: 2.2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.candy, seed: 1 },
};

const GO = 0.7;
export const create = sim(meta, (S) => {
  const C = S.C, R = S.R, lid = { x: 0, y: -26, vx: 34, vy: -270, a: 0 };
  const box = (p, x, y) => { p.rect(x - 14, y - 22, 28, 22, scale(C[0], 0.45)); p.rect(x - 13, y - 21, 26, 21, C[0]); p.rect(x - 13, y - 21, 5, 21, mix(C[0], WHITE, 0.35)); p.rect(x - 3, y - 21, 6, 21, C[2]); };
  return {
    cues: [[GO, () => { S.boom(0, -30, 84, 1, 0.5); S.spray(P.STAR, 18, 0, -28, [UP - 0.8, UP + 0.8], [60, 210], [0.5, 1.1], [...C, WHITE], [1, 4]); S.spray(P.MOTE, 40, 0, -28, [UP - 0.9, UP + 0.9], [90, 280], [0.3, 0.7], C, [0.8, 1.6]); for (let i = 0; i < 26; i++) { const a = UP + R.range(-0.8, 0.8), v = R.range(110, 280); S.bits.add({ x: 0, y: -26, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: R.range(0, 6), va: R.range(-12, 12), s: R.range(2, 5), c: R.pick(C), g: 0.28, drag: 1.6, life: R.range(0.9, 1.4) }); } }]],
    tick(dt) { if (S.t > GO) (lid.vy += 620 * dt), (lid.x += lid.vx * dt), (lid.y = Math.min(-3, lid.y + lid.vy * dt)), (lid.a += lid.y < -3 ? 7 * dt : 0); },
    draw(p, t) {
      const fade = 1 - smooth(1.8, 2.15, t), k = clamp(t / GO), j = t < GO ? Math.sin(t * 60) * 1.6 * k * k : 0; if (fade <= 0) return; if (fade < 1 && fade * 16 < 8) return;
      if (t > GO) { p.glow(0, -30, 46, C[2], 0.5 * (1 - smooth(1, 1.8, t))); const r = 1 - smooth(GO, 1.7, t); for (let i = -2; i <= 2; i++) p.poly([[i * 4 - 2, -22], [i * 4 + 2, -22], [i * 15 + 6, -86], [i * 15 - 6, -86]], C[2], (x, y) => 0.35 * r); }
      box(p, j, 0);
      const x = t < GO ? j : lid.x, y = t < GO ? -21 - k * k * 2 * Math.abs(Math.sin(t * 40)) : lid.y, ca = Math.cos(lid.a), sa = Math.sin(lid.a), at = (u, v) => [x + u * ca - v * sa, y + u * sa + v * ca];
      p.poly([at(-16, -7), at(16, -7), at(16, 0), at(-16, 0)], scale(C[0], 0.45)); p.poly([at(-15, -6), at(15, -6), at(15, -1), at(-15, -1)], mix(C[0], WHITE, 0.2)); p.poly([at(-3, -7), at(3, -7), at(3, 0), at(-3, 0)], C[2]); for (const s of [-1, 1]) p.circle(...at(s * 5, -10), 4, C[2]), p.circle(...at(s * 5, -10), 1.6, scale(C[2], 0.5));
      pop(p, 0, -30, 16, (t - GO) / 0.22, fit(PAL.gold, 8));
    },
  };
});
