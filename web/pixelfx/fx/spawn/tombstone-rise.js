import { UP, sim, P, fit, hex, clamp, smooth, ease, PAL, rand } from "../_kit.js";

export const meta = {
  name: "Tombstone rise",
  desc: "The ground shakes, a tombstone pushes up out of the dirt with a ghostly green breath, then sinks back down.",
  tags: ["spawn","tombstone","rise","one-shot"],
  size: [110, 110],
  origin: [55, 100],
  duration: 2.2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.stone, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { C, R } = S, G = fit(PAL.earth, 6), H = (t) => 34 * ease.outBack(clamp((t - 0.3) / 0.6), 1.1) * (1 - ease.inCubic(clamp((t - 1.6) / 0.45)));
  return {
    tick() { const t = S.t; if (t > 0.05 && t < 0.9 && R.chance(0.6)) S.spray(P.GRIT, 1, R.range(-14, 14), -1, [UP - 0.9, UP + 0.9], [40, 120], [0.3, 0.6], G[R.int(2, 4)], [1, 2]); if (t > 0.9 && t < 1.6 && R.chance(0.15)) S.ps.spawn(P.VAPOUR, R.range(-10, 10), -R.range(10, 30), 0, -R.range(10, 25), 0.7, hex("#5aff9a"), R.range(3, 5)); },
    cues: [[0.3, () => S.spray(P.DUST, 12, 0, -3, [-Math.PI, 0], [20, 70], [0.5, 0.9], G[3], [4, 7], { flat: 0.4 })], [1.6, () => S.spray(P.DUST, 10, 0, -3, [-Math.PI, 0], [20, 60], [0.4, 0.7], G[3], [4, 7], { flat: 0.4 })]],
    draw(p, t) {
      const h = H(t), j = t < 0.3 ? (Math.floor(t * 30) % 2) - 0.5 : 0, m = smooth(0, 0.3, t) * (1 - smooth(1.8, 2.15, t));
      if (h > 0.5) p.shade(-12, -h - 1, 12, -1, (x, y) => { const top = -h + 11 - Math.sqrt(Math.max(0, 121 - x * x)); if (Math.abs(x) > 11 || y < top) return; const e = Math.min(11 - Math.abs(x), y - top); if (e < 1) return C[1]; const n = rand(Math.floor(x / 2), Math.floor((y + h) / 2), 4); return x < -7 && e < 3 ? C[5] : x > 7 ? C[2] : n > 0.85 ? C[2] : C[4]; });
      if (h > 18) { p.text("RIP", 0, -h + 9, C[1], { align: "center" }); p.line(4, -h + 18, 7, -h + 24, C[1]); }
      p.ellipse(j, 0, 22 * m, 5 * m, (d) => (d > 0.8 ? G[1] : d > 0.4 ? G[2] : G[3]));
      if (m > 0.2) for (let i = 0; i < 7; i++) p.circle(-16 + i * 5.5 + j, -2 - Math.abs(Math.sin(i * 1.7)) * 2 * m, 2 * m, G[3 + (i % 2)]);
    },
  };
});
