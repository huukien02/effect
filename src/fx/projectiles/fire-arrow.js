import { sim, P, fit, hex, smooth, PAL } from "../_kit.js";

export const meta = {
  name: "Fire arrow",
  desc: "An arrow with a burning head arcs to the right trailing flame and embers, and bursts into fire where it lands.",
  tags: ["projectiles","fire","arrow","one-shot"],
  size: [240, 90],
  origin: [20, 60],
  duration: 1,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

const HIT = 0.45, TX = 205;
export const create = sim(meta, (S) => {
  const pos = (t) => { const u = t / HIT; return [TX * u, -34 - 14 * Math.sin(u * Math.PI) + 4 * u]; };
  return {
    tick() { if (S.t < HIT) { const [x, y] = pos(S.t); for (let i = 0; i < 2; i++) S.ps.spawn(P.FIRE, x - 2, y, -S.R.range(20, 70), -S.R.range(0, 30), S.R.range(0.15, 0.3), 0, S.R.range(2, 4)); if (S.R.chance(0.4)) S.ps.spawn(P.EMBER, x - 4, y, -S.R.range(30, 80), S.R.range(-20, 20), 0.5, S.C[6]); } else if (S.t < 0.75 && S.R.chance(0.6)) S.ps.spawn(P.FIRE, TX - 2, -30, S.R.range(-10, 10), -S.R.range(20, 50), 0.25, 0, S.R.range(2, 4)); },
    cues: [[HIT, () => { S.boom(TX, -30, 50, 0.9, 0.3); S.spray(P.FIRE, 12, TX, -30, [1.6, 4.7], [40, 140], [0.2, 0.4], 0, [3, 5]); S.spray(P.SPARK, 18, TX, -30, [1.8, 4.5], [80, 220], [0.2, 0.4], 0); }]],
    draw(p, t) {
      const [x, y] = t < HIT ? pos(t) : [TX - 3, -30], [qx, qy] = t < HIT ? pos(Math.max(0, t - 0.01)) : [TX - 8, -30], n = Math.hypot(x - qx, y - qy) || 1, ux = (x - qx) / n, uy = (y - qy) / n, a = t < HIT ? 1 : 1 - smooth(0.75, 0.95, t), wood = fit(PAL.wood, 6); if (a <= 0) return;
      p.beam(x - ux * 26, y - uy * 26, x - ux * 4, y - uy * 4, 1, wood[3], a); p.line(x - ux * 26, y - uy * 26, x - ux * 4, y - uy * 4, wood[4], a);
      for (const s of [-1, 1]) { p.line(x - ux * 26, y - uy * 26, x - ux * 30 - uy * s * 4, y - uy * 30 + ux * s * 4, hex("#e8e0d0"), a); p.line(x - ux * 22, y - uy * 22, x - ux * 26 - uy * s * 4, y - uy * 26 + ux * s * 4, hex("#c8c0b0"), a); }
      p.poly([[x + ux * 3, y + uy * 3], [x - ux * 4 - uy * 3, y - uy * 4 + ux * 3], [x - ux * 4 + uy * 3, y - uy * 4 - ux * 3]], fit(PAL.metal, 6)[4], a);
      p.glow(x, y, 16, S.C[5], 0.6 * a);
    },
  };
});
