import { sim, wave, P, hex, TAU, WHITE, rand } from "../_kit.js";

export const meta = {
  name: "Flashbang",
  desc: "A canister bounces in, then a blinding white flash, ringing shock rings and a slow roll of smoke.",
  tags: ["explosions","flashbang","one-shot"],
  size: [240, 206],
  origin: [120, 150],
  duration: 1.9,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#1e2430","#3a4352","#5e6a7c","#8a96a8","#b8c2d0","#dde4ec","#f4f8fc","#ffffff"], seed: 1 },
};

const GO = 0.55;
export const create = sim(meta, (S) => {
  const pos = (t) => { const u = t / GO; return [-60 + 60 * u, -4 - Math.abs(Math.sin(u * Math.PI * 2.2)) * 26 * (1 - u)]; };
  return {
    cues: [[GO, () => { S.lights.add(0, -20, 160, WHITE, 1, 0.5); S.boom(0, -20, 100, 1, 0.8); S.spray(P.SPARK, 40, 0, -6, [-Math.PI, 0], [120, 330], [0.2, 0.5], 0); S.spray(P.SMOKE, 16, 0, -8, [-Math.PI, 0], [30, 120], [0.9, 1.3], [S.C[4], S.C[5]], [6, 11], { flat: 0.5 }); }]],
    draw(p, t) {
      if (t < GO) { const [x, y] = pos(t), a = t * 18, c = Math.cos(a), s = Math.sin(a); p.beam(x - c * 5, y - s * 5, x + c * 5, y + s * 5, 3, S.C[2]); p.beam(x - c * 4, y - s * 4 - 1, x + c * 4, y + s * 4 - 1, 1.2, S.C[5]); if (Math.floor(t * 14) % 2) p.px(x, y - 4, hex("#ff4040")); return; }
      const u = t - GO, k = Math.exp(-u * 5);
      p.glow(0, -20, 100, WHITE, 0.9 * k); p.disc(0, -20, 30 * (1 - k) + 8, WHITE, k);
      if (u < 0.45) for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU + 0.2, l = (40 + 30 * rand(i, 2)) * (0.4 + u * 2); p.line(Math.cos(a) * 10, -20 + Math.sin(a) * 10, Math.cos(a) * l, -20 + Math.sin(a) * l, WHITE, (q) => (1 - q) * (1 - u / 0.45)); }
      for (let i = 0; i < 3; i++) wave(p, 0, -20, 70, (u - i * 0.15) / 0.7, S.C, 1, 2);
    },
  };
});
