import { motes, fit, WHITE, PAL, tileFbm } from "../_kit.js";

export const meta = {
  name: "Comet",
  desc: "A comet hangs mid-flight, its long tail of ice and light streaming away behind it.",
  tags: ["cosmic","comet","loop"],
  size: [210, 110],
  origin: [160, 55],
  duration: 1.6,
  loop: true,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.ice, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.6;
  p.shade(-150, -30, 8, 40, (x, y) => { const s = -x / 150; if (s < 0) return; const c = 14 * s * s, w = 11 * (1 - s) ** 0.8 + 2, d = (y - c) / w; if (Math.abs(d) > 1.2) return; const n = tileFbm(x / 20 + (t / D) * 8, y / 4, 8, 0, 3, 2), q = (1 - Math.abs(d)) * (1.1 - s) + n * 0.5 * (0.4 + s); if (q > 0.72) return s < 0.2 ? WHITE : C[7]; if (q > 0.5) return C[6]; if (q > 0.34) return C[5]; if (q > 0.2) p.dot(x, y, C[3], 0.7); });
  p.glowLine(-90, 8, 0, 0, 20, C[4], 0.4); motes(p, t, D, 30, 5, 0.8, (r) => ({ x: r.range(-60, 2), y: r.range(-9, 9), vx: -r.range(70, 130), vy: r.range(2, 14), kind: r.chance(0.3) ? "star" : "px", s: 2, c: r.pick([WHITE, C[6], C[5]]) }));
  p.circle(0, 0, 10, C[4]); p.circle(1, 0, 8.6, C[6]); p.circle(2, -1, 5.6, WHITE); p.px(4, 3, C[5]); p.px(-2, 4, C[5]); p.px(5, -3, C[5]); p.arc(0, 0, 13, 1, -1.1, 1.1, C[6]); p.glow(2, 0, 34, C[5], 0.7);
}
