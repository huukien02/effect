import { sim, P, smooth, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Boomerang",
  desc: "A boomerang whirls out in a wide loop, leaving a dotted trail, and comes back to the thrower's hand.",
  tags: ["projectiles","boomerang","one-shot"],
  size: [230, 110],
  origin: [24, 80],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.wood, seed: 1 },
};

export const create = sim(meta, (S) => {
  const pos = (t) => { const a = Math.PI - (t / 1.3) * TAU; return [90 + Math.cos(a) * 90, -34 + Math.sin(a) * 22]; };
  return {
    cues: [[1.3, () => S.spray(P.STAR, 5, 0, -34, [0, TAU], [20, 60], [0.2, 0.3], WHITE, [1, 2])]],
    draw(p, t) {
      const C = S.C, k = t < 1.3 ? 1 : 1 - smooth(1.3, 1.45, t), tt = Math.min(t, 1.3); if (k <= 0) return;
      for (let j = 12; j > 0; j--) { const q = tt - j * 0.015; if (q < 0) continue; const [x, y] = pos(q); p.dot(x, y, C[6], (1 - j / 12) * 0.8 * k); p.dot(x, y + 1, C[4], (1 - j / 12) * 0.5 * k); }
      const [x, y] = pos(tt), r = t * 26;
      p.arc(x, y, 14, 2, r - 1.6, r, C[5], 0.35 * k);
      for (const s of [0, 2.2]) { const a = r + s, ca = Math.cos(a), sa = Math.sin(a); p.beam(x, y, x + ca * 15, y + sa * 15, 3.6, C[1], k); p.beam(x, y, x + ca * 14, y + sa * 14, 2.6, C[4], k); p.line(x - sa, y + ca, x + ca * 13 - sa, y + sa * 13 + ca, C[6], k); }
      p.circle(x, y, 3, C[1], k); p.circle(x, y, 2.2, C[3], k);
    },
  };
});
