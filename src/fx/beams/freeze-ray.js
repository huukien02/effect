import { sim, P, clamp, smooth, ease, WHITE, PAL, crystal } from "../_kit.js";

export const meta = {
  name: "Freeze ray",
  desc: "A pale zigzag ray hits and builds a block of ice at the far end, crystal by crystal, until it bursts.",
  tags: ["beams","freeze","ray","one-shot"],
  size: [230, 120],
  origin: [30, 92],
  duration: 2.2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.ice, seed: 1 },
};

const TX = 150, END = 1.7;
export const create = sim(meta, (S) => ({
  tick() { if (S.t < 1.25) { if (S.R.chance(0.5)) S.ps.spawn(P.FLAKE, S.R.range(6, TX), -36 + S.R.range(-8, 8), S.R.range(20, 70), S.R.range(0, 20), S.R.range(0.3, 0.6), S.R.pick([WHITE, S.C[6]]), S.R.range(1, 2)); if (S.R.chance(0.3)) S.ps.spawn(P.VAPOUR, TX + S.R.range(-14, 14), -S.R.range(0, 40), S.R.range(-15, 25), -6, 0.6, S.C[6], S.R.range(4, 7)); } },
  cues: [[0.06, () => S.boom(TX, -36, 50, 0.7)], [END, () => { S.boom(TX, -24, 66, 0.9); for (let i = 0; i < 30; i++) S.bits.add({ x: TX + S.R.range(-14, 14), y: -S.R.range(2, 48), vx: S.R.range(-110, 90), vy: S.R.range(-180, 0), a: S.R.range(0, 6), va: S.R.range(-14, 14), s: S.R.range(2, 6), c: S.R.pick([S.C[5], S.C[6]]), bounce: 0.3, life: 0.42 }); }]],
  draw(p, t) {
    const k = clamp(t / 0.08) * (1 - smooth(1.15, 1.35, t)), C = S.C;
    if (k > 0) { for (let i = 0; i < 2; i++) { let px = 0, py = -36; for (let x = 10; x <= TX; x += 10) { const y = -36 + ((x / 10 + Math.floor(t * 30) + i) % 2 ? 1 : -1) * 4 * k; p.line(px, py, x, y, i ? C[5] : WHITE); (px = x), (py = y); } } p.beam(0, -36, TX, -36, 3 * k, WHITE); p.glowLine(0, -36, TX, -36, 18, C[5], 0.55 * k); p.circle(0, -36, 6 * k, WHITE); }
    if (t < END) [[0, 52, 17, 2], [-13, 38, 13, -7], [14, 41, 13, 8], [-24, 22, 9, -9], [25, 24, 9, 10], [-5, 26, 11, -2], [8, 22, 10, 3]].forEach(([x, h, w, l], i) => crystal(p, TX + x, 0, h * ease.outBack(clamp((t - 0.2 - i * 0.13) / 0.22)), w, l, C, { white: t > END - 0.05, glint: (t - 1.1) * 2.4 }));
    if (t > 0.2 && t < END) p.glow(TX, -20, 50, C[5], 0.35);
  },
}));
