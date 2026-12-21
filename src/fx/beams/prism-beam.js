import { sim, P, mix, clamp, smooth, ease, TAU, WHITE } from "../_kit.js";

export const meta = {
  name: "Prism beam",
  desc: "A white ray strikes a crystal and splits into a fan of seven colors.",
  tags: ["beams","prism","beam","one-shot"],
  size: [236, 170],
  origin: [64, 138],
  duration: 2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#ff4a5a","#ff9a2a","#ffe03c","#5ad84a","#3cc8ff","#5a7cff","#b45cff","#ffffff"], seed: 1 },
};

export const create = sim(meta, (S) => {
  const cols = S.C.slice(0, 7);
  return {
    cues: [[0.25, () => { S.lights.add(0, -60, 70, WHITE, 0.9, 0.3); S.spray(P.STAR, 10, 0, -60, [0, TAU], [20, 80], [0.3, 0.6], cols, [1, 3]); }]],
    tick() { if (S.t > 0.35 && S.t < 1.45 && S.R.chance(0.45)) { const i = S.R.int(0, 6), a = -0.42 + i * 0.14; S.ps.spawn(P.MOTE, Math.cos(a) * 30, -60 + Math.sin(a) * 30, Math.cos(a) * 170, Math.sin(a) * 170, S.R.range(0.3, 0.7), cols[i], 1); } },
    draw(p, t) {
      const inn = clamp(t / 0.25), k = 1 - smooth(1.4, 1.7, t), out = ease.outCubic(clamp((t - 0.25) / 0.25)); if (k <= 0) return;
      p.beam(-56, -46, -56 + 56 * inn, -46 - 14 * inn, 3 * k, WHITE); p.glowLine(-56, -46, -56 + 56 * inn, -46 - 14 * inn, 14, WHITE, 0.45 * k);
      if (out > 0) p.shade(4, -134, 160, 14, (x, y) => { const d = Math.hypot(x, y + 60); if (d > 158 * out) return; const v = (Math.atan2(y + 60, x) + 0.42) / 0.14, i = Math.round(v); return i >= 0 && i < 7 && Math.abs(v - i) < 0.4 * k ? cols[i] : undefined; });
      if (out > 0) for (let i = 0; i < 7; i++) { const a = -0.42 + i * 0.14, L = 158 * out; p.line(4, -60, Math.cos(a) * L, -60 + Math.sin(a) * L, WHITE, (u) => 1.1 - u * 1.1); p.glowLine(8, -60, Math.cos(a) * L, -60 + Math.sin(a) * L, 13, cols[i], 0.35 * k); }
      p.poly([[-13, -48], [13, -48], [0, -74]], mix(cols[4], WHITE, 0.45)); p.poly([[-13, -48], [0, -53], [0, -74]], mix(cols[4], WHITE, 0.78)); p.line(-13, -48, 0, -74, WHITE); p.line(0, -74, 13, -48, cols[4]); p.line(-13, -48, 13, -48, cols[5]); p.glow(0, -58, 34, WHITE, 0.4 * k * (0.5 + 0.5 * out));
    },
  };
});
