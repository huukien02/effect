import { motes, fit, ease, TAU, PAL, cycle, tileFbm } from "../_kit.js";

export const meta = {
  name: "Lava pool",
  desc: "A pool of lava turns over slowly: dark crust drifts on it, bubbles swell and pop, and heat rises off it.",
  tags: ["lava","pool","loop"],
  size: [170, 90],
  origin: [85, 66],
  duration: 3,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.lava, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 3, W = 70, H = 13;
  p.glow(0, -6, 90, C[4], 0.35);
  p.shade(-W - 2, -H - 2, W + 2, H + 3, (x, y) => {
    const a = Math.atan2(y / H, x / W), d = Math.hypot(x / W, y / H) - 0.05 * Math.sin(a * 5) - 0.03 * Math.sin(a * 9 + 1); if (d > 1) return d < 1.09 ? C[1] : undefined;
    const n = tileFbm(x / 15 + (t / D) * 6, y / 5, 6, 0, 4, 2) + 0.7 * tileFbm(x / 11 - (t / D) * 4, y / 4 + 9, 4, 0, 8, 2);
    return d > 0.92 ? C[3] : n > 0.38 ? C[1] : n > 0.22 ? C[2] : n > 0.08 ? C[4] : n > -0.12 ? C[5] : n > -0.4 ? C[6] : C[7];
  });
  cycle(t, D, 8, 6, 0.8, (age, L, r) => { const g = r.range(0, TAU), q = r.range(0.1, 0.75), x = Math.cos(g) * q * W, y = Math.sin(g) * q * H, k = age / L, s = r.range(3, 6.5); if (k < 0.75) { const h = s * ease.outQuad(k / 0.75); p.circle(x, y - h * 0.4, h, (d, an) => (d > 0.8 ? C[7] : Math.sin(an) < -0.3 ? C[6] : C[5])); p.glow(x, y, h * 3, C[5], 0.3); } else { const e = (k - 0.75) / 0.25; p.ring(x, y - 1, s * (1 + e * 0.6), 1, C[7], 1 - e); for (let i = 0; i < 4; i++) p.px(x + (i - 1.5) * s * 0.6 * (1 + e), y - s - 9 * Math.sin(e * 3) * (1 - Math.abs(i - 1.5) * 0.25), C[6]); } });
  motes(p, t, D, 18, 9, 1.1, (r) => ({ x: r.range(-60, 60), y: r.range(-6, 6), vy: -r.range(14, 38), sway: 2, c: r.pick([C[5], C[6]]) }));
}
