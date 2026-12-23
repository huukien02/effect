import { fit, hex, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Silenced",
  desc: "A speech bubble with a red ban sign over it hangs above the head and twitches: no spells.",
  tags: ["status","silenced","loop"],
  size: [60, 64],
  origin: [30, 56],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#1a1a24","#34344a","#5a5a74","#8a8aa4","#b8b8cc","#e4e4ee","#ffffff"], seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2, w = (t / D) * TAU, X = Math.sin(w * 4) > 0.92 ? 1 : 0, Y = -37 + Math.sin(w) * 1.5, RD = hex("#ff3048");
  p.shade(X - 13, Y - 10, X + 13, Y + 10, (x, y) => { const dx = (x - X) / 12, dy = (y - Y) / 8, d = dx * dx + dy * dy; if (d > 1) return; return d > 0.8 ? C[1] : dy < -0.3 && dx < 0 ? WHITE : C[6]; });
  p.poly([[X - 4, Y + 6], [X - 8, Y + 12], [X + 1, Y + 7]], C[6]); p.line(X - 4, Y + 7, X - 8, Y + 12, C[1]); p.line(X - 8, Y + 12, X + 1, Y + 8, C[1]);
  for (let i = -1; i <= 1; i++) p.rect(X + i * 5 - 1, Y - 1, 2, 2, C[2]);
  const k = 0.85 + 0.15 * Math.sin(w * 2); p.glow(X, Y, 20, RD, 0.25); p.ring(X, Y, 14 * k + 1, 2, RD); p.line(X - 10 * k, Y + 10 * k, X + 10 * k, Y - 10 * k, RD); p.line(X - 9 * k, Y + 10 * k, X + 10 * k, Y - 9 * k, RD);
}
