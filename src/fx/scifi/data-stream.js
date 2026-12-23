import { fit, WHITE, PAL, band, rand } from "../_kit.js";

export const meta = {
  name: "Data stream",
  desc: "Columns of glowing digits rain down over a projector disc, each column at its own speed.",
  tags: ["scifi","data","stream","loop"],
  size: [100, 124],
  origin: [50, 112],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.matrix, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2, H = 98, u = t / D;
  p.glow(0, -50, 56, C[4], 0.25);
  for (let c = 0; c < 9; c++) { const x = -37 + c * 9, sp = 1 + ((c * 5) % 3), head = ((((u * sp + rand(c, 1)) % 1) + 1) % 1) * (H + 60);
    for (let j = 0; j < 14; j++) { const y = j * 7, behind = head - y; if (behind < 0 || behind > 60) continue; const k = 1 - behind / 60, ch = rand(c, j, (Math.floor(u * 16) + j) % 16) < 0.5 ? "0" : "1"; p.text(ch, x, -H - 6 + y, behind < 7 ? WHITE : k > 0.5 ? C[6] : C[4], { a: k * (0.4 + 0.6 * Math.sin(Math.PI * (1 - y / H)) ** 0.3) }); } }
  band(p, 0, 0, 40, 0.24, 2, 1, [C[2], C[4], C[5], C[6]]);
}
