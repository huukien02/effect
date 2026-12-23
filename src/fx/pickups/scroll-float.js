import { motes, fit, hex, scale, TAU } from "../_kit.js";

export const meta = {
  name: "Scroll",
  desc: "A rolled parchment scroll with a red wax seal floats and tilts, sparkles rising off it.",
  tags: ["pickups","scroll","float","loop"],
  size: [60, 60],
  origin: [30, 52],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#2a1a0c","#5a3a1c","#8a6234","#b88e58","#dcc08c","#f0dcb0","#fff4dc","#ffffff"], seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2, w = (t / D) * TAU, Y = -24 + Math.sin(w) * 2.5, tilt = Math.sin(w) * 0.06, RD = hex("#c02030");
  p.ellipse(0, 0, 9, 1.6, C[0], 0.45); p.glow(0, Y, 24, C[6], 0.35);
  p.shade(-12, Y - 7, 12, Y + 7, (x, y) => { const yy = y - Y - x * tilt; if (Math.abs(x) > 11 || Math.abs(yy) > 5) return; return Math.abs(yy) > 4 ? C[3] : yy < -2 ? C[7] : Math.abs(yy - 1.5) < 0.5 && Math.abs(x) < 8 && Math.floor(x + 20) % 3 ? C[4] : C[6]; });
  for (const s of [-1, 1]) { const ey = Y + s * 12 * tilt; p.ellipse(s * 12, ey, 2.8, 6.5, (d) => (d > 0.8 ? C[2] : d > 0.35 ? C[5] : C[3])); p.px(s * 12, ey, C[2]); }
  p.line(-1, Y + 3, -3, Y + 10, RD); p.line(1, Y + 3, 3, Y + 9, RD); p.circle(0, Y + 1, 3, scale(RD, 0.6)); p.circle(0, Y + 1, 2.3, RD); p.px(-1, Y, hex("#ff8080"));
  motes(p, t, D, 8, 3, 1, (r) => ({ x: r.range(-14, 14), y: Y + r.range(-4, 4), vy: -r.range(12, 24), kind: "star", s: 2, c: C[7] }));
}
