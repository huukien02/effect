import { sim, P, hex, clamp, smooth, ease, TAU, WHITE, PAL, star } from "../_kit.js";

export const meta = {
  name: "Star rating",
  desc: "Three empty star slots fill one by one with a pop and a burst, the middle star biggest.",
  tags: ["ui","star","rating","one-shot"],
  size: [150, 70],
  origin: [75, 50],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "dark",
  options: { palette: PAL.gold, seed: 1 },
};

const S3 = [[-42, 0, 11, 0.35], [0, -6, 14, 0.6], [42, 0, 11, 0.85]];
export const create = sim(meta, (S) => ({
  cues: S3.map(([x, y, r, at]) => [at, () => { S.boom(x, y - 20, 40, 0.8, 0.25); S.spray(P.STAR, 8, x, y - 20, [0, TAU], [40, 120], [0.3, 0.6], [WHITE, S.C[5], S.C[6]], [1, 3]); }]),
  draw(p, t) {
    const C = S.C, out = 1 - smooth(1.6, 1.95, t), sl = smooth(0, 0.2, t) * out, rot = -Math.PI / 2; if (out <= 0) return;
    for (const [x, y0, r, at] of S3) { const y = y0 - 20, u = t - at;
      p.poly(star(x, y, r * 0.48, r, 5, rot), hex("#2a2438"), sl); p.poly(star(x, y, r * 0.38, r - 2, 5, rot), hex("#3e3652"), sl);
      if (u > 0) { const rr = r * ease.outBack(clamp(u / 0.25), 3) * out; p.poly(star(x, y, rr * 0.5 + 1, rr + 1.5, 5, rot), C[1]); p.poly(star(x, y, rr * 0.48, rr, 5, rot), u < 0.06 ? WHITE : C[4]); p.poly(star(x - rr * 0.1, y - rr * 0.15, rr * 0.25, rr * 0.55, 5, rot), C[6]); p.px(x - rr * 0.35, y - rr * 0.35, WHITE); p.glow(x, y, rr * 2, C[5], 0.35 * out); } }
  },
}));
