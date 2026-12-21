import { sim, wave, cracks, drawCracks, P, clamp, smooth, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Magma cracks",
  desc: "Glowing cracks race out over the floor, flare, spit flame along their length and cool to black.",
  tags: ["lava","magma","crack","one-shot"],
  size: [210, 120],
  origin: [105, 80],
  duration: 2.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.lava, seed: 1 },
};

export const create = sim(meta, (S) => {
  const K = cracks(S.R, 11, 84, { sy: 0.34 });
  return {
    cues: [[0.03, () => S.boom(0, -4, 80, 0.8, 0.5)], [0.35, () => S.lights.add(0, -4, 95, S.C[5], 0.7, 0.8)]],
    tick() { if (S.t > 0.15 && S.t < 1.3) for (let i = 0; i < 2; i++) { const k = S.R.pick(K), n = S.R.int(1, k.length - 1); S.ps.spawn(S.R.chance(0.75) ? P.FIRE : P.EMBER, k[n][0], k[n][1], S.R.range(-6, 6), -S.R.range(15, 55), S.R.range(0.25, 0.55), S.C[6], S.R.range(1.2, 3)); } },
    back(p, t) { const g = t < 0.3 ? 0.7 + 0.3 * clamp(t / 0.3) : 1 - smooth(1.1, 2, t); p.glow(0, 0, 100, S.C[4], 0.35 * g); drawCracks(p, K, t / 0.28, S.C, g, 1 - smooth(2, 2.35, t)); },
    draw: (p, t) => { p.ellipse(0, 0, 11 * (1 - smooth(1, 1.9, t)), 4 * (1 - smooth(1, 1.9, t)), (d) => (d > 0.7 ? S.C[4] : d > 0.4 ? S.C[6] : WHITE)); wave(p, 0, 0, 96, t / 0.5, S.C, 0.34, 4); },
  };
});
