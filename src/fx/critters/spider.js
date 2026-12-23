import { fit, hex, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Spider",
  desc: "A spider hangs on a silk thread, bobbing up and down and swaying, legs twitching, a red mark on its back.",
  tags: ["critters","spider","loop"],
  size: [90, 120],
  origin: [45, 114],
  duration: 2.4,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#14101c","#2c2640","#48406a","#6c6496","#988ec4","#c4bce4","#ece8fa","#ffffff"], seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2.4, w = (t / D) * TAU, y = -70 + Math.sin(w) * 18 + Math.sin(w * 3) * 2, x = Math.sin(w * 2) * 4, RD = hex("#ff3a3a"), Z = 1.8;
  p.line(0, -114, x, y - 6 * Z, hex("#d8dce8"), 0.7); p.px(x, y - 6 * Z, WHITE);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -0.9 + i * 0.55 + Math.sin(w * 4 + i * 1.3 * s) * 0.25, kx = x + s * Math.cos(a) * 7 * Z, ky = y + (Math.sin(a) * 6 - 4) * Z, fx = kx + s * Math.cos(a + 0.9) * 6 * Z, fy = ky + (6 + i) * Z; p.line(x + s * 2 * Z, y, kx, ky, C[2]); p.line(x + s * 2 * Z, y + 1, kx, ky + 1, C[1]); p.line(kx, ky, fx, fy, C[2]); p.px(kx, ky - 1, C[5]); }
  p.ellipse(x, y + 2 * Z, 5.5 * Z, 6 * Z, (d) => (d > 0.85 ? C[0] : d > 0.5 ? C[1] : C[2])); p.ellipse(x - 2.5, y - 1, 2.5, 3, C[4]); p.px(x - 3, y - 2, C[6]);
  p.poly([[x - 2, y + 2], [x + 2, y + 2], [x, y + 5]], RD); p.poly([[x - 2, y + 8], [x + 2, y + 8], [x, y + 5]], RD);
  p.circle(x, y - 4 * Z, 3.4 * Z, C[1]); p.circle(x - 1, y - 4 * Z - 1, 2.2 * Z, C[2]); for (const s of [-1, 1]) { p.circle(x + s * 2.4, y - 7, 1.3, RD); p.px(x + s * 2.4 - 0.5, y - 7.5, WHITE); }
}
