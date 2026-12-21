import { fit, WHITE, PAL, cycle, tileFbm } from "../_kit.js";

export const meta = {
  name: "Ki aura",
  desc: "Golden energy streams upward in sharp tongues; the outline flickers and small rocks lift off the floor.",
  tags: ["aura","ki","loop"],
  size: [120, 150],
  origin: [60, 128],
  duration: 1.2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.gold, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.2;
  p.glow(0, -44, 66, C[4], 0.45);
  p.shade(-46, -112, 46, 0, (x, y) => {
    const v = -y / 110, s = Math.abs(x); if (s > 58 * (1 - v ** 2.2) + 3) return; const n = tileFbm(Math.atan2(x, 30 + v * 60) * 5 + 9, v * 6 + (t / D) * 6, 0, 6, 3, 2), w = (30 + 9 * Math.sin(v * 3)) * (1 - v ** 2.2) * (1 + n * 0.5) + 3, e = w - s;
    if (e < 0) return; if (e < 1.6) return WHITE; if (e < 3.4) return C[6]; if (e < 6) return C[5]; p.blend(x, y, C[4], 0.26 * Math.max(0, 1.3 - e / 24)); return;
  });
  cycle(t, D, 14, 5, 0.55, (age, L, r) => { const x = r.range(-26, 26), y = -r.range(5, 70) - age * 120; p.line(x, y, x, y - 9, WHITE, 1 - age / L); });
  cycle(t, D, 9, 8, 1, (age, L, r) => { const x = r.sign() * r.range(16, 46), y = -age * r.range(20, 46), s = r.range(1, 2.4), g = fit(PAL.stone, 6), a = Math.min(1, (L - age) * 4); p.ellipse(x, y - 1, s, s * 0.8, g[3], a); p.dot(x - s * 0.5, y - 1 - s * 0.4, g[5], a); });
}
