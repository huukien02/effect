import { motes, fit, clamp, ease, TAU, WHITE, PAL, cycle } from "../_kit.js";

export const meta = {
  name: "Gust",
  desc: "Long curls of wind blow across to the right, looping over themselves, carrying a few leaves.",
  tags: ["wind","gust","loop"],
  size: [200, 110],
  origin: [100, 92],
  duration: 2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: ["#14262a","#274a50","#44777c","#74abab","#a9d6d2","#dcf4f0","#ffffff"], seed: 1 },
};

const L = [[-62, 1, 0.1, 9], [-40, 0.8, 0.42, 7], [-20, 1.1, 0.72, 10], [-74, 0.7, 0.88, 6]];
export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 2;
  L.forEach(([y, s, ph, r], i) => {
    const k = (((t / D - ph) % 1) + 1) % 1, u = k / 0.75; if (u > 1) return;
    const path = (q) => { const x = -84 + q * 150 * s; if (q < 0.62) return [x, y + Math.sin(q * 5 + i) * 4]; const a = ((q - 0.62) / 0.38) * TAU * 1.05, x0 = -84 + 0.62 * 150 * s, y0 = y + Math.sin(0.62 * 5 + i) * 4, rr = r * (1 - 0.45 * (a / 6.6)); return [x0 + Math.sin(a) * rr + a * 1.2, y0 - r + Math.cos(a) * rr]; };
    const head = ease.outQuad(clamp(u / 0.7)), tail = ease.inQuad(clamp((u - 0.35) / 0.65));
    for (let q = tail; q < head; q += 0.004) { const [x, py] = path(q), w = Math.sin(((q - tail) / (head - tail)) * Math.PI); p.px(x, py, w > 0.6 ? WHITE : w > 0.3 ? C[6] : C[5]); if (w > 0.55) p.px(x, py + 1, C[5]); }
    const [hx, hy] = path(head); p.glow(hx, hy, 9, C[5], 0.3 * (1 - tail));
  });
  motes(p, t, D, 12, 4, 0.9, (r) => ({ x: r.range(-86, 0), y: -r.range(10, 82), vx: r.range(50, 95), vy: r.range(-8, 8), sway: 3, c: r.pick([C[5], C[6]]) }));
  cycle(t, D, 4, 12, 1.3, (age, Lf, r) => { const x = -84 + age * 115, y = -r.range(16, 70) + Math.sin(age * 5 + r.next() * 6) * 9, f = Math.sin(age * 12 + r.next() * 6), a = Math.min(1, (Lf - age) * 5, age * 6), g = fit(PAL.leaf, 6); p.dot(x, y, g[4], a); p.dot(x + 1, y - f, g[3], a); p.dot(x - 1, y + f, g[5], a); });
}
