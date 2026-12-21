import { sim, P, fit, hex, mix, clamp, smooth, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Rainbow",
  desc: "A rainbow draws itself in an arc between two clouds, sparkles, and fades from its tail.",
  tags: ["fun","rainbow","one-shot"],
  size: [200, 120],
  origin: [100, 98],
  duration: 2.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.candy, seed: 1 },
};

export const create = sim(meta, (S) => {
  const K = fit(meta.options.palette, 7).map((_, i) => i);
  return {
    tick() { const h = clamp(S.t / 0.7), a = Math.PI + Math.PI * h; if (S.t < 0.7) S.ps.spawn(P.STAR, Math.cos(a) * 68, -8 + Math.sin(a) * 68, S.R.range(-20, 20), S.R.range(-20, 20), S.R.range(0.3, 0.6), S.R.pick([WHITE, ...S.C]), S.R.range(1, 3)); else if (S.t < 1.7 && S.R.chance(0.12)) { const b = Math.PI + Math.PI * S.R.next(); S.ps.spawn(P.STAR, Math.cos(b) * 66, -8 + Math.sin(b) * 66, 0, 0, 0.4, WHITE, S.R.range(1.5, 4)); } },
    draw(p, t) {
      const h = ease.inOutQuad(clamp(t / 0.7)), tl = ease.inQuad(clamp((t - 1.65) / 0.6)); if (tl < 1) p.shade(-80, -88, 80, -8, (x, y) => { const d = Math.hypot(x, y + 8), u = (Math.atan2(y + 8, x) + Math.PI) / Math.PI; if (d < 50 || d >= 78 || u > h || u < tl) return; const i = Math.floor((78 - d) / 4), c = S.C[Math.min(7, Math.round(i * 7 / 6))]; return (78 - d) % 4 < 1 ? mix(c, WHITE, 0.45) : c; });
      const a = Math.PI + Math.PI * h; if (t < 0.7) p.glow(Math.cos(a) * 64, -8 + Math.sin(a) * 64, 26, WHITE, 0.6); p.glowRing(0, -8, 64, 20, WHITE, 0.12 * (1 - tl) * h);
      const cl = (x, k) => { if (k > 0) for (const [dx, dy, r, c] of [[-10, 0, 8, "#c8d4ee"], [10, 0, 8, "#c8d4ee"], [0, 0, 10, "#c8d4ee"], [-8, -3, 7, "#ffffff"], [8, -3, 7, "#ffffff"], [0, -5, 10, "#ffffff"]]) p.circle(x + dx * k, -8 + dy * k, r * k, hex(c)); }; cl(-64, ease.outBack(clamp(t / 0.2)) * (1 - smooth(1.7, 2, t))); cl(64, ease.outBack(clamp((t - 0.6) / 0.2)) * (1 - smooth(2.1, 2.35, t)));
    },
  };
});
