import { sim, P, scale, smooth, TAU, WHITE, PAL } from "../_kit.js";

export const meta = {
  name: "Toxic skull",
  desc: "Fumes knot together into a green skull that opens its jaw, laughs, and dissolves back into gas.",
  tags: ["poison","toxic","skull","one-shot"],
  size: [140, 160],
  origin: [70, 136],
  duration: 2.2,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.poison, seed: 1 },
};

const SK = ["..#######..", ".#ooooooo#.", "#ooooooooo#", "#oxxoooxxo#", "#xxxxoxxxx#", "#xxxxoxxxx#", "#oxxoxoxxo#", ".#ooxxxoo#.", "..#ooooo#.."], JW = ["..#x#x#x#..", "..#ooooo#..", "...#####..."];
export const create = sim(meta, (S) => ({
  tick() { const t = S.t; if (t < 0.35) S.gather(0, -72, 58, [S.C[5], S.C[6]], 0.5); if (t > 0.2 && t < 1.6 && S.R.chance(0.4)) S.ps.spawn(P.VAPOUR, S.R.range(-20, 20), -72 + S.R.range(-10, 26), S.R.range(-12, 12), -S.R.range(10, 34), S.R.range(0.5, 1), S.R.pick([S.C[3], S.C[4]]), S.R.range(5, 9)); },
  cues: [[0.36, () => S.boom(0, -72, 74, 0.8)], [1.55, () => { S.spray(P.VAPOUR, 24, 0, -70, [0, TAU], [20, 110], [0.35, 0.55], [S.C[4], S.C[5]], [5, 10], { sx: 12, sy: 14 }); S.spray(P.SPARK, 18, 0, -70, [0, TAU], [50, 170], [0.2, 0.45], 0); }]],
  draw(p, t) {
    const a = smooth(0.25, 0.42, t) * (1 - smooth(1.5, 1.65, t)); if (a <= 0) return;
    const C = S.C, s = 3, y = -94 + Math.sin(t * 5) * 1.5, open = t > 0.6 ? 3 + 3 * Math.abs(Math.sin(t * 13)) : 1, pal = { "#": t < 0.44 ? WHITE : C[6], o: t < 0.44 ? WHITE : C[4], x: C[0] };
    p.sprite(JW, pal, -16.5, y + 24 + open, { scale: s, a }); p.sprite(SK, pal, -16.5, y, { scale: s, a });
    for (const x of [-9, 8]) p.circle(x, y + 13.5, 1.8, WHITE), p.glow(x, y + 13.5, 13, C[6], 0.7 * a); p.glow(0, y + 16, 50, C[5], 0.35 * a);
  },
}));
