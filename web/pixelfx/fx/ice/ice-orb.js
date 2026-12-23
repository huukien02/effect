import { motes, fit, TAU, WHITE, PAL, sparkle, rand } from "../_kit.js";

export const meta = {
  name: "Ice orb",
  desc: "A faceted ball of ice hangs and turns, snowflakes circling it and cold mist pooling on the floor.",
  tags: ["ice","orb","loop"],
  size: [110, 120],
  origin: [55, 110],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.ice, seed: 1 },
};

export function draw(p, t, o, back = false) {
  const C = fit(o.palette, 8), D = 2.4, w = (t / D) * TAU, Y = -56 + Math.sin(w) * 2.5, R0 = 17;
  if (back) { p.glow(0, Y, 50, C[4], 0.45); motes(p, t, D, 16, 4, 1.4, (r) => ({ x: r.range(-30, 30), y: -2, vx: r.sign() * 8, vy: -r.range(2, 8), kind: "puff", s: r.range(5, 9), c: C[5] })); }
  for (let i = 0; i < 10; i++) { const a = w + (i / 10) * TAU, z = Math.sin(a); if ((z < 0) !== back) continue; const x = Math.cos(a) * 32, y = Y + z * 9 - Math.cos(a) * 6, s = 2 + (z + 1); p.line(x - s, y, x + s, y, back ? C[4] : WHITE); p.line(x, y - s, x, y + s, back ? C[4] : WHITE); if (!back) { for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) p.px(x + dx * (s - 1), y + dy * (s - 1), C[6]); p.glow(x, y, 7, C[5], 0.4); } }
  if (back) return;
  p.shade(-R0 - 1, Y - R0 - 1, R0 + 1, Y + R0 + 1, (x, y) => { const dy = y - Y, d = Math.hypot(x, dy) / R0; if (d > 1) return; const z = Math.sqrt(1 - d * d), lon = Math.atan2(x, z * R0) + w, f = Math.floor(lon / (TAU / 9)) + Math.floor((dy / R0 + 1) * 2.5) * 3, sh = rand(((f % 9) + 9) % 9, 3), l = (-x * 0.5 - dy * 0.7) / R0 + sh * 0.6; return d > 0.93 ? C[6] : l > 0.85 ? WHITE : l > 0.55 ? C[6] : l > 0.25 ? C[5] : l > -0.1 ? C[4] : C[3]; });
  sparkle(p, -6, Y - 8, 3 + 3 * Math.max(0, Math.sin(w * 2)), WHITE, C[6], 0.9);
}
export const drawBack = (p, t, o) => draw(p, t, o, true);
