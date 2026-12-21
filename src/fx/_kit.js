// Shared by the newer effects: a runner that keeps particles inside the canvas and ends clean, plus the shapes
// they all lean on (sweeping crescents, beams, licking flames, cracks, floor waves, looping motes).

import {
  Particles, Bits, Lights, P, PF, B, Rng, rng, fit, hex, mix, scale, clamp, smooth, seg, bump, lerp, ease, TAU, WHITE, PAL,
  flare, sparkle, band, crystal, cycle, tileFbm, bolt, forks, rand, fly, noise, star, ngon,
} from "../core/index.js";
export { P, PF, B, Rng, rng, fit, hex, mix, scale, clamp, smooth, seg, bump, lerp, ease, TAU, WHITE, PAL, flare, sparkle, band, crystal, cycle, tileFbm, bolt, forks, rand, fly, noise, star, ngon };

export const UP = -Math.PI / 2;

/**
 * A simulated one-shot. build(S) returns { cues: [[time, fn], ...], tick(dt), back(p), draw(p) }, all optional.
 * S has t, C (8 colors, dark to bright), R (rng), ps, bits, lights and the helpers below. Whatever nears the
 * canvas edge or outlives the effect fades by itself.
 */
export const sim = (meta, build) => (o) => {
  const C = fit(o.palette, 8), R = new Rng(o.seed), ground = () => 0, D = meta.duration;
  const [W, H] = meta.size, [OX, OY] = meta.origin, X0 = 3 - OX, X1 = W - OX - 3, Y0 = 3 - OY, Y1 = H - OY - 3;
  const ps = new Particles({ rng: R, ground, sparks: [WHITE, C[6], C[5], C[4]] }), bits = new Bits({ ground }), lights = new Lights();
  const pick = (c) => (Array.isArray(c) ? R.pick(c) : c);
  const S = {
    t: 0, C, R, ps, bits, lights, D,
    /** n particles thrown from (x, y) between angles a0 and a1 at v0..v1 px/s. x: { sx, sy (spread), up, flat, delay, flag } */
    spray(kind, n, x, y, [a0, a1], [v0, v1], [l0, l1], col, [s0, s1] = [1, 1], x_ = {}) {
      for (let i = 0; i < n; i++) {
        const a = R.range(a0, a1), v = R.range(v0, v1);
        ps.spawn(kind, x + R.range(-1, 1) * (x_.sx ?? 0), y + R.range(-1, 1) * (x_.sy ?? 0), Math.cos(a) * v, Math.sin(a) * v * (x_.flat ?? 1) - (x_.up ?? 0), R.range(l0, l1), pick(col), R.range(s0, s1), R.range(0, x_.delay ?? 0), x_.flag ?? 0);
      }
    },
    /** Tumbling chunks that bounce and settle. */
    rocks(n, x, y, [a0, a1], [v0, v1], [s0, s1], ramp = C.slice(1, 7), life = [0.8, 1.6]) {
      for (let i = 0; i < n; i++) {
        const a = R.range(a0, a1), v = R.range(v0, v1);
        bits.add({ kind: B.CHUNK, x: x + R.range(-3, 3), y: y - 1, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: R.range(0, TAU), va: R.range(-12, 12), s: R.range(s0, s1), ramp, bounce: 0.35, drag: 0.4, life: R.range(...life) });
      }
    },
    /** Streaks rushing in to (x, y) from up to d px away: call it every tick while something charges. */
    gather(x, y, d, col, chance = 0.5) {
      if (!R.chance(chance)) return;
      const a = R.range(0, TAU), q = R.range(d * 0.5, d), T = R.range(0.14, 0.22), v = (q * 3) / (Math.exp(3 * T) - 1);
      const px = x + Math.cos(a) * q, py = Math.min(-1, y + Math.sin(a) * q), l = Math.hypot(px - x, py - y) || 1;
      ps.spawn(P.STREAK, px, py, ((x - px) / l) * v, ((y - py) / l) * v, T, pick(col));
    },
    /** A flash of light: a wide tinted one and a tight white one. */
    boom(x, y, r, k = 0.9, life = 0.4) {
      lights.add(x, y, r, C[5], k, life);
      lights.add(x, y, r * 0.45, WHITE, k * 0.8, 0.09);
    },
  };
  const h = build(S), cues = (h.cues ?? []).map(([at, fn]) => ({ at, fn }));
  const tidy = (q, r) => {
    const left = Math.max(0.01, D - 0.05 - S.t);
    if (q.life > left) (q.max *= left / q.life), (q.life = left);
    const out = Math.max(X0 + r - q.x, q.x - X1 + r, Y0 + r - q.y, q.y - Y1 + r);
    return out > 0 && !(q.delay > 0);
  };
  return {
    update(dt) {
      S.t += dt;
      for (const c of cues) if (!c.done && S.t >= c.at) (c.done = true), c.fn();
      h.tick?.(dt);
      ps.update(dt);
      bits.update(dt);
      lights.update(dt);
      const soft = (q) => (q.k === P.SMOKE || q.k === P.VAPOUR || q.k === P.DUST ? q.size * 1.7 + 1 : q.k === P.FIRE ? q.size * 1.5 : q.k === P.STAR ? q.size + 1 : 1);
      ps.list = ps.list.filter((q) => {
        if (!tidy(q, soft(q))) return true;
        // soft things are held at the edge and thinned out, hard ones just go
        if (soft(q) <= 2 || (q.edge = (q.edge ?? 1) - dt * 9) <= 0) return false;
        q.size *= 1 - dt * 9; q.life = Math.min(q.life, 0.2); q.x = clamp(q.x, X0 + 2, X1 - 2); q.y = clamp(q.y, Y0 + 2, Y1 - 2);
        return true;
      });
      bits.list = bits.list.filter((b) => !tidy(b, b.s + 2));
    },
    drawBack(p) { h.back?.(p, S.t); ps.draw(p, "back"); },
    draw(p) { h.draw?.(p, S.t); bits.draw(p); ps.draw(p, "front"); lights.draw(p); },
  };
};

/** A white-hot pop: a disc and an 8-ray flare. q runs 0..1. */
export function pop(p, x, y, r, q, C) {
  if (q < 0 || q >= 1) return;
  if (q < 0.35) p.circle(x, y, r * (0.7 - q) + 1.4, C[5]), p.circle(x, y, r * (0.7 - q), WHITE);
  flare(p, x, y, r * 1.9 * Math.pow(1 - q, 1.4), 1 - q, C);
}

/** A ring spreading over the floor (sy 0.2) or standing up (sy 1). q runs 0..1. */
export function wave(p, x, y, r, q, C, sy = 0.2, th = 4, keep) {
  if (q <= 0 || q >= 1) return;
  const e = ease.outCubic(q);
  band(p, x, y, r * e, sy, Math.max(1, th * (1 - q)), 1.15 - q, [C[2], C[4], C[5], C[7]], keep, q < 0.15);
  if (sy > 0.6) p.glowRing(x, y, r * e, 7, C[5], 0.5 * (1 - q));
}

/**
 * A sweeping crescent, the shape of a slash. Its head runs from angle a0 to a1, its tail catches up, the edge is
 * white. opts: { r, w, a0, a1, sy (squash), rot (tilt), q (0..1 progress), ragged }.
 */
export function crescent(p, x, y, { r, w, a0, a1, sy = 1, rot = 0, q, ragged = 0, seed = 1 }, C) {
  if (q <= 0 || q >= 1) return;
  const head = ease.outCubic(clamp(q / 0.32)), tail = ease.inOutQuad(clamp((q - 0.16) / 0.84)), span = a1 - a0, dir = Math.sign(span);
  const cs = Math.cos(rot), sn = Math.sin(rot), th = w * (1 - 0.55 * q), hot = q < 0.3;
  p.shade(x - r - 2, y - r - 2, x + r + 2, y + r + 2, (px, py) => {
    const dx = (px - x) * cs + (py - y) * sn, dy = (-(px - x) * sn + (py - y) * cs) / sy, d = Math.hypot(dx, dy);
    if (d > r || d < r - w) return;
    let a = Math.atan2(dy, dx) - a0;
    while (a * dir < 0) a += TAU * dir;
    const u = a / span;
    if (u > head || u < tail) return;
    const s = (u - tail) / Math.max(0.001, head - tail), body = th * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + s * 0.8)), 0.8);
    const v = (r - d + (ragged ? (rand(Math.floor(a * 14), seed) - 0.3) * ragged * (1 - s) : 0)) / Math.max(0.6, body);
    if (v > 1 || v < 0) return;
    const c = v < 0.16 || (hot && v < 0.5) ? WHITE : v < 0.36 ? C[6] : v < 0.62 ? C[5] : v < 0.82 ? C[4] : C[3];
    p.dot(px, py, c, (v < 0.4 ? 1.3 : 1.35 - v) * Math.min(1, (0.25 + s) * 1.4) * Math.min(1, (1 - q) * 3));
  });
  for (let i = 0; i <= 5; i++) {
    const a = a0 + span * lerp(tail, head, i / 5), gx = Math.cos(a) * (r - w * 0.3), gy = Math.sin(a) * (r - w * 0.3) * sy;
    p.glow(x + gx * cs - gy * sn, y + gx * sn + gy * cs, w * 1.3 + 4, C[5], 0.42 * (1 - q) * (0.4 + i / 8));
  }
}
/** The point at progress u along a crescent's edge. */
export function onArc(x, y, { r, a0, a1, sy = 1, rot = 0 }, u) {
  const a = a0 + (a1 - a0) * u, gx = Math.cos(a) * r, gy = Math.sin(a) * r * sy;
  return [x + gx * Math.cos(rot) - gy * Math.sin(rot), y + gx * Math.sin(rot) + gy * Math.cos(rot)];
}

/** A beam of light from (x0, y0) to (x1, y1), half-width w, power k 0..1: white heart, bright body, crawling edge. */
export function ray(p, x0, y0, x1, y1, w, t, C, k = 1, wob = 1) {
  if (k <= 0) return;
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, h = w * k, m = h + 4;
  p.shade(Math.min(x0, x1) - m, Math.min(y0, y1) - m, Math.max(x0, x1) + m, Math.max(y0, y1) + m, (px, py) => {
    const s = (px - x0) * ux + (py - y0) * uy, d = -(px - x0) * uy + (py - y0) * ux;
    if (s < -h * 0.6 || s > L) return;
    const cap = s < h ? Math.sqrt(Math.max(0, 1 - ((h - s) / (h * 1.6)) ** 2)) : 1;
    const e = h * cap * (1 + 0.16 * wob * Math.sin(s * 0.22 - t * 38) + 0.12 * wob * Math.sin(s * 0.09 - t * 23 + (d > 0 ? 2 : 0))), v = Math.abs(d) / Math.max(0.5, e);
    if (v > 1.25) return;
    if (v > 1) return p.dot(px, py, C[3], 0.55 * k);
    p.px(px, py, v < 0.42 ? WHITE : v < 0.62 ? C[7] : v < 0.84 ? C[6] : C[5]);
  });
  p.glowLine(x0, y0, x1, y1, w * 3.2 + 5, C[5], 0.6 * k);
}

/**
 * Flames licking up from (x, y), w wide and h tall, looping every D seconds. shape(u, v) scales the heat: u -1..1
 * across, v 0 at the foot to 1 at the tip.
 */
export function flames(p, t, D, { x = 0, y = 0, w, h, C, seed = 1, k = 1, speed = 1, cell = 6, shape = (u) => 1 - u * u, hollow = 0 }) {
  if (k <= 0) return;
  const N = Math.max(1, Math.round((D * 6.5 * speed * 6) / cell)), ph = t / D;
  p.shade(x - w / 2, y - h, x + w / 2, y, (px, py) => {
    const u = ((px - x) / w) * 2, v = (y - py) / h;
    const n = tileFbm(px / cell, py / (cell * 1.35) + ph * N, 0, N, seed, 2) * 0.5 + 0.5;
    let q = shape(u, v) * (1.12 - v * 0.95) + (n - 0.52) * (0.7 + v * 0.75);
    if (hollow) q -= hollow * Math.max(0, 1 - Math.abs(u) * 1.7) * (0.6 + v);
    q = q * k - (1 - k) * 0.4;
    if (q < 0.26) return;
    p.px(px, py, q > 0.98 ? C[7] : q > 0.8 ? C[6] : q > 0.62 ? C[5] : q > 0.46 ? C[4] : q > 0.35 ? C[3] : C[2]);
  });
}

/** Looping motes: fn(r) gives { x, y, vx, vy, sway, c, s, kind: "px" | "star" | "puff" | "rise" }. */
export function motes(p, t, D, n, seed, life, fn) {
  cycle(t, D, n, seed, life, (age, L, r, i) => {
    const m = fn(r, i), k = age / L, a = Math.min(1, k * 6, (1 - k) * 3);
    const x = m.x + (m.vx ?? 0) * age + (m.sway ? Math.sin(age * 5 + r.next() * TAU) * m.sway : 0), y = m.y + (m.vy ?? 0) * age;
    const s = m.s ?? 1;
    if (m.kind === "puff") p.disc(x, y, s * (0.6 + k * 0.7), m.c, 0.42 * a);
    else if (m.kind === "star") sparkle(p, x, y, s * a, m.c, m.c, 0.5 * a);
    else if (m.kind === "rise") p.line(x, y, x, y + s * a, m.c, a), p.glow(x, y, 4, m.c, 0.4 * a);
    else p.dot(x, y, m.c, a), s > 1 && p.dot(x + 1, y, m.c, a * 0.8), p.glow(x, y, 2 + s * 2, m.c, 0.35 * a);
  });
}

/** Jagged cracks out from (0, 0) on the floor: a list of paths. */
export function cracks(R, n, len, { from = 0, to = TAU, sy = 0.24 } = {}) {
  return Array.from({ length: n }, (_, i) => {
    const a = lerp(from, to, (i + 0.5) / n) + R.range(-0.2, 0.2), L = len * R.range(0.6, 1);
    return bolt(R, 0, 0, Math.cos(a) * L, Math.sin(a) * L * sy, { jag: 0.3, depth: 3 });
  });
}
/** Draw the first q of each path: a dark line with a hot one inside while glow > 0. */
export function drawCracks(p, list, q, C, glow, a = 1) {
  for (const path of list) {
    const n = Math.max(2, Math.ceil(path.length * clamp(q))), pts = path.slice(0, n);
    p.polyline(pts.map(([x, y]) => [x, y + 1]), C[1], a);
    p.polyline(pts, glow > 0.65 ? C[7] : glow > 0.4 ? C[6] : glow > 0.2 ? C[4] : C[2], a);
    if (glow > 0) for (let i = 0; i < n; i += 2) p.glow(pts[i][0], pts[i][1], 8, C[5], 0.3 * glow);
  }
}

/** Lightning from a to b, flickering: a new shape every 1/20 s. */
export function zap(p, x0, y0, x1, y1, t, C, seed = 1, k = 1, jag = 0.25) {
  const r = rng(seed, Math.floor(t * 20)), path = bolt(r, x0, y0, x1, y1, { jag, depth: 4 });
  for (const f of forks(r, path, { count: 2, len: 14 })) p.polyline(f, C[4], k);
  p.polyline(path.map(([x, y]) => [x + 1, y]), C[5], k);
  p.polyline(path, WHITE, k);
  for (let i = 0; i < path.length; i += 3) p.glow(path[i][0], path[i][1], 10, C[5], 0.35 * k);
}

/** A magic circle lying on the floor, turning: two rims, ticks and a star. */
export function circleOnFloor(p, x, y, r, t, C, a = 1, points = 6, spin = 1) {
  const at = (g, q) => [x + Math.cos(g) * q, y + Math.sin(g) * q * 0.26];
  for (const [q, c] of [[r, C[6]], [r * 0.86, C[4]], [r * 0.42, C[5]]]) for (let i = 0, n = Math.ceil(q * 7); i < n; i++) p.dot(...at((i / n) * TAU, q), c, a);
  for (let i = 0; i < 24; i++) p.dot(...at((i / 24) * TAU + t * spin, r * 0.93), C[6], a);
  const step = points % 2 ? Math.floor(points / 2) : 2;
  for (let i = 0; i < points; i++) p.line(...at((i / points) * TAU + t * spin, r * 0.86), ...at(((i + step) / points) * TAU + t * spin, r * 0.86), C[5], a);
  p.glow(x, y, r * 1.1, C[5], 0.3 * a);
}

/** A stat change: a column of light with an icon in it and arrows either side, rising (dir 1) or sinking (dir -1). */
export const rise = (meta, icon, o, dir = 1) => sim(meta, (S) => {
  const { C, R } = S, w = icon[0].length, h = icon.length;
  return {
    cues: [[0.03, () => S.boom(0, dir > 0 ? -10 : -70, 66, 0.75)], ...(dir > 0 ? [[0.62, () => { S.boom(0, -66, 54, 0.8, 0.3); S.spray(P.STAR, 9, 0, -66, [0, TAU], [25, 95], [0.3, 0.6], [WHITE, C[6], C[5]], [1, 3]); }]] : [])],
    tick() { if (S.t < 1.1 && R.chance(0.45)) S.ps.spawn(P.MOTE, R.range(-30, 30), dir > 0 ? -R.range(0, 40) : -R.range(60, 104), 0, -dir * R.range(50, 130), R.range(0.3, 0.6), R.pick([C[5], C[6], WHITE]), R.range(0.8, 1.4)); },
    back(p, t) {
      const k = smooth(0, 0.18, t) * (1 - smooth(1.05, 1.5, t)); if (k <= 0) return;
      for (let x = -30; x <= 30; x++) { const e = Math.sqrt(1 - (x / 31) ** 2), H = (64 + 26 * noise(x * 0.35 + 9, 3)) * k; for (let y = 0; y < H; y++) p.blend(x, -5 * e - (dir > 0 ? y : 100 - y), Math.abs(x) > 26 ? C[5] : C[4], 0.34 * (1 - y / H)); }
      p.glow(0, -20, 56, C[4], 0.35 * k);
    },
    draw(p, t) {
      const k = smooth(0, 0.15, t) * (1 - smooth(1.05, 1.45, t)), C7 = C[7]; for (let i = 0; i < 2; i++) wave(p, 0, 0, 42, (t - i * 0.22) / 0.6, C, 0.2, 4);
      for (let i = 0; i < 6; i++) { const u = (t - 0.08 - i * 0.11) / 0.62; if (u <= 0 || u >= 1) continue; const s = i % 2 ? 1 : -1, x = s * (21 + (i % 3) * 3), y = dir > 0 ? -8 - 84 * ease.outQuad(u) : -92 + 84 * ease.inQuad(u), a = Math.min(1, u * 6, (1 - u) * 4); for (let j = 0; j < 5; j++) for (const q of [-1, 1]) p.dot(x + q * j, y + dir * j, j < 2 ? WHITE : C[6], a), p.dot(x + q * j, y + dir * (j + 1), C[5], a), p.dot(x + q * j, y + dir * (j + 2), C[3], a); p.glow(x, y, 11, C[5], 0.4 * a); }
      const y = dir > 0 ? -66 + 26 * (1 - ease.outBack(clamp(t / 0.35))) : -72 + 10 * clamp((t - 0.6) / 0.6), hot = dir > 0 && t > 0.6 && t < 0.68, a = Math.min(1, t * 9) * (1 - smooth(1.05, 1.4, t)), pal = hot ? { "#": WHITE, o: WHITE, x: WHITE, w: WHITE } : { "#": C[1], o: C7, x: C[4], w: WHITE };
      if (a > 0) p.sprite(icon, pal, -w * 1.5, y - h * 1.5, { scale: 3, a }), p.glow(0, y, 36, C[5], 0.45 * a * k);
      if (dir > 0) wave(p, 0, -66, 36, (t - 0.62) / 0.4, C, 1, 2);
    },
  };
})(o);
