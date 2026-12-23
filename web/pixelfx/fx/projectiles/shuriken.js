import { sim, P, smooth, WHITE, PAL, star } from "../_kit.js";

export const meta = {
  name: "Shuriken",
  desc: "A throwing star spins across with a blur of rings and thunks into the target with a spark.",
  tags: ["projectiles","shuriken","one-shot"],
  size: [250, 80],
  origin: [40, 60],
  duration: 0.9,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.metal, seed: 1 },
};

const HIT = 0.4, TX = 190;
export const create = sim(meta, (S) => ({
  cues: [[HIT, () => { S.spray(P.SPARK, 16, TX, -30, [1.9, 4.4], [60, 200], [0.15, 0.35], 0); S.lights.add(TX, -30, 30, S.C[5], 0.8, 0.15); }]],
  draw(p, t) {
    const C = S.C, x = t < HIT ? TX * (t / HIT) : TX - 4, rot = (t < HIT ? t : HIT) * 50, a = t < HIT ? 1 : 1 - smooth(0.6, 0.85, t); if (a <= 0) return;
    if (t < HIT) { for (let j = 1; j <= 4; j++) p.ring(x - j * 7, -30, 11, 1, C[5], 0.45 - j * 0.09); p.glow(x, -30, 14, C[5], 0.25); }
    p.poly(star(x, -30, 5, 14, 4, rot), C[1], a); p.poly(star(x, -30, 3.8, 12.5, 4, rot), C[4], a); p.poly(star(x, -30, 2.4, 8, 4, rot + 0.25), C[6], a); p.poly(star(x, -30, 1, 4, 4, rot), WHITE, a); p.circle(x, -30, 2, C[1], a);
  },
}));
