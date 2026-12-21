import { UP, sim, P, fit, clamp, smooth, lerp, WHITE, PAL, bolt, rand } from "../_kit.js";

export const meta = {
  name: "Fissure",
  desc: "A crack tears along the floor to the right, light pouring out of it, rocks kicked up where it runs.",
  tags: ["earth","fissure","one-shot"],
  size: [240, 110],
  origin: [40, 84],
  duration: 1.8,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.lava, seed: 1 },
};

export const create = sim(meta, (S) => {
  const pts = bolt(S.R, 0, 0, 176, 0, { jag: 0.05, depth: 5 }).map(([x, y]) => [x, clamp(y, -3, 5)]);
  const last = { x: 0 };
  return {
    tick() {
      const x = 176 * clamp(S.t / 0.4);
      while (last.x < x - 7) { last.x += 7; const q = last.x; S.lights.add(q, -4, 26, S.C[5], 0.6, 0.35); S.rocks(1, q, -1, [UP - 0.7, UP + 0.7], [90, 230], [2, 4.5], fit(PAL.earth, 6)); S.spray(P.SPARK, 3, q, -1, [UP - 0.5, UP + 0.5], [80, 220], [0.2, 0.5], 0); S.spray(P.DUST, 2, q, -2, [-Math.PI, 0], [10, 50], [0.4, 0.8], fit(PAL.earth, 6)[3], [3, 6], { flat: 0.4 }); }
      if (S.t < 1.2 && S.R.chance(0.3)) S.ps.spawn(P.EMBER, S.R.range(0, x), -1, S.R.range(-6, 6), -S.R.range(20, 60), S.R.range(0.4, 0.8), S.C[6]);
    },
    draw(p, t) {
      const n = Math.ceil(pts.length * clamp(t / 0.4)), k = 1 - smooth(0.9, 1.6, t); if (k <= 0) return;
      for (let i = 1; i < n; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], w = 4.4 * k * Math.sin(Math.PI * clamp(i / pts.length + 0.06)); for (let x = x0; x <= x1; x++) { const y = lerp(y0, y1, (x - x0) / (x1 - x0 || 1)); for (let d = -w; d <= w; d++) p.px(x, y + d, Math.abs(d) > w - 1 ? S.C[1] : k > 0.6 ? (d < 0 ? S.C[5] : WHITE) : k > 0.3 ? S.C[5] : S.C[3]); if (Math.floor(x) % 6 === 0) p.glow(x, y - 4, 16, S.C[5], 0.32 * k); if (Math.floor(x) % 3 === 0 && k > 0.3) p.line(x, y - w, x, y - w - 14 * k * rand(Math.floor(x), Math.floor(t * 12)), S.C[5], (u) => 0.7 * (1 - u)); } }
    },
  };
});
