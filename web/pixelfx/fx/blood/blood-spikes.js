import { sim, B, clamp, smooth, ease, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Blood spikes",
  desc: "Red spikes stab up out of a spreading pool, one after another, then melt back into it.",
  tags: ["blood","spikes","one-shot"],
  size: [190, 130],
  origin: [95, 104],
  duration: 2.1,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.blood, seed: 1 },
};

const N = 9;
export const create = sim(meta, (S) => {
  const { C, R } = S, sp = Array.from({ length: N }, (_, i) => ({ x: (i - (N - 1) / 2) * 15 + R.range(-3, 3), h: R.range(34, 58) * (1 - Math.abs(i - 4) * 0.09), l: (i - 4) * 2.2, at: 0.2 + Math.abs(i - 4) * 0.07 }));
  return {
    cues: sp.map((s) => [s.at, () => { S.lights.add(s.x, -16, 26, C[5], 0.5, 0.25); for (let i = 0; i < 5; i++) S.bits.add({ kind: B.DRIP, x: s.x, y: -8, vx: R.range(-60, 60), vy: R.range(-210, -80), c: R.pick([C[4], C[5]]), life: 1 }); }]),
    draw(p, t) {
      const w = 74 * smooth(0, 0.35, t) * (1 - smooth(1.5, 2, t)); p.ellipse(0, 0.5, w, w * 0.075, (d) => (d > 0.93 ? C[1] : d > 0.8 ? C[5] : C[3]));
      for (const s of sp) { const h = s.h * ease.outBack(clamp((t - s.at) / 0.12)) * (1 - ease.inQuad(clamp((t - 1.15 - s.at * 0.4) / 0.4))); if (h < 1.5) continue; const m = clamp((t - 1.15) / 0.4); p.shade(s.x - 14, -h - 2, s.x + 14, 1, (x, y) => { const v = -y / h, c = s.x + s.l * v * v * 1.8, hw = 5.2 * (1 - v) ** (1 - m * 0.4) + 0.4 + 2.5 * Math.max(0, 0.15 - v) * 6, d = x - c; if (Math.abs(d) > hw || v > 1) return; return t - s.at < 0.05 ? WHITE : d < -hw * 0.45 ? C[6] : d < hw * 0.1 ? C[4] : d > hw - 1 ? C[1] : C[3]; }); }
    },
  };
});
