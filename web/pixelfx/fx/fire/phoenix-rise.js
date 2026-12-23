import { UP, sim, P, PF, clamp, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Phoenix rise",
  desc: "A flame bursts from the floor and a firebird climbs out of it, beating burning wings, then scatters into embers.",
  tags: ["fire","phoenix","rise","one-shot"],
  size: [180, 200],
  origin: [90, 186],
  duration: 2.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.fire, seed: 1 },
};

const UPT = 0.25, END = 1.75;
export const create = sim(meta, (S) => {
  const { C, R, ps } = S, Y = (t) => -18 - 116 * ease.inOutSine(clamp((t - UPT) / (END - UPT))), flap = (t) => Math.sin(t * 15);
  const wing = (s, f) => Array.from({ length: 8 }, (_, i) => { const q = i / 7, a = UP + s * (0.5 + q * 1.2) - s * f * 0.6 * (0.4 + q), l = 18 + 22 * Math.sin(q * Math.PI * 0.8 + 0.4); return [Math.cos(a) * l * 1.15, Math.sin(a) * l * 0.8]; });
  return {
    cues: [[0.05, () => { S.boom(0, -10, 70, 0.9); S.spray(P.FIRE, 26, 0, -4, [UP - 0.7, UP + 0.7], [60, 200], [0.3, 0.6], 0, [3, 7], { flag: PF.SMOKES }); S.spray(P.SPARK, 30, 0, -4, [UP - 1, UP + 1], [90, 260], [0.3, 0.6], 0); }],
      [END, () => { const y = Y(END); S.boom(0, y, 90, 1, 0.5); S.spray(P.EMBER, 50, 0, y, [0, TAU], [40, 200], [0.6, 1.2], [C[6], C[7], C[5]]); S.spray(P.FIRE, 20, 0, y, [0, TAU], [40, 140], [0.3, 0.6], 0, [3, 6]); }]],
    tick() { const t = S.t; if (t > UPT && t < END) { const y = Y(t), f = flap(t); for (const s of [-1, 1]) { const [x, yy] = wing(s, f)[R.int(0, 7)]; ps.spawn(P.FIRE, x, y + yy, R.range(-10, 10), R.range(10, 40), R.range(0.18, 0.35), 0, R.range(2, 4)); } ps.spawn(P.FIRE, R.range(-3, 3), y + 8, R.range(-8, 8), R.range(40, 90), R.range(0.25, 0.45), 0, R.range(3, 5)); } },
    draw(p, t) {
      if (t < UPT || t >= END) return; const y = Y(t), f = flap(t), k = Math.min(1, (t - UPT) * 6);
      p.glow(0, y, 50, C[5], 0.55 * k);
      for (const s of [-1, 1]) wing(s, f).forEach(([x, yy], i) => { p.beam(s * 3, y - 2, x, y + yy, 2.2 - i * 0.15, i < 3 ? C[7] : C[6]); p.line(s * 3, y - 2, x, y + yy, i < 2 ? WHITE : C[7]); });
      for (let i = -1; i <= 1; i++) p.line(0, y + 8, i * 7, y + 26 - Math.abs(i) * 3 + Math.sin(t * 12 + i) * 2, C[6], (u) => 1 - u);
      p.ellipse(0, y + 2, 4.5, 9, (d) => (d > 0.7 ? C[5] : d > 0.35 ? C[7] : WHITE));
      p.circle(0, y - 9, 3.5, C[7]); p.poly([[2, y - 10], [7, y - 9], [2, y - 8]], C[5]); p.px(1, y - 10, C[1]);
    },
  };
});
