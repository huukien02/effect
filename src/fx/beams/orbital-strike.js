import { UP, sim, wave, ray, P, fit, hex, clamp, smooth, ease, TAU, WHITE, PAL, band } from "../_kit.js";

export const meta = {
  name: "Orbital strike",
  desc: "A red dot marks the spot, thin guide beams close in, then a column of light comes down and scours the floor.",
  tags: ["beams","orbital","strike","one-shot"],
  size: [236, 250],
  origin: [118, 200],
  duration: 2.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.electric, seed: 1 },
};

const GO = 0.8, END = 1.65;
export const create = sim(meta, (S) => ({
  cues: [[GO, () => { S.boom(0, -30, 74, 1, 0.6); S.spray(P.SPARK, 60, 0, -3, [-Math.PI, 0], [100, 330], [0.3, 0.7], 0); for (const a of [0, Math.PI]) S.spray(P.DUST, 18, 0, -3, [a - 0.1, a + 0.1], [70, 230], [0.6, 1.2], fit(PAL.stone, 8)[4], [5, 10]); S.rocks(10, 0, -2, [UP - 1, UP + 1], [90, 240], [2, 5], fit(PAL.stone, 6)); }]],
  tick() { if (S.t > GO && S.t < END) { S.spray(P.SPARK, S.R.chance(0.6) ? 1 : 0, 0, -2, [-Math.PI, 0], [80, 260], [0.2, 0.5], 0, [1, 1], { sx: 10 }); if (S.R.chance(0.4)) S.ps.spawn(P.MOTE, S.R.range(-15, 15), -S.R.range(5, 90), 0, -S.R.range(60, 160), 0.35, S.C[6], 1); } },
  draw(p, t) {
    if (t < GO) { const u = t / GO, r = 32 * (1 - ease.inOutQuad(u)) + 4; band(p, 0, 0, r, 0.24, 1.5, 1, [S.C[3], S.C[4], S.C[5], S.C[6]]); for (let i = 0; i < 4; i++) { const a = t * 4 + (i * TAU) / 4, x = Math.cos(a) * r, y = Math.sin(a) * r * 0.24; p.line(x, -176, x, y, S.C[5], 0.55); p.glow(x, y, 7, S.C[5], 0.5); } if (Math.floor(t * 12) % 2) p.ellipse(0, 0, 2.5, 1, hex("#ff4a4a")); }
    const k = ease.outBack(clamp((t - GO) / 0.08), 2) * (1 - ease.inCubic(clamp((t - END) / 0.3))); if (t > GO && k > 0) { ray(p, 0, -177, 0, 0, 14, t, S.C, k, 0.7); p.ellipse(0, 0, 26 * k, 5.5 * k, (d) => (d > 0.8 ? S.C[4] : d > 0.55 ? S.C[6] : WHITE)); p.glow(0, -2, 66, S.C[5], 0.6 * k); }
    wave(p, 0, 0, 82, (t - GO) / 0.5, S.C, 0.22, 6); wave(p, 0, 0, 72, (t - GO - 0.3) / 0.5, S.C, 0.22, 4);
    const g = (1 - smooth(END, 2.5, t)) * (t > END ? 1 : 0); if (g > 0) p.ellipse(0, 1, 22, 3, S.C[1], g), p.ellipse(0, 1, 12 * g, 1.8 * g, S.C[5]);
  },
}));
