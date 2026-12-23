import { sim, P, fit, hex, scale, clamp, smooth, lerp, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Flower bloom",
  desc: "Stems sprout from the floor and open into flowers of every color with a glint of pollen, then drop their petals.",
  tags: ["nature","flower","bloom","one-shot"],
  size: [180, 90],
  origin: [90, 80],
  duration: 2.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.leaf, seed: 1 },
};

export const create = sim(meta, (S) => {
  const { R } = S, G = fit(PAL.leaf, 7), F = Array.from({ length: 7 }, (_, i) => ({ x: -66 + i * 22 + R.range(-5, 5), h: R.range(18, 36), at: 0.05 + Math.abs(i - 3) * 0.08 + R.range(0, 0.05), c: hex(["#ff5a8a", "#ffd040", "#b070ff", "#ff8a3a", "#ffffff"][i % 5]), b: R.range(-5, 5), n: 5 + (i % 2) }));
  return {
    cues: F.map((f) => [f.at + 0.55, () => S.spray(P.STAR, 3, f.x + f.b, -f.h, [0, TAU], [10, 40], [0.3, 0.6], [WHITE, hex("#fff0a0")], [1, 2.5])]).concat([[1.7, () => { for (const f of F) for (let i = 0; i < f.n; i++) S.bits.add({ x: f.x + f.b + R.range(-3, 3), y: -f.h + R.range(-3, 3), vx: R.range(-30, 30), vy: R.range(-30, 0), a: R.range(0, 6), va: R.range(-6, 6), s: 3, c: f.c, g: 0.12, drag: 1.2, life: R.range(0.4, 0.6) }); }]]),
    tick() { if (S.t > 0.8 && S.t < 1.7 && R.chance(0.3)) { const f = R.pick(F); S.ps.spawn(P.MOTE, f.x + f.b, -f.h, R.range(-8, 8), -R.range(8, 20), R.range(0.4, 0.7), hex("#fff0a0"), 0.8); } },
    draw(p, t) {
      const k = 1 - smooth(1.7, 2.2, t);
      for (const f of F) {
        const g = ease.outCubic(clamp((t - f.at) / 0.45)), o = ease.outBack(clamp((t - f.at - 0.45) / 0.3)); if (g <= 0) continue;
        const tx = f.x + f.b * g, ty = -f.h * g;
        for (let s = 0; s <= 1; s += 0.03) { const x = lerp(f.x, tx, s) + Math.sin(s * Math.PI) * f.b * 0.4, y = ty * s; p.dot(x, y, G[3], k); if (s > 0.3 && s < 0.34 && g > 0.6) { p.dot(x - 1, y, G[4], k); p.dot(x - 2, y - 1, G[4], k); p.dot(x - 3, y - 1, G[5], k); } }
        if (t > 1.7) continue;
        if (o <= 0) { p.circle(tx, ty, 1.6 * g, G[4]); continue; }
        for (let i = 0; i < f.n; i++) { const a = (i / f.n) * TAU + f.x, r = 4.2 * o; p.ellipse(tx + Math.cos(a) * r * 0.9, ty + Math.sin(a) * r * 0.7, 2.6 * o, 1.8 * o, (d) => (d > 0.7 ? scale(f.c, 0.7) : f.c)); }
        p.circle(tx, ty, 1.7 * o, hex("#ffe060")); p.px(tx - 0.5, ty - 0.5, WHITE);
      }
    },
  };
});
