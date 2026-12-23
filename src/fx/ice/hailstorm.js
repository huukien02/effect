import { UP, sim, P, smooth, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Hailstorm",
  desc: "Hailstones pelt down at a slant under a cold glow, bounce off the floor in puffs of frost and melt away.",
  tags: ["ice","hailstorm","one-shot"],
  size: [230, 180],
  origin: [115, 170],
  duration: 3.2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.ice, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R } = S, H = [];
  return {
    tick(dt) {
      if (S.t < 1.2) for (let i = 0; i < 2; i++) if (R.chance(0.55)) H.push({ x: R.range(-104, 45), y: -158, vx: R.range(35, 55), vy: R.range(230, 300), s: R.range(1.4, 2.8), n: 0, rest: 0 });
      for (const h of H) { if (h.rest) { h.rest += dt; continue; } h.vy += 500 * dt; h.x += h.vx * dt; h.y += h.vy * dt; if (h.y > 0) { h.y = 0; h.n++; h.vy *= -0.35; h.vx *= 0.6; if (h.n === 1) { S.spray(P.FLAKE, 3, h.x, -1, [UP - 1, UP + 1], [30, 90], [0.2, 0.45], [WHITE, C[6]], [1, 1.6]); if (R.chance(0.4)) S.ps.spawn(P.VAPOUR, h.x, -2, 0, -6, 0.4, C[6], 3); } if (h.n > 2) h.rest = 0.001; } }
    },
    back(p, t) { p.glow(0, -160, 100, C[3], 0.3 * (1 - smooth(1.4, 2, t))); },
    draw(p, t) { for (const h of H) { if (h.rest > 0.5) continue; const a = h.rest ? 1 - h.rest / 0.5 : 1; if (!h.n) p.line(h.x - h.vx * 0.03, h.y - h.vy * 0.03, h.x, h.y, C[5], 0.6); p.circle(h.x, h.y - h.s * 0.6, h.s, C[5], a); p.px(h.x - h.s * 0.4, h.y - h.s, WHITE); } },
  };
});
