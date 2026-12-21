import { UP, sim, cracks, drawCracks, P, PF, clamp, smooth, PAL } from "../_kit.js";

export const meta = {
  name: "Lava eruption",
  desc: "The floor glows, then a column of lava jets up, throwing molten blobs that arc down and burn where they land.",
  tags: ["lava","eruption","one-shot"],
  size: [200, 180],
  origin: [100, 154],
  duration: 2.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.lava, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R, ps } = S, K = cracks(R, 8, 34), blobs = [];
  return {
    tick(dt) {
      const t = S.t;
      if (t > 0.3 && t < 1.35) {
        const k = 1 - (t - 0.3) / 1.4;
        for (let i = 0; i < 2; i++) ps.spawn(P.FIRE, R.range(-5, 5), -3, R.range(-26, 26), -R.range(170, 330) * k, R.range(0.35, 0.7), 0, R.range(3, 6), 0, R.chance(0.25) ? PF.SMOKES : 0);
        if (R.chance(0.22)) blobs.push({ x: 0, y: -14, vx: R.range(-85, 85), vy: -R.range(220, 400) * k, r: R.range(1.8, 3.6), rest: 0 });
        if (R.chance(0.35)) S.spray(P.SPARK, 1, 0, -6, [UP - 0.6, UP + 0.6], [120, 300], [0.3, 0.7], 0);
      }
      for (const b of blobs) { if (b.rest) { b.rest += dt; continue; } b.vy += 640 * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.y > 0) (b.y = 0), (b.rest = 0.001), S.lights.add(b.x, -2, 18, C[5], 0.6, 0.4), S.spray(P.SPARK, 4, b.x, -1, [UP - 1, UP + 1], [30, 110], [0.15, 0.35], 0); }
    },
    cues: [[0.3, () => { S.boom(0, -14, 80, 0.9, 0.5); S.rocks(9, 0, -2, [UP - 0.9, UP + 0.9], [120, 280], [2.5, 5], C.slice(0, 6)); }]],
    back(p, t) { drawCracks(p, K, t / 0.25, C, clamp(t / 0.3) * (1 - smooth(1.5, 2.5, t)), 1 - smooth(2.2, 2.7, t)); },
    draw(p, t) { const k = smooth(0, 0.3, t) * (1 - smooth(1.3, 2, t)); p.glow(0, -20, 70, C[5], 0.4 * k); if (k > 0) p.ellipse(0, 0, 13 * k, 3 * k, (d) => (d > 0.8 ? C[3] : d > 0.5 ? C[5] : C[7])); for (const b of blobs) { const h = b.rest ? 1 - b.rest / 0.9 : 1; if (h <= 0) continue; const s = b.rest ? 2 : 1; p.ellipse(b.x, b.y, b.r * s * h, (b.r / s) * h, (d) => (d > 0.75 ? C[3] : d > 0.4 ? C[5] : h > 0.6 ? C[7] : C[5])); p.glow(b.x, b.y, 11, C[5], 0.4 * h); } },
  };
});
