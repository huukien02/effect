import { sim, P, hex, mix, scale, clamp, smooth, bump, ease, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Nightmare eye",
  desc: "A slit tears open in the air and a huge eye opens inside it, looks around, blinks, and closes into smoke.",
  tags: ["shadow","nightmare","eye","one-shot"],
  size: [160, 110],
  origin: [80, 100],
  duration: 2.4,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.shadow, seed: 1 },
};

const Y = -54;
export const create = sim(meta, (S) => {
  const C = S.C, IR = hex("#ff3a5a"), open = (t) => (t < 0.3 ? 0 : t < 0.6 ? ease.outBack((t - 0.3) / 0.3) : t < 1.75 ? 1 - bump(t, 1.2, 1.32) : 1 - ease.inCubic(clamp((t - 1.75) / 0.2)));
  return {
    tick() { if (S.t < 2.05 && S.R.chance(0.5)) S.ps.spawn(P.VAPOUR, S.R.range(-48, 48), Y + S.R.range(-6, 6), S.R.range(-10, 10), -S.R.range(6, 20), S.R.range(0.5, 0.9), S.R.pick([C[1], C[2], C[3]]), S.R.range(4, 8)); },
    cues: [[0.3, () => S.boom(0, Y, 60, 0.6, 0.3)], [1.95, () => S.spray(P.VAPOUR, 20, 0, Y, [0, TAU], [20, 80], [0.3, 0.4], [C[2], C[3]], [5, 9], { sx: 30, sy: 5 })]],
    back(p, t) { p.glow(0, Y, 70, C[5], 0.35 * bump(t, 0.1, 2.1)); },
    draw(p, t) {
      const W = 46 * smooth(0, 0.3, t) * (1 - smooth(1.9, 2.1, t)), oe = Math.max(0, open(t)), o = oe * 17; if (W < 1) return;
      const look = t > 0.7 && t < 1.7 ? Math.sin((t - 0.7) * 5) * 10 : 0;
      p.shade(-W - 2, Y - 20, W + 2, Y + 20, (x, y) => { const u = x / W; if (Math.abs(u) > 1) return; const lid = (1 - u * u) * o, dy = y - Y; if (Math.abs(dy) > lid + 1.2) return; if (Math.abs(dy) > lid) return C[6]; const ix = x - look, d = Math.hypot(ix, dy); if (d < 4) return C[0]; if (d < 11) { const s = Math.sin(Math.atan2(dy, ix) * 14) * 0.5; return d < 5.2 ? IR : d + s < 8 ? mix(IR, WHITE, 0.25) : scale(IR, 0.6); } return Math.abs(dy) > lid - 2 ? C[4] : hex("#e8dcf0"); });
      if (o > 4) { p.px(look - 3, Y - 3, WHITE); p.glow(look, Y, 22, IR, 0.5 * oe); }
      p.line(-W - 4, Y, W + 4, Y, C[7], 0.6 * (1 - oe));
    },
  };
});
