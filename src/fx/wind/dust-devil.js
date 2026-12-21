import { sim, P, clamp, smooth, ease, TAU, PAL, tileFbm } from "../_kit.js";

export const meta = {
  name: "Dust devil",
  desc: "A little whirl of dust skids along, leaning, shedding grit.",
  tags: ["wind","dust","devil","one-shot"],
  size: [170, 100],
  origin: [40, 84],
  duration: 1.7,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.dust, seed: 1 },
};

export const create = sim(meta, (S) => {
  const X = (t) => 100 * ease.inOutSine(clamp(t / 1.5)), K = (t) => smooth(0, 0.25, t) * (1 - smooth(1.2, 1.6, t));
  return {
    tick() { const k = K(S.t); if (k > 0.2) { S.spray(P.DUST, S.R.chance(0.5) ? 1 : 0, X(S.t), -2, [-Math.PI, 0], [10, 60], [0.3, 0.7], [S.C[4], S.C[5]], [3, 6], { flat: 0.4 }); S.spray(P.GRIT, S.R.chance(0.35) ? 1 : 0, X(S.t), -S.R.range(5, 40), [-Math.PI, 0], [30, 110], [0.4, 0.8], S.C[6], [1, 1]); } },
    draw(p, t) {
      const k = K(t), x0 = X(t); if (k <= 0) return;
      for (let y = 0; y < 62 * k; y++) { const v = y / 62, w = (3 + 15 * v ** 1.2) * k, cx = x0 - v * 9 + Math.sin(v * 7 - t * 9) * 3; for (let x = -w; x <= w; x++) { const th = Math.asin(clamp(x / w, -1, 1)), n = tileFbm((th / TAU) * 10 + t * 9 - v * 6, y / 5, 10, 0, 6, 2) + Math.cos(th) * 0.4; if (n > 0.3) p.dot(cx + x, -y, n > 0.72 ? S.C[7] : n > 0.5 ? S.C[6] : S.C[4], (1.2 - v * 0.6) * k); } }
    },
  };
});
