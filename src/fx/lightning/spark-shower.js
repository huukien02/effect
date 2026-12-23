import { fit, WHITE, PAL, sparkle, cycle, rand } from "../_kit.js";

export const meta = {
  name: "Spark shower",
  desc: "A welding point spits a steady fountain of white-hot sparks that arc down and skip along the floor.",
  tags: ["lightning","spark","shower","loop"],
  size: [100, 110],
  origin: [50, 100],
  duration: 1.2,
  loop: true,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.volt, seed: 1 },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 8), D = 1.2, Y0 = -70, f = Math.floor(t * 30 + 1e-6) % 36;
  p.glow(0, Y0, 30 + 4 * Math.sin(f * 2.3), C[5], 0.6); p.circle(0, Y0, 2.5, WHITE); sparkle(p, 0, Y0, 6 + 2 * rand(f, 1), WHITE, C[6], 0.9);
  cycle(t, D, 48, 6, (r) => r.range(0.6, 1.1), (age, L, r) => {
    const vx = r.range(-40, 40), vy = r.range(-60, 30), g = 420, T1 = (-vy + Math.sqrt(vy * vy + 2 * g * -Y0)) / g;
    let x = vx * age, y = Y0 + vy * age + 0.5 * g * age * age, ux = vx, uy = vy + g * age;
    if (age > T1) { const a2 = age - T1, v2 = -(vy + g * T1) * 0.35; x = vx * T1 + vx * 0.6 * a2; y = Math.min(0, v2 * a2 + 0.5 * g * a2 * a2); ux = vx * 0.6; uy = v2 + g * a2; }
    const k = 1 - age / L, n = Math.hypot(ux, uy) || 1, l = 2 + 4 * k; p.line(x - (ux / n) * l, y - (uy / n) * l, x, y, k > 0.6 ? WHITE : k > 0.3 ? C[6] : C[4]);
  });
}
